/** BotApp — assembles the default middleware stack once and produces the per-update `BotCore`.
 * Adapted from workers-lab `engine/bot.ts` `createBot` (its module/tasks/endpoints assembler is
 * app-level and stays with the consumer) and `lib/context.ts` `contextFor`.
 */
import { BotApi } from './api';
import { i18nMiddleware, blockCheckMiddleware, loggingMiddleware, rateLimitMiddleware, trackUserMiddleware } from './middleware';
import { Locales } from './i18n';
import type { RateLimiter } from './ratelimit';
import { Registry } from './registry';
import type { SessionStore } from './session';
import type { Update } from './types';
import type { BotCore } from './context';
import type { UserStore } from './users';

export interface BotAppOptions {
  botUsername?: string;
  fallbackLocale?: string;
  /** per user and update kind, per window; default 20 per 60 s */
  rateLimit?: { limit: number; windowSec: number };
}

export interface BotAppServices {
  sessions: SessionStore;
  limiter?: RateLimiter;
  users?: UserStore;
  /** global admin ids for ownerOnly/isGlobalAdmin */
  adminUserIds?: readonly (number | string)[];
}

/** The registry with the core middleware stack, the shared locales, and core factories. */
export class BotApp {
  readonly registry: Registry;
  readonly locales: Locales;

  constructor(
    readonly services: BotAppServices,
    readonly options: BotAppOptions = {},
    registry: Registry = new Registry(),
  ) {
    this.locales = new Locales(options.fallbackLocale ?? 'en');
    this.registry = registry
      .use(loggingMiddleware)
      .use(trackUserMiddleware)
      .use(blockCheckMiddleware)
      .use(i18nMiddleware(this.locales))
      .use(rateLimitMiddleware(options.rateLimit ?? { limit: 20, windowSec: 60 }));
  }

  /** The per-update core: bind the Bot API (and optionally the raw update) per webhook request. */
  coreFor(api: BotApi, waitUntil: (p: Promise<unknown>) => void, update?: Update): BotCore {
    return {
      api,
      botUsername: this.options.botUsername,
      sessions: this.services.sessions,
      limiter: this.services.limiter,
      users: this.services.users,
      adminUserIds: this.services.adminUserIds,
      waitUntil,
      update,
    };
  }

  /** Bot API client for a token; bind once per request. */
  apiFor(token: string): BotApi {
    return new BotApi(token);
  }
}
