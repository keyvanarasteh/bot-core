import { describe, expect, it } from "vitest";
import { Registry } from "../src/registry";

describe("Registry", () => {
  it("looks commands up case-insensitively", () => {
    const reg = new Registry().onCommand("Start", async () => undefined);
    expect(reg.getCommand("start")).toBeDefined();
    expect(reg.getCommand("START")).toBeDefined();
    expect(reg.getCommand("stop")).toBeUndefined();
    expect(reg.commandNames()).toEqual(["start"]);
  });

  it("matches exact callback data", () => {
    const reg = new Registry().onCallback("do:thing", async () => undefined);
    expect(reg.getCallback("do:thing")).toBeDefined();
    expect(reg.getCallback("do:other")).toBeUndefined();
  });

  it("prefers the longest callback prefix and slices the rest", () => {
    const shortHandler = async () => undefined;
    const specHandler = async () => undefined;
    const short = new Registry().onCallbackPrefix("page:", shortHandler);
    expect(short.findCallbackPrefix("page:3")).toEqual({ handler: shortHandler, rest: "3" });
    expect(short.findCallbackPrefix("other:1")).toBeNull();

    const long = new Registry().onCallbackPrefix("page:", shortHandler).onCallbackPrefix("page:spec", specHandler);
    const hit = long.findCallbackPrefix("page:spec:2");
    expect(hit?.rest).toBe(":2");
    expect(hit?.handler).toBe(specHandler);
  });

  it("supports string, regex and function text matchers", () => {
    const reg = new Registry()
      .onText("yes", async () => undefined)
      .onText(/^price (\w+)$/, async () => undefined)
      .onText((t) => t.includes("help"), async () => undefined);

    expect(reg.findText("yes")?.params).toBeNull();
    expect(reg.findText("price tea")?.params).toEqual(["tea"]);
    expect(reg.findText("price")).toBeNull();
    expect(reg.findText("please help me")?.handler).toBe(reg.findText("help me please")?.handler);
    expect(reg.findText("nothing")).toBeNull();
  });

  it("registers update types through the aliases and reports them", () => {
    const reg = new Registry()
      .onMyChatMember(async () => undefined)
      .onInlineQuery(async () => undefined)
      .onUpdate("chat_join_request", async () => undefined);
    expect(reg.updateTypes()).toEqual(["my_chat_member", "inline_query", "chat_join_request"]); // insertion order
  });

  it("holds one fallback, one voice handler and conversations", () => {
    const fallback = async () => undefined;
    const voice = async () => undefined;
    const conv = async () => undefined;
    const reg = new Registry().setFallback(fallback).onVoice(voice).onConversation("signup", conv);
    expect(reg.getFallback()).toBe(fallback);
    expect(reg.getVoice()).toBe(voice);
    expect(reg.getConversation("signup")).toBe(conv);
    expect(reg.getConversation("other")).toBeUndefined();
  });

  it("chains use() in order", () => {
    const reg = new Registry();
    const a = async () => undefined;
    const b = async () => undefined;
    expect(reg.use(a).use(b).middlewares).toEqual([a, b]);
  });
});
