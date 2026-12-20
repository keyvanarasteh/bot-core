/** Rate limiting. Adapted from workers-lab `core/ratelimit.ts` (fixed-window in D1); the D1
 * atomic upsert stays app-side, the package ships the interface + memory + KV limiters.
 */
import type { KeyValueStore } from './storage';
import { nowUtc } from './time';

export interface RateLimiter {
  /** True when the caller is still under `limit` in the current `windowSec` window. */
  limit(key: string, limit: number, windowSec: number): Promise<boolean>;
}

/** Fixed-window limiter in memory. Per isolate: right for tests and single-instance dev. */
export class MemoryRateLimiter implements RateLimiter {
  private readonly hits = new Map<string, { win: number; count: number }>();

  async limit(key: string, limit: number, windowSec: number): Promise<boolean> {
    const win = Math.floor(nowUtc() / windowSec);
    const entry = this.hits.get(key);
    if (!entry || entry.win !== win) {
      this.hits.set(key, { win, count: 1 });
      return 1 <= limit;
    }
    entry.count += 1;
    return entry.count <= limit;
  }
}

/**
 * Fixed-window limiter over a KeyValueStore (Workers KV, the engine's Telegram KV, …).
 * Best effort: a store without read-after-write consistency can double-count under load —
 * fine for politeness limits; use a transactional store for hard limits.
 */
export class KvRateLimiter implements RateLimiter {
  constructor(private readonly kv: KeyValueStore) {}

  async limit(key: string, limit: number, windowSec: number): Promise<boolean> {
    const win = Math.floor(nowUtc() / windowSec);
    const k = `rl:${key}:${win}`;
    const current = Number((await this.kv.get(k)) ?? 0);
    const next = current + 1;
    await this.kv.put(k, String(next), { ttlSeconds: windowSec * 2 });
    return next <= limit;
  }
}
