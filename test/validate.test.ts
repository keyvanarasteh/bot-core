import { describe, expect, it } from "vitest";
import { UserError } from "../src/errors";
import { maxLength, requireChoice, requireEmail, requireInt, requireText, requireUrl } from "../src/validate";

const attempt = (fn: () => unknown): string | null => {
  try {
    fn();
    return null;
  } catch (e) {
    return e instanceof UserError ? e.userMessage : "not a UserError";
  }
};

describe("requireText", () => {
  it("trims and returns text", () => {
    expect(requireText("  hi  ")).toBe("hi");
  });
  it("throws on empty input", () => {
    expect(attempt(() => requireText("   "))).toBe("Please send text.");
    expect(attempt(() => requireText(null, "Send words."))).toBe("Send words.");
  });
});

describe("requireEmail", () => {
  it("accepts a normal email", () => {
    expect(requireEmail(" a@b.co ")).toBe("a@b.co");
  });
  it("rejects garbage and overlong addresses", () => {
    expect(attempt(() => requireEmail("nope"))).toMatch(/email/);
    expect(attempt(() => requireEmail(`${"a".repeat(255)}@b.co`))).toMatch(/email/);
  });
});

describe("requireInt", () => {
  it("parses integers within bounds", () => {
    expect(requireInt(" 42 ")).toBe(42);
    expect(requireInt("5", { min: 1, max: 10 })).toBe(5);
  });
  it("rejects non-integers and out-of-range values", () => {
    expect(attempt(() => requireInt("1.5", { name: "count" }))).toBe("Please send a whole number for count.");
    expect(attempt(() => requireInt("0", { min: 1 }))).toBe("Must be at least 1.");
    expect(attempt(() => requireInt("11", { max: 10 }))).toBe("Must be at most 10.");
  });
});

describe("requireUrl", () => {
  it("accepts http(s) URLs", () => {
    expect(requireUrl("https://example.com/x")).toContain("https://example.com/x");
  });
  it("rejects other schemes and junk", () => {
    expect(attempt(() => requireUrl("ftp://example.com"))).toMatch(/URL/);
    expect(attempt(() => requireUrl("not a url"))).toMatch(/URL/);
  });
});

describe("maxLength / requireChoice", () => {
  it("caps length", () => {
    expect(maxLength("abc", 3)).toBe("abc");
    expect(attempt(() => maxLength("abcd", 3))).toBe("Too long (max 3).");
    expect(attempt(() => maxLength("abcd", 3, "Too much."))).toBe("Too much.");
  });
  it("checks choices", () => {
    expect(requireChoice("red", ["red", "blue"] as const)).toBe("red");
    expect(attempt(() => requireChoice("green", ["red", "blue"] as const))).toMatch(/pick one/);
  });
});
