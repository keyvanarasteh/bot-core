[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / MemoryLockStore

# Class: MemoryLockStore

Defined in: [src/locks.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L16)

## Implements

- [`LockStore`](../interfaces/LockStore.md)

## Constructors

### Constructor

> **new MemoryLockStore**(): `MemoryLockStore`

#### Returns

`MemoryLockStore`

## Methods

### acquire()

> **acquire**(`key`, `ttlSec`, `nowSec`): `Promise`\<`boolean`\>

Defined in: [src/locks.ts:19](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L19)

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

Defined in: [src/locks.ts:26](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L26)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`LockStore`](../interfaces/LockStore.md).[`release`](../interfaces/LockStore.md#release)
