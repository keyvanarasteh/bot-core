/**
 * TTL mutex locks (port of workers-lab `core/ratelimit.ts` acquireLock/releaseLock,
 * decoupled from D1 like the rest of the storage layer). `MemoryLockStore` is
 * atomic in-process; `KvLockStore` is best-effort — KV has no compare-and-swap,
 * so two isolates can both win the race (documented; use D1 or DO for strictness).
 */
import type { KeyValueStore } from './storage';
import { nowUtc } from './time';

export interface LockStore {
  /** Returns true when the lock was acquired. */
  acquire(key: string, ttlSec: number, nowSec: number): Promise<boolean>;
  release(key: string): Promise<void>;
}

export class MemoryLockStore implements LockStore {
  private locks = new Map<string, number>();

  async acquire(key: string, ttlSec: number, nowSec: number): Promise<boolean> {
    const until = this.locks.get(key) ?? 0;
    if (until > nowSec) return false;
    this.locks.set(key, nowSec + ttlSec);
    return true;
  }

  async release(key: string): Promise<void> {
    this.locks.delete(key);
  }
}

export class KvLockStore implements LockStore {
  constructor(private readonly kv: KeyValueStore) {}

  async acquire(key: string, ttlSec: number, nowSec: number): Promise<boolean> {
    const k = `lock:${key}`;
    const until = Number((await this.kv.get(k)) ?? 0);
    if (until > nowSec) return false;
    await this.kv.put(k, String(nowSec + ttlSec), { ttlSeconds: ttlSec * 2 });
    return true;
  }

  async release(key: string): Promise<void> {
    await this.kv.delete(`lock:${key}`);
  }
}

export function acquireLock(store: LockStore, key: string, ttlSec = 30, nowSec = nowUtc()): Promise<boolean> {
  return store.acquire(key, ttlSec, nowSec);
}

export function releaseLock(store: LockStore, key: string): Promise<void> {
  return store.release(key);
}
