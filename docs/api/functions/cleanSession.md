[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / cleanSession

# Function: cleanSession()

> **cleanSession**(`s`): [`Session`](../interfaces/Session.md)

Defined in: [src/session.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/session.ts#L31)

Drops undefined fields, so `setState({ conv: undefined })` really removes the conversation.

## Parameters

### s

[`Session`](../interfaces/Session.md)

## Returns

[`Session`](../interfaces/Session.md)
