import { describe, expect, it } from "vitest";
import { MemoryKeyValueStore, KvSessionStore } from "../src/storage";
import { cleanSession, MemorySessionStore, sessionKey } from "../src/session";

describe("MemorySessionStore", () => {
  it("round-trips a session and isolates keys", async () => {
    const s = new MemorySessionStore();
    await s.set("a", { conv: { name: "signup" }, note: "x" });
    await s.set("b", { note: "y" });
    expect(await s.get("a")).toEqual({ conv: { name: "signup" }, note: "x" });
    expect((await s.get("b")).note).toBe("y");
    expect(await s.get("missing")).toEqual({});
  });

  it("deletes on an empty set and on delete()", async () => {
    const s = new MemorySessionStore();
    await s.set("a", { note: "x" });
    await s.set("a", {});
    expect(s.data.has("a")).toBe(false);
    await s.set("a", { note: "x" });
    await s.delete("a");
    expect(s.data.has("a")).toBe(false);
  });

  it("returns copies, so mutation does not leak into the store", async () => {
    const s = new MemorySessionStore();
    await s.set("a", { note: "x" });
    const got = await s.get("a");
    got.note = "hacked";
    expect((await s.get("a")).note).toBe("x");
  });
});

describe("cleanSession", () => {
  it("drops undefined fields so a conversation can be cleared", () => {
    expect(cleanSession({ conv: undefined, note: "keep" })).toEqual({ note: "keep" });
    expect(cleanSession({ note: undefined })).toEqual({});
  });
});

describe("sessionKey", () => {
  it("keys by chat and user, falling back to the user alone", () => {
    expect(sessionKey(100, 7)).toBe("session:100:7");
    expect(sessionKey(null, 7)).toBe("session:u7:7");
    expect(sessionKey(null, null)).toBe("session:u0:0");
  });
});

describe("KvSessionStore", () => {
  it("round-trips over any KeyValueStore with a TTL", async () => {
    const kv = new MemoryKeyValueStore();
    const s = new KvSessionStore(kv, 600);
    await s.set("session:100:7", { conv: { name: "signup" } });
    expect(await s.get("session:100:7")).toEqual({ conv: { name: "signup" } });
    // stored under its prefixed key with an expiry attached
    const entry = kv.data.get("sess:session:100:7");
    expect(entry?.[0]).toContain("signup");
    expect(entry?.[1]).not.toBeNull();
  });

  it("deletes the key when the session becomes empty", async () => {
    const kv = new MemoryKeyValueStore();
    const s = new KvSessionStore(kv);
    await s.set("k", { note: "x" });
    await s.set("k", {});
    expect(await kv.get("sess:k")).toBeNull();
    expect(await s.get("k")).toEqual({});
  });
});
