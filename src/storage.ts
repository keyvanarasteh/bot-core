/** The one storage primitive the package builds on: an async string key-value store.
 *
 * workers-lab backed sessions, rate limits and de-duplication with D1; here the D1-specific
 * stores stay app-side and the package speaks `KeyValueStore` instead, so the same bot code
 * runs on Workers KV, the engine's Telegram-as-DB backend, or plain memory.
 *
 * Workers KV fits directly: `(ns).get(key)` / `(ns).put(key, value, { expirationTtl })` /
 * `(ns).delete(key)` — the option name differs, the shape does not.
 */
import { cleanSession, type Session, type SessionStore } from './session';
import { nowUtc } from './time';

export interface KeyValuePutOptions {
  /** Seconds before the entry may be dropped. Backends may round (Workers KV: ≥ 60). */
  ttlSeconds?: number;
}

export interface KeyValueStore {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: KeyValuePutOptions): Promise<void>;
  delete(key: string): Promise<void>;
}

/** In-memory store: tests, single-isolate dev, and the memory-backed session/rate-limit stores. */
export class MemoryKeyValueStore implements KeyValueStore {
  /** key → [value, expiresAtSec] (expiresAtSec null = never). */
  readonly data = new Map<string, [string, number | null]>();

  private alive(key: string): [string, number | null] | null {
    const entry = this.data.get(key);
    if (!entry) return null;
    const [, expiresAt] = entry;
    if (expiresAt !== null && expiresAt <= nowUtc()) {
      this.data.delete(key);
      return null;
    }
    return entry;
  }

  async get(key: string): Promise<string | null> {
    return this.alive(key)?.[0] ?? null;
  }

  async put(key: string, value: string, options?: KeyValuePutOptions): Promise<void> {
    const ttl = options?.ttlSeconds;
    this.data.set(key, [value, ttl && ttl > 0 ? nowUtc() + ttl : null]);
  }

  async delete(key: string): Promise<void> {
    this.data.delete(key);
  }
}

/** Sessions over any KeyValueStore, with a sliding TTL like the D1 store's refresh-on-read. */
export class KvSessionStore implements SessionStore {
  constructor(private readonly kv: KeyValueStore, private readonly ttlSeconds = 3600) {}

  private static readonly PREFIX = 'sess:';

  async get(key: string): Promise<Session> {
    const raw = await this.kv.get(KvSessionStore.PREFIX + key);
    return raw ? (JSON.parse(raw) as Session) : {};
  }

  async set(key: string, session: Session): Promise<void> {
    const s = cleanSession(session);
    if (!Object.keys(s).length) return this.delete(key);
    await this.kv.put(KvSessionStore.PREFIX + key, JSON.stringify(s), { ttlSeconds: this.ttlSeconds });
  }

  async delete(key: string): Promise<void> {
    await this.kv.delete(KvSessionStore.PREFIX + key);
  }
}
