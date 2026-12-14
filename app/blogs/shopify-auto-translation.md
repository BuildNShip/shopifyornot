---
title: "Shopify Auto Translation: Translate & Adapt Setup"
description: "How to Shopify auto translate a store with Translate & Adapt: add and publish a language, Translate now, weekly Auto-sync, single resources, limits and review."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Translation Guides"
tags: ["Translate & Adapt", "Auto Translation", "Shopify Languages", "Store Translation"]
keywords: ["shopify auto translate", "shopify automatic translation", "translate and adapt auto translate", "shopify add language"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-auto-translation.webp"
    alt: "Poster-style cover for Shopify Auto Translation: Translate & Adapt Setup"
---

Shopify auto translate is the quickest way to get a second language live: you add the language, let Shopify’s AI translate your content in the Translate & Adapt app, then check the result. This guide walks through adding and publishing a language, translating it once with **Translate now**, keeping it current with **Auto-sync translations**, and reviewing what the machine wrote, along with the limits you should know first.

Translate & Adapt is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/international/languages/translate-adapt-app), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Her Canadian orders now include a steady group of French-speaking customers in Quebec. She wants a French version of the store without typing 120 translations by hand, and she wants new candles to show up in French without her having to remember.

## Before you start

- **Check your plan.** You can sell in up to 20 languages on Basic, Grow, Shopify or Advanced, and up to 30 on Shopify Plus ([requirements](https://help.shopify.com/en/manual/international/languages/requirements#requirements)).
- **Check your theme.** It must be compatible with multiple languages (all free Shopify themes are) and have a language selector turned on.
- **Check the language.** Some languages, including Bengali, Latin and Tagalog (Filipino), can’t be translated with Translate & Adapt ([incompatible languages](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements#unsupported-languages)).
- **Count your automatic slots.** You get 8 automatic languages beyond your default, for the life of the store (more under limits below).

## Shopify auto translate, step by step

### 1. Add the language

From the [Managing your store’s languages](https://help.shopify.com/en/manual/international/languages/manage-languages#add-new-language) page:

1. From your Shopify admin, go to **Settings > Languages**.
2. Click **Add language**.
3. In the **Add language** dialog, pick the language from the drop-down and click **Next**.
4. Turn on each domain you want the language on, then click **Done**. Each domain shows the markets that use it.

Translate & Adapt is installed automatically when you add a new language ([overview](https://help.shopify.com/en/manual/international/languages/translate-adapt-app)). If one of your markets uses a subfolder, such as `example.com/fr-ca`, its languages are managed from that market’s **Domain / language** customization instead ([manage languages for markets](https://help.shopify.com/en/manual/international/languages/manage-languages#manage-markets-languages)).

### 2. Translate the language with Translate now

From [Translate a language automatically](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation#translate-now):

1. Go to **Apps > Translate & Adapt**.
2. Select the language.
3. Click **Translate now**.
4. If a confirmation dialog appears, click **Translate**. To publish the language as soon as its translations are ready, first select **Publish [language] after translation**.

You get an email when it’s done. Larger stores can take a few hours, and you can leave the page while it runs. This is a one-time pass: new or changed content needs another run unless Auto-sync is on.

### 3. Turn on Auto-sync translations

[Auto-sync](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation#auto-sync) translates the language on the same day and time each week. It’s off by default and set per language.

1. Go to **Apps > Translate & Adapt**.
2. Select the language.
3. Turn on the **Auto-sync translations** toggle.
4. If a confirmation dialog appears, click **Turn on Auto-sync**.

Auto-sync doesn’t run right away. The first pass happens at your store’s next weekly Auto-sync time, up to a week later. If the language isn’t published yet, it waits for the next weekly time after you publish. That’s why it pays to run **Translate now** as well.

### 4. Translate a single resource when needed

To translate just one piece of content, such as a new product, use [Translate a single resource](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation#translate-a-single-resource):

1. Go to **Apps > Translate & Adapt**.
2. Select the content you want to translate.
3. Click **Translate now**.
4. Click **Save**.

### 5. Review the machine translations

Shopify’s own instruction is to review translations for accuracy before you publish them ([automatic translation](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation)). Things to check:

- **Language status.** The app shows **Last translated by Shopify on [date]**, **Manually translated** or **Not translated** for each language, plus how many of your 8 automatic languages you’ve used ([translation statuses](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation#translation-statuses)).
- **Content status.** Each piece of content is **Translated**, **Outdated** or **Untranslated** ([translation statuses](https://help.shopify.com/en/manual/international/languages/manage-languages#translation-status)). After a theme update, changed content is marked outdated for review.
- **Fix what’s wrong by hand.** Edits you make become manual translations, and automatic translation never overwrites them, even when they go out of date. Search with the search icon in the app to jump to a field.

### 6. Add what auto translation skips

- **URL handles.** Automatic translation doesn’t include them. Add each one in the **URL handle** row for that language ([translate URL handles](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#translate-url-handles)).
- **Legal policies.** These can’t be translated automatically. Translate them manually, ideally with a professional translator.
- **Email notifications.** Go to **Settings > Notifications**, open a notification, click **Localize**, add translations and click **Save**. Then use **Preview** and the language drop-down to check it ([checkout and notifications](https://help.shopify.com/en/manual/international/languages/checkout-and-notifications)). Our [Send Shopify Emails in Your Customer’s Language](/blog/shopify-email-customer-language) goes further.

Manual work is covered in [Shopify Manual and CSV Translations, Step by Step](/blog/shopify-csv-translations).

### 7. Publish the language

If you didn’t tick the publish option in step 2 ([publish a language](https://help.shopify.com/en/manual/international/languages/manage-languages#publish-a-language-to-your-online-store)):

1. Go to **Settings > Languages**.
2. Click the **...** menu next to the language.
3. Click **Publish**.

Publishing creates language URLs (such as `example.com/fr`), adds hreflang tags automatically and includes the language in sitemaps ([language URLs and SEO](https://help.shopify.com/en/manual/international/languages/manage-languages#urls-and-seo)).

## What Shopify automatic translation covers

Automatic translation adds translations for anything not yet translated and refreshes machine translations that are out of date. It leaves your manual translations alone. For some theme content, such as default theme text, it only fills gaps and doesn’t update existing translations.

It doesn’t reach content Translate & Adapt can’t translate at all: collection filters, Shopify Forms forms, manual payment method instructions, product images, tags, and third-party app content that isn’t stored as a translatable resource ([unsupported content types](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements#unsupported-content)).

## Limits and mistakes to avoid

From the [considerations for translating automatically](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation#considerations):

- **Testing languages you won’t keep.** Each language you auto-translate uses 1 of 8 slots. You can’t move a slot to another language, and removing the language doesn’t give it back.
- **Waiting on Auto-sync for launch.** The first sync can be up to a week away. Run **Translate now** too.
- **Expecting auto translation to fix your edits.** It won’t touch manual translations, even outdated ones, so keep those up to date yourself.
- **Changing your default language casually.** Doing so deletes existing translations for the language you switch to ([change the default language](https://help.shopify.com/en/manual/international/languages/manage-languages#change-default-language)). Export a CSV first.
- **Unpublishing without redirects.** Links to an unpublished language return a 404, so create redirects.

Maya added French to her Canadian domain, ran **Translate now** with the publish option ticked, and turned on Auto-sync. She then rewrote the descriptions of her ten best-sellers by hand and translated her policies herself.

## FAQ

### How do I auto translate my Shopify store?

Add a language in **Settings > Languages**, then go to **Apps > Translate & Adapt**, select the language and click **Translate now**.

### How often does Auto-sync translate?

Once a week, on the same day and time. It’s off by default and turned on per language.

### How many languages can Shopify translate automatically?

Up to 8 in addition to your default language. The limit doesn’t reset when you remove a language.

### Does automatic translation overwrite my own translations?

No. It doesn’t change translations you added or edited manually, even if they’re outdated.

**Related:** [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt) · [Shopify Manual and CSV Translations, Step by Step](/blog/shopify-csv-translations) · [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
