import { afterEach, describe, expect, it, vi } from "vitest";
import { BotApi, TelegramError } from "../src/api";
import { stubTelegramFetch } from "./helpers";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("TelegramError", () => {
  it("exposes forbidden for 403", () => {
    const e = new TelegramError("sendMessage", 403, "bot was blocked by the user");
    expect(e.forbidden).toBe(true);
    expect(e.notModified).toBe(false);
    expect(e.message).toBe("sendMessage: 403 bot was blocked by the user");
  });

  it("exposes notModified for 400 edits that change nothing", () => {
    expect(new TelegramError("editMessageText", 400, "Bad Request: message is not modified").notModified).toBe(true);
    expect(new TelegramError("editMessageText", 400, "Bad Request: chat not found").notModified).toBe(false);
  });
});

describe("BotApi.call", () => {
  it("POSTs JSON to the method URL and returns the result", async () => {
    const { calls } = stubTelegramFetch((method) =>
      method === "getMe" ? { result: { id: 1, is_bot: true, first_name: "TestBot", username: "test_bot" } } : undefined,
    );
    const api = new BotApi("SECRET");
    const me = await api.getMe();
    expect(me.username).toBe("test_bot");
    expect(calls).toEqual([{ method: "getMe", params: {} }]);
  });

  it("sends params as the JSON body", async () => {
    const { calls } = stubTelegramFetch();
    const api = new BotApi("SECRET");
    await api.sendMessage({ chat_id: 42, text: "hi", parse_mode: "HTML" });
    expect(calls[0]).toEqual({ method: "sendMessage", params: { chat_id: 42, text: "hi", parse_mode: "HTML" } });
  });

  it("throws TelegramError with the code and description", async () => {
    stubTelegramFetch((method) =>
      method === "sendMessage"
        ? { ok: false, error_code: 403, description: "Forbidden: bot was blocked by the user" }
        : undefined,
    );
    const err = await new BotApi("SECRET").sendMessage({ chat_id: 1, text: "x" }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(TelegramError);
    expect((err as TelegramError).code).toBe(403);
    expect((err as TelegramError).forbidden).toBe(true);
  });

  it("carries retry_after from flood control", async () => {
    stubTelegramFetch(() => ({ ok: false, error_code: 429, description: "Too Many Requests: retry after 3", parameters: { retry_after: 3 } }));
    const err = await new BotApi("SECRET").getMe().catch((e: unknown) => e);
    expect((err as TelegramError).retryAfter).toBe(3);
  });

  it("falls back to the HTTP status when the body is not Bot API JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("<html>bad gateway</html>", { status: 502 })),
    );
    const err = await new BotApi("SECRET").getMe().catch((e: unknown) => e);
    expect((err as TelegramError).code).toBe(502);
    expect((err as TelegramError).message).toContain("HTTP 502");
  });
});

describe("BotApi.downloadFile", () => {
  it("returns the bytes on success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(new Uint8Array([1, 2, 3]).buffer, { status: 200 })),
    );
    const bytes = await new BotApi("SECRET").downloadFile("voice/file_10.ogg");
    expect(bytes.byteLength).toBe(3);
  });

  it("throws on a failed download", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("nope", { status: 404 })),
    );
    await expect(new BotApi("SECRET").downloadFile("missing")).rejects.toMatchObject({ method: "downloadFile", code: 404 });
  });
});

describe("BotApi.sendVoiceBytes", () => {
  it("uploads ogg bytes as multipart form data", async () => {
    const { calls } = stubTelegramFetch((method) => (method === "sendVoice" ? { result: { message_id: 5 } } : undefined));
    const sent = await new BotApi("SECRET").sendVoiceBytes(42, new Uint8Array([9]).buffer, "here you go", 3);
    expect(sent.message_id).toBe(5);
    expect(calls[0]?.method).toBe("sendVoice");
    const init = (fetch as ReturnType<typeof vi.fn>).mock.calls[0]?.[1] as RequestInit;
    const form = init.body as FormData;
    expect(form).toBeInstanceOf(FormData);
    expect(form.get("chat_id")).toBe("42");
    expect(form.get("caption")).toBe("here you go");
    expect(form.get("reply_to_message_id")).toBe("3");
  });
});
