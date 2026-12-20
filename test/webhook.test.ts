import { describe, expect, it } from "vitest";
import { SeenUpdates } from "../src/seen";
import { MemoryKeyValueStore } from "../src/storage";
import { readJsonWithLimit, safeEqual, verifyWebhookSecret } from "../src/webhook";

const jsonRequest = (body: string) => new Request("https://example.com/tg/webhook", { method: "POST", body });

describe("safeEqual / verifyWebhookSecret", () => {
  it("compares equal strings in constant-ish time", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });

  it("closes the webhook when no secret is configured", () => {
    expect(verifyWebhookSecret("anything", undefined)).toBe(false);
    expect(verifyWebhookSecret("anything", "")).toBe(false);
  });

  it("accepts the exact echo and rejects everything else", () => {
    expect(verifyWebhookSecret("s3cret", "s3cret")).toBe(true);
    expect(verifyWebhookSecret("wrong", "s3cret")).toBe(false);
    expect(verifyWebhookSecret(null, "s3cret")).toBe(false);
    expect(verifyWebhookSecret(undefined, "s3cret")).toBe(false);
  });
});

describe("readJsonWithLimit", () => {
  it("parses a JSON body", async () => {
    const update = await readJsonWithLimit<{ update_id: number }>(jsonRequest(JSON.stringify({ update_id: 5 })), 1_000_000);
    expect(update).toEqual({ update_id: 5 });
  });

  it("returns null on invalid JSON", async () => {
    expect(await readJsonWithLimit(jsonRequest("not json"), 1_000_000)).toBeNull();
  });

  it("returns null when content-length is over the cap", async () => {
    expect(await readJsonWithLimit(jsonRequest(JSON.stringify({ a: 1 })), 5)).toBeNull();
  });
});

describe("SeenUpdates", () => {
  it("claims an update id once", async () => {
    const seen = new SeenUpdates(new MemoryKeyValueStore());
    expect(await seen.claim(1)).toBe(true);
    expect(await seen.claim(1)).toBe(false);
    expect(await seen.claim(2)).toBe(true);
  });

  it("lets updates through when the store fails (better a double reply than a silent bot)", async () => {
    const broken = {
      get: () => Promise.reject(new Error("store down")),
      put: () => Promise.reject(new Error("store down")),
      delete: () => Promise.reject(new Error("store down")),
    };
    const seen = new SeenUpdates(broken);
    expect(await seen.claim(9)).toBe(true);
  });
});
