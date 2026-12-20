[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / BotCommandSpec

# Interface: BotCommandSpec

Defined in: [src/setup.ts:11](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L11)

## Properties

### admin?

> `optional` **admin?**: `boolean`

Defined in: [src/setup.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L16)

Admin-only commands never appear in the public menu.

***

### command

> **command**: `string`

Defined in: [src/setup.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L12)

***

### description

> **description**: `Record`\<`string`, `string`\>

Defined in: [src/setup.ts:14](https://github.com/keyvanarasteh/bot-core/blob/master/src/setup.ts#L14)

Description per locale (`en`, `tr`, …) — `fallback` wins when a locale is missing.
