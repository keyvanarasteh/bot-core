import { describe, expect, it, vi } from "vitest";
import type { BotApi } from "../src/api";
import { UserError } from "../src/errors";
import { buildContext } from "../src/context";
import { allowedUpdates } from "../src/dispatcher";
import { Registry } from "../src/registry";
import { menuFor, setMyCommandsForLocales, setupWebhook, webhookInSync, type BotCommandSpec } from "../src/setup";
import { msg, stubTelegramFetch, type FakeApiResult } from "./helpers";

const recordBody = (calls: number): FormData => {
  const init = (fetch as ReturnType<typeof vi.fn>).mock.calls[calls]?.[1] as RequestInit;
  return init.body as FormData;
};

describe("sendPhoto / sendDocument", () => {
  it("sends a URL reference with caption and forum topic", async () => {
    stubTelegramFetch((method) => (method === "sendPhoto" ? ({ result: { message_id: 9 } } as FakeApiResult) : undefined));
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    await bot.sendPhoto(100, { url: "https://cdn.test/pic.png" }, { caption: "c", message_thread_id: 7 });

    const form = recordBody(0);
    expect(form.get("chat_id")).toBe("100");
    expect(form.get("caption")).toBe("c");
    expect(form.get("message_thread_id")).toBe("7");
    expect(form.get("photo")).toBe("https://cdn.test/pic.png");
  });

  it("uploads raw bytes as a Blob with mime + filename", async () => {
    stubTelegramFetch((method) => (method === "sendDocument" ? ({ result: { message_id: 10 } } as FakeApiResult) : undefined));
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    await bot.sendDocument(100, { bytes: new Uint8Array([1, 2, 3]), filename: "report.pdf", mime: "application/pdf" }, { caption: "doc" });

    const form = recordBody(0);
    const file = form.get("document") as File;
    expect(file.name).toBe("report.pdf");
    expect(file.type).toBe("application/pdf");
    expect(form.get("caption")).toBe("doc");
  });

  it("re-uses a file_id", async () => {
    stubTelegramFetch();
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    await bot.sendPhoto(1, { fileId: "AGAD-fileid" });
    expect(recordBody(0).get("photo")).toBe("AGAD-fileid");
  });

  it("guards caption length, byte size and mime allowlist (UserError, no fetch)", async () => {
    const { calls } = stubTelegramFetch();
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    await expect(bot.sendPhoto(1, { url: "x" }, { caption: "x".repeat(1025) })).rejects.toThrow(UserError);
    await expect(bot.sendPhoto(1, { bytes: new Uint8Array(10_000_001) })).rejects.toThrow(UserError);
    await expect(bot.sendDocument(1, { bytes: new Uint8Array(10), mime: "text/html" }, { allowedMimes: ["application/pdf"] })).rejects.toThrow(
      UserError,
    );
    expect(calls).toHaveLength(0);
  });
});

describe("setup helpers", () => {
  const specs: BotCommandSpec[] = [
    { command: "start", description: { en: "Start", tr: "Başla" } },
    { command: "remind", description: { en: "Remind me" } },
    { command: "broadcast", description: { en: "Admin only" }, admin: true },
  ];

  it("menuFor picks the locale, falls back, filters admins, truncates to 256", () => {
    expect(menuFor(specs, "tr")).toEqual([
      { command: "start", description: "Başla" },
      { command: "remind", description: "Remind me" },
    ]);
    expect(menuFor(specs, "de")).toEqual([
      { command: "start", description: "Start" },
      { command: "remind", description: "Remind me" },
    ]);
    const long: BotCommandSpec[] = [{ command: "x", description: { en: "y".repeat(300) } }];
    expect(menuFor(long, "en")[0]?.description).toHaveLength(256);
  });

  it("setMyCommandsForLocales calls setMyCommands per locale (fallback unprefixed)", async () => {
    const { calls } = stubTelegramFetch();
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    await setMyCommandsForLocales(bot as BotApi, specs, ["en", "tr", "xx"]);
    const menus = calls.filter((c) => c.method === "setMyCommands");
    expect(menus).toHaveLength(3);
    const params = menus.map((c) => c.params as { language_code?: string; commands: unknown[] });
    expect(params.find((p) => p.language_code === undefined)?.commands).toHaveLength(2);
    expect(params.find((p) => p.language_code === "tr")).toBeDefined();
    expect(params.find((p) => p.language_code === "xx")).toBeDefined();
  });

  it("webhookInSync compares url, secret and allowed updates", () => {
    expect(
      webhookInSync(
        { url: "https://x/hook", secret_token: "s", allowed_updates: ["message", "callback_query"], pending_update_count: 0 },
        { url: "https://x/hook", secret_token: "s", allowedUpdates: ["callback_query", "message"] },
      ),
    ).toBe(true);
    expect(webhookInSync({ url: "https://old/hook" }, { url: "https://x/hook" })).toBe(false);
    expect(webhookInSync({ url: "https://x/hook", pending_update_count: 3 }, {})).toBe(false);
    expect(webhookInSync({ url: "https://x/hook", allowed_updates: ["message"] }, { allowedUpdates: ["callback_query"] })).toBe(false);
  });

  it("setupWebhook drives setWebhook with the registry's allowed updates + menus", async () => {
    const { calls } = stubTelegramFetch();
    const { BotApi } = await import("../src/api");
    const bot = new BotApi("111:TESTTOKEN");
    const registry = new Registry().onCommand("ping", () => Promise.resolve());
    await setupWebhook(bot as BotApi, { url: "https://x/hook", secretToken: "s", registry, locales: ["en"] });

    const hook = calls.find((c) => c.method === "setWebhook")?.params as { url: string; secret_token: string; allowed_updates: string[] };
    expect(hook.url).toBe("https://x/hook");
    expect(hook.secret_token).toBe("s");
    expect(hook.allowed_updates).toEqual(allowedUpdates(registry));
    expect(calls.filter((c) => c.method === "setMyCommands")).toHaveLength(1);
  });
});

describe("forum-topic replies", () => {
  it("reply inherits message_thread_id from a forum message", async () => {
    const { calls } = stubTelegramFetch();
    const core = (await import("./helpers")).makeCore();
    const c = await buildContext("message", msg("hi", { is_topic_message: true, message_thread_id: 42 }), core);
    await c.reply("in topic");
    const params = calls.find((x) => x.method === "sendMessage")?.params as { message_thread_id?: number };
    expect(params.message_thread_id).toBe(42);
  });

  it("plain messages carry no message_thread_id", async () => {
    const { calls } = stubTelegramFetch();
    const core = (await import("./helpers")).makeCore();
    const c = await buildContext("message", msg("hi"), core);
    await c.reply("normal");
    const params = calls.find((x) => x.method === "sendMessage")?.params as { message_thread_id?: number };
    expect(params.message_thread_id).toBeUndefined();
  });
});
