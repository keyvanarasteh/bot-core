# Public npm / Bun Plan: `@tgstack/bot-core`

- **Source**: `packages/bot-core`
- **Tier**: 1 (Best standalone candidate)
- **Internal dependencies**: None (`0` dependencies, WebCrypto + `fetch` only)
- **Exports**: `.`, `./testing`

## Why publish
Zero-dependency, worker-safe Telegram Bot API client, registry, dispatcher, middleware, conversations, and in-memory testing kit (`./testing`). Ideal for Bun and Cloudflare Workers where `grammy`/`telegraf` are heavier or Node-oriented.

## Publish checklist
- [ ] Add `license` (`Apache-2.0`), `keywords`, `homepage`, and `description` in `tools/publish-prep.mjs`.
- [ ] Copy `packages/bot-core/README.md` into the staged package.
- [ ] Emit `dist/*.js` + `dist/*.d.ts` for both `.` and `./testing` exports so Node + tsc consumers work out of the box alongside Bun.
- [ ] Document `grammy`/`telegraf` differences and migration notes in `README.md`.
- [ ] Set `publishConfig: { "registry": "https://registry.npmjs.org", "access": "public" }`.
- [ ] Verify `bun add` and `npm publish --dry-run`.
