/**
 * Command-menu + webhook setup helpers. Ported from workers-lab
 * `bot/setup.ts` (`menuFor`, the per-locale setup loop and the inSync check),
 * reshaped away from the engine's module system: callers bring their own
 * command specs and BotApi.
 */
import type { BotApi, TelegramError } from './api';
import { allowedUpdates } from './dispatcher';
import type { Registry } from './registry';

export interface BotCommandSpec {
  command: string;
  /** Description per locale (`en`, `tr`, …) — `fallback` wins when a locale is missing. */
  description: Record<string, string>;
  /** Admin-only commands never appear in the public menu. */
  admin?: boolean;
}

/** Public menu for one locale: non-admin commands, description ≤ 256 chars (Telegram cap). */
export function menuFor(specs: BotCommandSpec[], locale: string, fallback = 'en'): { command: string; description: string }[] {
  return specs
    .filter((c) => !c.admin)
    .map((c) => ({
      command: c.command,
      description: (c.description[locale] ?? c.description[fallback] ?? c.command).slice(0, 256),
    }));
}

/** Sets the command menu in every locale (`language_code` omitted for the fallback). */
export async function setMyCommandsForLocales(
  api: BotApi,
  specs: BotCommandSpec[],
  locales: string[],
  fallback = 'en'
): Promise<void> {
  for (const locale of locales) {
    const commands = menuFor(specs, locale, fallback);
    const p = locale === fallback ? { commands } : { commands, language_code: locale };
    try {
      await api.setMyCommands(p);
    } catch (e) {
      // Telegram rejects menus for locales it doesn't know — never fatal.
      if ((e as TelegramError).code !== 400) throw e;
    }
  }
}

/** Compares getWebhookInfo output with what we believe we set. */
export function webhookInSync(
  info: Record<string, unknown>,
  expected: { url?: string; secret_token?: string; allowedUpdates?: string[] }
): boolean {
  if (expected.url && info.url !== expected.url) return false;
  if (expected.secret_token && info.secret_token !== expected.secret_token) return false;
  if (expected.allowedUpdates) {
    const current = info.allowed_updates;
    if (Array.isArray(current)) {
      const a = [...current].map(String).sort();
      const b = [...expected.allowedUpdates].map(String).sort();
      if (a.length !== b.length || a.some((v, i) => v !== b[i])) return false;
    } else if (current !== undefined) {
      return false;
    }
  }
  const pending = info.pending_update_count;
  if (typeof pending === 'number' && pending > 0) return false;
  return true;
}

/** Convenience: registry → setWebhook + per-locale menus. Returns the inSync check to run after getWebhookInfo. */
export async function setupWebhook(
  api: BotApi,
  opts: { url: string; secretToken: string; registry: Registry; locales: string[]; fallback?: string; specs?: BotCommandSpec[] }
): Promise<void> {
  const allowed = allowedUpdates(opts.registry);
  await api.setWebhook({ url: opts.url, secret_token: opts.secretToken, allowed_updates: allowed });
  await setMyCommandsForLocales(api, opts.specs ?? [], opts.locales, opts.fallback ?? 'en');
}
