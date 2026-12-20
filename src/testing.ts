/**
 * @tgstack/bot-core/testing — in-memory test kit for bots built on bot-core.
 *
 * Zero dependencies and runner-free: no vitest, no globals installed at import
 * time, so it compiles anywhere the rest of the package does. `fakeApi`
 * replaces `globalThis.fetch` and hands back a `restore()`; if your runner
 * manages globals itself (vitest's `vi.stubGlobal`), use `fakeFetch` which is
 * pure and just records calls.
 *
 * The kits:
 * - `fakeFetch` / `fakeApi`   a Bot API transport that records every call and
 *                             answers `{ ok: true }` (or your `onCall` result)
 * - `fakeStores`              one bag of the four Memory* stores
 * - `fakeCore` / `bareCore`   a BotCore over those stores (bare: no limiter/users)
 * - `msg`, `TEST_USER`, `sentTexts`  update fixtures and reply assertions
 */
import { BotApi } from './api';
import type { BotCore } from './context';
import { MemoryKeyValueStore } from './storage';
import { MemoryRateLimiter } from './ratelimit';
import { MemorySessionStore } from './session';
import { MemoryUserStore } from './users';
import type { Message, User } from './types';

export const TEST_USER: User = { id: 7, is_bot: false, first_name: 'Ada', language_code: 'en' };

/** A private-chat text message from TEST_USER — the common update fixture. */
export function msg(text: string, overrides: Partial<Message> = {}): Message {
  return {
    message_id: 1,
    date: 1_700_000_000,
    chat: { id: 100, type: 'private' },
    from: TEST_USER,
    text,
    ...overrides,
  };
}

export interface ApiCall {
  method: string;
  params: unknown;
}

export interface FakeApiResult {
  ok?: boolean;
  error_code?: number;
  description?: string;
  parameters?: { retry_after?: number };
  result?: unknown;
}

/**
 * A recording Bot API transport — pure: nothing is installed, callers decide
 * where to put it (`globalThis.fetch = fake.fetch`, or vitest's stubGlobal).
 * Answers `{ ok: true, result: true }` unless `onCall` returns a shape for
 * that method (flood controls, 403s, custom results).
 */
export function fakeFetch(
  onCall?: (method: string, params: unknown) => FakeApiResult | void,
): { fetch: typeof fetch; calls: ApiCall[] } {
  const calls: ApiCall[] = [];
  const fake = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = String(input);
    const method = /\/bot[^/]+\/(\w+)$/.exec(url)?.[1] ?? url;
    let params: unknown = {};
    if (typeof init?.body === 'string') params = JSON.parse(init.body);
    calls.push({ method, params });
    const custom = onCall?.(method, params);
    const body = custom ? { ok: true, ...custom } : { ok: true, result: true };
    return new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  return { fetch: fake as typeof fetch, calls };
}

/** `fakeFetch` plus installation: swaps `globalThis.fetch`, returns `restore()`. */
export function fakeApi(
  onCall?: (method: string, params: unknown) => FakeApiResult | void,
): { calls: ApiCall[]; restore(): void } {
  const { fetch: fake, calls } = fakeFetch(onCall);
  const original = globalThis.fetch;
  globalThis.fetch = fake;
  return {
    calls,
    restore() {
      globalThis.fetch = original;
    },
  };
}

/** The replies (sendMessage calls) a test run produced, in order. */
export const sentTexts = (calls: ApiCall[]): string[] =>
  calls.filter((c) => c.method === 'sendMessage').map((c) => (c.params as { text: string }).text);

/** One bag of fresh memory stores — the whole "database" a test needs. */
export function fakeStores() {
  return {
    kv: new MemoryKeyValueStore(),
    sessions: new MemorySessionStore(),
    limiter: new MemoryRateLimiter(),
    users: new MemoryUserStore(),
  };
}

export interface CoreOverrides extends Partial<BotCore> {}

/** A BotCore over memory stores and a stubbed Bot API. */
export function fakeCore(overrides: CoreOverrides = {}): BotCore {
  return {
    api: new BotApi('TEST'),
    botUsername: 'test_bot',
    sessions: new MemorySessionStore(),
    limiter: new MemoryRateLimiter(),
    users: new MemoryUserStore(),
    waitUntil: (p) => {
      void p;
    },
    ...overrides,
  };
}

/** A core with no optional services (no limiter, no user store). */
export function bareCore(overrides: CoreOverrides = {}): BotCore {
  return {
    api: new BotApi('TEST'),
    sessions: new MemorySessionStore(),
    waitUntil: (p) => {
      void p;
    },
    ...overrides,
  };
}

export { MemoryKeyValueStore, MemoryRateLimiter, MemorySessionStore, MemoryUserStore };
