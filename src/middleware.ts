/** The standard middleware set. Ported from workers-lab `core/middleware.ts`; D1/env access
 * goes through the services on `BotCore` (users store, rate limiter).
 */
import type { Locales } from './i18n';
import type { AppContext } from './context';
import type { Middleware } from './registry';

/** Comma/space separated "a, b,c" → ["a","b","c"] (whitespace-only → []). */
export function list(value: string | undefined | null): string[] {
  return (value ?? '').split(/[,\s]+/).filter(Boolean);
}

/** Logs how long each update took. */
export const loggingMiddleware: Middleware = async (c, next) => {
  const t0 = Date.now();
  try {
    await next();
  } finally {
    c.logger.debug('handled', { kind: c.kind, ms: Date.now() - t0 });
  }
};

/** Upserts the sender through the core's user store, and keeps the row on the context. */
export const trackUserMiddleware: Middleware = async (c, next) => {
  if (c.core.users && c.from && !c.from.is_bot) {
    try {
      c.user = await c.core.users.upsert(c.from);
    } catch (e) {
      c.logger.warn('trackUser failed', { error: String(e) });
    }
  }
  await next();
};

/** Ignores users an admin has banned (`user.banned`). Runs after trackUserMiddleware. */
export const blockCheckMiddleware: Middleware = async (c, next) => {
  if (c.user?.banned) {
    c.responded = true;
    return;
  }
  await next();
};

/** Sets `locale` and `t()`: the locale chosen in the user's row, else Telegram's language. */
export function i18nMiddleware(locales: Locales): Middleware {
  return async (c, next) => {
    c.locale = locales.detect(c.from?.language_code, c.user?.locale);
    c.t = (key, params) => locales.t(c.locale, key, params);
    await next();
  };
}

/** Per user and update kind. Over the limit: one `slow_down` reply per window, then silence.
 * Without a limiter on the core, everything passes through.
 */
export function rateLimitMiddleware({ limit = 20, windowSec = 60 } = {}): Middleware {
  return async (c, next) => {
    if (!c.core.limiter) return next();
    if (!c.userId) return next();
    const key = `${c.kind}:${c.userId}`;
    if (!(await c.core.limiter.limit(key, limit, windowSec))) {
      if (await c.core.limiter.limit(`warned:${key}`, 1, windowSec)) await c.reply(c.t('slow_down'));
      c.responded = true;
      return;
    }
    await next();
  };
}

/** Only these user ids get through (empty list: nobody); others are ignored without a reply. */
export function whitelistMiddleware(userIds: readonly (number | string)[]): Middleware {
  const allowed = new Set(userIds.map(String));
  return async (c, next) => {
    if (c.userId && !allowed.has(String(c.userId))) {
      c.logger.warn('not whitelisted');
      c.responded = true;
      return;
    }
    await next();
  };
}

/** whitelistMiddleware over a comma-separated env var. */
export const whitelistFromEnv = (value: string | undefined) => whitelistMiddleware(list(value));
