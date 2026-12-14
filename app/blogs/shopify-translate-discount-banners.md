---
title: "Translate Shopify Discount Banners Into Other Languages"
description: "Show Hype Discounts banners, bars, pop-ups and volume blocks in each shopper’s language: set up translations, use Auto-translate, and how fallbacks work."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Translations", "Shopify Markets", "Tutorial"]
keywords: ["shopify translate discount banner", "shopify multilingual discount banner", "translate announcement bar shopify", "Hype Discounts translations"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-translate-discount-banners.webp"
    alt: "Poster-style cover: “One banner, every language” in blue beside a default banner, its French translation, and an untranslated German row falling back to default."
---

If your Shopify store sells in more than one language, an English-only discount banner can stand out on an otherwise translated page. Hype Discounts can now show its block text in the shopper’s storefront language. This guide covers which blocks you can translate, how to set it up, what **Auto-translate** does, and what shoppers see when a translation is missing.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 10, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield of Ridgeline Roasters ships to the US, Canada and the UK. Her store already shows French to shoppers in Quebec, but her holiday Progress banner still said “Add $18.50 more for a free mug” in English on French pages.

She didn’t want a separate campaign for French shoppers, with its own goals and dates to keep in sync. She wanted the same campaign to speak both languages.

She decided to add French text to the blocks she already had, and to let anything she didn’t translate fall back to English.

## Which Hype blocks can be translated

Per [Hype’s translation page](https://discount-docs.usehype.com/docs/translate-block-text-3bc9766a-f847-4fbd-a089-2bdcab497edc), translations are available for these blocks:

- **Banner**
- **Announcement Bar**
- **Toast (Pop-up)**
- **Gift banner**
- **Progress banner**
- **Volume discount selector**
- **Volume discount table**

Text inside **Hype Cart**, the separate cart drawer app, is translated in Hype Cart rather than here. Our guide to the [cart drawer progress bar](/blog/shopify-cart-drawer-progress-bar) covers how those goals show.

## Before you start: publish the language in Shopify

Hype shows a translation only in a language your storefront actually offers. So the docs’ first step is to publish the languages in Shopify. If French isn’t published on your store, there’s no French page for the banner to translate into.

## How to translate a discount block

1. Open your campaign’s **Campaign blocks** step.
2. Open the block you want to translate.
3. Under **Content**, choose a language from **Content language**. The default option includes your store’s primary language.
4. Enter your translated text, or click **Auto-translate** to fill empty translations from the default text. Existing translations are kept.
5. Review the wording and the preview. Keep variables such as `{{discount}}` unchanged.
6. Click **Save** to apply your changes.
7. Switch languages on your storefront to check the result.

![Hype Discounts block editor with Content language set to German, the Auto-translate button, and a Header field containing {{pending_amount}} and {{next_discount}} variables.](/blog/hype/translate-block-text.webp)

*Screenshot: [Hype Discounts docs](https://discount-docs.usehype.com/docs/translate-block-text-3bc9766a-f847-4fbd-a089-2bdcab497edc).*

## Keep the variables as they are

Variables like `{{pending_amount}}` and `{{next_discount}}` fill in live values, such as how much more a shopper needs to spend. Translate the words around them, not the variables themselves. A renamed variable stops working, and a misspelled one can show “undefined” on the banner. Our [banner text and variables guide](/blog/shopify-discount-banner-text-variables) lists every variable and where it works.

## What Auto-translate does

- It appears after you select a language other than the default.
- It fills **empty** translation fields from your default text. Fields you’ve already translated are left alone.
- It’s unavailable when there’s no remaining text to translate.
- Its results aren’t saved until you click **Save**, so review them before you leave the editor.

Machine translation of short promo lines can read oddly. If you have a native speaker on hand, a quick read of the Auto-translate output is worth it.

## What shoppers see when a translation is missing

Hype falls back in steps:

1. Shoppers see their language’s translation.
2. If it’s missing, they see the base language. The docs’ example is French for a Canadian French shopper.
3. If that’s missing too, they see the block’s default text.

Blocks you never translate keep their default wording in every language.

In the editor, an empty translation field shows the default text as a grey placeholder. That’s a hint, not a saved translation. To go back to the fallback after translating a field, clear the field and save.

## What applies to every language

- **Icons, switches and display settings** are shared across languages. You can’t, say, hide a block only for French shoppers from the translation fields.
- **Changing the default wording doesn’t overwrite existing translations.** If you rewrite your English banner, update the French one too, or it keeps the old message.

## How Dana uses it now

Dana opened her Progress banner, picked French under **Content language**, and clicked **Auto-translate** to fill the header and goal text. She then had a French-speaking customer check the lines, kept `{{pending_amount}}` and `{{next_discount}}` as they were, and saved. She did the same for her Announcement Bar.

She left her Volume discount table untranslated for now, knowing French shoppers will see the English text until she adds it. When she changed her English banner for January, she noted to update the French version at the same time.

To translate products and pages in bulk, see [Shopify Manual and CSV Translations, Step by Step](/blog/shopify-csv-translations).

## FAQ

### Can I translate a Hype discount banner into another language?

Yes. Open the block under **Campaign blocks**, choose the language under **Content language**, enter the text or click **Auto-translate**, and save. The language has to be published in Shopify first.

### Which Hype Discounts blocks support translations?

Banner, Announcement Bar, Toast (Pop-up), Gift banner, Progress banner, Volume discount selector and Volume discount table. Hype Cart text is translated in Hype Cart.

### What happens if I don’t translate a block?

Shoppers in other languages see the base language if there is one, then your default text.

### Does Auto-translate overwrite my translations?

No. It only fills empty fields, and nothing is saved until you click **Save**.

### Do I need a separate campaign for each language?

No. One campaign’s blocks can carry text in several languages. Settings, icons and display options are shared across all of them.
