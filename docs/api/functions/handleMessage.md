[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / handleMessage

# Function: handleMessage()

> **handleMessage**(`reg`, `msg`, `core`): `Promise`\<`void`\>

Defined in: [src/dispatcher.ts:44](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L44)

Order for a message: middleware → a registered command → the conversation in progress → text matchers → fallback.
Commands come before the conversation so /cancel always works mid-flow.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

### msg

[`Message`](../interfaces/Message.md)

### core

[`BotCore`](../interfaces/BotCore.md)

## Returns

`Promise`\<`void`\>
