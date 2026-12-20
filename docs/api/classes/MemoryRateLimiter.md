[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / MemoryRateLimiter

# Class: MemoryRateLimiter

Defined in: [src/ratelimit.ts:13](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L13)

Fixed-window limiter in memory. Per isolate: right for tests and single-instance dev.

## Implements

- [`RateLimiter`](../interfaces/RateLimiter.md)

## Constructors

### Constructor

> **new MemoryRateLimiter**(): `MemoryRateLimiter`

#### Returns

`MemoryRateLimiter`

## Methods

### limit()

> **limit**(`key`, `limit`, `windowSec`): `Promise`\<`boolean`\>

Defined in: [src/ratelimit.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L16)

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

#### Implementation of

[`RateLimiter`](../interfaces/RateLimiter.md).[`limit`](../interfaces/RateLimiter.md#limit)
