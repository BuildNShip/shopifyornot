---
title: "Shopify Translate & Adapt Review: Free Store Translation"
description: "An independent Shopify Translate and Adapt review: what it translates, AI vs manual translation, market content, the 8-language auto limit, gaps and who it suits."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Translation Guides"
tags: ["Translate & Adapt", "Store Translation", "Shopify Languages", "App Review", "Shopify Apps"]
keywords: ["shopify translate and adapt", "shopify translation app", "translate shopify store", "shopify languages"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-translate-and-adapt.webp"
    alt: "Poster-style cover for Shopify Translate & Adapt Review: Free Store Translation"
---

Shopify Translate and Adapt (written “Translate & Adapt” in the admin) is Shopify’s own app for translating a store into other languages and adapting content for different markets. This review covers what it translates, how automatic and manual translation differ, what “adapt” means in practice, the plan and language limits, and the content it can’t touch. It ends with who the app suits and a verdict.

Translate & Adapt is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/international/languages/translate-adapt-app), not on paid placement.

**Checked against the Shopify Help Center and the [Translate & Adapt App Store listing](https://apps.shopify.com/translate-and-adapt) on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She now ships to Canada, and a good share of her Canadian orders come from French-speaking customers in Quebec. Her store is English only. She wants product pages, collections, checkout and order emails in French, without paying a translation agency to redo 120 product descriptions.

## What Shopify Translate and Adapt is

According to the [Translate & Adapt overview](https://help.shopify.com/en/manual/international/languages/translate-adapt-app), the app translates store content such as products, collections, blog posts, policies and pages into the languages you sell in. It’s installed automatically when you [add a new language](https://help.shopify.com/en/manual/international/languages/manage-languages#add-new-language) to your store.

The App Store listing says it’s free, developed by Shopify, and launched on August 16, 2022. It lists these features: language translation, machine translation, auto-sync translations, bulk translation, manual translation, metafields translation, SEO translation and URL translation.

## Shopify Translate and Adapt price

The listing shows Translate & Adapt as free. There’s no paid tier in the pages we read. The limits that matter aren’t about money: they’re the number of languages your plan allows and the number of languages you can translate automatically (both below).

## Automatic vs manual translation

The app gives you two ways to add translations ([overview](https://help.shopify.com/en/manual/international/languages/translate-adapt-app)):

| | Automatic | Manual |
| --- | --- | --- |
| Who writes it | AI translations from Shopify | You or your translator |
| How you start it | **Translate now**, per language or per resource | Type into the translation editor, or **More actions > Localize** on a content page |
| Keeping it current | **Auto-sync translations**, weekly | You update it yourself |
| URL handles | Not included | You add them |
| Legal policies | Not available | Yes |
| Limit | Up to 8 languages beyond your default | No auto-translation limit |

### How automatic translation behaves

[Automatic translation](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation) adds translations for content that isn’t translated yet and updates machine translations that are out of date. It doesn’t change any translations you added or edited by hand. For some theme content, such as your theme’s default text, it only fills missing translations and leaves existing ones alone.

**Translate now** translates a language once. You get an email when it finishes, and larger stores can take a few hours. **Auto-sync translations** is off by default and turned on per language. When it’s on, your content is translated on the same day and time each week. The first run happens at your store’s next weekly Auto-sync time, which can be up to a week away. Shopify’s advice is to review machine translations for accuracy before you publish them.

### How manual translation works

[Manual translation](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation) gives you control over the exact wording. You can translate inside the app (pick a language, then a resource) or straight from a content page such as a product, using **More actions > Localize**. Manual is also how you:

- swap in a different image or video for a language, from the theme editor
- localize other files, such as PDFs, through file metafields
- translate URL handles (sitemaps update, and a redirect is created from the default-language URL)

If you’d rather work in a spreadsheet, translations can also be exported and imported as CSV files from **Settings > Languages** ([CSV translations](https://help.shopify.com/en/manual/international/languages/csv-translations)).

## What “adapt” means: content for markets

The “Adapt” half is about markets, not languages. You can [create custom content for a market](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#custom-content). The Help Center’s examples are regional spelling (a **Sweaters** menu title for the US and **Jumpers** for the UK), a Thanksgiving announcement bar in October for Canadian customers, and metafields that show a fixed money value for one market.

You can also [localize your logo for different markets](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#localize-logos-for-markets), such as an English logo for the US and a French one for Canada. The catch: a logo uploaded as a brand asset can’t be localized by market. It has to be uploaded in your theme settings.

Content can only be customized in languages that have been added to that market. To adapt content in your default language, you don’t need to add a second language, as long as that language is in more than one market ([requirements](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements)).

## Requirements for Shopify languages

To use the app, your store has to meet the [requirements for selling in multiple languages](https://help.shopify.com/en/manual/international/languages/requirements):

- **Plan:** up to 20 languages on Basic, Grow, Shopify or Advanced, and up to 30 on Shopify Plus (including a Plus trial).
- **Theme:** compatible with multiple languages. All free Shopify themes are. Third-party themes may need checking, and custom themes must use the `routes` Liquid object for internal links.
- **Language selector:** your theme needs one, or you add one with a geolocation app.
- **URLs:** subfolders such as `example.com/de` or subdomains such as `de.example.com`.

Publishing a language creates language-specific URLs, adds hreflang tags automatically, and includes the language in sitemaps ([language URLs and SEO](https://help.shopify.com/en/manual/international/languages/manage-languages#urls-and-seo)). Translated content is served dynamically, so the Help Center says adding languages doesn’t affect store performance.

Checkout has translated content for 49 languages ([considerations](https://help.shopify.com/en/manual/international/languages/requirements#considerations)), and order emails can be translated from **Settings > Notifications** with the **Localize** button ([checkout and notifications](https://help.shopify.com/en/manual/international/languages/checkout-and-notifications)). For more on sending emails in each customer’s language, see [Send Shopify Emails in Your Customer’s Language](/blog/shopify-email-customer-language).

## Limits and gaps from the docs

From the [Translate & Adapt requirements and considerations](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements) and the automatic translation page:

- **8 automatic languages, for good.** You can auto-translate up to 8 languages in addition to your default. You can’t switch a used slot to a different language, and removing a language doesn’t reset the count. After that, it’s manual translation or a third-party app.
- **No automatic legal policies.** Policies must be translated manually. Shopify suggests a professional translator for legal pages.
- **Unsupported content:** collection filters, forms made with Shopify Forms, manual payment method instructions, product images, tags, and third-party app content that isn’t stored as a Shopify translatable resource or locale file.
- **Incompatible languages:** Bengali, Cebuano, Corsican, Frisian, Haitian Creole, Hawaiian, Hmong, Latin, Nyanja (Chichewa), Odia (Oriya), Samoan, Scots Gaelic, Sesotho and Tagalog (Filipino).
- **URL handles:** the word `products` can’t be translated, and handles can’t be customized per market.
- **SEO fields on default settings** follow the translated title and description; only customized meta fields can be translated separately.
- **Search gaps:** some resource types, such as email templates, metafields and shop policies, aren’t in the app’s search. The CSV export is the fallback.

Two points in its favor: Translate & Adapt works alongside third-party translation apps that use the Translations API, and its translations aren’t deleted if you uninstall the app.

Using Judge.me? See [Translate Judge.me Reviews for a Multilingual Shopify Store](/blog/judgeme-translate-reviews), including which Judge.me metafields to exclude.

## Who Translate & Adapt suits

It fits stores selling in a handful of languages that want translations living inside Shopify, with no extra bill. It’s strongest when one or two languages cover most foreign customers, as with Maya’s French for Quebec, and when you want the same tool to tweak content per market.

It’s a weaker fit if you need more than 8 machine-translated languages, one of the incompatible languages, or translated filters, tags or Shopify Forms. Stores with lots of third-party app content should check that each app stores content in a translatable way.

## Shopify Translate and Adapt review verdict

For a free app, Translate & Adapt covers the core job well: AI translation with a weekly sync, a manual editor for the wording you care about, and market-level tweaks on top. The trade-offs are spelled out in the docs: an 8-language automatic cap that never resets, no automatic policies or URL handles, and a short list of content types it can’t reach. For most small stores going bilingual, it’s the place to start.

Maya added French, ran **Translate now**, and turned on Auto-sync. She then hand-edited her best-sellers, translated her policies herself, and set up a Canada-only announcement bar.

## All our Translate & Adapt guides

10. [Shopify Auto Translation: Translate & Adapt Setup](/blog/shopify-auto-translation): adding and publishing a language, then Translate now, Auto-sync and reviewing machine translations.
11. [Shopify Manual and CSV Translations, Step by Step](/blog/shopify-csv-translations): the manual editor, market content, and exporting and importing translation CSV files.

## FAQ

### Is Shopify Translate & Adapt free?

Yes. The App Store listing shows it as free, and it installs automatically when you add a new language.

### How many languages can Translate & Adapt translate automatically?

Up to 8 in addition to your default language. Removing a language doesn’t reset that count.

### Does Translate & Adapt translate my checkout and order emails?

Checkout includes translated content for 49 languages. You can translate email notifications from **Settings > Notifications** with **Localize**.

### What can’t Translate & Adapt translate?

Collection filters, Shopify Forms forms, manual payment instructions, product images, tags, and some third-party app content. Legal policies can’t be translated automatically.

**Related:** [Shopify Auto Translation: Translate & Adapt Setup](/blog/shopify-auto-translation) · [Shopify Manual and CSV Translations, Step by Step](/blog/shopify-csv-translations) · [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
