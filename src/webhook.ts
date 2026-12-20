/** Webhook plumbing without an engine: secret check, capped body read.
 * Ported from workers-lab `bot/webhook.ts` + the `edge` helpers it leaned on.
 */

/** Constant-time string compare for secrets (same length ⇒ same time; different lengths differ only cheaply). */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** The webhook secret check: no configured secret = closed. Telegram echoes the token set in setWebhook. */
export function verifyWebhookSecret(received: string | null | undefined, expected: string | undefined | null): boolean {
  if (!expected) return false;
  return safeEqual(received ?? '', expected);
}

/** Header name Telegram echoes the webhook secret token back on. */
export const SECRET_TOKEN_HEADER = 'x-telegram-bot-api-secret-token';

/** Reads a JSON body with a byte cap. Returns null on oversize or invalid JSON — the caller answers 4xx. */
export async function readJsonWithLimit<T>(req: Request, maxBytes = 1_000_000): Promise<T | null> {
  const length = Number(req.headers.get('content-length') ?? '0');
  if (length > maxBytes) return null;
  const text = await req.text();
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

/**
 * GitHub-style incoming-webhook signature check: `X-Hub-Signature-256` is
 * `sha256=<hex of HMAC-SHA256(secret, body)>`, compared constant-time.
 * Complements Telegram's own secret-token header check.
 */
export function verifyHubSignature(payload: string | Uint8Array, signature: string, secret: string): Promise<boolean> {
  return (async () => {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const data = typeof payload === 'string' ? new TextEncoder().encode(payload) : new Uint8Array(payload);
    const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, data));
    const macHex = Array.from(mac).map((b) => b.toString(16).padStart(2, '0')).join('');
    if (!signature.startsWith('sha256=')) return false; // GitHub always sends the prefix
    return safeEqual(macHex, signature.slice(7).toLowerCase());
  })();
}
