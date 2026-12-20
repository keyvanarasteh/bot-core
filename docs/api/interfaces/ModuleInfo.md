[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / ModuleInfo

# Interface: ModuleInfo

Defined in: [src/context.ts:30](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L30)

The slice of a module that /help, /privacy and /forget talk about.

## Properties

### forget?

> `optional` **forget?**: (`userId`) => `Promise`\<`void`\>

Defined in: [src/context.ts:35](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L35)

For /forget: delete everything this module stores about the user.

#### Parameters

##### userId

`number`

#### Returns

`Promise`\<`void`\>

***

### name

> **name**: `string`

Defined in: [src/context.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L31)

***

### privacy?

> `optional` **privacy?**: `Record`\<`string`, `string`\>

Defined in: [src/context.ts:33](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L33)

For /privacy: one sentence per locale saying what this module stores and for how long.
