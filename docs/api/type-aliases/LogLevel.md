[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / LogLevel

# Type Alias: LogLevel

> **LogLevel** = `"debug"` \| `"info"` \| `"warn"` \| `"error"`

Defined in: [src/logger.ts:7](https://github.com/keyvanarasteh/bot-core/blob/master/src/logger.ts#L7)

A logger whose every line carries its scope (the update kind, chat and user, or a task name).
Ported from workers-lab `core/logger.ts`; the console is the default sink so the package
needs no edge/log dependency. Pass your own sink through `LoggerSink` when you want
structured logging in the Worker.
