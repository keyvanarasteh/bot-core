/**
 * Signed single-use callback-data tokens — the primitive behind inline
 * "approve" buttons (pattern from core-api ChannelHubService approval
 * callbacks): HMAC-SHA256 over a base64url payload, TTL bound into the
 * payload, consume-once enforced through a KeyValueStore marker so a token
 * works exactly once even across isolates.
 *
 * Token shape: `<payloadB64url>.<sigB64url>`; the marker key derives from the
 * signature so it is opaque and stable.
 */
import type { KeyValueStore } from './storage';
import { bytesToBase64url, hmacSha256 } from './callback-token-crypto';

const MARKER_PREFIX = 'cbt:';

function hexToB64url(hex: string): string {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytesToBase64url(bytes);
}

/** Creates a token carrying `payload` (a small JSON string), valid for ttlSec. */
export async function createCallbackToken(
  kv: KeyValueStore,
  secret: string,
  payload: string,
  opts: { ttlSec?: number; nowSec?: number } = {}
): Promise<string> {
  const ttlSec = opts.ttlSec ?? 900;
  const nowSec = opts.nowSec ?? Math.floor(Date.now() / 1000);
  const body = bytesToBase64url(new TextEncoder().encode(JSON.stringify({ payload, exp: nowSec + ttlSec })));
  const sigHex = await hmacSha256Hex(secret, body);
  const token = `${body}.${hexToB64url(sigHex)}`;
  // consume-once marker; outlives the token slightly so expiry ≠ reuse
  await kv.put(`${MARKER_PREFIX}${sigHex}`, '1', { ttlSeconds: ttlSec + 60 });
  return token;
}

/**
 * Verifies a token and consumes it. Returns the payload string, or null on any
 * mismatch, expiry, or second use. The marker is deleted before the payload is
 * returned (consume-first, so a handler crash cannot resurrect the token).
 */
export async function verifyCallbackToken(
  kv: KeyValueStore,
  secret: string,
  token: string,
  opts: { nowSec?: number } = {}
): Promise<string | null> {
  const dot = token.indexOf('.');
  if (dot <= 0 || dot === token.length - 1) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  const sigHex = await hmacSha256Hex(secret, body);
  if (hexToB64url(sigHex) !== sig) return null;

  const marker = `${MARKER_PREFIX}${sigHex}`;
  const live = await kv.get(marker);
  if (!live) return null; // already consumed or expired
  await kv.delete(marker);

  const nowSec = opts.nowSec ?? Math.floor(Date.now() / 1000);
  try {
    const parsed = JSON.parse(new TextDecoder().decode(B64urlToBytes(body))) as { payload?: string; exp?: number };
    if (typeof parsed.payload !== 'string' || typeof parsed.exp !== 'number' || nowSec > parsed.exp) return null;
    return parsed.payload;
  } catch {
    return null;
  }
}

function B64urlToBytes(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function hmacSha256Hex(secret: string, data: string): Promise<string> {
  const mac = await hmacSha256(new TextEncoder().encode(secret), data);
  let hex = '';
  for (const b of mac) hex += b.toString(16).padStart(2, '0');
  return hex;
}
