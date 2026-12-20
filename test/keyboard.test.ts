import { describe, expect, it } from "vitest";
import { btn, forceReply, inlineKeyboard, removeKeyboard, replyKeyboard, urlBtn, webAppBtn } from "../src/keyboard";

describe("inlineKeyboard", () => {
  it("translates short specs to Telegram buttons", () => {
    expect(inlineKeyboard([[{ text: "A", data: "a" }]]).inline_keyboard).toEqual([[{ text: "A", callback_data: "a" }]]);
  });

  it("defaults callback data to the button text", () => {
    expect(btn("Yes")).toEqual({ text: "Yes", callback_data: "Yes" });
  });

  it("caps callback_data at Telegram's 64 bytes", () => {
    expect(() => inlineKeyboard([[{ text: "X", data: "x".repeat(65) }]])).toThrow(/over 64 bytes/);
    expect(inlineKeyboard([[{ text: "X", data: "x".repeat(64) }]]).inline_keyboard[0]?.[0]?.callback_data).toHaveLength(64);
  });

  it("passes ready Telegram-shaped buttons through untouched", () => {
    const shaped = urlBtn("Open", "https://example.com");
    expect(inlineKeyboard([[shaped]]).inline_keyboard).toEqual([[{ text: "Open", url: "https://example.com" }]]);
    expect(inlineKeyboard([[webAppBtn("App", "https://app.example.com")]]).inline_keyboard).toEqual([
      [{ text: "App", web_app: { url: "https://app.example.com" } }],
    ]);
  });

  it("keeps rows", () => {
    const kb = inlineKeyboard([
      [{ text: "1", data: "1" }],
      [{ text: "2", data: "2" }],
    ]);
    expect(kb.inline_keyboard).toHaveLength(2);
  });
});

describe("replyKeyboard", () => {
  it("builds rows of text buttons with resize by default", () => {
    const kb = replyKeyboard([["Yes", "No"]]);
    expect(kb.keyboard).toEqual([[{ text: "Yes" }, { text: "No" }]]);
    expect(kb.resize_keyboard).toBe(true);
    expect(kb.one_time_keyboard).toBe(false);
    expect(kb.is_persistent).toBe(false);
  });

  it("accepts options and object buttons", () => {
    const kb = replyKeyboard([[{ text: "Go" }]], { oneTime: true, persistent: true, placeholder: "type here" });
    expect(kb.one_time_keyboard).toBe(true);
    expect(kb.is_persistent).toBe(true);
    expect(kb.input_field_placeholder).toBe("type here");
  });
});

describe("removeKeyboard / forceReply", () => {
  it("builds the two simple markups", () => {
    expect(removeKeyboard()).toEqual({ remove_keyboard: true });
    expect(forceReply()).toEqual({ force_reply: true });
    expect(forceReply({ placeholder: "answer" })).toEqual({ force_reply: true, input_field_placeholder: "answer" });
  });
});
