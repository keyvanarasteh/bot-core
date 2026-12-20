[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / RateLimiter

# Interface: RateLimiter

Defined in: [src/ratelimit.ts:7](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L7)

## Methods

### limit()

> **limit**(`key`, `limit`, `windowSec`): `Promise`\<`boolean`\>

Defined in: [src/ratelimit.ts:9](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L9)

True when the caller is still under `limit` in the current `windowSec` window.

#### Parameters

##### key

`string`

##### limit

`number`

##### windowSec

`number`

#### Returns

`Promise`\<`boolean`\>
