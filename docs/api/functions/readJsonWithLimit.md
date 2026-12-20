[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / readJsonWithLimit

# Function: readJsonWithLimit()

> **readJsonWithLimit**\<`T`\>(`req`, `maxBytes?`): `Promise`\<`T` \| `null`\>

Defined in: [src/webhook.ts:23](https://github.com/keyvanarasteh/bot-core/blob/master/src/webhook.ts#L23)

Reads a JSON body with a byte cap. Returns null on oversize or invalid JSON — the caller answers 4xx.

## Type Parameters

### T

`T`

## Parameters

### req

`Request`

### maxBytes?

`number` = `1_000_000`

## Returns

`Promise`\<`T` \| `null`\>
