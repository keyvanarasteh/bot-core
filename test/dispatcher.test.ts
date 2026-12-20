import { afterEach, describe, expect, it, vi } from "vitest";
import { TelegramError } from "../src/api";
import { clearConversation, setConversation } from "../src/conversation";
import { buildContext, type BotCore } from "../src/context";
import { UserError } from "../src/errors";
import { allowedUpdates, dispatchUpdate, handleCallbackQuery, handleMessage, handleInlineQuery, handlePreCheckout, runMiddleware } from "../src/dispatcher";
import { i18nMiddleware, trackUserMiddleware } from "../src/middleware";
import { Locales } from "../src/i18n";
import { Registry } from "../src/registry";
import { sessionKey } from "../src/session";
import { MemoryUserStore } from "../src/users";
import type { CallbackQuery, InlineQueryResultArticle, PreCheckoutQuery, Update } from "../src/types";
import { makeCore, msg, sentTexts, stubTelegramFetch, type CoreOverrides } from "./helpers";

function setup(overrides: CoreOverrides = {}) {
  const { calls } = stubTelegramFetch();
  const core = makeCore(overrides);
  return { calls, core, reg: new Registry() };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("runMiddleware", () => {
  it("returns true when every middleware called next()", async () => {
    const reg = new Registry().use(async (_c, next) => { await next(); });
    const c = await buildContext("message", msg("hi"), makeCore());
    expect(await runMiddleware(reg, c)).toBe(true);
  });

  it("returns false when a middleware sets responded and stops", async () => {
    const reg = new Registry().use(async (c) => { c.responded = true; });
    const c = await buildContext("message", msg("hi"), makeCore());
    expect(await runMiddleware(reg, c)).toBe(false);
  });

  it("stops when a middleware forgets next()", async () => {
    const reg = new Registry().use(async () => undefined);
    const c = await buildContext("message", msg("hi"), makeCore());
    expect(await runMiddleware(reg, c)).toBe(false);
  });
});

describe("handleMessage", () => {
  it("runs a command and replies", async () => {
    const { calls, core, reg } = setup();
    reg.onCommand("ping", (c) => c.reply("pong"));
    await handleMessage(reg, msg("/ping"), core);
    expect(sentTexts(calls)).toEqual(["pong"]);
  });

  it("passes parsed args to the handler", async () => {
    const { core, reg } = setup();
    const seen: string[] = [];
    reg.onCommand("remind", (_c, cmd) => {
      seen.push(cmd.name, cmd.args);
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/remind 10m tea"), core);
    expect(seen).toEqual(["remind", "10m tea"]);
  });

  it("ignores commands aimed at another bot", async () => {
    const { core, reg } = setup({ botUsername: "my_bot" });
    let ran = false;
    reg.onCommand("start", () => {
      ran = true;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/start@OtherBot"), core);
    expect(ran).toBe(false);
  });

  it("stops when a middleware responds", async () => {
    const { core, reg } = setup();
    let ran = false;
    reg.use(async (c) => { c.responded = true; }).onCommand("ping", () => {
      ran = true;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/ping"), core);
    expect(ran).toBe(false);
  });

  it("runs commands before the conversation so /cancel works mid-flow", async () => {
    const { calls, core, reg } = setup();
    const ran: string[] = [];
    reg
      .onCommand("signup", async (c) => {
        ran.push("start");
        await setConversation(c, "signup");
      })
      .onConversation("signup", async (c, conv) => {
        ran.push(`conv:${c.text}:${String(conv.step ?? "")}`);
        await clearConversation(c);
      })
      .onCommand("cancel", async (c) => {
        ran.push("cancel");
        await clearConversation(c);
      });

    await handleMessage(reg, msg("/signup"), core);
    await handleMessage(reg, msg("Ada Lovelace"), core);
    await handleMessage(reg, msg("/signup"), core); // restart the flow
    await handleMessage(reg, msg("/cancel"), core); // command beats the conversation

    expect(ran).toEqual(["start", "conv:Ada Lovelace:", "start", "cancel"]);
    expect(await core.sessions.get(sessionKey(100, 7))).toEqual({});
    expect(sentTexts(calls)).toEqual([]);
  });

  it("clears a stale conversation whose handler is gone", async () => {
    const { core, reg } = setup();
    await core.sessions.set(sessionKey(100, 7), { conv: { name: "ghost" } });
    await handleMessage(reg, msg("hello"), core);
    expect(await core.sessions.get(sessionKey(100, 7))).toEqual({});
  });

  it("routes text-only voice messages to the voice handler", async () => {
    const { core, reg } = setup();
    let got = false;
    reg.onVoice(() => {
      got = true;
      return Promise.resolve();
    });
    await handleMessage(
      reg,
      msg("", { text: undefined, voice: { file_id: "f", file_unique_id: "u", duration: 2 } }),
      core,
    );
    expect(got).toBe(true);
  });

  it("routes unmatched text to the fallback", async () => {
    const { core, reg } = setup();
    let got: string | null = null;
    reg.setFallback((_c, a) => {
      got = a.text;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("mystery"), core);
    expect(got).toBe("mystery");
  });

  it("replies a UserError's message as is", async () => {
    const { calls, core, reg } = setup();
    reg.onCommand("boom", () => Promise.reject(new UserError("Give me a number.")));
    await handleMessage(reg, msg("/boom"), core);
    expect(sentTexts(calls)).toEqual(["Give me a number."]);
  });

  it("warns instead of replying on a 400/403 from Telegram", async () => {
    const { calls, core, reg } = setup();
    reg.onCommand("boom", () => Promise.reject(new TelegramError("sendMessage", 403, "bot was blocked")));
    await expect(handleMessage(reg, msg("/boom"), core)).resolves.toBeUndefined();
    expect(sentTexts(calls)).toEqual([]);
  });

  it("replies error_generic on an unexpected error (i18n wired)", async () => {
    const { calls, core } = setup();
    const reg = new Registry()
      .use(i18nMiddleware(new Locales("en").define("en", { error_generic: "Something went wrong." })))
      .onCommand("boom", () => Promise.reject(new Error("boom")));
    await handleMessage(reg, msg("/boom"), core);
    expect(sentTexts(calls)).toEqual(["Something went wrong."]);
  });
});

describe("handleCallbackQuery", () => {
  const cbq = (data: string, message = msg("")): CallbackQuery => ({
    id: "cbq1",
    from: { id: 7, is_bot: false, first_name: "Ada" },
    message,
    data,
  });

  it("dispatches exact callback data and auto-answers", async () => {
    const { calls, core, reg } = setup();
    let rest = "unset";
    reg.onCallback("do:thing", (_c, a) => {
      rest = a.rest;
      return Promise.resolve();
    });
    await handleCallbackQuery(reg, cbq("do:thing"), core);
    expect(rest).toBe("");
    const answers = calls.filter((c) => c.method === "answerCallbackQuery");
    expect(answers).toHaveLength(1);
    expect((answers[0]?.params as { callback_query_id: string }).callback_query_id).toBe("cbq1");
  });

  it("dispatches the longest prefix with the rest", async () => {
    const { core, reg } = setup();
    let got: { data: string; rest: string } | null = null;
    reg.onCallbackPrefix("page:", (_c, a) => {
      got = a;
      return Promise.resolve();
    });
    await handleCallbackQuery(reg, cbq("page:3"), core);
    expect(got).toEqual({ data: "page:3", rest: "3" });
  });

  it("answers a manual answer() only once", async () => {
    const { calls, core, reg } = setup();
    reg.onCallback("x", (c) => c.answer("done"));
    await handleCallbackQuery(reg, cbq("x"), core);
    const answers = calls.filter((c) => c.method === "answerCallbackQuery");
    expect(answers).toHaveLength(1);
    expect((answers[0]?.params as { text?: string }).text).toBe("done");
  });

  it("still answers when the handler throws", async () => {
    const { calls, core, reg } = setup();
    reg.onCallback("x", () => Promise.reject(new Error("boom")));
    await expect(handleCallbackQuery(reg, cbq("x"), core)).resolves.toBeUndefined();
    expect(calls.filter((c) => c.method === "answerCallbackQuery")).toHaveLength(1);
    expect(sentTexts(calls)).toEqual(["error_generic"]); // default t() returns the key
  });
});

describe("handleInlineQuery", () => {
  const iq = { id: "iq1", from: { id: 7, is_bot: false, first_name: "Ada" }, query: "tea", offset: "" };

  it("answers with the handler's results", async () => {
    const { calls, core, reg } = setup();
    reg.onInlineQuery(async (c) => {
      await c.answerInline!(
        [{ type: "article", id: "1", title: "Tea", input_message_content: { message_text: "Tea" } }],
      );
    });
    await handleInlineQuery(reg, iq as never, core);
    const answers = calls.filter((c) => c.method === "answerInlineQuery");
    expect(answers).toHaveLength(1);
    expect((answers[0]?.params as { inline_query_id: string }).inline_query_id).toBe("iq1");
  });

  it("answers with no results when nobody answers", async () => {
    const { calls, core, reg } = setup();
    await handleInlineQuery(reg, iq as never, core);
    expect(calls.filter((c) => c.method === "answerInlineQuery")).toHaveLength(1);
  });

  it("answers at most once even when the handler answers twice", async () => {
    const { calls, core, reg } = setup();
    reg.onInlineQuery(async (c) => {
      await c.answerInline!([] as InlineQueryResultArticle[]);
      await c.answerInline!([] as InlineQueryResultArticle[]);
    });
    await handleInlineQuery(reg, iq as never, core);
    expect(calls.filter((c) => c.method === "answerInlineQuery")).toHaveLength(1);
  });
});

describe("handlePreCheckout", () => {
  const pcq: PreCheckoutQuery = {
    id: "pcq1",
    from: { id: 7, is_bot: false, first_name: "Ada" },
    currency: "USD",
    total_amount: 500,
    invoice_payload: "order-1",
  };

  it("approves when the handler approves", async () => {
    const { calls, core, reg } = setup();
    reg.onPreCheckoutQuery(async (c) => {
      await c.answerPreCheckout!(true);
    });
    await handlePreCheckout(reg, pcq, core);
    const answers = calls.filter((c) => c.method === "answerPreCheckoutQuery");
    expect((answers[0]?.params as { ok: boolean }).ok).toBe(true);
  });

  it("rejects anything unanswered (10 s deadline)", async () => {
    const { calls, core, reg } = setup();
    await handlePreCheckout(reg, pcq, core);
    const params = calls.filter((c) => c.method === "answerPreCheckoutQuery")[0]?.params as { ok: boolean; error_message?: string };
    expect(params.ok).toBe(false);
    expect(params.error_message).toContain("payment");
  });
});

describe("dispatchUpdate", () => {
  it("routes message, callback and other updates by shape", async () => {
    const { calls, core, reg } = setup();
    const ran: string[] = [];
    reg
      .onCommand("ping", (c) => {
        ran.push("cmd");
        return c.reply("pong");
      })
      .onCallback("x", () => {
        ran.push("cb");
        return Promise.resolve();
      })
      .onMyChatMember(() => {
        ran.push("my_chat_member");
        return Promise.resolve();
      });

    const message: Update = { update_id: 1, message: msg("/ping") };
    const callback: Update = { update_id: 2, callback_query: { id: "c1", from: { id: 7, is_bot: false, first_name: "A" }, data: "x" } };
    const membership: Update = {
      update_id: 3,
      my_chat_member: {
        chat: { id: -100, type: "group" },
        from: { id: 7, is_bot: false, first_name: "A" },
        date: 0,
        old_chat_member: { status: "member", user: { id: 1, is_bot: true, first_name: "B" } },
        new_chat_member: { status: "kicked", user: { id: 1, is_bot: true, first_name: "B" } },
      },
    };

    await dispatchUpdate(reg, message, core);
    await dispatchUpdate(reg, callback, core);
    await dispatchUpdate(reg, membership, core);
    await dispatchUpdate(reg, { update_id: 4 }, core); // nothing to do

    expect(ran).toEqual(["cmd", "cb", "my_chat_member"]);
    expect(sentTexts(calls)).toEqual(["pong"]);
  });

  it("lists the base types plus registrations for setWebhook", () => {
    const reg = new Registry().onMyChatMember(() => Promise.resolve()).onInlineQuery(() => Promise.resolve());
    expect(allowedUpdates(reg)).toEqual(["callback_query", "inline_query", "message", "my_chat_member"]);
    expect(allowedUpdates(new Registry())).toEqual(["callback_query", "message", "my_chat_member"]);
  });
});

describe("AppContext helpers", () => {
  it("replyChunked splits long text and puts the keyboard on the last piece", async () => {
    const { calls, core, reg } = setup();
    reg.onCommand("long", (c) =>
      c.replyChunked("x".repeat(9000), { reply_markup: { inline_keyboard: [[{ text: "next", callback_data: "n" }]] } }),
    );
    await handleMessage(reg, msg("/long"), core);
    const sends = calls.filter((c) => c.method === "sendMessage");
    expect(sends.length).toBe(3);
    expect((sends[0]?.params as { reply_markup?: unknown }).reply_markup).toBeUndefined();
    expect((sends[2]?.params as { reply_markup?: unknown }).reply_markup).toBeDefined();
  });

  it("edit() edits on callbacks and replies elsewhere", async () => {
    const { calls, core, reg } = setup();
    reg.onCallback("edit", (c) => c.edit("new text"));
    await handleCallbackQuery(reg, { id: "c1", from: { id: 7, is_bot: false, first_name: "A" }, message: msg("old"), data: "edit" } as never, core);
    expect(calls.some((c) => c.method === "editMessageText")).toBe(true);

    const { calls: calls2, core: core2, reg: reg2 } = setup();
    reg2.onCommand("edit", (c) => c.edit("new text"));
    await handleMessage(reg2, msg("/edit"), core2);
    expect(calls2.some((c) => c.method === "editMessageText")).toBe(false);
    expect(sentTexts(calls2)).toEqual(["new text"]);
  });

  it("onForbidden marks the user when a reply hits a 403", async () => {
    const waited: Promise<unknown>[] = [];
    stubTelegramFetch((method) =>
      method === "sendMessage" ? { ok: false, error_code: 403, description: "Forbidden: bot was blocked by the user" } : undefined,
    );
    const core = makeCore({ waitUntil: (p) => waited.push(p) });
    const reg = new Registry().use(trackUserMiddleware).onCommand("hi", (c) => c.reply("hello"));
    await handleMessage(reg, msg("/hi"), core);
    expect((core.users as MemoryUserStore).rows.get(7)?.blocked).toBe(true);
    expect(waited.length).toBe(1);
  });

  it("replies to the update's chat for message-like kinds", async () => {
    const { calls, core } = setup();
    const c = await buildContext("edited_message", { ...msg("x"), chat: { id: -100, type: "channel" } }, core);
    await c.reply("dm");
    expect((calls.filter((x) => x.method === "sendMessage")[0]?.params as { chat_id: number }).chat_id).toBe(-100);
  });
});
