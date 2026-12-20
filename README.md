<p align="center">
  <img src="assets/cover.png" alt="@tgstack/bot-core" width="100%" />
</p>
<!-- COVER_IMAGE_PROMPT: Minimalist modern dark tech banner (16:9, 1600x900) for @tgstack/bot-core: modular glowing teal and indigo neural pipeline nodes routing Telegram webhook packets through middleware rings, deep slate #0B0F17 background, clean architectural vector style, high contrast, no cluttered text -->

# @tgstack/bot-core

[![PR checks](https://github.com/keyvanarasteh/bot-core/actions/workflows/pr.yml/badge.svg)](https://github.com/keyvanarasteh/bot-core/actions/workflows/pr.yml)
[![Publish](https://github.com/keyvanarasteh/bot-core/actions/workflows/publish.yml/badge.svg)](https://github.com/keyvanarasteh/bot-core/actions/workflows/publish.yml)
[![npm](https://img.shields.io/npm/v/@tgstack/bot-core.svg)](https://www.npmjs.com/package/@tgstack/bot-core)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/github/stars/keyvanarasteh/bot-core?style=flat)](https://github.com/keyvanarasteh/bot-core)

Zero-dependency, worker-safe Telegram bot framework: BotApi client, command registry, dispatcher, middleware, conversations, and ./testing.

## Why

Heavyweight Node bot frameworks pull in external dependencies and polling assumptions that clash with strict zero-dependency Cloudflare Workers and edge runtimes. @tgstack/bot-core delivers a tiny, fetch + WebCrypto bot core with swappable KV/Memory storage seams and a built-in ./testing kit.

## Install

```bash
bun add @tgstack/bot-core
# or
npm install @tgstack/bot-core
```

## Abilities

| Module / Feature | Description |
| --- | --- |
| `BotApi` | Fetch-based Bot API client with TelegramError (forbidden, retryAfter, notModified) |
| `Dispatcher & Registry` | onCommand, onCallback (exact + longest prefix), onText, onVoice, onInlineQuery, fallback |
| `Middleware & Admin` | Logging, user tracking, block check, i18n, rate limit, whitelist, admin/owner guards |
| `Conversations & UI` | Session conversation state machine, safe senders, keyboards, pagination, signed callback tokens |
| `./testing` | Zero-dep fakeApi, fakeStores, fakeCore, and message fixtures |

## Development

```bash
bun install
bun run typecheck
bun run test
bun run build
```

## Publishing

```bash
npm login
npm publish --access public
```

Or trigger the **Publish Package** GitHub Actions workflow (`.github/workflows/publish.yml`) with npm Trusted Publishing (OIDC) or `NPM_TOKEN`.

## License

Apache-2.0 License. See [LICENSE](LICENSE).
