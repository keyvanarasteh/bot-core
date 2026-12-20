[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / KeyValueStore

# Interface: KeyValueStore

Defined in: [src/storage.ts:18](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L18)

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [src/storage.ts:21](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L21)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`key`): `Promise`\<`string` \| `null`\>

Defined in: [src/storage.ts:19](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L19)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`string` \| `null`\>

***

### put()

> **put**(`key`, `value`, `options?`): `Promise`\<`void`\>

Defined in: [src/storage.ts:20](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L20)

#### Parameters

##### key

`string`

##### value

`string`

##### options?

[`KeyValuePutOptions`](KeyValuePutOptions.md)

#### Returns

`Promise`\<`void`\>
