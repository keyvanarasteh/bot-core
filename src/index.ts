/**
 * @tgstack/bot-core — a worker-safe Telegram bot framework: Bot API client, registry,
 * dispatcher, middleware, conversations. Zero dependencies, no Cloudflare imports.
 *
 * Ported from workers-lab `workers-engine` (the cleaned twin of FW-Invisibles
 * `src/workers/telegram`; `bot/api.ts` is byte-identical). The engine's D1-backed
 * session/rate-limit/user stores stay app-side — the package speaks small interfaces
 * (`SessionStore`, `RateLimiter`, `UserStore`, `KeyValueStore`) with memory + KV
 * implementations, so the same bot code runs on Workers KV, D1 (via an adapter) or
 * the my-severless-engine Telegram-as-DB backend.
 *
 * Test kit: `@tgstack/bot-core/testing` — memory stores + a recording Bot API
 * fake, zero-dep and runner-free (kept out of this barrel on purpose).
 */
export const NAME = "@tgstack/bot-core";
export const VERSION = "0.1.0";

// Bot API client
export { BotApi, TelegramError } from "./api";
export * from "./types";

// registry + dispatcher
export { Registry, type Middleware, type CommandHandler, type CallbackHandler, type TextHandler, type UpdateHandler, type ConversationHandler, type Next } from "./registry";
export {
  handleMessage, handleCallbackQuery, handleUpdate, handleInlineQuery, handlePreCheckout,
  runMiddleware, dispatchUpdate, updateType, allowedUpdates,
} from "./dispatcher";

// context
export {
  AppContext, buildContext, MESSAGE_KINDS, type BotCore, type BotDescriptor,
  type CommandInfo, type ModuleInfo, type EnqueueOptionsLite,
} from "./context";

// middleware + admin
export {
  list, loggingMiddleware, trackUserMiddleware, blockCheckMiddleware, i18nMiddleware,
  rateLimitMiddleware, whitelistMiddleware, whitelistFromEnv,
} from "./middleware";
export { isGlobalAdmin, isChatAdmin, adminOnly, ownerOnly, guarded } from "./admin";

// bot assembly
export { BotApp, type BotAppOptions, type BotAppServices } from "./app";

// conversations + commands + validation + formatting
export { setConversation, getConversationState, clearConversation } from "./conversation";
export { parseCommand, type ParsedCommand } from "./command";
export { UserError, isUserError, toUserMessage } from "./errors";
export { requireText, requireEmail, requireInt, requireUrl, maxLength, requireChoice } from "./validate";
export { escapeHtml, escapeMarkdown, displayName, userMention, chunkText } from "./format";
export { btn, urlBtn, webAppBtn, inlineKeyboard, removeKeyboard, replyKeyboard, forceReply, type Btn } from "./keyboard";
export { sendMessageSafe, editMessageSafe, answerCallbackSafe, type SafeOptions } from "./send";
export * from "./media";
export { getChat, getMemberCount, leaveChat, isBotInChat } from "./chat";
export { parseStartParam, startLink } from "./deeplink";
export { paginateRows, paginationKeyboard, type Page } from "./paginate";
export { parseOffset, formatOffset, formatLocalClock, formatUtcClock, isLocalHour, isLocalTime, localHour, nowSec, nowUtc, utcToLocalDate, parseRemind, inWords } from "./time";

// i18n
export { Locales, type Dictionary } from "./i18n";

// storage: sessions, rate limits, users, webhook plumbing
export { MemorySessionStore, sessionKey, cleanSession, DEFAULT_SESSION_TTL, type Session, type SessionStore, type ConversationState } from "./session";
export { MemoryKeyValueStore, KvSessionStore, type KeyValueStore, type KeyValuePutOptions } from "./storage";
export { MemoryRateLimiter, KvRateLimiter, type RateLimiter } from "./ratelimit";
export { MemoryUserStore, type UserStore, type TrackedUser } from "./users";
export { SeenUpdates, SEEN_TTL_SECONDS } from "./seen";
export { safeEqual, verifyWebhookSecret, readJsonWithLimit, SECRET_TOKEN_HEADER } from "./webhook";

// logging
export { createLogger, setLoggerSink, consoleSink, type Logger, type LoggerSink, type LogLevel } from "./logger";
export * from './setup';
export * from './locks';
export * from './callback-token';
