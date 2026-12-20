[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / EnqueueOptionsLite

# Interface: EnqueueOptionsLite

Defined in: [src/context.ts:47](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L47)

Background-work options (a delay longer than the queue's cap belongs in a store + cron).

## Properties

### delaySec?

> `optional` **delaySec?**: `number`

Defined in: [src/context.ts:49](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L49)

Seconds before the task should run. Backends may cap this (Cloudflare Queues: 12 h).
