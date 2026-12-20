[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / NAME

# Variable: NAME

> `const` **NAME**: `"@tgstack/bot-core"` = `"@tgstack/bot-core"`

Defined in: [src/index.ts:15](https://github.com/keyvanarasteh/bot-core/blob/master/src/index.ts#L15)

@tgstack/bot-core — a worker-safe Telegram bot framework: Bot API client, registry,
dispatcher, middleware, conversations. Zero dependencies, no Cloudflare imports.

Ported from workers-lab `workers-engine` (the cleaned twin of FW-Invisibles
`src/workers/telegram`; `bot/api.ts` is byte-identical). The engine's D1-backed
session/rate-limit/user stores stay app-side — the package speaks small interfaces
(`SessionStore`, `RateLimiter`, `UserStore`, `KeyValueStore`) with memory + KV
implementations, so the same bot code runs on Workers KV, D1 (via an adapter) or
the my-severless-engine Telegram-as-DB backend.

Test kit: `@tgstack/bot-core/testing` — memory stores + a recording Bot API
fake, zero-dep and runner-free (kept out of this barrel on purpose).
