/** Bot API times and cron are UTC. These helpers keep local-time logic explicit; offsets are minutes east of UTC.
 * Ported verbatim from workers-lab `core/time.ts`.
 */

export const nowUtc = () => Math.floor(Date.now() / 1000);

/** Unix seconds — the same clock as `nowUtc`, named like the Bot API docs use it. */
export const nowSec = nowUtc;

export const utcToLocalDate = (unixSec: number, tzOffsetMinutes = 0) => new Date(unixSec * 1000 + tzOffsetMinutes * 60_000);

export const localHour = (unixSec: number, tzOffsetMinutes = 0) => utcToLocalDate(unixSec, tzOffsetMinutes).getUTCHours();

export const isLocalHour = (unixSec: number, tzOffsetMinutes: number, hour: number) => localHour(unixSec, tzOffsetMinutes) === hour;

export function isLocalTime(unixSec: number, tzOffsetMinutes: number, hour: number, minute = 0): boolean {
  const d = utcToLocalDate(unixSec, tzOffsetMinutes);
  return d.getUTCHours() === hour && d.getUTCMinutes() === minute;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function formatUtcClock(unixSec: number): string {
  const d = new Date(unixSec * 1000);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`;
}

/** "14.05 09:30 (UTC+3)" */
export function formatLocalClock(unixSec: number, tzOffsetMinutes: number): string {
  const d = utcToLocalDate(unixSec, tzOffsetMinutes);
  return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} (${formatOffset(tzOffsetMinutes)})`;
}

export function formatOffset(min: number): string {
  if (!min) return 'UTC';
  const a = Math.abs(min);
  return `UTC${min > 0 ? '+' : '-'}${Math.floor(a / 60)}${a % 60 ? `:${pad(a % 60)}` : ''}`;
}

/** "+3", "-5", "+05:30", "UTC+3" → minutes; null when it is not an offset between -12:00 and +14:00. */
export function parseOffset(text: string): number | null {
  const m = /^(?:utc|gmt)?\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?$/i.exec(text.trim());
  if (!m) return null;
  const min = (Number(m[2]) * 60 + Number(m[3] ?? 0)) * (m[1] === '-' ? -1 : 1);
  return min >= -720 && min <= 840 ? min : null;
}

// --- reminder minihelpers (ported from workers-lab modules/reminders/store.ts) ---

const UNITS: Record<string, number> = { s: 1, m: 60, h: 3600, d: 86_400 };
export const MAX_REMINDER_SECONDS = 30 * 86_400;

/**
 * Parses a reminder argument like `10m tea` / `1h check the oven` into a
 * duration + text. Rejects < 10 s and > 30 days (MAX_REMINDER_SECONDS).
 */
export function parseRemind(args: string): { seconds: number; text: string } | null {
  const m = /^(\d{1,5})\s*([smhd])\s+([\s\S]{1,500})$/i.exec(args.trim());
  if (!m) return null;
  const seconds = Number(m[1]) * (UNITS[m[2]!.toLowerCase()] ?? 0);
  if (seconds < 10 || seconds > MAX_REMINDER_SECONDS) return null;
  return { seconds, text: m[3]!.trim() };
}

/** Localized relative time: `3 saat sonra` / `in 3 hours`. */
export function inWords(locale: string, seconds: number): string {
  const tr = locale === 'tr';
  const [n, unit] =
    seconds >= 86_400 ? [Math.round(seconds / 86_400), tr ? 'gün' : 'day']
    : seconds >= 3600 ? [Math.round(seconds / 3600), tr ? 'saat' : 'hour']
    : seconds >= 60 ? [Math.round(seconds / 60), tr ? 'dakika' : 'minute']
    : [seconds, tr ? 'saniye' : 'second'];
  return tr ? `${n} ${unit} sonra` : `in ${n} ${unit}${n === 1 ? '' : 's'}`;
}
