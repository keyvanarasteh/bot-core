/** A logger whose every line carries its scope (the update kind, chat and user, or a task name).
 * Ported from workers-lab `core/logger.ts`; the console is the default sink so the package
 * needs no edge/log dependency. Pass your own sink through `LoggerSink` when you want
 * structured logging in the Worker.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface Logger {
  debug(msg: string, data?: Record<string, unknown>): void;
  info(msg: string, data?: Record<string, unknown>): void;
  warn(msg: string, data?: Record<string, unknown>): void;
  error(msg: string, data?: Record<string, unknown>): void;
}

/** Where log lines go. Defaults to console; swap in `console.log`-shaped JSON logging. */
export type LoggerSink = (level: LogLevel, msg: string, data: Record<string, unknown>) => void;

export const consoleSink: LoggerSink = (level, msg, data) => {
  const line = `[${level}] ${msg}${Object.keys(data).length ? ` ${JSON.stringify(data)}` : ''}`;
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
};

let sink: LoggerSink = consoleSink;

/** Replace the log sink process-wide (call once at worker startup). */
export function setLoggerSink(next: LoggerSink): void { sink = next; }

export function createLogger(scope: string): Logger {
  const at = (level: LogLevel) => (msg: string, data: Record<string, unknown> = {}) => sink(level, msg, { scope, ...data });
  return { debug: at('debug'), info: at('info'), warn: at('warn'), error: at('error') };
}

/**
 * Scrubs bot tokens out of arbitrary error/log text (pattern from qLar
 * `bot-credentials.ts`): the exact token when known, plus any Telegram-shaped
 * `<bot-id>:<secret>` literal — the token lives in URLs, so one leak is one
 * too many.
 */
export function redactBotToken(text: string, token?: string): string {
  let out = text;
  if (token && token.length > 8) out = out.split(token).join('[redacted]');
  return out.replace(/\b\d{6,12}:[A-Za-z0-9_-]{20,}\b/g, '[redacted]');
}
