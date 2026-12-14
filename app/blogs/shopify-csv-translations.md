---
title: "Shopify Manual and CSV Translations, Step by Step"
description: "A Shopify CSV translation guide: manual edits in Translate & Adapt, market content, then exporting, editing and importing translation CSV files without errors."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Translation Guides"
tags: ["Translate & Adapt", "CSV Translation", "Manual Translation", "Shopify Languages"]
keywords: ["shopify csv translation", "shopify manual translation", "export translations shopify", "import translations shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-csv-translations.webp"
    alt: "Poster-style cover for Shopify Manual and CSV Translations, Step by Step"
---

A Shopify CSV translation lets you export your store’s content, translate it in a spreadsheet or hand it to a translator, and import it back in one go. Manual translation in the Translate & Adapt app does the same job one field at a time. This guide covers both: the manual editor, localized images, logos, URL handles and market content, then the CSV export and import, the file format, and how an import treats your existing translations.

Translate & Adapt is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/international/languages/translate-adapt-app), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She sells to Canada, where many customers are French speakers in Quebec. Auto translation gave her a French store, but scent names and her brand voice came out flat. She’s hired a Quebec-based translator who works in spreadsheets, and she wants a French logo and a Canada-only announcement on top.

## Before you start

- **Add the language first.** Translate & Adapt needs at least one language besides your default ([requirements](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements)). See [Shopify Auto Translation: Translate & Adapt Setup](/blog/shopify-auto-translation) for adding one.
- **Know that CSV doesn’t translate for you.** You provide the translations yourself or through a translator ([CSV translations](https://help.shopify.com/en/manual/international/languages/csv-translations)).
- **Know what can’t be translated.** Tags can’t be translated by either method.

## Part 1: Manual translation in Translate & Adapt

### 1. Translate content in the app

From [Translating content manually](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#translate-content):

1. Go to **Apps > Translate & Adapt**.
2. Select the language.
3. Select the resource you want to translate.
4. Enter your translation in the right field.
5. Click **Save**.

If your theme is edited in Canvas, always pick the **Default theme content** resource.

To find a field fast, click the search icon, enter a term and filter by resource. Results are grouped by resource type and include similar words. If a field doesn’t show up, export a CSV from **Settings > Languages**: if it isn’t in the CSV, it isn’t translatable ([search and filter](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#search-and-filter)).

### 2. Or translate from the content page

On a product or other content page, click **More actions > Localize**, pick the language if you have several, enter your translations and click **Save**. Pages such as **Policies** show a **Localize** button instead of **More actions**.

### 3. Localize images, videos and files

Upload the new file in **Content > Files** first. Then, from [Localize images, videos, and other files](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#localize-images-videos-and-other-files):

1. Go to **Online Store** and click **Edit theme**.
2. Select an image or video, click the three-dot button, then **Localize**.
3. Select the language.
4. In the file’s row, click **Change**, pick your uploaded file, and click **Close**.
5. Click **Save**.

Other files, such as PDFs, can be localized through file metafields, which then show in the translation editor. Our [Translate Your Shopify Size Chart Into Any Language](/blog/shopify-size-chart-translation) is a worked example.

### 4. Localize your logo for a market

From [Localize logos for different markets](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#localize-logos-for-markets):

1. In **Apps > Translate & Adapt**, go to the **Theme** section and click **Theme settings**.
2. Select the market, and optionally its language.
3. In the **Logo image** row, click **Change**, then select or upload the logo.
4. Click **Save**.

A logo uploaded as a brand asset can’t be localized by market; upload it in your theme settings instead.

### 5. Translate URL handles

Automatic translation skips URL handles, so add them by hand: in the app, select the language and the content, then enter the handle in the **URL handle** row ([translate URL handles](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#translate-url-handles)). Sitemaps update, and a redirect is created from the default-language URL. The word `products` itself can’t be translated.

### 6. Create custom content for a market

On a content page, click **More actions > Localize**, select the market (and optionally a language), enter the custom content and click **Save** ([custom content](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/manual-translation#custom-content)). Shopify’s examples include a Thanksgiving announcement bar in October for Canadian customers. Content can only be customized in languages added to that market. For a promo example, see [Translate Shopify Discount Banners Into Other Languages](/blog/shopify-translate-discount-banners).

## Part 2: Shopify CSV translation, export to import

### The CSV file format

The export has these columns ([export your CSV file](https://help.shopify.com/en/manual/international/languages/csv-translations#export-translations)):

| Column | What it holds |
| --- | --- |
| **Type** | Resource type, such as Products, Articles, Collections, Pages or Blogs |
| **Identification** | The resource ID |
| **Field** | The field, such as `title`, `body_html` or `meta_title` |
| **Locale** | The language being translated to |
| **Market** | The market the content was created for |
| **Status** | Whether the translation is outdated |
| **Default content** | The original text |
| **Translated content** | Your translation goes here |

### 1. Export translations from Shopify

1. Go to **Settings > Languages** and click **Export**.
2. Select a language, or **All languages**.
3. Pick one option: **All content**, **Metafields**, **Outdated** (translations behind your default language) or **Untranslated content**.
4. Click **Export**. The file is emailed to you.

### 2. Add your translations

Fill in only the **Translated content** column and save. You don’t need to change the other columns. If you edit in a spreadsheet program, set the default delimiter to commas, not semicolons: some exports contain HTML with semicolons that can break the columns ([add your translations](https://help.shopify.com/en/manual/international/languages/csv-translations#step-2-add-your-translations)).

### 3. Import translations into Shopify

From [Import your CSV file](https://help.shopify.com/en/manual/international/languages/csv-translations#import-translations):

1. Go to **Settings > Languages** and click **Import**.
2. Click **Add file** and select your CSV.
3. Select **Overwrite any existing translations** to replace what’s there, or deselect it to import only new translations.
4. Click **Upload and continue**.
5. Review the **Import language with a CSV** information, then click **Import**.

If the file has errors, the import stops and the errors are listed on that page. You then get a confirmation email listing any content that failed or was skipped. Rows that already match are counted as skipped but not listed.

### How an import treats existing translations

Per [how importing affects your existing translations](https://help.shopify.com/en/manual/international/languages/csv-translations#import-existing-translations):

- **A row that matches** is skipped, and its status doesn’t change. Re-importing the same text won’t mark an outdated translation as up to date. If it came from automatic translation, Auto-sync can still update it.
- **A new or overwritten row** counts as a manual translation. Automatic translation won’t change it again, even when it goes out of date.

## Mistakes to avoid

- **Importing into your default language.** The “Your Shop Does Not Support this Language” error usually means the CSV’s language matches your default. Imports only apply to secondary languages ([troubleshooting](https://help.shopify.com/en/manual/international/languages/csv-translations#troubleshooting-csv-imports)).
- **Changing your default language before exporting.** It deletes existing translations for the language you switch to ([change default language](https://help.shopify.com/en/manual/international/languages/manage-languages#change-default-language)).
- **Changing product handles.** URL redirects for that product aren’t supported for language-specific URLs.
- **Forgetting you now own the wording.** Imported and hand-edited translations are yours to update when the English changes. Export **Outdated** regularly.
- **Uninstalling to clean up.** Translations stay after you uninstall Translate & Adapt; delete them in the app first, or remove them later by CSV ([considerations](https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements#considerations)).

Maya exported **Untranslated content** and **Outdated** for French, had her translator fill the **Translated content** column, and imported with overwrite on. She then set a French logo for Canada by hand.

## FAQ

### How do I export translations in Shopify?

Go to **Settings > Languages**, click **Export**, choose the language and content option, and click **Export**. The CSV is emailed to you.

### Does the CSV import translate my content?

No. You provide the translations yourself or through a translator. The CSV only moves them in and out.

### Will auto translation overwrite my imported translations?

No. Imported new or overwritten rows count as manual translations, which automatic translation doesn’t change.

### Why does my CSV import say my shop doesn’t support the language?

The language in your CSV probably matches your store’s default language. Imports only apply to secondary languages.

**Related:** [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt) · [Shopify Auto Translation: Translate & Adapt Setup](/blog/shopify-auto-translation) · [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
