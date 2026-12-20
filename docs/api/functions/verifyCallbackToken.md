[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / verifyCallbackToken

# Function: verifyCallbackToken()

> **verifyCallbackToken**(`kv`, `secret`, `token`, `opts?`): `Promise`\<`string` \| `null`\>

Defined in: [src/callback-token.ts:44](https://github.com/keyvanarasteh/bot-core/blob/master/src/callback-token.ts#L44)

Verifies a token and consumes it. Returns the payload string, or null on any
mismatch, expiry, or second use. The marker is deleted before the payload is
returned (consume-first, so a handler crash cannot resurrect the token).

## Parameters

### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

### secret

`string`

### token

`string`

### opts?

#### nowSec?

`number`

## Returns

`Promise`\<`string` \| `null`\>
