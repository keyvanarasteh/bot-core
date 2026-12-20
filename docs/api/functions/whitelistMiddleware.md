[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / whitelistMiddleware

# Function: whitelistMiddleware()

> **whitelistMiddleware**(`userIds`): [`Middleware`](../type-aliases/Middleware.md)

Defined in: [src/middleware.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/middleware.ts#L71)

Only these user ids get through (empty list: nobody); others are ignored without a reply.

## Parameters

### userIds

readonly (`string` \| `number`)[]

## Returns

[`Middleware`](../type-aliases/Middleware.md)
