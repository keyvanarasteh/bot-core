[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / BotApi

# Class: BotApi

Defined in: [src/api.ts:37](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L37)

The Bot API over fetch. The token is part of the URL, so this class never logs URLs and its
errors carry only the method name and Telegram's description.

## Constructors

### Constructor

> **new BotApi**(`token`, `base?`): `BotApi`

Defined in: [src/api.ts:38](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L38)

#### Parameters

##### token

`string`

##### base?

`string` = `'https://api.telegram.org'`

#### Returns

`BotApi`

## Methods

### answerCallbackQuery()

> **answerCallbackQuery**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:82](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L82)

#### Parameters

##### p

###### callback_query_id

`string`

###### show_alert?

`boolean`

###### text?

`string`

#### Returns

`Promise`\<`true`\>

***

### answerInlineQuery()

> **answerInlineQuery**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:72](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L72)

#### Parameters

##### p

###### cache_time?

`number`

###### inline_query_id

`string`

###### is_personal?

`boolean`

###### results

[`InlineQueryResultArticle`](../interfaces/InlineQueryResultArticle.md)[]

#### Returns

`Promise`\<`true`\>

***

### answerPreCheckoutQuery()

> **answerPreCheckoutQuery**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:75](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L75)

#### Parameters

##### p

###### error_message?

`string`

###### ok

`boolean`

###### pre_checkout_query_id

`string`

#### Returns

`Promise`\<`true`\>

***

### call()

> **call**\<`T`\>(`method`, `params?`): `Promise`\<`T`\>

Defined in: [src/api.ts:40](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L40)

#### Type Parameters

##### T

`T`

#### Parameters

##### method

`string`

##### params?

`object` = `{}`

#### Returns

`Promise`\<`T`\>

***

### deleteWebhook()

> **deleteWebhook**(): `Promise`\<`true`\>

Defined in: [src/api.ts:86](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L86)

#### Returns

`Promise`\<`true`\>

***

### downloadFile()

> **downloadFile**(`filePath`): `Promise`\<`ArrayBuffer`\>

Defined in: [src/api.ts:54](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L54)

#### Parameters

##### filePath

`string`

#### Returns

`Promise`\<`ArrayBuffer`\>

***

### editMessageText()

> **editMessageText**(`p`): `Promise`\<`true` \| [`Message`](../interfaces/Message.md)\>

Defined in: [src/api.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L71)

#### Parameters

##### p

[`EditMessageTextParams`](../interfaces/EditMessageTextParams.md)

#### Returns

`Promise`\<`true` \| [`Message`](../interfaces/Message.md)\>

***

### getChat()

> **getChat**(`p`): `Promise`\<[`Chat`](../interfaces/Chat.md)\>

Defined in: [src/api.ts:78](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L78)

#### Parameters

##### p

###### chat_id

`string` \| `number`

#### Returns

`Promise`\<[`Chat`](../interfaces/Chat.md)\>

***

### getChatMember()

> **getChatMember**(`p`): `Promise`\<[`ChatMember`](../interfaces/ChatMember.md)\>

Defined in: [src/api.ts:79](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L79)

#### Parameters

##### p

###### chat_id

`string` \| `number`

###### user_id

`number`

#### Returns

`Promise`\<[`ChatMember`](../interfaces/ChatMember.md)\>

***

### getChatMemberCount()

> **getChatMemberCount**(`p`): `Promise`\<`number`\>

Defined in: [src/api.ts:80](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L80)

#### Parameters

##### p

###### chat_id

`string` \| `number`

#### Returns

`Promise`\<`number`\>

***

### getFile()

> **getFile**(`file_id`): `Promise`\<\{ `file_id`: `string`; `file_path?`: `string`; `file_size?`: `number`; \}\>

Defined in: [src/api.ts:53](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L53)

#### Parameters

##### file\_id

`string`

#### Returns

`Promise`\<\{ `file_id`: `string`; `file_path?`: `string`; `file_size?`: `number`; \}\>

***

### getMe()

> **getMe**(): `Promise`\<[`User`](../interfaces/User.md)\>

Defined in: [src/api.ts:52](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L52)

#### Returns

`Promise`\<[`User`](../interfaces/User.md)\>

***

### getWebhookInfo()

> **getWebhookInfo**(): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/api.ts:87](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L87)

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### leaveChat()

> **leaveChat**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:81](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L81)

#### Parameters

##### p

###### chat_id

`string` \| `number`

#### Returns

`Promise`\<`true`\>

***

### sendDocument()

> **sendDocument**(`chat_id`, `document`, `opts?`): `Promise`\<[`Message`](../interfaces/Message.md)\>

Defined in: [src/api.ts:104](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L104)

sendDocument by URL, re-used file_id or raw bytes. Caption ≤ 1024, bytes ≤ maxBytes (document 50 MB).

#### Parameters

##### chat\_id

`string` \| `number`

##### document

`FileRef`

##### opts?

###### allowedMimes?

`string`[]

###### caption?

`string`

###### maxBytes?

`number`

###### message_thread_id?

`number`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md)\>

***

### sendMessage()

> **sendMessage**(`p`): `Promise`\<[`Message`](../interfaces/Message.md)\>

Defined in: [src/api.ts:70](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L70)

#### Parameters

##### p

[`SendMessageParams`](../interfaces/SendMessageParams.md)

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md)\>

***

### sendPhoto()

> **sendPhoto**(`chat_id`, `photo`, `opts?`): `Promise`\<[`Message`](../interfaces/Message.md)\>

Defined in: [src/api.ts:95](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L95)

sendPhoto by URL, re-used file_id or raw bytes. Caption ≤ 1024, bytes ≤ maxBytes (photo 10 MB).

#### Parameters

##### chat\_id

`string` \| `number`

##### photo

`FileRef`

##### opts?

###### allowedMimes?

`string`[]

###### caption?

`string`

###### maxBytes?

`number`

###### message_thread_id?

`number`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md)\>

***

### sendVoiceBytes()

> **sendVoiceBytes**(`chat_id`, `oggBytes`, `caption?`, `reply_to_message_id?`): `Promise`\<[`Message`](../interfaces/Message.md)\>

Defined in: [src/api.ts:59](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L59)

#### Parameters

##### chat\_id

`string` \| `number`

##### oggBytes

`ArrayBuffer`

##### caption?

`string`

##### reply\_to\_message\_id?

`number`

#### Returns

`Promise`\<[`Message`](../interfaces/Message.md)\>

***

### setChatMenuButton()

> **setChatMenuButton**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:90](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L90)

The button next to the message field. `web_app` opens the Mini App; Telegram wants an https URL.

#### Parameters

##### p

###### chat_id?

`number`

###### menu_button

\{ `text`: `string`; `type`: `"web_app"`; `web_app`: \{ `url`: `string`; \}; \} \| \{ `type`: `"commands"` \| `"default"`; \}

#### Returns

`Promise`\<`true`\>

***

### setMyCommands()

> **setMyCommands**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:88](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L88)

#### Parameters

##### p

###### commands

`object`[]

###### language_code?

`string`

#### Returns

`Promise`\<`true`\>

***

### setWebhook()

> **setWebhook**(`p`): `Promise`\<`true`\>

Defined in: [src/api.ts:83](https://github.com/keyvanarasteh/bot-core/blob/master/src/api.ts#L83)

#### Parameters

##### p

###### allowed_updates

`string`[]

###### drop_pending_updates?

`boolean`

###### max_connections?

`number`

###### secret_token

`string`

###### url

`string`

#### Returns

`Promise`\<`true`\>
