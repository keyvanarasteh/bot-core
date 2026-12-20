[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / nowSec

# Variable: nowSec

> `const` **nowSec**: () => `number` = `nowUtc`

Defined in: [src/time.ts:8](https://github.com/keyvanarasteh/bot-core/blob/master/src/time.ts#L8)

Unix seconds — the same clock as `nowUtc`, named like the Bot API docs use it.

Bot API times and cron are UTC. These helpers keep local-time logic explicit; offsets are minutes east of UTC.
Ported verbatim from workers-lab `core/time.ts`.

## Returns

`number`
