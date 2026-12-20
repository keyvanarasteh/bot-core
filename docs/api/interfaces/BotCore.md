[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / BotCore

# Interface: BotCore

Defined in: [src/context.ts:53](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L53)

What every handler gets for one update. Assemble once per webhook request (see `BotApp`).

## Properties

### adminUserIds?

> `optional` **adminUserIds?**: readonly (`string` \| `number`)[]

Defined in: [src/context.ts:63](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L63)

Global admin ids (ownerOnly, isGlobalAdmin). Strings and numbers both work.

***

### api

> **api**: [`BotApi`](../classes/BotApi.md)

Defined in: [src/context.ts:54](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L54)

***

### botInfo?

> `optional` **botInfo?**: [`BotDescriptor`](BotDescriptor.md)

Defined in: [src/context.ts:65](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L65)

Set by an assembler: the bot's commands + modules, for /help and /privacy.

***

### botUsername?

> `optional` **botUsername?**: `string`

Defined in: [src/context.ts:56](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L56)

The bot's @username; commands for another bot (@other/cmd) are ignored when set.

***

### limiter?

> `optional` **limiter?**: [`RateLimiter`](RateLimiter.md)

Defined in: [src/context.ts:59](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L59)

Backs `rateLimitMiddleware`; without it that middleware passes everything through.

***

### sessions

> **sessions**: [`SessionStore`](SessionStore.md)

Defined in: [src/context.ts:57](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L57)

***

### update?

> `optional` **update?**: [`Update`](Update.md)

Defined in: [src/context.ts:70](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L70)

The raw update, when the caller has it (webhook dispatch); handlers rarely need it.

***

### users?

> `optional` **users?**: [`UserStore`](UserStore.md)

Defined in: [src/context.ts:61](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L61)

Backs `trackUserMiddleware` / `blockCheckMiddleware`; without them no user row is loaded.

## Methods

### enqueue()?

> `optional` **enqueue**(`name`, `input`, `opts?`): `Promise`\<`void`\>

Defined in: [src/context.ts:67](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L67)

Background task queue, when the consumer provides one (`/broadcast` and friends).

#### Parameters

##### name

`string`

##### input

`unknown`

##### opts?

[`EnqueueOptionsLite`](EnqueueOptionsLite.md)

#### Returns

`Promise`\<`void`\>

***

### waitUntil()

> **waitUntil**(`promise`): `void`

Defined in: [src/context.ts:68](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L68)

#### Parameters

##### promise

`Promise`\<`unknown`\>

#### Returns

`void`
