import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryKeyValueStore } from "../src/storage";
import { MemoryLockStore, KvLockStore, acquireLock, releaseLock } from "../src/locks";
import { createCallbackToken, verifyCallbackToken } from "../src/callback-token";
import { markdownToSafeText } from "../src/format";
import { inWords, parseRemind } from "../src/time";
import { redactBotToken } from "../src/logger";
import { verifyHubSignature } from "../src/webhook";
import { botIdFromToken, withFloodRetry, TelegramError } from "../src/api";

describe("botIdFromToken", () => {
  it("reads the numeric id before the colon", () => {
    expect(botIdFromToken("123456:AAElaborateSecret_literal")).toBe(123456);
    expect(botIdFromToken("nonsense")).toBeNull();
    expect(botIdFromToken("0:secret")).toBeNull();
  });
});

describe("withFloodRetry", () => {
  it("retries once after a short retry_after", async () => {
    const waits: number[] = [];
    let calls = 0;
    const result = await withFloodRetry(
      async () => {
        calls++;
        if (calls === 1) throw new TelegramError("sendMessage", 429, "Too Many Requests: retry after 5", 5);
        return "ok";
      },
      {
        sleep: async (ms) => {
          waits.push(ms);
        },
      },
    );
    expect(result).toBe("ok");
    expect(calls).toBe(2);
    expect(waits).toEqual([6000]); // retry_after + 1
  });

  it("rethrows long retry_after without retrying", async () => {
    const op = () => {
      calls++;
      return Promise.reject(new TelegramError("sendMessage", 429, "retry after 120", 120));
    };
    let calls = 0;
    await expect(withFloodRetry(op, { sleep: async () => {} })).rejects.toThrow(TelegramError);
    expect(calls).toBe(1);
  });

  it("rethrows non-flood errors", async () => {
    let calls = 0;
    const op = () => {
      calls++;
      return Promise.reject(new Error("boom"));
    };
    await expect(withFloodRetry(op)).rejects.toThrow("boom");
    expect(calls).toBe(1);
  });
});

describe("redactBotToken", () => {
  it("removes the exact token and any Telegram-shaped literal", () => {
    const token = "123456:AAElaborateSecret_literal";
    const out = redactBotToken(`failed for https://api.telegram.org/bot${token}/sendMessage`, token);
    expect(out).not.toContain(token);
    expect(out).toContain("[redacted]");
    expect(redactBotToken("leak 987654321:AAAAAAAAAAtokenliteral123 in logs")).toBe("leak [redacted] in logs");
    expect(redactBotToken("nothing to see")).toBe("nothing to see");
  });
});

describe("markdownToSafeText", () => {
  it("downgrades links, headings and bold", () => {
    expect(markdownToSafeText("[label](https://x.test/a)")).toBe("label (https://x.test/a)");
    expect(markdownToSafeText("## Heading")).toBe("Heading");
    expect(markdownToSafeText("**bold**")).toBe("*bold*");
    expect(markdownToSafeText("# Title\n\n[Docs](https://d.test) and **strong**")).toBe(
      "Title\n\nDocs (https://d.test) and *strong*",
    );
  });
});

describe("verifyHubSignature", () => {
  it("accepts a valid sha256= HMAC and rejects tampering", async () => {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("whsec"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode('{"a":1}'));
    const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");

    await expect(verifyHubSignature('{"a":1}', `sha256=${hex}`, "whsec")).resolves.toBe(true);
    await expect(verifyHubSignature('{"a":2}', `sha256=${hex}`, "whsec")).resolves.toBe(false);
    await expect(verifyHubSignature('{"a":1}', `sha256=${"0".repeat(64)}`, "whsec")).resolves.toBe(false);
    await expect(verifyHubSignature('{"a":1}', hex, "whsec")).resolves.toBe(false); // prefix required
  });
});

describe("parseRemind / inWords", () => {
  it("parses duration + text", () => {
    expect(parseRemind("10m tea")).toEqual({ seconds: 600, text: "tea" });
    expect(parseRemind("90s stretch")).toEqual({ seconds: 90, text: "stretch" });
    expect(parseRemind("2d report")).toEqual({ seconds: 172_800, text: "report" });
  });
  it("rejects too short, too long and garbage", () => {
    expect(parseRemind("5s tea")).toBeNull();
    expect(parseRemind("999999d nope")).toBeNull();
    expect(parseRemind("tea")).toBeNull();
    expect(parseRemind("10m")).toBeNull();
  });
  it("inWords is localized", () => {
    expect(inWords("en", 600)).toBe("in 10 minutes");
    expect(inWords("tr", 600)).toBe("10 dakika sonra");
    expect(inWords("en", 3600)).toBe("in 1 hour");
    expect(inWords("tr", 172_800)).toBe("2 gün sonra");
  });
});

describe("locks", () => {
  it("memory store: mutual exclusion, TTL expiry and release", async () => {
    const store = new MemoryLockStore();
    expect(await acquireLock(store, "job", 30, 1000)).toBe(true);
    expect(await acquireLock(store, "job", 30, 1001)).toBe(false);
    expect(await acquireLock(store, "job", 30, 1030)).toBe(true); // expired
    await releaseLock(store, "job");
    expect(await acquireLock(store, "job", 30, 1031)).toBe(true);
  });

  it("kv store: get/put over a KeyValueStore with TTL", async () => {
    const kv = new MemoryKeyValueStore();
    const store = new KvLockStore(kv);
    expect(await acquireLock(store, "batch", 60, 500)).toBe(true);
    expect(await acquireLock(store, "batch", 60, 550)).toBe(false);
    await releaseLock(store, "batch");
    expect(await kv.get("lock:batch")).toBeNull();
    expect(await acquireLock(store, "batch", 60, 560)).toBe(true);
  });
});

describe("callback tokens", () => {
  it("round-trips once, then refuses reuse", async () => {
    const kv = new MemoryKeyValueStore();
    const token = await createCallbackToken(kv, "sec", "approve:42", { ttlSec: 60, nowSec: 1000 });
    expect(token).toContain(".");
    await expect(verifyCallbackToken(kv, "sec", token, { nowSec: 1050 })).resolves.toBe("approve:42");
    await expect(verifyCallbackToken(kv, "sec", token, { nowSec: 1051 })).resolves.toBeNull();
  });

  it("rejects expired tokens without consuming anything else", async () => {
    const kv = new MemoryKeyValueStore();
    const token = await createCallbackToken(kv, "sec", "x", { ttlSec: 60, nowSec: 1000 });
    await expect(verifyCallbackToken(kv, "sec", token, { nowSec: 1061 })).resolves.toBeNull();
  });

  it("rejects a wrong secret or a tampered payload", async () => {
    const kv = new MemoryKeyValueStore();
    const token = await createCallbackToken(kv, "sec", "x", { nowSec: 1000 });
    await expect(verifyCallbackToken(kv, "other", token)).resolves.toBeNull();
    const [body] = token.split(".");
    await expect(verifyCallbackToken(kv, "sec", `${body}.AAAA`)).resolves.toBeNull();
    await expect(verifyCallbackToken(kv, "sec", "nonsense")).resolves.toBeNull();
  });
});
