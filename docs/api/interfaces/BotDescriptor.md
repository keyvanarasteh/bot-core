[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / BotDescriptor

# Interface: BotDescriptor

Defined in: [src/context.ts:40](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L40)

What an assembler (@tgstack/bot-engine's `createBot`) knows about the whole bot, riding on
the core so /help and /privacy can list every module's commands without a circular import.

## Properties

### commands

> **commands**: readonly [`CommandInfo`](CommandInfo.md)[]

Defined in: [src/context.ts:41](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L41)

***

### fallbackLocale

> **fallbackLocale**: `string`

Defined in: [src/context.ts:43](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L43)

***

### modules

> **modules**: readonly [`ModuleInfo`](ModuleInfo.md)[]

Defined in: [src/context.ts:42](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L42)
