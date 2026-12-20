[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / setupWebhook

# Function: setupWebhook()

> **setupWebhook**(`api`, `opts`): `Promise`\<`void`\>

Defined in: [src/setup.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L71)

Convenience: registry → setWebhook + per-locale menus. Returns the inSync check to run after getWebhookInfo.

## Parameters

### api

[`BotApi`](../classes/BotApi.md)

### opts

#### fallback?

`string`

#### locales

`string`[]

#### registry

[`Registry`](../classes/Registry.md)

#### secretToken

`string`

#### specs?

[`BotCommandSpec`](../interfaces/BotCommandSpec.md)[]

#### url

`string`

## Returns

`Promise`\<`void`\>
