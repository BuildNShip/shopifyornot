---
title: "Custom Pixi Templates With Liquid and Schema"
description: "Part 15 of our Pixi series: build a custom Shopify invoice template with Liquid and a schema, so your team gets no-code settings in the Customize panel."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Liquid", "Schema", "Tutorial"]
keywords: ["Pixi Order Printer Liquid", "Shopify invoice template Liquid", "Pixi schema settings", "custom invoice template Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-liquid-schema-custom-templates.webp"
    alt: "Poster-style cover: 'Built once, edited by all' in burgundy beside Liquid code in Pixi's template editor."
---

A fully custom invoice template is great until someone on your team needs to change a label and has to wait for the developer. The fix is a template that a developer builds once, with settings anyone can change without code. Pixi Order Printer, the app we build, supports this with Liquid for the layout and a schema for the settings.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 15 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

After [part 14](/blog/pixi-currency-format-international-orders), Nisha’s documents covered online orders, market sales, boutiques and overseas customers. Over the months she had also collected small code changes across several templates, and she was the only one who knew where they were.

She asked a developer friend to build one custom invoice template from scratch. Her brief was simple: the layout can be custom, but Arjun and she must be able to turn the logo on and off, change labels and pick colours from the Customize panel, without opening the code.

## Why it matters

The **Customize template** panel is what makes Pixi usable without code: logo, colours, labels and which details to show. A template gets those settings from its schema. If a template has no schema, the panel has nothing to show, and every small change means editing code.

A schema lets a developer decide which parts of a custom template stay adjustable, so day-to-day changes stay with the store team.

## When to use it

- A developer is building or heavily changing a template and the team still needs no-code settings.
- A template shows **No-Code Customizations Unavailable** and you want to add settings to it.
- If you only need a design change and don’t write code, try Pixi AI first (see [part 11](/blog/pixi-ai-template-editor)), or pick a template that already has settings (see [part 2](/blog/pixi-create-invoice-template)).

## The plan rule to know first

This is an advanced feature for developers. Editing the Liquid or the schema counts as a code change.

Code editing is a **Plus** plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused.

## Liquid in Pixi

Pixi uses LiquidJS by harttle for its templates. The docs describe it as a simple, expressive, safe and Shopify-compatible template language.

Filters change how a value is shown without changing the underlying data:

```liquid
{{ variable_name | filter_name: parameter }}
```

LiquidJS’s 52 built-in filters are available, including `date`, `default`, number filters like `round`, `plus`, `minus` and `times`, and text filters such as `upcase`, `replace`, `truncate` and `strip_html`. Pixi’s docs list two of its own: **Barcode** and **QR Code** (see [part 13](/blog/pixi-barcode-qr-code-shopify-invoice)). Its templates also use money filters such as `money_format` (see [part 14](/blog/pixi-currency-format-international-orders)).

## When a template says “No-code customizations unavailable”

Some templates show **No-Code Customizations Unavailable** in the Customize panel. The message gives you two ways forward:

- **Pick another template.** Click **explore other templates** to choose one that has no-code settings.
- **Edit the code.** Click **code editor** to change the template’s Liquid code directly. To add no-code settings yourself, open the **Schema** tab and click **Initialize**.

## Build the schema

1. Open the template, click **Customize**, then **Code editor** → **Schema**.
2. If the template has no schema yet, click **Initialize**.
3. Add sections and settings in JSON. The format is close to Shopify’s section settings.

The docs example:

```json
{
  "sections": [
    {
      "id": "overview",
      "name": "Overview",
      "settings": [
        { "type": "checkbox", "id": "logo_show", "label": "Show logo", "default": true },
        { "type": "image_picker", "id": "logo", "label": "Logo", "default": "defaults:store_logo", "visible_if": "{{config.overview.logo_show}}" }
      ]
    }
  ]
}
```

Section `id` and `name` are required. Setting ids must be unique within a section.

4. Read a value in Liquid as `{{ config.<section_id>.<setting_id> }}`, for example `{{ config.overview.logo }}`.

### Keys every setting can have

| Key | Required | What it does |
| --- | --- | --- |
| `type` | Yes | One of the setting types |
| `id` | Yes | Name used in Liquid |
| `label` | Yes | Label shown in the panel |
| `info` | No | Help text under the field |
| `visible_if` | No | Shows the setting only when this is true, e.g. `"{{config.overview.logo_show}}"` |
| `translatable` | No | Set to false to hide the translate button for this setting |

### Setting types

- **Text and numbers:** `text`, `textarea`, `richtext`, `number`, and `range` (with `min`, `max`, optional `prefix` and `suffix`).
- **Choices:** `checkbox` (true / false) and `select` (with `options` of `value` and `label`).
- **Style:** `color` (hex colour), `image_picker` (an image URL, or `"defaults:store_logo"` / `"defaults:store_signature"` to use the logo or signature from Settings) and `font_picker` (a font name and Google Fonts CSS URL).
- **Columns:** `sort`, a list of option values in order, with optional `editableLabels`. It lets merchants reorder columns.
- **Metafields:** `metafields_product`, `metafields_variant`, `metafields_order` and `metafields_draft_order` add an **Add Metafield** picker (see [part 12](/blog/pixi-show-metafields-on-invoice)).
- **Headings:** `header` adds a heading inside the panel, using `content` (no id or label).

## Tips

- **Use `visible_if` to keep the panel short.** Hide follow-up settings, like the logo picker, until the setting they depend on is turned on.
- **Use the store defaults.** `defaults:store_logo` and `defaults:store_signature` pull from Settings, so the team updates them in one place.

## How Nisha uses it now

Nisha’s developer built the custom invoice with a schema for the logo, labels, colours and column order. Arjun and Nisha change those from the Customize panel, and the developer only opens the code for real layout work. Her store’s paperwork now has a home for every kind of order, and the series comes full circle.

## FAQ

### What version of Liquid does Pixi use?

Pixi uses LiquidJS, a Shopify-compatible template language, with its built-in filters plus Pixi’s barcode and QR code filters.

### How do I add no-code settings to a custom invoice template?

Open the template’s Code editor, go to the Schema tab, click Initialize if needed, and define sections and settings in JSON.

### Why does my Pixi template say “No-code customizations unavailable”?

The template has no schema, so the Customize panel has nothing to show. Pick another template or add a schema in the code editor.

### How do I read a schema setting in Liquid?

Use `{{ config.<section_id>.<setting_id> }}`, for example `{{ config.overview.logo }}`.

### What happens to code-edited templates on lower plans?

Code editing is a Plus plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused.

**Back to the start:** [Pixi series](/blog/pixi-order-printer-shopify-guide).
