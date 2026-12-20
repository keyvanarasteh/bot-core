[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / MemoryKeyValueStore

# Class: MemoryKeyValueStore

Defined in: [src/storage.ts:25](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L25)

In-memory store: tests, single-isolate dev, and the memory-backed session/rate-limit stores.

## Implements

- [`KeyValueStore`](../interfaces/KeyValueStore.md)

## Constructors

### Constructor

> **new MemoryKeyValueStore**(): `MemoryKeyValueStore`

#### Returns

`MemoryKeyValueStore`

## Properties

### data

> `readonly` **data**: `Map`\<`string`, \[`string`, `number` \| `null`\]\>

Defined in: [src/storage.ts:27](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L27)

key → [value, expiresAtSec] (expiresAtSec null = never).

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [src/storage.ts:49](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L49)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`KeyValueStore`](../interfaces/KeyValueStore.md).[`delete`](../interfaces/KeyValueStore.md#delete)

***

### get()

> **get**(`key`): `Promise`\<`string` \| `null`\>

Defined in: [src/storage.ts:40](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L40)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`string` \| `null`\>

#### Implementation of

[`KeyValueStore`](../interfaces/KeyValueStore.md).[`get`](../interfaces/KeyValueStore.md#get)

***

### put()

> **put**(`key`, `value`, `options?`): `Promise`\<`void`\>

Defined in: [src/storage.ts:44](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L44)

#### Parameters

##### key

`string`

##### value

`string`

##### options?

[`KeyValuePutOptions`](../interfaces/KeyValuePutOptions.md)

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`KeyValueStore`](../interfaces/KeyValueStore.md).[`put`](../interfaces/KeyValueStore.md#put)
