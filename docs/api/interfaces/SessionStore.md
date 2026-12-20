[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / SessionStore

# Interface: SessionStore

Defined in: [src/session.ts:18](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L18)

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [src/session.ts:21](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L21)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`key`): `Promise`\<[`Session`](Session.md)\>

Defined in: [src/session.ts:19](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L19)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<[`Session`](Session.md)\>

***

### set()

> **set**(`key`, `session`): `Promise`\<`void`\>

Defined in: [src/session.ts:20](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L20)

#### Parameters

##### key

`string`

##### session

[`Session`](Session.md)

#### Returns

`Promise`\<`void`\>
