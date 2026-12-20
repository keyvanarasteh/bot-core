[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / verifyWebhookSecret

# Function: verifyWebhookSecret()

> **verifyWebhookSecret**(`received`, `expected`): `boolean`

Defined in: [src/webhook.ts:14](https://github.com/keyvanarasteh/bot-core/blob/master/src/webhook.ts#L14)

The webhook secret check: no configured secret = closed. Telegram echoes the token set in setWebhook.

## Parameters

### received

`string` \| `null` \| `undefined`

### expected

`string` \| `null` \| `undefined`

## Returns

`boolean`
