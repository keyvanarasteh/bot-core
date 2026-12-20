[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / KvLockStore

# Class: KvLockStore

Defined in: [src/locks.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L31)

## Implements

- [`LockStore`](../interfaces/LockStore.md)

## Constructors

### Constructor

> **new KvLockStore**(`kv`): `KvLockStore`

Defined in: [src/locks.ts:32](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L32)

#### Parameters

##### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

#### Returns

`KvLockStore`

## Methods

### acquire()

> **acquire**(`key`, `ttlSec`, `nowSec`): `Promise`\<`boolean`\>

Defined in: [src/locks.ts:34](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L34)

Returns true when the lock was acquired.

#### Parameters

##### key

`string`

##### ttlSec

`number`

##### nowSec

`number`

#### Returns

`Promise`\<`boolean`\>

#### Implementation of

[`LockStore`](../interfaces/LockStore.md).[`acquire`](../interfaces/LockStore.md#acquire)

***

### release()

> **release**(`key`): `Promise`\<`void`\>

Defined in: [src/locks.ts:42](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L42)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`LockStore`](../interfaces/LockStore.md).[`release`](../interfaces/LockStore.md#release)
