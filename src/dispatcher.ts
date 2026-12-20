/** The dispatcher: routes an update through middleware to the right handler.
 * Ported from workers-lab `core/dispatcher.ts` + `bot/webhook.ts` `dispatch()` +
 * `handlers/index.ts`; `dispatchUpdate` folds those three entry points into one.
 */
import { TelegramError } from './api';
import type { CallbackQuery, InlineQuery, Message, PreCheckoutQuery, Update, UpdateType } from './types';
import { parseCommand } from './command';
import { buildContext, type AppContext, type BotCore } from './context';
import { isUserError } from './errors';
import type { Registry } from './registry';

/**
 * Runs the middleware chain. True only when every middleware called next() and none set `responded`,
 * so a middleware that forgets next() stops the update instead of letting it through.
 */
export async function runMiddleware(reg: Registry, c: AppContext): Promise<boolean> {
  let i = 0;
  let reachedEnd = false;
  const next = async (): Promise<void> => {
    if (c.responded) return;
    if (i >= reg.middlewares.length) { reachedEnd = true; return; }
    await reg.middlewares[i++]!(c, next);
  };
  await next();
  return reachedEnd && !c.responded;
}

/** UserError → its message to the user; 400/403 from Telegram → a warning; anything else → logged and a generic reply. */
async function errorBoundary(c: AppContext, fn: () => Promise<void>): Promise<void> {
  try {
    await fn();
  } catch (e) {
    if (isUserError(e)) { await c.reply(e.userMessage).catch(() => null); return; }
    if (e instanceof TelegramError && (e.code === 400 || e.code === 403)) { c.logger.warn('bot api', { error: e.message }); return; }
    c.logger.error('unhandled', { error: e instanceof Error ? e.message : String(e) });
    await c.reply(c.t('error_generic')).catch(() => null);
  }
}

/**
 * Order for a message: middleware → a registered command → the conversation in progress → text matchers → fallback.
 * Commands come before the conversation so /cancel always works mid-flow.
 */
export async function handleMessage(reg: Registry, msg: Message, core: BotCore): Promise<void> {
  const c = await buildContext('message', msg, core);
  await errorBoundary(c, async () => {
    if (!(await runMiddleware(reg, c))) return;

    const cmd = parseCommand(c.text, c.core.botUsername);
    const command = cmd && reg.getCommand(cmd.name);
    if (cmd && command) { c.responded = true; await command(c, cmd); return; }

    if (!c.text && msg.voice) {
      const voice = reg.getVoice();
      if (voice) { c.responded = true; await voice(c); return; }
    }

    const conv = c.session.conv;
    if (conv) {
      const h = reg.getConversation(conv.name);
      if (h) { c.responded = true; await h(c, conv); return; }
      await c.setState({ conv: undefined }); // stale: its handler is gone
    }

    const text = reg.findText(c.text);
    if (text) { c.responded = true; await text.handler(c, { text: c.text, params: text.params }); return; }

    const fallback = reg.getFallback();
    if (fallback) { c.responded = true; await fallback(c, { text: c.text, params: null }); return; }
    c.logger.debug('unhandled message');
  });
}

/** Exact data, then the longest prefix. The query is always answered, even when the handler throws. */
export async function handleCallbackQuery(reg: Registry, q: CallbackQuery, core: BotCore): Promise<void> {
  const c = await buildContext('callback_query', q, core);
  try {
    await errorBoundary(c, async () => {
      if (!(await runMiddleware(reg, c))) return;
      const exact = reg.getCallback(c.data);
      if (exact) { c.responded = true; await exact(c, { data: c.data, rest: '' }); return; }
      const pref = reg.findCallbackPrefix(c.data);
      if (pref) { c.responded = true; await pref.handler(c, { data: c.data, rest: pref.rest }); return; }
      c.logger.debug('unhandled callback', { data: c.data });
    });
  } finally {
    if (!c.isCallbackAnswered) await c.answer().catch(() => null);
  }
}

/** Any other update type: middleware, then the handler registered with onUpdate. */
export async function handleUpdate(reg: Registry, type: string, payload: unknown, core: BotCore): Promise<void> {
  const c = await buildContext(type, payload, core);
  await errorBoundary(c, async () => {
    if (!(await runMiddleware(reg, c))) return;
    const h = reg.getUpdate(type);
    if (h) { c.responded = true; await h(c); }
  });
}

/** Inline queries time out after a few seconds: always answered, with no results if nothing else answered. */
export async function handleInlineQuery(reg: Registry, q: InlineQuery, core: BotCore): Promise<void> {
  const c = await buildContext('inline_query', q, core);
  let answered = false;
  c.answerInline = async (results, extra = {}) => {
    if (answered) return null;
    answered = true;
    return core.api.answerInlineQuery({ inline_query_id: q.id, results, cache_time: 300, is_personal: true, ...extra })
      .catch((e: unknown) => {
        c.logger.warn('answerInlineQuery failed', { error: String(e) });
        return null;
      });
  };
  try {
    await errorBoundary(c, async () => {
      if (!(await runMiddleware(reg, c))) return;
      const h = reg.getUpdate('inline_query');
      if (h) { c.responded = true; await h(c); }
    });
  } finally {
    if (!answered) await c.answerInline!([]);
  }
}

/** A pre-checkout query must be answered within 10 s or the payment fails: anything unanswered is rejected. */
export async function handlePreCheckout(reg: Registry, q: PreCheckoutQuery, core: BotCore): Promise<void> {
  const c = await buildContext('pre_checkout_query', q, core);
  let answered = false;
  c.answerPreCheckout = async (ok, errorMessage) => {
    if (answered) return null;
    answered = true;
    return core.api.answerPreCheckoutQuery({ pre_checkout_query_id: q.id, ok, ...(ok ? {} : { error_message: errorMessage ?? 'Payment declined.' }) });
  };
  try {
    if (!(await runMiddleware(reg, c))) return;
    const h = reg.getUpdate('pre_checkout_query');
    if (h) { c.responded = true; await h(c); }
  } catch (e) {
    c.logger.error('pre_checkout', { error: e instanceof Error ? e.message : String(e) });
  } finally {
    if (!answered) await c.answerPreCheckout!(false, 'Something went wrong with the payment.').catch(() => null);
  }
}

/** The update type of a raw update: its single non-`update_id` field. */
export function updateType(update: Update): UpdateType | undefined {
  return (Object.keys(update) as (keyof Update)[]).find((k) => k !== 'update_id') as UpdateType | undefined;
}

/**
 * Route a raw Telegram update to the right handler — the webhook's whole job, minus the engine.
 * Message-like types, callbacks, inline and pre-checkout get their specialist dispatchers; every
 * other type goes to whatever was registered with `onUpdate(type, …)`.
 */
export async function dispatchUpdate(reg: Registry, update: Update, core: BotCore): Promise<void> {
  const type = updateType(update);
  if (!type) return;
  switch (type) {
    case 'message':
      if (update.message) await handleMessage(reg, update.message, core);
      return;
    case 'callback_query':
      if (update.callback_query) await handleCallbackQuery(reg, update.callback_query, core);
      return;
    case 'inline_query':
      if (update.inline_query) await handleInlineQuery(reg, update.inline_query, core);
      return;
    case 'pre_checkout_query':
      if (update.pre_checkout_query) await handlePreCheckout(reg, update.pre_checkout_query, core);
      return;
    default:
      await handleUpdate(reg, type, update[type], core);
  }
}

/**
 * The update types `setWebhook` should ask for: messages, buttons, the bot's own membership
 * (blocked/unblocked), and every type registered with onUpdate. Telegram never sends anything else.
 */
export function allowedUpdates(reg: Registry): UpdateType[] {
  return [...new Set<UpdateType>(['message', 'callback_query', 'my_chat_member', ...reg.updateTypes()])].sort();
}
