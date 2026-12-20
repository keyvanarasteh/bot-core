[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / KvSessionStore

# Class: KvSessionStore

Defined in: [src/storage.ts:55](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L55)

Sessions over any KeyValueStore, with a sliding TTL like the D1 store's refresh-on-read.

## Implements

- [`SessionStore`](../interfaces/SessionStore.md)

## Constructors

### Constructor

> **new KvSessionStore**(`kv`, `ttlSeconds?`): `KvSessionStore`

Defined in: [src/storage.ts:56](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L56)

#### Parameters

##### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

##### ttlSeconds?

`number` = `3600`

#### Returns

`KvSessionStore`

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [src/storage.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L71)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`delete`](../interfaces/SessionStore.md#delete)

***

### get()

> **get**(`key`): `Promise`\<[`Session`](../interfaces/Session.md)\>

Defined in: [src/storage.ts:60](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L60)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<[`Session`](../interfaces/Session.md)\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`get`](../interfaces/SessionStore.md#get)

***

### set()

> **set**(`key`, `session`): `Promise`\<`void`\>

Defined in: [src/storage.ts:65](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L65)

#### Parameters

##### key

`string`

##### session

[`Session`](../interfaces/Session.md)

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`set`](../interfaces/SessionStore.md#set)
