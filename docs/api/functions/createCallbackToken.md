[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / createCallbackToken

# Function: createCallbackToken()

> **createCallbackToken**(`kv`, `secret`, `payload`, `opts?`): `Promise`\<`string`\>

Defined in: [src/callback-token.ts:23](https://github.com/keyvanarasteh/bot-core/blob/master/src/callback-token.ts#L23)

Creates a token carrying `payload` (a small JSON string), valid for ttlSec.

## Parameters

### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

### secret

`string`

### payload

`string`

### opts?

#### nowSec?

`number`

#### ttlSec?

`number`

## Returns

`Promise`\<`string`\>
