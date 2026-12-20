[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / BotApp

# Class: BotApp

Defined in: [src/app.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L31)

The registry with the core middleware stack, the shared locales, and core factories.

## Constructors

### Constructor

> **new BotApp**(`services`, `options?`, `registry?`): `BotApp`

Defined in: [src/app.ts:35](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L35)

#### Parameters

##### services

[`BotAppServices`](../interfaces/BotAppServices.md)

##### options?

[`BotAppOptions`](../interfaces/BotAppOptions.md) = `{}`

##### registry?

[`Registry`](Registry.md) = `...`

#### Returns

`BotApp`

## Properties

### locales

> `readonly` **locales**: [`Locales`](Locales.md)

Defined in: [src/app.ts:33](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L33)

***

### options

> `readonly` **options**: [`BotAppOptions`](../interfaces/BotAppOptions.md) = `{}`

Defined in: [src/app.ts:37](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L37)

***

### registry

> `readonly` **registry**: [`Registry`](Registry.md)

Defined in: [src/app.ts:32](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L32)

***

### services

> `readonly` **services**: [`BotAppServices`](../interfaces/BotAppServices.md)

Defined in: [src/app.ts:36](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L36)

## Methods

### apiFor()

> **apiFor**(`token`): [`BotApi`](BotApi.md)

Defined in: [src/app.ts:64](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L64)

Bot API client for a token; bind once per request.

#### Parameters

##### token

`string`

#### Returns

[`BotApi`](BotApi.md)

***

### coreFor()

> **coreFor**(`api`, `waitUntil`, `update?`): [`BotCore`](../interfaces/BotCore.md)

Defined in: [src/app.ts:50](https://github.com/keyvanarasteh/bot-core/blob/master/src/app.ts#L50)

The per-update core: bind the Bot API (and optionally the raw update) per webhook request.

#### Parameters

##### api

[`BotApi`](BotApi.md)

##### waitUntil

(`p`) => `void`

##### update?

[`Update`](../interfaces/Update.md)

#### Returns

[`BotCore`](../interfaces/BotCore.md)
