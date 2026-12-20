[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / SeenUpdates

# Class: SeenUpdates

Defined in: [src/seen.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/seen.ts#L12)

## Constructors

### Constructor

> **new SeenUpdates**(`kv`, `ttlSeconds?`): `SeenUpdates`

Defined in: [src/seen.ts:13](https://github.com/keyvanarasteh/bot-core/blob/master/src/seen.ts#L13)

#### Parameters

##### kv

[`KeyValueStore`](../interfaces/KeyValueStore.md)

##### ttlSeconds?

`number` = `SEEN_TTL_SECONDS`

#### Returns

`SeenUpdates`

## Methods

### claim()

> **claim**(`updateId`): `Promise`\<`boolean`\>

Defined in: [src/seen.ts:16](https://github.com/keyvanarasteh/bot-core/blob/master/src/seen.ts#L16)

Claim an update id. false = already handled. A store error lets the update through.

#### Parameters

##### updateId

`number`

#### Returns

`Promise`\<`boolean`\>
