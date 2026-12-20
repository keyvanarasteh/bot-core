[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / LoggerSink

# Type Alias: LoggerSink

> **LoggerSink** = (`level`, `msg`, `data`) => `void`

Defined in: [src/logger.ts:17](https://github.com/keyvanarasteh/bot-core/blob/master/src/logger.ts#L17)

Where log lines go. Defaults to console; swap in `console.log`-shaped JSON logging.

## Parameters

### level

[`LogLevel`](LogLevel.md)

### msg

`string`

### data

`Record`\<`string`, `unknown`\>

## Returns

`void`
