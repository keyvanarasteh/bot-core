[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / dispatchUpdate

# Function: dispatchUpdate()

> **dispatchUpdate**(`reg`, `update`, `core`): `Promise`\<`void`\>

Defined in: [src/dispatcher.ts:155](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L155)

Route a raw Telegram update to the right handler — the webhook's whole job, minus the engine.
Message-like types, callbacks, inline and pre-checkout get their specialist dispatchers; every
other type goes to whatever was registered with `onUpdate(type, …)`.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

### update

[`Update`](../interfaces/Update.md)

### core

[`BotCore`](../interfaces/BotCore.md)

## Returns

`Promise`\<`void`\>
