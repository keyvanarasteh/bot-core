[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / CommandInfo

# Interface: CommandInfo

Defined in: [src/context.ts:21](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L21)

A menu command (`setMyCommands` + /help), as a module declares it.

## Properties

### admin?

> `optional` **admin?**: `boolean`

Defined in: [src/context.ts:26](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L26)

admin-only commands are left out of the public menu and /help

***

### command

> **command**: `string`

Defined in: [src/context.ts:23](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L23)

1–32 characters: a–z, 0–9, _ (Telegram's rule)

***

### description

> **description**: `Record`\<`string`, `string`\>

Defined in: [src/context.ts:24](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L24)
