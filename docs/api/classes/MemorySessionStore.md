[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / MemorySessionStore

# Class: MemorySessionStore

Defined in: [src/session.ts:35](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L35)

For tests and local experiments.

## Implements

- [`SessionStore`](../interfaces/SessionStore.md)

## Constructors

### Constructor

> **new MemorySessionStore**(): `MemorySessionStore`

#### Returns

`MemorySessionStore`

## Properties

### data

> `readonly` **data**: `Map`\<`string`, [`Session`](../interfaces/Session.md)\>

Defined in: [src/session.ts:36](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L36)

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [src/session.ts:43](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L43)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`delete`](../interfaces/SessionStore.md#delete)

***

### get()

> **get**(`key`): `Promise`\<\{\[`field`: `string`\]: `unknown`; `conv?`: [`ConversationState`](../interfaces/ConversationState.md); \}\>

Defined in: [src/session.ts:37](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L37)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<\{\[`field`: `string`\]: `unknown`; `conv?`: [`ConversationState`](../interfaces/ConversationState.md); \}\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`get`](../interfaces/SessionStore.md#get)

***

### set()

> **set**(`key`, `s`): `Promise`\<`void`\>

Defined in: [src/session.ts:38](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L38)

#### Parameters

##### key

`string`

##### s

[`Session`](../interfaces/Session.md)

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`SessionStore`](../interfaces/SessionStore.md).[`set`](../interfaces/SessionStore.md#set)
