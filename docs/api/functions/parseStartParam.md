[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / parseStartParam

# Function: parseStartParam()

> **parseStartParam**(`args`): \{ `args`: `string`[]; `name`: `string`; `raw`: `string`; \} \| `null`

Defined in: [src/deeplink.ts:4](https://github.com/keyvanarasteh/bot-core/blob/master/src/deeplink.ts#L4)

`t.me/<bot>?start=<payload>` arrives as `/start <payload>`. Payload: `name_arg1_arg2` or `name:arg1:arg2`.

## Parameters

### args

`string`

## Returns

\{ `args`: `string`[]; `name`: `string`; `raw`: `string`; \} \| `null`
