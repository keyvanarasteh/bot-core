/** Webhook update de-duplication. Adapted from workers-lab `lib/seen.ts` (D1 insert-or-ignore);
 * over a KeyValueStore the claim is `get`+`put`, so two perfectly simultaneous deliveries can
 * both win — same trade-off the D1 version documents, reversed: a rare double reply is better
 * than a silent bot, and store errors also let updates through.
 */
import type { KeyValueStore } from './storage';
import { nowUtc } from './time';

/** Telegram retries non-2xx webhooks for at most about a day. */
export const SEEN_TTL_SECONDS = 86_400;

export class SeenUpdates {
  constructor(private readonly kv: KeyValueStore, private readonly ttlSeconds = SEEN_TTL_SECONDS) {}

  /** Claim an update id. false = already handled. A store error lets the update through. */
  async claim(updateId: number): Promise<boolean> {
    const key = `seen:${updateId}`;
    try {
      if ((await this.kv.get(key)) !== null) return false;
      await this.kv.put(key, String(nowUtc()), { ttlSeconds: this.ttlSeconds });
      return true;
    } catch {
      return true;
    }
  }
}
