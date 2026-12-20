[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / handlePreCheckout

# Function: handlePreCheckout()

> **handlePreCheckout**(`reg`, `q`, `core`): `Promise`\<`void`\>

Defined in: [src/dispatcher.ts:126](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L126)

A pre-checkout query must be answered within 10 s or the payment fails: anything unanswered is rejected.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

### q

[`PreCheckoutQuery`](../interfaces/PreCheckoutQuery.md)

### core

[`BotCore`](../interfaces/BotCore.md)

## Returns

`Promise`\<`void`\>
