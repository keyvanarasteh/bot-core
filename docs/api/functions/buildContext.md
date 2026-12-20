[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / buildContext

# Function: buildContext()

> **buildContext**\<`P`\>(`kind`, `payload`, `core`): `Promise`\<[`AppContext`](../classes/AppContext.md)\<`P`\>\>

Defined in: [src/context.ts:194](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L194)

Works out chat, user and message for any update type, then loads the session.

## Type Parameters

### P

`P`

## Parameters

### kind

`string`

### payload

`P`

### core

[`BotCore`](../interfaces/BotCore.md)

## Returns

`Promise`\<[`AppContext`](../classes/AppContext.md)\<`P`\>\>
