[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / setMyCommandsForLocales

# Function: setMyCommandsForLocales()

> **setMyCommandsForLocales**(`api`, `specs`, `locales`, `fallback?`): `Promise`\<`void`\>

Defined in: [src/setup.ts:30](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L30)

Sets the command menu in every locale (`language_code` omitted for the fallback).

## Parameters

### api

[`BotApi`](../classes/BotApi.md)

### specs

[`BotCommandSpec`](../interfaces/BotCommandSpec.md)[]

### locales

`string`[]

### fallback?

`string` = `'en'`

## Returns

`Promise`\<`void`\>
