---
title: "Import Reviews to Shopify With Judge.me: CSV to AliExpress"
description: "How to import reviews to Shopify with Judge.me: the CSV import wizard, the Judge.me format, fixing errors, AliExpress, Amazon, Etsy and moving from another app."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Product Reviews", "Import", "Migration", "Tutorial"]
keywords: ["import reviews to shopify", "judge.me import csv", "import aliexpress reviews shopify", "migrate reviews from another app", "judge.me import wizard"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-import-reviews.webp"
    alt: "Poster-style cover for Import Reviews to Shopify With Judge.me: CSV to AliExpress"
---

If you have reviews sitting in a spreadsheet, another reviews app, Etsy or AliExpress, you can import reviews to Shopify with Judge.me instead of starting every product page at zero. This guide covers each import route in the Judge.me help center, what each one can and can’t carry over, and how to fix a failed import.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

**Steps checked against the Judge.me help center on December 14, 2026.** This is one of our [Judge.me guides](/blog/judgeme-review-shopify).

## Dana’s situation

Dana Whitfield runs Ridgeline Roasters, a US coffee store. She has market-stall reviews in a spreadsheet and Etsy reviews on her mugs, and she wants both on her Shopify product pages.

## Which import route to use

| Your reviews are in | Use | Verified in Judge.me? |
| --- | --- | --- |
| Your own spreadsheet, any column names | **Import wizard** | No |
| A file built from Judge.me’s template | **Judge.me format** | No |
| Loox, Yotpo, Stamped and other apps | **Import from apps** | Some, for Loox, Yotpo and Stamped (via metaobjects) |
| AliExpress | **Judge.me Importer** (separate free app) | No |
| Amazon | A third-party Chrome extension, then a CSV upload | No |
| Etsy | **Etsy sync** (or a JSON file) | Sync: yes. JSON: no |

Each route’s plan badge in the docs reads “Available on the Free plan”, and the [Judge.me pricing page](https://judge.me/pricing) lists **Other Apps & Spreadsheets**, AliExpress, Amazon and Etsy on Free.

## How to import reviews to Shopify from a spreadsheet

The import wizard takes a .csv, .xls or .xlsx file laid out any way you like, and you map its columns as you go ([docs](https://judge.me/help/en/articles/8223181-importing-reviews-from-your-own-spreadsheet-with-the-import-wizard)). The docs recommend CSV, because Excel files can carry hidden characters, merged cells or formulas.

1. Give each review a rating (1 to 5) and a review body (up to 5,000 characters). Other fields, such as date, reviewer name, reply, up to 5 public picture URLs and **Status**, are optional.
2. For product reviews, add a product ID, URL, handle, SKU or **Reference** column.
3. In Judge.me, go to **Settings > Import reviews**, and in **From a spreadsheet** click **Import from a spreadsheet**.
4. Click **Add files**, choose **Product reviews** or **Store reviews** under **Import reviews as**, check the box confirming the reviews are genuine and you have permission to use them, then click **Next**.
5. On **Map file columns**, pick the column for each field or select **Skipped**. If dates read wrong, click **Update date format** in the **Review date** row.
6. On **Select product identifier**, choose how to match products under **Match products using**. With **Product SKU**, a SKU shared by several products matches the first one found.
7. On **Map products**, check each match, then click **Import**. If **These fields need your attention** opens, read it and click **Confirm import**.

Judge.me emails the results to your **Admin notification emails**. Reviews with no product in the file become store reviews. With ID, URL, handle or SKU matching, a review whose product can’t be matched isn’t imported.

## Importing in the Judge.me format

Judge.me’s [Google Sheet template](https://judge.me/help/en/articles/8415368-importing-reviews-in-the-judge-me-format) has fixed columns such as `body`, `rating`, `review_date` (dd/mm/yyyy) and `product_url`, plus optional ones like `reply`, `curated` and custom-question answers. Upload it from **Settings > Import reviews > Import from apps** under **Judge.me format**. It can’t match by SKU or by hand; use the wizard for that. No emails go to the customers in your file.

## Fixing errors and using the import log

Every import lands in the [Reviews import log](https://judge.me/help/en/articles/12086833-reviews-import-log) at the bottom of **Settings > Import reviews**, with **Successful imports**, **Failed imports** and a **Status**. **Import complete** only means the upload finished, not that every review went in. The three-dot menu on a row offers **Download error file** and **Delete reviews**.

The [errors article](https://judge.me/help/en/articles/8223415-fixing-errors-when-importing-reviews) covers the usual causes:

- **“Try uploading the file to Google Sheets…”**: hidden formatting. Paste the data as plain text into the template and download it as CSV.
- **“We couldn’t find the product”**: a wrong ID, handle or URL. Use a storefront URL, not an admin link, or `product_id` if the URL has symbols like ™.
- **“We could not get review content from: body”**: star-only reviews are skipped.
- **Review rating invalid**: ratings must be whole numbers, so 4.5 fails.

Fix only the failed rows from the error file and import them again; you don’t need to redo the successful ones.

## Importing AliExpress reviews to Shopify

AliExpress imports run in **Judge.me Importer**, a separate app with its own install and pricing. The [getting-started article](https://judge.me/help/en/articles/18671805-judge-me-importer-getting-started) says every feature is free, including bulk import and weekly auto-import.

1. Copy the AliExpress product URL. It must end in .html and be a product, not a category page.
2. In Judge.me Importer, go to **Home**, find your Shopify product and click **Import**.
3. Under **Find AliExpress product**, choose **Auto-match product** or **Enter AliExpress URL**.
4. Under **Import schedule**, choose **One-time import** or **Auto-import weekly**.
5. Optional: click **Show** in **Filters** to set translation, up to 500 reviews, countries, a minimum word count or photo-only reviews.
6. Click **Import reviews**.

For many products, **Import reviews in bulk** matches up to 500 Shopify products at a time by title, with up to 5 suggestions each ([docs](https://judge.me/help/en/articles/8227047-judge-me-importer-importing-reviews-from-aliexpress)).

![Judge.me Importer’s Import reviews in bulk screen at step 2, Match products, with an Auto-match products button](/blog/judgeme/judgeme-import-reviews-1.webp)
*Image: Judge.me help center.*

The Importer only imports; Judge.me Reviews and its Review Widget show the reviews. AliExpress reviews aren’t marked verified, because AliExpress doesn’t share proof of purchase.

![Judge.me Importer product list with the row menu open, showing Edit weekly auto-import and Disable weekly auto-import](/blog/judgeme/judgeme-import-reviews-2.webp)
*Image: Judge.me help center.*

Choosing an app mainly for AliExpress imports? See [Judge.me vs Ali Reviews vs Ryviu for AliExpress Imports](/blog/judgeme-vs-ali-reviews-ryviu).

## Amazon and Etsy

**Amazon.** The [docs](https://judge.me/help/en/articles/9813299-importing-reviews-from-amazon-with-a-chrome-extension) point to a third-party Chrome extension, not affiliated with Judge.me, then a CSV upload in **Settings > Integrations > Amazon review importer**. The same article notes that Amazon’s Terms of Use prohibit republishing Amazon review text elsewhere, so check them first.

**Etsy.** [Etsy sync](https://judge.me/help/en/articles/10713924-syncing-reviews-from-etsy) connects your shop in **Settings > Integrations > Etsy**, matches listings by SKU or by hand, and pulls new reviews every 7 days. Synced reviews are verified but left out of the Google Shopping feed. The older [JSON import](https://judge.me/help/en/articles/9813259-importing-reviews-from-etsy-with-a-json-file) is unverified and makes you assign every review by hand, so the docs suggest the sync.

## Migrating from another reviews app

Judge.me has a migration guide per source, including Loox, Yotpo, Stamped, Okendo, Junip and Klaviyo, plus Judge.me accounts on WooCommerce and BigCommerce. The pattern is the same:

1. Export a CSV from the old app.
2. In Judge.me, go to **Settings > Import reviews > Import from apps**, find the app and click **Import**.
3. Upload the file. For [Loox](https://judge.me/help/en/articles/10826547-migrating-reviews-from-loox-to-judge-me), [Yotpo](https://judge.me/help/en/articles/10826029-migrating-reviews-from-yotpo-to-judge-me) and Stamped, leave the review verification box checked so qualified reviews are verified from Shopify metaobjects.

A **Missing columns** error means the headers don’t match; use the import wizard instead. Reviews from WooCommerce, BigCommerce or [another Shopify store](https://judge.me/help/en/articles/13045740-migrating-reviews-between-two-shopify-stores) aren’t verified.

For app-by-app steps for Yotpo, Loox, Stamped, Okendo and the other documented sources, see [Switch to Judge.me From Yotpo, Loox, Stamped or Okendo](/blog/judgeme-migrate-reviews).

## Importing Q&A

Questions and answers have their own [CSV template](https://judge.me/help/en/articles/8223335-importing-q-a). Each row needs `question_content` and a `product_id` or `product_handle`; answers are optional. Upload it from **Reviews > Customer questions > Import**. Importing sends no emails to customers. The Q&A widget that shows them is on the Awesome plan, according to Judge.me’s [widget list](https://judge.me/help/en/articles/8415708-judge-me-widgets). See our [Q&A guide](/blog/judgeme-questions-answers-widget).

## Mistakes to avoid

- **Expecting imports to behave like new reviews.** The docs say imported reviews don’t trigger Judge.me coupons, loyalty rewards or new-review events in Klaviyo, Slack or Shopify Flow.
- **Forgetting moderation.** Imports publish even if you moderate manually. Map a hidden **Status**, or use the template’s `curated` column (`not-yet` for pending).
- **Importing the same Yotpo file twice.** The Yotpo guide warns that re-importing a CSV creates duplicates. Delete the first batch from the log before you re-import.
- **Skipping the size limits.** A file can be 10 MB at most, and Judge.me saves up to 1,000 review images per store in 24 hours unless support raises it.

## How Dana handled it

Dana imported her spreadsheet with the wizard, matching by product handle, and connected Etsy sync for her mugs. Then she set up her [Review Widget and star badges](/blog/judgeme-setup-shopify) so the reviews show.

## FAQ

### Is importing reviews into Judge.me free?

Yes. The spreadsheet, Judge.me format, app migration, Amazon and Etsy articles are marked “Available on the Free plan”, and Judge.me Importer for AliExpress is a separate free app.

### Are imported reviews marked verified?

Mostly not. Spreadsheet, template, AliExpress, Amazon and Etsy JSON imports are unverified. Etsy sync reviews are verified, and Loox, Yotpo and Stamped imports can be verified through Shopify metaobjects.

### Will imported reviews show on Google Shopping?

Only some. The Google Shopping article includes Loox, Yotpo and Stamped imports verified via metaobjects and excludes spreadsheet, AliExpress, Amazon and Etsy reviews. See our [Google Shopping guide](/blog/judgeme-google-shopping-reviews).

### Why don’t my imported reviews show on the product page?

The docs list two causes: the Review Widget isn’t installed, or the reviews were imported as store reviews. In **Reviews**, a link reading “your shop” under the reviewer’s name marks a store review.

**Related:** [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify) · [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews) · [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
