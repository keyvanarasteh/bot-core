[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / KeyValuePutOptions

# Interface: KeyValuePutOptions

Defined in: [src/storage.ts:13](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L13)

## Properties

### ttlSeconds?

> `optional` **ttlSeconds?**: `number`

Defined in: [src/storage.ts:15](https://github.com/keyvanarasteh/bot-core/blob/master/src/storage.ts#L15)

Seconds before the entry may be dropped. Backends may round (Workers KV: ≥ 60).
