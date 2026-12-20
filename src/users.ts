/** The optional user-tracking hook the `trackUserMiddleware` / `blockCheckMiddleware` pair needs.
 *
 * workers-lab's D1 `users` table (lib/users.ts) stays app-side; a consumer implements
 * `UserStore` over their own database and the framework wires it in. `MemoryUserStore`
 * covers tests.
 */
import type { User } from './types';

/** The row a UserStore keeps per user. Extend it with your own fields; the framework
 * reads only `banned` (blockCheckMiddleware) and `locale` (i18nMiddleware).
 */
export interface TrackedUser {
  id: number;
  username?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  language?: string | null;
  /** the interface language the user picked in the bot's settings */
  locale?: string | null;
  /** minutes east of UTC, set with /tz */
  tzOffset?: number | null;
  /** Telegram said 403 (user blocked the bot); cleared the next time they write */
  blocked?: boolean;
  /** an admin banned this user; blockCheckMiddleware ignores their updates */
  banned?: boolean;
  seenAt?: number;
}

export interface UserStore {
  /** Insert or refresh a user and return the row that should ride on the context. */
  upsert(user: User): Promise<TrackedUser | null>;
  /** The user blocked the bot (a 403 came back); called through `waitUntil`. */
  markBlocked?(id: number, blocked?: boolean): Promise<void>;
  /** The interface language the user picked in /settings; null = Telegram's language again. */
  setLocale?(id: number, locale: string | null): Promise<void>;
  /** Minutes east of UTC, set with /tz. */
  setTzOffset?(id: number, minutes: number): Promise<void>;
}

export class MemoryUserStore implements UserStore {
  readonly rows = new Map<number, TrackedUser>();

  async upsert(user: User): Promise<TrackedUser> {
    const prev = this.rows.get(user.id);
    const row: TrackedUser = {
      id: user.id,
      username: user.username ?? null,
      firstName: user.first_name,
      lastName: user.last_name ?? null,
      language: user.language_code ?? null,
      locale: prev?.locale ?? null,
      tzOffset: prev?.tzOffset ?? 0,
      blocked: false, // writing to us clears "blocked", like the D1 store does
      banned: prev?.banned ?? false,
      seenAt: Math.floor(Date.now() / 1000),
    };
    this.rows.set(user.id, row);
    return row;
  }

  async markBlocked(id: number, blocked = true): Promise<void> {
    const row = this.rows.get(id);
    if (row) row.blocked = blocked;
  }

  async setLocale(id: number, locale: string | null): Promise<void> {
    const row = this.rows.get(id);
    if (row) row.locale = locale;
  }

  async setTzOffset(id: number, minutes: number): Promise<void> {
    const row = this.rows.get(id);
    if (row) row.tzOffset = minutes;
  }
}
