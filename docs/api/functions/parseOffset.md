[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / parseOffset

# Function: parseOffset()

> **parseOffset**(`text`): `number` \| `null`

Defined in: [src/time.ts:41](https://github.com/keyvanarasteh/bot-core/blob/master/src/time.ts#L41)

"+3", "-5", "+05:30", "UTC+3" → minutes; null when it is not an offset between -12:00 and +14:00.

## Parameters

### text

`string`

## Returns

`number` \| `null`
