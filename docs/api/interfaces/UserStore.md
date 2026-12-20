[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / UserStore

# Interface: UserStore

Defined in: [src/users.ts:29](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L29)

## Methods

### markBlocked()?

> `optional` **markBlocked**(`id`, `blocked?`): `Promise`\<`void`\>

Defined in: [src/users.ts:33](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L33)

The user blocked the bot (a 403 came back); called through `waitUntil`.

#### Parameters

##### id

`number`

##### blocked?

`boolean`

#### Returns

`Promise`\<`void`\>

***

### setLocale()?

> `optional` **setLocale**(`id`, `locale`): `Promise`\<`void`\>

Defined in: [src/users.ts:35](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L35)

The interface language the user picked in /settings; null = Telegram's language again.

#### Parameters

##### id

`number`

##### locale

`string` \| `null`

#### Returns

`Promise`\<`void`\>

***

### setTzOffset()?

> `optional` **setTzOffset**(`id`, `minutes`): `Promise`\<`void`\>

Defined in: [src/users.ts:37](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L37)

Minutes east of UTC, set with /tz.

#### Parameters

##### id

`number`

##### minutes

`number`

#### Returns

`Promise`\<`void`\>

***

### upsert()

> **upsert**(`user`): `Promise`\<[`TrackedUser`](TrackedUser.md) \| `null`\>

Defined in: [src/users.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L31)

Insert or refresh a user and return the row that should ride on the context.

#### Parameters

##### user

[`User`](User.md)

#### Returns

`Promise`\<[`TrackedUser`](TrackedUser.md) \| `null`\>
