[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / parseCommand

# Function: parseCommand()

> **parseCommand**(`text`, `botUsername?`): [`ParsedCommand`](../interfaces/ParsedCommand.md) \| `null`

Defined in: [src/command.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/command.ts#L12)

`/remind@MyBot 10m tea` → { name: 'remind', mention: 'MyBot', args: '10m tea' }. A command for another bot is null.

## Parameters

### text

`string`

### botUsername?

`string` = `''`

## Returns

[`ParsedCommand`](../interfaces/ParsedCommand.md) \| `null`
