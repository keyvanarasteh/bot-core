[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / parseRemind

# Function: parseRemind()

> **parseRemind**(`args`): \{ `seconds`: `number`; `text`: `string`; \} \| `null`

Defined in: [src/time.ts:57](https://github.com/keyvanarasteh/bot-core/blob/master/src/time.ts#L57)

Parses a reminder argument like `10m tea` / `1h check the oven` into a
duration + text. Rejects < 10 s and > 30 days (MAX_REMINDER_SECONDS).

## Parameters

### args

`string`

## Returns

\{ `seconds`: `number`; `text`: `string`; \} \| `null`
