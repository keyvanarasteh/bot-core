import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRateLimiter, KvRateLimiter } from "../src/ratelimit";
import { MemoryKeyValueStore } from "../src/storage";

afterEach(() => {
  vi.useRealTimers();
});

describe("MemoryRateLimiter", () => {
  it("allows up to the limit inside one window", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const rl = new MemoryRateLimiter();
    expect(await rl.limit("u", 2, 60)).toBe(true);
    expect(await rl.limit("u", 2, 60)).toBe(true);
    expect(await rl.limit("u", 2, 60)).toBe(false);
    expect(await rl.limit("other", 2, 60)).toBe(true);
  });

  it("starts a fresh window when the window rolls", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const rl = new MemoryRateLimiter();
    expect(await rl.limit("u", 1, 60)).toBe(true);
    expect(await rl.limit("u", 1, 60)).toBe(false);
    vi.setSystemTime(new Date("2026-01-01T00:01:30Z")); // window 1
    expect(await rl.limit("u", 1, 60)).toBe(true);
  });
});

describe("KvRateLimiter", () => {
  it("counts per window in the store and enforces the limit", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(0)); // unix 0 → window 0
    const kv = new MemoryKeyValueStore();
    const rl = new KvRateLimiter(kv);
    expect(await rl.limit("message:7", 2, 60)).toBe(true);
    expect(await rl.limit("message:7", 2, 60)).toBe(true);
    expect(await rl.limit("message:7", 2, 60)).toBe(false);
    expect(await kv.get("rl:message:7:0")).toBe("3");
  });

  it("attaches a TTL so old windows disappear", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(0));
    const kv = new MemoryKeyValueStore();
    const rl = new KvRateLimiter(kv);
    await rl.limit("u", 5, 60);
    const [, expiresAt] = kv.data.get("rl:u:0")!;
    expect(expiresAt).toBe(120); // nowUtc(0) + 60 * 2
  });
});
