/** The per-update context. Ported from workers-lab `core/context.ts`; `BotContext` (engine env +
 * D1 + task queue) becomes `BotCore`, a plain service bag a consumer assembles per update.
 */
import type { BotApi } from './api';
import type { CallbackQuery, Message, SendMessageParams, Update, User } from './types';
import { chunkText } from './format';
import { inlineKeyboard, type Btn } from './keyboard';
import { createLogger, type Logger } from './logger';
import type { RateLimiter } from './ratelimit';
import { answerCallbackSafe, editMessageSafe, sendMessageSafe } from './send';
import { cleanSession, sessionKey, type Session, type SessionStore } from './session';
import type { UserStore, TrackedUser } from './users';
import type { InlineKeyboardButton, InlineQueryResultArticle } from './types';

type Extra = Partial<Omit<SendMessageParams, 'chat_id' | 'text'>>;

/** Messages hide under different names depending on the update type. */
export const MESSAGE_KINDS = new Set(['message', 'edited_message', 'channel_post', 'edited_channel_post', 'business_message', 'edited_business_message']);

/** A menu command (`setMyCommands` + /help), as a module declares it. */
export interface CommandInfo {
  /** 1–32 characters: a–z, 0–9, _ (Telegram's rule) */
  command: string;
  description: Record<string, string>;
  /** admin-only commands are left out of the public menu and /help */
  admin?: boolean;
}

/** The slice of a module that /help, /privacy and /forget talk about. */
export interface ModuleInfo {
  name: string;
  /** For /privacy: one sentence per locale saying what this module stores and for how long. */
  privacy?: Record<string, string>;
  /** For /forget: delete everything this module stores about the user. */
  forget?: (userId: number) => Promise<void>;
}

/** What an assembler (@tgstack/bot-engine's `createBot`) knows about the whole bot, riding on
 * the core so /help and /privacy can list every module's commands without a circular import. */
export interface BotDescriptor {
  commands: readonly CommandInfo[];
  modules: readonly ModuleInfo[];
  fallbackLocale: string;
}

/** Background-work options (a delay longer than the queue's cap belongs in a store + cron). */
export interface EnqueueOptionsLite {
  /** Seconds before the task should run. Backends may cap this (Cloudflare Queues: 12 h). */
  delaySec?: number;
}

/** What every handler gets for one update. Assemble once per webhook request (see `BotApp`). */
export interface BotCore {
  api: BotApi;
  /** The bot's @username; commands for another bot (@other/cmd) are ignored when set. */
  botUsername?: string;
  sessions: SessionStore;
  /** Backs `rateLimitMiddleware`; without it that middleware passes everything through. */
  limiter?: RateLimiter;
  /** Backs `trackUserMiddleware` / `blockCheckMiddleware`; without them no user row is loaded. */
  users?: UserStore;
  /** Global admin ids (ownerOnly, isGlobalAdmin). Strings and numbers both work. */
  adminUserIds?: readonly (number | string)[];
  /** Set by an assembler: the bot's commands + modules, for /help and /privacy. */
  botInfo?: BotDescriptor;
  /** Background task queue, when the consumer provides one (`/broadcast` and friends). */
  enqueue?(name: string, input: unknown, opts?: EnqueueOptionsLite): Promise<void>;
  waitUntil(promise: Promise<unknown>): void;
  /** The raw update, when the caller has it (webhook dispatch); handlers rarely need it. */
  update?: Update;
}

/**
 * Everything a command, callback, conversation or middleware needs for one update:
 * who and where, the session, the user's row, the locale, and reply helpers that never throw for
 * ordinary chat failures (see send.ts). Built once per update by `buildContext`.
 */
export class AppContext<P = unknown> {
  /** set by a middleware or handler that has dealt with the update; the chain stops there */
  responded = false;
  /** set by trackUserMiddleware */
  user: TrackedUser | null = null;
  /** set by i18nMiddleware */
  locale = 'en';
  t: (key: string, params?: Record<string, unknown>) => string = (key) => key;
  /** set by the inline / pre-checkout dispatchers */
  answerInline?: (results: InlineQueryResultArticle[], extra?: { cache_time?: number }) => Promise<unknown>;
  answerPreCheckout?: (ok: boolean, errorMessage?: string) => Promise<unknown>;

  readonly logger: Logger;
  private callbackAnswered = false;

  constructor(
    readonly kind: string,
    readonly payload: P,
    readonly core: BotCore,
    readonly chatId: number | null,
    readonly userId: number | null,
    readonly from: User | null,
    readonly message: Message | null,
    public session: Session,
    readonly update?: Update,
  ) {
    this.logger = createLogger(`${kind} chat:${chatId ?? '-'} user:${userId ?? '-'}`);
  }

  get api(): BotApi { return this.core.api; }
  /** the message text, or '' */
  get text(): string { return this.message && MESSAGE_KINDS.has(this.kind) ? this.message.text ?? '' : ''; }
  /** callback data, or '' */
  get data(): string { return this.kind === 'callback_query' ? (this.payload as CallbackQuery).data ?? '' : ''; }
  get messageId(): number | undefined { return this.message?.message_id; }
  get isPrivate() { return this.message?.chat.type === 'private'; }
  get isGroup() { return this.message?.chat.type === 'group' || this.message?.chat.type === 'supergroup'; }
  get isCallbackAnswered() { return this.callbackAnswered; }

  /** Updates with no chat (inline queries, poll answers) reply in the user's private chat. */
  private get target(): number | null { return this.chatId ?? this.userId; }

  private safe() {
    return {
      logger: this.logger,
      onForbidden: () => {
        if (!this.userId || !this.core.users?.markBlocked) return;
        this.core.waitUntil(this.core.users.markBlocked(this.userId));
      },
    };
  }

  /** Forum-topic id inherited from the incoming message (forum chats); `extra.message_thread_id` overrides. */
  get topicId(): number | undefined {
    return this.message?.is_topic_message ? this.message.message_thread_id : undefined;
  }

  reply(text: string, extra: Extra = {}) {
    if (this.target === null) {
      this.logger.warn('reply without a target, dropped');
      return Promise.resolve(null);
    }
    const topicId = extra.message_thread_id ?? this.topicId;
    return sendMessageSafe(this.api, { chat_id: this.target, text, parse_mode: 'HTML', ...(topicId ? { message_thread_id: topicId } : {}), ...extra }, this.safe());
  }

  /** A long text in pieces under Telegram's limit; the extra (keyboard) goes on the last piece. */
  async replyChunked(text: string, extra: Extra = {}) {
    const parts = chunkText(text);
    let last = null;
    for (const [i, part] of parts.entries()) last = await this.reply(part, i === parts.length - 1 ? extra : {});
    return last;
  }

  replyWithKeyboard(text: string, rows: (Btn | InlineKeyboardButton)[][], extra: Extra = {}) {
    return this.reply(text, { reply_markup: inlineKeyboard(rows), ...extra });
  }

  /** Edits the message a button belongs to; anywhere else it replies. */
  edit(text: string, extra: { rows?: (Btn | InlineKeyboardButton)[][] } = {}) {
    if (this.kind !== 'callback_query' || !this.message || this.chatId === null) {
      return this.reply(text, extra.rows ? { reply_markup: inlineKeyboard(extra.rows) } : {});
    }
    return editMessageSafe(this.api, {
      chat_id: this.chatId, message_id: this.message.message_id, text, parse_mode: 'HTML',
      ...(extra.rows ? { reply_markup: inlineKeyboard(extra.rows) } : {}),
    }, this.safe());
  }

  /** Answers the callback query, at most once; the dispatcher answers it anyway if you do not. */
  answer(text?: string, extra: { show_alert?: boolean } = {}) {
    if (this.kind !== 'callback_query' || this.callbackAnswered) return Promise.resolve(null);
    this.callbackAnswered = true;
    return answerCallbackSafe(this.api, { callback_query_id: (this.payload as CallbackQuery).id, ...(text ? { text } : {}), ...extra }, this.safe());
  }

  private get key() { return sessionKey(this.chatId, this.userId); }

  async setState(patch: Session): Promise<Session> {
    this.session = cleanSession({ ...this.session, ...patch });
    await this.core.sessions.set(this.key, this.session);
    return this.session;
  }

  async setSession(next: Session): Promise<void> {
    this.session = cleanSession(next);
    await this.core.sessions.set(this.key, this.session);
  }

  async resetState(): Promise<void> {
    this.session = {};
    await this.core.sessions.delete(this.key);
  }
}

/** Works out chat, user and message for any update type, then loads the session. */
export async function buildContext<P>(kind: string, payload: P, core: BotCore): Promise<AppContext<P>> {
  const p = payload as { from?: User; user?: User; chat?: { id: number }; message?: Message } | undefined;
  const message: Message | null = MESSAGE_KINDS.has(kind) ? (payload as unknown as Message) : p?.message ?? null;
  const from = p?.from ?? p?.user ?? message?.from ?? null;
  const chatId = message?.chat.id ?? p?.chat?.id ?? null;
  const userId = from?.id ?? null;
  const session = chatId === null && userId === null ? {} : await core.sessions.get(sessionKey(chatId, userId));
  return new AppContext(kind, payload, core, chatId, userId, from, message, session, core.update);
}
