/** The Bot API over fetch. Ported verbatim from workers-lab `workers-engine/src/bot/api.ts`
 * (byte-identical there to FW-Invisibles `src/workers/telegram/src/bot/api.ts`).
 */
import type {
  Chat, ChatMember, EditMessageTextParams, InlineQueryResultArticle, Message, SendMessageParams, User,
} from './types';
import { UserError } from './errors';

/** A Bot API error. `retryAfter` is set when Telegram's flood control says to wait. */
export class TelegramError extends Error {
  constructor(
    readonly method: string,
    readonly code: number,
    description: string,
    readonly retryAfter?: number,
  ) {
    super(`${method}: ${code} ${description}`);
  }
  /** 403: the user blocked the bot or left the chat. Stop writing to them. */
  get forbidden() { return this.code === 403; }
  /** 400 "message is not modified": an edit that changes nothing. */
  get notModified() { return this.code === 400 && /not modified/i.test(this.message); }
}

interface ApiResponse<T> {
  ok: boolean;
  result?: T;
  error_code?: number;
  description?: string;
  parameters?: { retry_after?: number };
}

/**
 * The Bot API over fetch. The token is part of the URL, so this class never logs URLs and its
 * errors carry only the method name and Telegram's description.
 */
export class BotApi {
  constructor(private readonly token: string, private readonly base = 'https://api.telegram.org') {}

  async call<T>(method: string, params: object = {}): Promise<T> {
    const res = await fetch(`${this.base}/bot${this.token}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(params),
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }))) as ApiResponse<T>;
    if (!body.ok) throw new TelegramError(method, body.error_code ?? res.status, body.description ?? 'error', body.parameters?.retry_after);
    return body.result as T;
  }

  getMe() { return this.call<User>('getMe'); }
  getFile(file_id: string) { return this.call<{ file_id: string; file_path?: string; file_size?: number }>('getFile', { file_id }); }
  async downloadFile(filePath: string): Promise<ArrayBuffer> {
    const res = await fetch(`${this.base}/file/bot${this.token}/${filePath}`, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new TelegramError('downloadFile', res.status, 'file download failed');
    return res.arrayBuffer();
  }
  async sendVoiceBytes(chat_id: number | string, oggBytes: ArrayBuffer, caption?: string, reply_to_message_id?: number): Promise<Message> {
    const form = new FormData();
    form.append('chat_id', String(chat_id));
    form.append('voice', new Blob([oggBytes], { type: 'audio/ogg' }), 'reply.ogg');
    if (caption) form.append('caption', caption.slice(0, 1024));
    if (reply_to_message_id) form.append('reply_to_message_id', String(reply_to_message_id));
    const res = await fetch(`${this.base}/bot${this.token}/sendVoice`, { method: 'POST', body: form, signal: AbortSignal.timeout(15_000) });
    const body = (await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }))) as ApiResponse<Message>;
    if (!body.ok) throw new TelegramError('sendVoice', body.error_code ?? res.status, body.description ?? 'error', body.parameters?.retry_after);
    return body.result as Message;
  }
  sendMessage(p: SendMessageParams) { return this.call<Message>('sendMessage', p); }
  editMessageText(p: EditMessageTextParams) { return this.call<Message | true>('editMessageText', p); }
  answerInlineQuery(p: { inline_query_id: string; results: InlineQueryResultArticle[]; cache_time?: number; is_personal?: boolean }) {
    return this.call<true>('answerInlineQuery', p);
  }
  answerPreCheckoutQuery(p: { pre_checkout_query_id: string; ok: boolean; error_message?: string }) {
    return this.call<true>('answerPreCheckoutQuery', p);
  }
  getChat(p: { chat_id: number | string }) { return this.call<Chat>('getChat', p); }
  getChatMember(p: { chat_id: number | string; user_id: number }) { return this.call<ChatMember>('getChatMember', p); }
  getChatMemberCount(p: { chat_id: number | string }) { return this.call<number>('getChatMemberCount', p); }
  leaveChat(p: { chat_id: number | string }) { return this.call<true>('leaveChat', p); }
  answerCallbackQuery(p: { callback_query_id: string; text?: string; show_alert?: boolean }) { return this.call<true>('answerCallbackQuery', p); }
  setWebhook(p: { url: string; secret_token: string; allowed_updates: string[]; max_connections?: number; drop_pending_updates?: boolean }) {
    return this.call<true>('setWebhook', p);
  }
  deleteWebhook() { return this.call<true>('deleteWebhook', { drop_pending_updates: false }); }
  getWebhookInfo() { return this.call<Record<string, unknown>>('getWebhookInfo'); }
  setMyCommands(p: { commands: { command: string; description: string }[]; language_code?: string }) { return this.call<true>('setMyCommands', p); }
  /** The button next to the message field. `web_app` opens the Mini App; Telegram wants an https URL. */
  setChatMenuButton(p: { chat_id?: number; menu_button: { type: 'web_app'; text: string; web_app: { url: string } } | { type: 'commands' | 'default' } }) {
    return this.call<true>('setChatMenuButton', p);
  }

  /** sendPhoto by URL, re-used file_id or raw bytes. Caption ≤ 1024, bytes ≤ maxBytes (photo 10 MB). */
  async sendPhoto(
    chat_id: number | string,
    photo: FileRef,
    opts: { caption?: string; maxBytes?: number; allowedMimes?: string[]; message_thread_id?: number } = {}
  ): Promise<Message> {
    return this.sendFile('sendPhoto', 'photo', chat_id, photo, { ...opts, maxBytes: opts.maxBytes ?? 10_000_000, captionMax: 1024 });
  }

  /** sendDocument by URL, re-used file_id or raw bytes. Caption ≤ 1024, bytes ≤ maxBytes (document 50 MB). */
  async sendDocument(
    chat_id: number | string,
    document: FileRef,
    opts: { caption?: string; maxBytes?: number; allowedMimes?: string[]; message_thread_id?: number } = {}
  ): Promise<Message> {
    return this.sendFile('sendDocument', 'document', chat_id, document, { ...opts, maxBytes: opts.maxBytes ?? 50_000_000, captionMax: 1024 });
  }

  private async sendFile(
    method: string,
    field: string,
    chat_id: number | string,
    file: FileRef,
    opts: { caption?: string; maxBytes: number; captionMax: number; allowedMimes?: string[]; message_thread_id?: number }
  ): Promise<Message> {
    const form = new FormData();
    form.append('chat_id', String(chat_id));
    if (opts.message_thread_id) form.append('message_thread_id', String(opts.message_thread_id));
    if (opts.caption) {
      if (opts.caption.length > opts.captionMax) {
        throw new UserError(`caption too long (${opts.caption.length} > ${opts.captionMax})`);
      }
      form.append('caption', opts.caption);
    }
    if ('fileId' in file) {
      form.append(field, file.fileId);
    } else if ('url' in file) {
      form.append(field, file.url);
    } else {
      if (file.bytes.byteLength > opts.maxBytes) {
        throw new UserError(`file too large (${file.bytes.byteLength} > ${opts.maxBytes} bytes)`);
      }
      const mime = file.mime ?? 'application/octet-stream';
      if (opts.allowedMimes && !opts.allowedMimes.includes(mime)) {
        throw new UserError(`mime not allowed: ${mime}`);
      }
      form.append(field, new Blob([new Uint8Array(file.bytes)], { type: mime }), file.filename ?? 'file');
    }
    const res = await fetch(`${this.base}/bot${this.token}/${method}`, { method: 'POST', body: form, signal: AbortSignal.timeout(30_000) });
    const body = (await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }))) as ApiResponse<Message>;
    if (!body.ok) throw new TelegramError(method, body.error_code ?? res.status, body.description ?? 'error', body.parameters?.retry_after);
    return body.result as Message;
  }
}

/** A file reference for the upload helpers: URL, already-uploaded file_id, or raw bytes. */
export type FileRef = { url: string } | { fileId: string } | { bytes: Uint8Array; filename?: string; mime?: string };

/** Numeric bot id = the token part before the colon; null when the token is malformed. */
export function botIdFromToken(token: string): number | null {
  const id = Number.parseInt(token.split(':', 1)[0] ?? '', 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

/**
 * Runs `op` once more after Telegram's flood control window when it is short
 * (≤ maxWaitSec, default 30 s). The wait is injectable for tests; any other
 * error, or a longer retry_after, rethrows immediately.
 */
export async function withFloodRetry<T>(
  op: () => Promise<T>,
  opts: { maxWaitSec?: number; sleep?: (ms: number) => Promise<void> } = {}
): Promise<T> {
  const sleep = opts.sleep ?? ((ms) => new Promise<void>((r) => setTimeout(r, ms)));
  try {
    return await op();
  } catch (e) {
    const wait = e instanceof TelegramError ? e.retryAfter : undefined;
    if (!wait || wait <= 0 || wait > (opts.maxWaitSec ?? 30)) throw e;
    await sleep((wait + 1) * 1000);
    return op();
  }
}
