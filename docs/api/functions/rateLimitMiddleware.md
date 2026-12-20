[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / rateLimitMiddleware

# Function: rateLimitMiddleware()

> **rateLimitMiddleware**(`__namedParameters?`): [`Middleware`](../type-aliases/Middleware.md)

Defined in: [src/middleware.ts:56](https://github.com/keyvanarasteh/bot-core/blob/master/src/middleware.ts#L56)

Per user and update kind. Over the limit: one `slow_down` reply per window, then silence.
Without a limiter on the core, everything passes through.

## Parameters

### \_\_namedParameters?

#### limit?

`number` = `20`

#### windowSec?

`number` = `60`

## Returns

[`Middleware`](../type-aliases/Middleware.md)
