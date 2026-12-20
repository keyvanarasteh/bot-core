import { describe, expect, it } from "vitest";
import { formatLocalClock, formatOffset, isLocalTime, localHour, nowUtc, parseOffset, utcToLocalDate } from "../src/time";

describe("parseOffset", () => {
  it("parses hour, negative, and minute offsets", () => {
    expect(parseOffset("+3")).toBe(180);
    expect(parseOffset("-5")).toBe(-300);
    expect(parseOffset("+05:30")).toBe(330);
    expect(parseOffset("UTC+3")).toBe(180);
    expect(parseOffset("utc-2")).toBe(-120);
    expect(parseOffset("-11:00")).toBe(-660);
  });
  it("rejects junk and out-of-range offsets", () => {
    expect(parseOffset("bogus")).toBeNull();
    expect(parseOffset("+15")).toBeNull();
    expect(parseOffset("-12:01")).toBeNull();
    expect(parseOffset("")).toBeNull();
  });
});

describe("formatOffset / clock", () => {
  it("formats offsets", () => {
    expect(formatOffset(0)).toBe("UTC");
    expect(formatOffset(180)).toBe("UTC+3");
    expect(formatOffset(330)).toBe("UTC+5:30");
    expect(formatOffset(-300)).toBe("UTC-5");
  });

  it("formats a local clock from unix seconds", () => {
    // unix 0 is 01.01 00:00 UTC; +180 minutes is 03:00
    expect(formatLocalClock(0, 180)).toBe("01.01 03:00 (UTC+3)");
    expect(utcToLocalDate(0, 180).getUTCHours()).toBe(3);
    expect(localHour(0, 180)).toBe(3);
  });

  it("checks a local hour:minute", () => {
    expect(isLocalTime(0, 0, 0, 0)).toBe(true);
    expect(isLocalTime(0, 180, 3, 0)).toBe(true);
    expect(isLocalTime(0, 180, 2, 59)).toBe(false);
  });
});

describe("nowUtc", () => {
  it("is unix seconds", () => {
    const before = Math.floor(Date.now() / 1000);
    const now = nowUtc();
    const after = Math.floor(Date.now() / 1000);
    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(after);
  });
});
