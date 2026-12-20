[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / AppContext

# Class: AppContext\<P\>

Defined in: [src/context.ts:78](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L78)

Everything a command, callback, conversation or middleware needs for one update:
who and where, the session, the user's row, the locale, and reply helpers that never throw for
ordinary chat failures (see send.ts). Built once per update by `buildContext`.

## Type Parameters

### P

`P` = `unknown`

## Constructors

### Constructor

> **new AppContext**\<`P`\>(`kind`, `payload`, `core`, `chatId`, `userId`, `from`, `message`, `session`, `update?`): `AppContext`\<`P`\>

Defined in: [src/context.ts:93](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L93)

#### Parameters

##### kind

`string`

##### payload

`P`

##### core

[`BotCore`](../interfaces/BotCore.md)

##### chatId

`number` \| `null`

##### userId

`number` \| `null`

##### from

[`User`](../interfaces/User.md) \| `null`

##### message

[`Message`](../interfaces/Message.md) \| `null`

##### session

[`Session`](../interfaces/Session.md)

##### update?

[`Update`](../interfaces/Update.md)

#### Returns

`AppContext`\<`P`\>

## Properties

### answerInline?

> `optional` **answerInline?**: (`results`, `extra?`) => `Promise`\<`unknown`\>

Defined in: [src/context.ts:87](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L87)

set by the inline / pre-checkout dispatchers

#### Parameters

##### results

[`InlineQueryResultArticle`](../interfaces/InlineQueryResultArticle.md)[]

##### extra?

###### cache_time?

`number`

#### Returns

`Promise`\<`unknown`\>

***

### answerPreCheckout?

> `optional` **answerPreCheckout?**: (`ok`, `errorMessage?`) => `Promise`\<`unknown`\>

Defined in: [src/context.ts:88](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L88)

#### Parameters

##### ok

`boolean`

##### errorMessage?

`string`

#### Returns

`Promise`\<`unknown`\>

***

### chatId

> `readonly` **chatId**: `number` \| `null`

Defined in: [src/context.ts:97](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L97)

***

### core

> `readonly` **core**: [`BotCore`](../interfaces/BotCore.md)

Defined in: [src/context.ts:96](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L96)

***

### from

> `readonly` **from**: [`User`](../interfaces/User.md) \| `null`

Defined in: [src/context.ts:99](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L99)

***

### kind

> `readonly` **kind**: `string`

Defined in: [src/context.ts:94](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L94)

***

### locale

> **locale**: `string` = `'en'`

Defined in: [src/context.ts:84](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L84)

set by i18nMiddleware

***

### logger

> `readonly` **logger**: [`Logger`](../interfaces/Logger.md)

Defined in: [src/context.ts:90](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L90)

***

### message

> `readonly` **message**: [`Message`](../interfaces/Message.md) \| `null`

Defined in: [src/context.ts:100](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L100)

***

### payload

> `readonly` **payload**: `P`

Defined in: [src/context.ts:95](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L95)

***

### responded

> **responded**: `boolean` = `false`

Defined in: [src/context.ts:80](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L80)

set by a middleware or handler that has dealt with the update; the chain stops there

***

### session

> **session**: [`Session`](../interfaces/Session.md)

Defined in: [src/context.ts:101](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L101)

***

### t

> **t**: (`key`, `params?`) => `string`

Defined in: [src/context.ts:85](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L85)

#### Parameters

##### key

`string`

##### params?

`Record`\<`string`, `unknown`\>

#### Returns

`string`

***

### update?

> `readonly` `optional` **update?**: [`Update`](../interfaces/Update.md)

Defined in: [src/context.ts:102](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L102)

***

### user

> **user**: [`TrackedUser`](../interfaces/TrackedUser.md) \| `null` = `null`

Defined in: [src/context.ts:82](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L82)

set by trackUserMiddleware

***

### userId

> `readonly` **userId**: `number` \| `null`

Defined in: [src/context.ts:98](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L98)

## Accessors

### api

#### Get Signature

> **get** **api**(): [`BotApi`](BotApi.md)

Defined in: [src/context.ts:107](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L107)

##### Returns

[`BotApi`](BotApi.md)

***

### data

#### Get Signature

> **get** **data**(): `string`

Defined in: [src/context.ts:111](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L111)

callback data, or ''

##### Returns

`string`

***

### isCallbackAnswered

#### Get Signature

> **get** **isCallbackAnswered**(): `boolean`

Defined in: [src/context.ts:115](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L115)

##### Returns

`boolean`

***

### isGroup

#### Get Signature

> **get** **isGroup**(): `boolean`

Defined in: [src/context.ts:114](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L114)

##### Returns

`boolean`

***

### isPrivate

#### Get Signature

> **get** **isPrivate**(): `boolean`

Defined in: [src/context.ts:113](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L113)

##### Returns

`boolean`

***

### messageId

#### Get Signature

> **get** **messageId**(): `number` \| `undefined`

Defined in: [src/context.ts:112](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L112)

##### Returns

`number` \| `undefined`

***

### text

#### Get Signature

> **get** **text**(): `string`

Defined in: [src/context.ts:109](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L109)

the message text, or ''

##### Returns

`string`

***

### topicId

#### Get Signature

> **get** **topicId**(): `number` \| `undefined`

Defined in: [src/context.ts:131](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L131)

Forum-topic id inherited from the incoming message (forum chats); `extra.message_thread_id` overrides.

##### Returns

`number` \| `undefined`

## Methods

### answer()

> **answer**(`text?`, `extra?`): `Promise`\<`true` \| `null`\>

Defined in: [src/context.ts:168](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L168)

Answers the callback query, at most once; the dispatcher answers it anyway if you do not.

#### Parameters

##### text?

`string`

##### extra?

###### show_alert?

`boolean`

#### Returns

`Promise`\<`true` \| `null`\>

***

### edit()

> **edit**(`text`, `extra?`): `Promise`\<`true` \| [`Message`](../interfaces/Message.md) \| `null`\>

Defined in: [src/context.ts:157](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L157)

Edits the message a button belongs to; anywhere else it replies.

#### Parameters

##### text

`string`

##### extra?

###### rows?

([`InlineKeyboardButton`](../interfaces/InlineKeyboardButton.md) \| [`Btn`](../interfaces/Btn.md))[][]

#### Returns

`Promise`\<`true` \| [`Message`](../interfaces/Message.md) \| `null`\>

***

### reply()

> **reply**(`text`, `extra?`): `Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

Defined in: [src/context.ts:135](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L135)

#### Parameters

##### text

`string`

##### extra?

`Extra` = `{}`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

***

### replyChunked()

> **replyChunked**(`text`, `extra?`): `Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

Defined in: [src/context.ts:145](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L145)

A long text in pieces under Telegram's limit; the extra (keyboard) goes on the last piece.

#### Parameters

##### text

`string`

##### extra?

`Extra` = `{}`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

***

### replyWithKeyboard()

> **replyWithKeyboard**(`text`, `rows`, `extra?`): `Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

Defined in: [src/context.ts:152](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L152)

#### Parameters

##### text

`string`

##### rows

([`InlineKeyboardButton`](../interfaces/InlineKeyboardButton.md) \| [`Btn`](../interfaces/Btn.md))[][]

##### extra?

`Extra` = `{}`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md) \| `null`\>

***

### resetState()

> **resetState**(): `Promise`\<`void`\>

Defined in: [src/context.ts:187](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L187)

#### Returns

`Promise`\<`void`\>

***

### setSession()

> **setSession**(`next`): `Promise`\<`void`\>

Defined in: [src/context.ts:182](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L182)

#### Parameters

##### next

[`Session`](../interfaces/Session.md)

#### Returns

`Promise`\<`void`\>

***

### setState()

> **setState**(`patch`): `Promise`\<[`Session`](../interfaces/Session.md)\>

Defined in: [src/context.ts:176](https://github.com/keyvanarasteh/bot-core/blob/master/src/context.ts#L176)

#### Parameters

##### patch

[`Session`](../interfaces/Session.md)

#### Returns

`Promise`\<[`Session`](../interfaces/Session.md)\>
