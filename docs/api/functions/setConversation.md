[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / setConversation

# Function: setConversation()

> **setConversation**(`c`, `name`, `state?`): `Promise`\<[`Session`](../interfaces/Session.md)\>

Defined in: [src/conversation.ts:9](https://github.com/keyvanarasteh/bot-core/blob/master/src/conversation.ts#L9)

A conversation is a flat state machine in `session.conv`. While one is set, the next message
(that is not a command) goes to its handler, registered with `registry.onConversation(name, ...)`.

## Parameters

### c

[`AppContext`](../classes/AppContext.md)

### name

`string`

### state?

`Omit`\<[`ConversationState`](../interfaces/ConversationState.md), `"name"`\> = `{}`

## Returns

`Promise`\<[`Session`](../interfaces/Session.md)\>
