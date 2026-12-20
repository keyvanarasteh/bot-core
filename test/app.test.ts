import { afterEach, describe, expect, it, vi } from "vitest";
import { BotApp } from "../src/app";
import { allowedUpdates, dispatchUpdate } from "../src/dispatcher";
import { MemoryRateLimiter } from "../src/ratelimit";
import { MemorySessionStore } from "../src/session";
import { MemoryUserStore } from "../src/users";
import type { Update } from "../src/types";
import { msg, sentTexts, stubTelegramFetch } from "./helpers";

afterEach(() => {
  vi.unstubAllGlobals();
});

function makeApp(rateLimit?: { limit: number; windowSec: number }) {
  const { calls } = stubTelegramFetch();
  const users = new MemoryUserStore();
  const app = new BotApp(
    { sessions: new MemorySessionStore(), limiter: new MemoryRateLimiter(), users, adminUserIds: [7] },
    { botUsername: "test_bot", rateLimit },
  );
  return { app, calls, users };
}

describe("BotApp", () => {
  it("installs the default middleware stack in order", () => {
    const { app } = makeApp();
    expect(app.registry.middlewares).toHaveLength(5); // logging, trackUser, blockCheck, i18n, rateLimit
  });

  it("wires services and options into the per-update core", () => {
    const { app } = makeApp();
    const core = app.coreFor(app.apiFor("TOKEN"), () => undefined);
    expect(core.botUsername).toBe("test_bot");
    expect(core.adminUserIds).toEqual([7]);
    expect(core.sessions).toBeDefined();
    expect(core.limiter).toBeDefined();
    expect(core.users).toBeDefined();
  });

  it("handles a command end to end through dispatchUpdate", async () => {
    const { app, calls } = makeApp();
    app.registry.onCommand("ping", (c) => c.reply("pong"));
    app.registry.onCommand("owner", async (c) => {
      await c.reply(c.core.adminUserIds?.map(String).includes("7") ? "you are the owner" : "who?");
    });
    const core = app.coreFor(app.apiFor("T"), (p) => {
      void p;
    });
    await dispatchUpdate(app.registry, { update_id: 1, message: msg("/ping") }, core);
    await dispatchUpdate(app.registry, { update_id: 2, message: msg("/owner") }, core);
    expect(sentTexts(calls)).toEqual(["pong", "you are the owner"]);
  });

  it("rate-limits through the full stack", async () => {
    const { app, calls, users } = makeApp({ limit: 1, windowSec: 60 });
    app.registry.onCommand("x", (c) => c.reply("ok"));
    const core = app.coreFor(app.apiFor("T"), () => undefined);
    await dispatchUpdate(app.registry, { update_id: 1, message: msg("/x") }, core);
    await dispatchUpdate(app.registry, { update_id: 2, message: msg("/x") }, core);
    expect(sentTexts(calls)).toEqual(["ok", "slow_down"]);
    expect(users.rows.has(7)).toBe(true); // trackUser ran before the limit hit
  });

  it("exposes the shared Locales for command menus and i18n", async () => {
    const { app, calls } = makeApp();
    app.locales.define("en", { welcome: "Welcome" }).define("tr", { welcome: "Hoş geldin" });
    app.registry.onCommand("start", (c) => c.reply(c.t("welcome")));
    const core = app.coreFor(app.apiFor("T"), () => undefined);
    await dispatchUpdate(
      app.registry,
      { update_id: 1, message: msg("/start", { from: { id: 7, is_bot: false, first_name: "A", language_code: "tr" } }) },
      core,
    );
    expect(sentTexts(calls)).toEqual(["Hoş geldin"]);
  });

  it("reports allowed updates for setWebhook", () => {
    const { app } = makeApp();
    app.registry.onInlineQuery(() => Promise.resolve());
    expect(allowedUpdates(app.registry)).toEqual(["callback_query", "inline_query", "message", "my_chat_member"]);
  });
});
