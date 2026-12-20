[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / allowedUpdates

# Function: allowedUpdates()

> **allowedUpdates**(`reg`): [`UpdateType`](../type-aliases/UpdateType.md)[]

Defined in: [src/dispatcher.ts:180](https://github.com/keyvanarasteh/bot-core/blob/master/src/dispatcher.ts#L180)

The update types `setWebhook` should ask for: messages, buttons, the bot's own membership
(blocked/unblocked), and every type registered with onUpdate. Telegram never sends anything else.

## Parameters

### reg

[`Registry`](../classes/Registry.md)

## Returns

[`UpdateType`](../type-aliases/UpdateType.md)[]
