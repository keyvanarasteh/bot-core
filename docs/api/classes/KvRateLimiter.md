[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / KvRateLimiter

# Class: KvRateLimiter

Defined in: [src/ratelimit.ts:33](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L33)

Fixed-window limiter over a KeyValueStore (Workers KV, the engine's Telegram KV, …).
Best effort: a store without read-after-write consistency can double-count under load —
fine for politeness limits; use a transactional store for hard limits.

## Implements

- [`RateLimiter`](../interfaces/RateLimiter.md)

## Constructors

### Constructor

> **new KvRateLimiter**(`kv`): `KvRateLimiter`

Defined in: [src/ratelimit.ts:34](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L34)

#### Parameters

##### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

#### Returns

`KvRateLimiter`

## Methods

### limit()

> **limit**(`key`, `limit`, `windowSec`): `Promise`\<`boolean`\>

Defined in: [src/ratelimit.ts:36](https://github.com/keyvanarasteh/bot-core/blob/master/src/ratelimit.ts#L36)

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
