[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / runMiddleware

# Function: runMiddleware()

> **runMiddleware**(`reg`, `c`): `Promise`\<`boolean`\>

Defined in: [src/dispatcher.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L16)

Runs the middleware chain. True only when every middleware called next() and none set `responded`,
so a middleware that forgets next() stops the update instead of letting it through.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

### c

[`AppContext`](../classes/AppContext.md)

## Returns

`Promise`\<`boolean`\>
