[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / MemoryUserStore

# Class: MemoryUserStore

Defined in: [src/users.ts:40](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L40)

## Implements

- [`UserStore`](../interfaces/UserStore.md)

## Constructors

### Constructor

> **new MemoryUserStore**(): `MemoryUserStore`

#### Returns

`MemoryUserStore`

## Properties

### rows

> `readonly` **rows**: `Map`\<`number`, [`TrackedUser`](../interfaces/TrackedUser.md)\>

Defined in: [src/users.ts:41](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L41)

## Methods

### markBlocked()

> **markBlocked**(`id`, `blocked?`): `Promise`\<`void`\>

Defined in: [src/users.ts:61](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L61)

The user blocked the bot (a 403 came back); called through `waitUntil`.

#### Parameters

##### id

`number`

##### blocked?

`boolean` = `true`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`UserStore`](../interfaces/UserStore.md).[`markBlocked`](../interfaces/UserStore.md#markblocked)

***

### setLocale()

> **setLocale**(`id`, `locale`): `Promise`\<`void`\>

Defined in: [src/users.ts:66](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L66)

The interface language the user picked in /settings; null = Telegram's language again.

#### Parameters

##### id

`number`

##### locale

`string` \| `null`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`UserStore`](../interfaces/UserStore.md).[`setLocale`](../interfaces/UserStore.md#setlocale)

***

### setTzOffset()

> **setTzOffset**(`id`, `minutes`): `Promise`\<`void`\>

Defined in: [src/users.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L71)

Minutes east of UTC, set with /tz.

#### Parameters

##### id

`number`

##### minutes

`number`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`UserStore`](../interfaces/UserStore.md).[`setTzOffset`](../interfaces/UserStore.md#settzoffset)

***

### upsert()

> **upsert**(`user`): `Promise`\<[`TrackedUser`](../interfaces/TrackedUser.md)\>

Defined in: [src/users.ts:43](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L43)

Insert or refresh a user and return the row that should ride on the context.

#### Parameters

##### user

[`User`](../interfaces/User.md)

#### Returns

`Promise`\<[`TrackedUser`](../interfaces/TrackedUser.md)\>

#### Implementation of

[`UserStore`](../interfaces/UserStore.md).[`upsert`](../interfaces/UserStore.md#upsert)
