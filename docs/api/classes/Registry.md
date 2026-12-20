[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / Registry

# Class: Registry

Defined in: [src/registry.ts:20](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L20)

What the bot answers to: commands, callback data (exact and by prefix), text, any update type,
conversations, middleware and a fallback. One instance per bot; tests build their own.

## Constructors

### Constructor

> **new Registry**(): `Registry`

#### Returns

`Registry`

## Properties

### middlewares

> `readonly` **middlewares**: [`Middleware`](../type-aliases/Middleware.md)[] = `[]`

Defined in: [src/registry.ts:21](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L21)

## Methods

### commandNames()

> **commandNames**(): `string`[]

Defined in: [src/registry.ts:35](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L35)

#### Returns

`string`[]

***

### findCallbackPrefix()

> **findCallbackPrefix**(`data`): \{ `handler`: [`CallbackHandler`](../type-aliases/CallbackHandler.md); `rest`: `string`; \} \| `null`

Defined in: [src/registry.ts:46](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L46)

#### Parameters

##### data

`string`

#### Returns

\{ `handler`: [`CallbackHandler`](../type-aliases/CallbackHandler.md); `rest`: `string`; \} \| `null`

***

### findText()

> **findText**(`text`): \{ `handler`: [`TextHandler`](../type-aliases/TextHandler.md); `params`: `string`[] \| `null`; \} \| `null`

Defined in: [src/registry.ts:52](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L52)

#### Parameters

##### text

`string`

#### Returns

\{ `handler`: [`TextHandler`](../type-aliases/TextHandler.md); `params`: `string`[] \| `null`; \} \| `null`

***

### getCallback()

> **getCallback**(`data`): [`CallbackHandler`](../type-aliases/CallbackHandler.md) \| `undefined`

Defined in: [src/registry.ts:38](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L38)

#### Parameters

##### data

`string`

#### Returns

[`CallbackHandler`](../type-aliases/CallbackHandler.md) \| `undefined`

***

### getCommand()

> **getCommand**(`name`): [`CommandHandler`](../type-aliases/CommandHandler.md) \| `undefined`

Defined in: [src/registry.ts:34](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L34)

#### Parameters

##### name

`string`

#### Returns

[`CommandHandler`](../type-aliases/CommandHandler.md) \| `undefined`

***

### getConversation()

> **getConversation**(`name`): [`ConversationHandler`](../type-aliases/ConversationHandler.md) \| `undefined`

Defined in: [src/registry.ts:84](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L84)

#### Parameters

##### name

`string`

#### Returns

[`ConversationHandler`](../type-aliases/ConversationHandler.md) \| `undefined`

***

### getFallback()

> **getFallback**(): [`TextHandler`](../type-aliases/TextHandler.md) \| `null`

Defined in: [src/registry.ts:62](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L62)

#### Returns

[`TextHandler`](../type-aliases/TextHandler.md) \| `null`

***

### getUpdate()

> **getUpdate**(`type`): [`UpdateHandler`](../type-aliases/UpdateHandler.md) \| `undefined`

Defined in: [src/registry.ts:69](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L69)

#### Parameters

##### type

`string`

#### Returns

[`UpdateHandler`](../type-aliases/UpdateHandler.md) \| `undefined`

***

### getVoice()

> **getVoice**(): [`UpdateHandler`](../type-aliases/UpdateHandler.md) \| `null`

Defined in: [src/registry.ts:65](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L65)

#### Returns

[`UpdateHandler`](../type-aliases/UpdateHandler.md) \| `null`

***

### onBusinessMessage()

> **onBusinessMessage**(`h`): `Registry`

Defined in: [src/registry.ts:81](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L81)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onCallback()

> **onCallback**(`data`, `h`): `this`

Defined in: [src/registry.ts:37](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L37)

#### Parameters

##### data

`string`

##### h

[`CallbackHandler`](../type-aliases/CallbackHandler.md)

#### Returns

`this`

***

### onCallbackPrefix()

> **onCallbackPrefix**(`prefix`, `h`): `this`

Defined in: [src/registry.ts:41](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L41)

`menu:` matches `menu:stats`; the longest prefix wins.

#### Parameters

##### prefix

`string`

##### h

[`CallbackHandler`](../type-aliases/CallbackHandler.md)

#### Returns

`this`

***

### onChannelPost()

> **onChannelPost**(`h`): `Registry`

Defined in: [src/registry.ts:74](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L74)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onChatJoinRequest()

> **onChatJoinRequest**(`h`): `Registry`

Defined in: [src/registry.ts:80](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L80)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onChatMember()

> **onChatMember**(`h`): `Registry`

Defined in: [src/registry.ts:79](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L79)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onCommand()

> **onCommand**(`name`, `h`): `this`

Defined in: [src/registry.ts:33](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L33)

#### Parameters

##### name

`string`

##### h

[`CommandHandler`](../type-aliases/CommandHandler.md)

#### Returns

`this`

***

### onConversation()

> **onConversation**(`name`, `h`): `this`

Defined in: [src/registry.ts:83](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L83)

#### Parameters

##### name

`string`

##### h

[`ConversationHandler`](../type-aliases/ConversationHandler.md)

#### Returns

`this`

***

### onEditedChannelPost()

> **onEditedChannelPost**(`h`): `Registry`

Defined in: [src/registry.ts:75](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L75)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onEditedMessage()

> **onEditedMessage**(`h`): `Registry`

Defined in: [src/registry.ts:73](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L73)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onInlineQuery()

> **onInlineQuery**(`h`): `Registry`

Defined in: [src/registry.ts:76](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L76)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onMyChatMember()

> **onMyChatMember**(`h`): `Registry`

Defined in: [src/registry.ts:78](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L78)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onPreCheckoutQuery()

> **onPreCheckoutQuery**(`h`): `Registry`

Defined in: [src/registry.ts:77](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L77)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`Registry`

***

### onText()

> **onText**(`match`, `h`): `this`

Defined in: [src/registry.ts:51](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L51)

#### Parameters

##### match

`TextMatch`

##### h

[`TextHandler`](../type-aliases/TextHandler.md)

#### Returns

`this`

***

### onUpdate()

> **onUpdate**(`type`, `h`): `this`

Defined in: [src/registry.ts:68](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L68)

Any update type other than message and callback_query. It also needs a handlers/<type>.ts entry.

#### Parameters

##### type

[`UpdateType`](../type-aliases/UpdateType.md)

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`this`

***

### onVoice()

> **onVoice**(`h`): `this`

Defined in: [src/registry.ts:64](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L64)

#### Parameters

##### h

[`UpdateHandler`](../type-aliases/UpdateHandler.md)

#### Returns

`this`

***

### setFallback()

> **setFallback**(`h`): `this`

Defined in: [src/registry.ts:61](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L61)

#### Parameters

##### h

[`TextHandler`](../type-aliases/TextHandler.md)

#### Returns

`this`

***

### updateTypes()

> **updateTypes**(): [`UpdateType`](../type-aliases/UpdateType.md)[]

Defined in: [src/registry.ts:71](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L71)

The update types registered with onUpdate (and its aliases): setWebhook adds them to allowed_updates.

#### Returns

[`UpdateType`](../type-aliases/UpdateType.md)[]

***

### use()

> **use**(`mw`): `this`

Defined in: [src/registry.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/registry.ts#L31)

#### Parameters

##### mw

[`Middleware`](../type-aliases/Middleware.md)

#### Returns

`this`
