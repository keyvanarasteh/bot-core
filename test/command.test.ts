import { describe, expect, it } from "vitest";
import { parseCommand } from "../src/command";

describe("parseCommand", () => {
  it("parses a bare command", () => {
    expect(parseCommand("/start")).toEqual({ name: "start", mention: null, args: "", rawArgs: "" });
  });

  it("parses args and rawArgs", () => {
    expect(parseCommand("/remind 10m tea")).toEqual({ name: "remind", mention: null, args: "10m tea", rawArgs: "10m tea" });
  });

  it("lowercases the name and captures the @mention", () => {
    expect(parseCommand("/Remind@MyBot 5m", "mybot")).toEqual({
      name: "remind",
      mention: "MyBot",
      args: "5m",
      rawArgs: "5m",
    });
  });

  it("returns null for a command aimed at another bot", () => {
    expect(parseCommand("/start@OtherBot", "mybot")).toBeNull();
  });

  it("keeps a foreign mention when no bot username is configured", () => {
    const cmd = parseCommand("/start@OtherBot");
    expect(cmd?.name).toBe("start");
    expect(cmd?.mention).toBe("OtherBot");
  });

  it("is case-insensitive about the mention match", () => {
    expect(parseCommand("/start@MYBOT", "mybot")?.name).toBe("start");
  });

  it("accepts names up to 32 chars of a-z 0-9 _", () => {
    expect(parseCommand("/a_b_C123")?.name).toBe("a_b_c123");
  });

  it("rejects non-commands and bad names", () => {
    expect(parseCommand("not a command")).toBeNull();
    expect(parseCommand("hello /start")).toBeNull();
    expect(parseCommand("/bad-name")).toBeNull();
    expect(parseCommand("/")).toBeNull();
  });

  it("trims surrounding whitespace", () => {
    expect(parseCommand("  /start  ")?.name).toBe("start");
  });
});
