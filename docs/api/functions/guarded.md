[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / guarded

# Function: guarded()

> **guarded**(`mw`, `handler`): [`CommandHandler`](../type-aliases/CommandHandler.md)

Defined in: [src/admin.ts:50](https://github.com/keyvanarasteh/bot-core/blob/master/src/admin.ts#L50)

Puts one middleware in front of one command: `onCommand('broadcast', guarded(ownerOnly(), run))`.

## Parameters

### mw

[`Middleware`](../type-aliases/Middleware.md)

### handler

[`CommandHandler`](../type-aliases/CommandHandler.md)

## Returns

[`CommandHandler`](../type-aliases/CommandHandler.md)
