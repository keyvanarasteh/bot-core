[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / LockStore

# Interface: LockStore

Defined in: [src/locks.ts:10](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L10)

## Methods

### acquire()

> **acquire**(`key`, `ttlSec`, `nowSec`): `Promise`\<`boolean`\>

Defined in: [src/locks.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L12)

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

***

### release()

> **release**(`key`): `Promise`\<`void`\>

Defined in: [src/locks.ts:13](https://github.com/keyvanarasteh/bot-core/blob/master/src/locks.ts#L13)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>
