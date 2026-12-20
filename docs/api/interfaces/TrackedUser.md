[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / TrackedUser

# Interface: TrackedUser

Defined in: [src/users.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L12)

The row a UserStore keeps per user. Extend it with your own fields; the framework
reads only `banned` (blockCheckMiddleware) and `locale` (i18nMiddleware).

## Properties

### banned?

> `optional` **banned?**: `boolean`

Defined in: [src/users.ts:25](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L25)

an admin banned this user; blockCheckMiddleware ignores their updates

***

### blocked?

> `optional` **blocked?**: `boolean`

Defined in: [src/users.ts:23](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L23)

Telegram said 403 (user blocked the bot); cleared the next time they write

***

### firstName?

> `optional` **firstName?**: `string` \| `null`

Defined in: [src/users.ts:15](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L15)

***

### id

> **id**: `number`

Defined in: [src/users.ts:13](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L13)

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [src/users.ts:17](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L17)

***

### lastName?

> `optional` **lastName?**: `string` \| `null`

Defined in: [src/users.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L16)

***

### locale?

> `optional` **locale?**: `string` \| `null`

Defined in: [src/users.ts:19](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L19)

the interface language the user picked in the bot's settings

***

### seenAt?

> `optional` **seenAt?**: `number`

Defined in: [src/users.ts:26](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L26)

***

### tzOffset?

> `optional` **tzOffset?**: `number` \| `null`

Defined in: [src/users.ts:21](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L21)

minutes east of UTC, set with /tz

***

### username?

> `optional` **username?**: `string` \| `null`

Defined in: [src/users.ts:14](https://github.com/keyvanarasteh/bot-core/blob/master/src/users.ts#L14)
