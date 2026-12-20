import { vi } from "vitest";
import { fakeFetch, type ApiCall, type FakeApiResult } from "../src/testing";

// The kit itself lives in the public subpath `@tgstack/bot-core/testing`
// (zero-dep, runner-free) — this file only adds the vitest-flavored wrapper.
export * from "../src/testing";

/**
 * Vitest-flavored `fakeApi`: installs via `vi.stubGlobal` so
 * `vi.unstubAllGlobals()` cleans it up like any other stub.
 */
export function stubTelegramFetch(onCall?: (method: string, params: unknown) => FakeApiResult | void): { calls: ApiCall[] } {
  const fake = fakeFetch(onCall);
  vi.stubGlobal("fetch", vi.fn(fake.fetch));
  return { calls: fake.calls };
}

// Pre-testing.ts names, kept as aliases — the public fixtures supersede them.
export { fakeCore as makeCore, bareCore as makeBareCore } from "../src/testing";
