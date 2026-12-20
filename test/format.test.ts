import { describe, expect, it } from "vitest";
import { chunkText, displayName, escapeHtml, escapeMarkdown, userMention } from "../src/format";
import { TEST_USER } from "./helpers";

describe("escapeHtml", () => {
  it("escapes the HTML-sensitive characters", () => {
    expect(escapeHtml('a<b>"c"&d')).toBe("a&lt;b&gt;&quot;c&quot;&amp;d");
  });
  it("stringifies its input", () => {
    expect(escapeHtml(5 > 3)).toBe("true");
    expect(escapeHtml(undefined)).toBe("");
  });
});

describe("escapeMarkdown", () => {
  it("backslashes every reserved character", () => {
    expect(escapeMarkdown("a*b_ [c](d)")).toBe("a\\*b\\_ \\[c\\]\\(d\\)");
  });
});

describe("displayName", () => {
  it("joins first and last name", () => {
    expect(displayName({ first_name: "Ada", last_name: "Lovelace" })).toBe("Ada Lovelace");
  });
  it("falls back to the username, then the given fallback", () => {
    expect(displayName({ first_name: "", username: "ada" })).toBe("ada");
    expect(displayName(null, "there")).toBe("there");
    expect(displayName({ first_name: "", username: undefined }, "?")).toBe("?");
  });
});

describe("userMention", () => {
  it("links by id with an escaped name", () => {
    expect(userMention(TEST_USER)).toBe('<a href="tg://user?id=7">Ada</a>');
  });
});

describe("chunkText", () => {
  it("keeps short text as one chunk", () => {
    expect(chunkText("short")).toEqual(["short"]);
  });

  it("splits at newlines first, then spaces, then hard", () => {
    const text = `${"a".repeat(3990)}\n${"b".repeat(5000)}`;
    const chunks = chunkText(text);
    expect(chunks.length).toBe(3);
    for (const c of chunks) expect(c.length).toBeLessThanOrEqual(4000);
    expect(chunks[0]).toBe("a".repeat(3990));
    expect(chunks[1]).toBe("b".repeat(4000));
    expect(chunks[2]).toBe("b".repeat(1000));
  });
});
