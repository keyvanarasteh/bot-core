import { afterEach, describe, expect, it, vi } from "vitest";
import { buildContext } from "../src/context";
import { handleMessage } from "../src/dispatcher";
import { Locales } from "../src/i18n";
import {
  blockCheckMiddleware, i18nMiddleware, list, loggingMiddleware, rateLimitMiddleware, trackUserMiddleware,
  whitelistFromEnv, whitelistMiddleware,
} from "../src/middleware";
import { Registry } from "../src/registry";
import { MemoryUserStore } from "../src/users";
import { makeCore, msg, sentTexts, stubTelegramFetch, TEST_USER, type CoreOverrides } from "./helpers";

function setup(overrides: CoreOverrides = {}) {
  const { calls } = stubTelegramFetch();
  return { calls, core: makeCore(overrides), reg: new Registry() };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("list", () => {
  it("splits on commas and whitespace", () => {
    expect(list("a, b c,,d ")).toEqual(["a", "b", "c", "d"]);
    expect(list(undefined)).toEqual([]);
    expect(list("  ")).toEqual([]);
  });
});

describe("trackUserMiddleware", () => {
  it("upserts the sender and keeps the row on the context", async () => {
    const { core, reg } = setup();
    reg.use(trackUserMiddleware).onCommand("whoami", (c) => {
      expect(c.user?.id).toBe(7);
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/whoami"), core);
    expect((core.users as MemoryUserStore).rows.has(7)).toBe(true);
    expect((core.users as MemoryUserStore).rows.get(7)?.firstName).toBe("Ada");
  });

  it("skips bots and survives a failing store", async () => {
    const { core, reg } = setup({
      users: {
        upsert: () => Promise.reject(new Error("db down")),
      },
    });
    reg.use(trackUserMiddleware).onCommand("x", () => Promise.resolve());
    await handleMessage(reg, msg("/x", { from: { id: 9, is_bot: true, first_name: "Bot" } }), core);
    await expect(handleMessage(reg, msg("/x"), core)).resolves.toBeUndefined();
  });
});

describe("blockCheckMiddleware", () => {
  it("silently ignores banned users", async () => {
    const { calls, core, reg } = setup();
    const store = core.users! as MemoryUserStore;
    const row = await store.upsert(TEST_USER);
    row.banned = true;

    let ran = false;
    reg.use(trackUserMiddleware).use(blockCheckMiddleware).onCommand("x", () => {
      ran = true;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/x"), core);
    expect(ran).toBe(false);
    expect(sentTexts(calls)).toEqual([]);
  });
});

describe("i18nMiddleware", () => {
  it("prefers the user's chosen locale over Telegram's language", async () => {
    const { core, reg } = setup();
    const locales = new Locales("en").define("en", { hi: "Hello" }).define("tr", { hi: "Merhaba" });
    let said = "";
    reg.use(trackUserMiddleware).use(i18nMiddleware(locales)).onCommand("hi", (c) => {
      said = c.t("hi");
      return Promise.resolve();
    });

    await handleMessage(reg, msg("/hi", { from: { id: 7, is_bot: false, first_name: "A", language_code: "tr" } }), core);
    expect(said).toBe("Merhaba");

    ((core.users as MemoryUserStore).rows.get(7) as { locale: string | null }).locale = "en";
    await handleMessage(reg, msg("/hi", { from: { id: 7, is_bot: false, first_name: "A", language_code: "tr" } }), core);
    expect(said).toBe("Hello");
  });
});

describe("rateLimitMiddleware", () => {
  it("replies slow_down once per window, then goes silent", async () => {
    const { calls, core, reg } = setup();
    reg
      .use(i18nMiddleware(new Locales("en")))
      .use(rateLimitMiddleware({ limit: 2, windowSec: 60 }))
      .onCommand("x", () => Promise.resolve());

    await handleMessage(reg, msg("/x"), core); // 1: ok
    await handleMessage(reg, msg("/x"), core); // 2: ok
    await handleMessage(reg, msg("/x"), core); // 3: over → slow_down
    await handleMessage(reg, msg("/x"), core); // 4: over → silence

    expect(sentTexts(calls)).toEqual(["slow_down"]);
  });

  it("passes everything through without a limiter on the core", async () => {
    const { calls, core, reg } = setup({ limiter: undefined });
    reg.use(rateLimitMiddleware({ limit: 0, windowSec: 60 })).onCommand("x", (c) => c.reply("ok"));
    await handleMessage(reg, msg("/x"), core);
    expect(sentTexts(calls)).toEqual(["ok"]);
  });
});

describe("whitelistMiddleware", () => {
  it("lets listed users through and silently ignores the rest", async () => {
    const { calls, core, reg } = setup();
    let ran = 0;
    reg.use(whitelistMiddleware([7, "8"])).onCommand("x", () => {
      ran += 1;
      return Promise.resolve();
    });

    await handleMessage(reg, msg("/x"), core);
    await handleMessage(reg, msg("/x", { from: { id: 8, is_bot: false, first_name: "B" } }), core);
    await handleMessage(reg, msg("/x", { from: { id: 99, is_bot: false, first_name: "C" } }), core);
    expect(ran).toBe(2);
    expect(sentTexts(calls)).toEqual([]);
  });

  it("whitelistFromEnv parses an env-style list", async () => {
    const { core, reg } = setup();
    let ran = 0;
    reg.use(whitelistFromEnv("7, 8,9")).onCommand("x", () => {
      ran += 1;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/x", { from: { id: 8, is_bot: false, first_name: "B" } }), core);
    await handleMessage(reg, msg("/x", { from: { id: 4, is_bot: false, first_name: "D" } }), core);
    expect(ran).toBe(1);
  });
});

describe("loggingMiddleware", () => {
  it("calls next and does not throw", async () => {
    const { core, reg } = setup();
    let ran = false;
    reg.use(loggingMiddleware).onCommand("x", () => {
      ran = true;
      return Promise.resolve();
    });
    await handleMessage(reg, msg("/x"), core);
    expect(ran).toBe(true);
  });
});
