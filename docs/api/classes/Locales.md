[**@tgstack/bot-core**](../README.md)

***

[@tgstack/bot-core](../README.md) / Locales

# Class: Locales

Defined in: [src/i18n.ts:9](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L9)

Dictionaries per locale, `{name}` placeholders. A missing key falls back to the default locale, then to
the key itself, so a gap shows up in the chat instead of crashing. Escape parameters yourself for HTML.

## Constructors

### Constructor

> **new Locales**(`fallback?`): `Locales`

Defined in: [src/i18n.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L12)

#### Parameters

##### fallback?

`string` = `'en'`

#### Returns

`Locales`

## Properties

### fallback

> `readonly` **fallback**: `string` = `'en'`

Defined in: [src/i18n.ts:12](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L12)

## Methods

### define()

> **define**(`locale`, `dict`): `this`

Defined in: [src/i18n.ts:14](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L14)

#### Parameters

##### locale

`string`

##### dict

[`Dictionary`](../type-aliases/Dictionary.md)

#### Returns

`this`

***

### detect()

> **detect**(`languageCode?`, `preferred?`): `string`

Defined in: [src/i18n.ts:31](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L31)

The user's chosen locale, else Telegram's language_code (also its base, "pt-br" → "pt"), else the fallback.

#### Parameters

##### languageCode?

`string` \| `null`

##### preferred?

`string` \| `null`

#### Returns

`string`

***

### extend()

> **extend**(`locale`, `dict`): `this`

Defined in: [src/i18n.ts:20](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L20)

Adds keys to a locale (creating it if needed); a key defined again replaces the earlier text.

#### Parameters

##### locale

`string`

##### dict

[`Dictionary`](../type-aliases/Dictionary.md)

#### Returns

`this`

***

### has()

> **has**(`locale`): `boolean`

Defined in: [src/i18n.ts:25](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L25)

#### Parameters

##### locale

`string`

#### Returns

`boolean`

***

### keys()

> **keys**(`locale`): `string`[]

Defined in: [src/i18n.ts:28](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L28)

The keys one locale defines: tests compare them, so no language silently lacks a text.

#### Parameters

##### locale

`string`

#### Returns

`string`[]

***

### list()

> **list**(): `string`[]

Defined in: [src/i18n.ts:26](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L26)

#### Returns

`string`[]

***

### t()

> **t**(`locale`, `key`, `params?`): `string`

Defined in: [src/i18n.ts:36](https://github.com/keyvanarasteh/bot-core/blob/master/src/i18n.ts#L36)

#### Parameters

##### locale

`string`

##### key

`string`

##### params?

`Record`\<`string`, `unknown`\> = `{}`

#### Returns

`string`
