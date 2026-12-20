[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / handleInlineQuery

# Function: handleInlineQuery()

> **handleInlineQuery**(`reg`, `q`, `core`): `Promise`\<`void`\>

Defined in: [src/dispatcher.ts:102](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L102)

Inline queries time out after a few seconds: always answered, with no results if nothing else answered.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

### q

[`InlineQuery`](../interfaces/InlineQuery.md)

### core

[`BotCore`](../interfaces/BotCore.md)

## Returns

`Promise`\<`void`\>
