---
title: "Switch to Judge.me From Yotpo, Loox, Stamped or Okendo"
description: "How to migrate reviews to Judge.me from Yotpo, Loox, Stamped, Okendo and 15 other sources: export steps, verification, Google Shopping and post-import checks."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Product Reviews", "Migration", "Shopify Apps", "Tutorial"]
keywords: ["migrate reviews to judge.me", "yotpo to judge.me", "loox to judge.me", "stamped to judge.me", "okendo to judge.me"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-migrate-reviews.webp"
    alt: "Poster-style cover for Switch to Judge.me From Yotpo, Loox, Stamped or Okendo"
---

Switching reviews apps shouldn’t mean starting your product pages from zero. You can migrate reviews to Judge.me from Yotpo, Loox, Stamped, Okendo and more than a dozen other apps, and from old Judge.me accounts on WooCommerce or BigCommerce. This guide lists every source the Judge.me help center documents, walks through the four most common ones, and covers what carries over and what to check afterwards.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Judge.me help center on December 15, 2026.** For spreadsheets, AliExpress, Amazon and Etsy, see our [import guide](/blog/judgeme-import-reviews).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She has a few years of Loox reviews on her single-origin bags and wants to move to Judge.me without losing them, or the verified labels on the ones from real buyers.

## Every source you can migrate reviews to Judge.me from

All but two migration articles carry the “Available on the Free plan” badge (Ali Reviews and Rivyo show none), and the [Judge.me pricing page](https://judge.me/pricing) lists **Other Apps & Spreadsheets** on Free. Most follow the same pattern: export a file from the old app, then upload it in **Settings > Import reviews > Import from apps**. The big difference is verification.

| Source | How you get the export | Verified in Judge.me? |
| --- | --- | --- |
| [Yotpo](https://judge.me/help/en/articles/10826029-migrating-reviews-from-yotpo-to-judge-me) | **Reviews > Moderation > Export to CSV** | Some, via Shopify metaobjects |
| [Loox](https://judge.me/help/en/articles/10826547-migrating-reviews-from-loox-to-judge-me) | **Reviews > Manage Reviews > Export to .csv** | Some, via Shopify metaobjects |
| [Stamped](https://judge.me/help/en/articles/10837266-migrating-reviews-from-stamped-to-judge-me) | **Reviews > All Reviews**, filter, then **Download** | Some, same Shopify store only |
| [Okendo](https://judge.me/help/en/articles/11697859-migrating-reviews-from-okendo-to-judge-me) | **Settings > Import/Export**, **Request Export** | No |
| [Ryviu](https://judge.me/help/en/articles/12147349-migrating-reviews-from-ryviu-to-judge-me) | **Products > More options > Export all reviews** | Some |
| [Air Reviews](https://judge.me/help/en/articles/10839604-migrating-reviews-from-air-reviews-to-judge-me) | **Manage reviews > Export reviews** | No |
| [Fera](https://judge.me/help/en/articles/10727479-migrating-reviews-from-fera-to-judge-me) | **Configuration > Export Reviews > New Export** | No |
| [Growave](https://judge.me/help/en/articles/11411556-migrating-reviews-from-growave-to-judge-me) | **Import/Export > Reviews**, emailed file | No |
| [Junip](https://judge.me/help/en/articles/12094931-migrating-reviews-from-junip-to-judge-me) | **Reviews > Export** | No |
| [Klaviyo Reviews](https://judge.me/help/en/articles/8236304-migrating-reviews-from-klaviyo-to-judge-me) | **Reviews > All Reviews > Options > Export Reviews** | No |
| [Reviews.io](https://judge.me/help/en/articles/12130228-migrating-reviews-from-reviews-io-to-judge-me) | **Settings > Reports & Exports** | No |
| [Rivyo](https://judge.me/help/en/articles/11655425-migrating-reviews-from-rivyo-to-judge-me) | **Reviews > Export reviews** | No |
| [Trustoo](https://judge.me/help/en/articles/11463421-migrating-reviews-from-trustoo-io-to-judge-me) | **Manage reviews > Export all reviews** (XLSX) | No |
| [Vitals](https://judge.me/help/en/articles/12130720-migrating-reviews-from-vitals-to-judge-me) | **Apps > Product reviews > Import** tab | No |
| [Ali Reviews](https://judge.me/help/en/articles/10838571-migrating-reviews-from-ali-reviews-to-judge-me), [Doran](https://judge.me/help/en/articles/12157823-migrating-reviews-from-doran-to-judge-me), [HelpfulCrowd](https://judge.me/help/en/articles/8231301-migrating-reviews-from-helpfulcrowd-to-judge-me) | No built-in export; ask that app’s support for a CSV | No |
| Judge.me on [WooCommerce](https://judge.me/help/en/articles/12123345-migrating-reviews-from-your-judge-me-account-on-woocommerce-to-shopify) or [BigCommerce](https://judge.me/help/en/articles/12127295-migrating-reviews-from-your-judge-me-account-on-bigcommerce-to-shopify) | Email Judge.me support for the file | No |

The menu paths in the middle column are the other apps’ screens as Judge.me describes them, so check that app’s own help if a label has changed. The Reviews.io article adds that exporting needs its **Start Up** plan or higher; check that app’s listing for plans.

Still deciding whether to switch? Our comparisons cover pricing and features: [Judge.me vs Yotpo](/blog/judgeme-vs-yotpo), [vs Loox](/blog/judgeme-vs-loox), [vs Stamped](/blog/judgeme-vs-stamped) and [vs Okendo](/blog/judgeme-vs-okendo).

## Yotpo to Judge.me

1. In Yotpo, go to **Reviews > Moderation**, click **Export to CSV** and choose **All reviews**.
2. In Judge.me, go to **Settings > Import reviews > Import from apps**, find Yotpo and click **Import**.
3. Upload the CSV.
4. Check the box beginning “Turn this on to verify reviews synced to Shopify by your previous review provider” so qualified reviews are verified from metaobjects.
5. Check “I confirm my reviews are genuine and I have permission to import them”, then click **Import**.

The [Yotpo article](https://judge.me/help/en/articles/10826029-migrating-reviews-from-yotpo-to-judge-me) says verification needs the **Metaobject handle** column, which some Yotpo exports lack, and a reviewer email that matches a Shopify order. Store reviews arrive with `yotpo_site_reviews` in **Product ID** and import as store reviews. For large files it suggests batches of about 5,000 reviews.

## Loox to Judge.me

1. In Loox, go to **Reviews**, open the **Manage Reviews** tab and click **Export to .csv**.
2. In Judge.me, go to **Settings > Import reviews > Import from apps**, find **Loox** and click **Import**.
3. Click **Add files** and choose the CSV.
4. Under **Review verification**, leave **Turn this on to verify reviews synced to Shopify by your previous review provider** checked. It’s on by default.
5. Leave the genuine-reviews box checked and click **Import**.

![Judge.me’s Import reviews from Loox window with Add files, an encoding menu and the Review verification checkboxes](/blog/judgeme/judgeme-migrate-reviews-1.webp)
*Image: Judge.me help center.*

One catch from the [Loox article](https://judge.me/help/en/articles/10826547-migrating-reviews-from-loox-to-judge-me): with verification on, reviewer names come from Shopify customer records, not the Loox file. A customer record with no name shows as **Customer** on your storefront.

## Stamped to Judge.me

Stamped only shows its export option once you pick a filter; the [Stamped article](https://judge.me/help/en/articles/10837266-migrating-reviews-from-stamped-to-judge-me) suggests **Date range** to get everything. Then there are two cases:

1. **Same Shopify store.** Go to **Settings > Import reviews > Import from apps**, find Stamped, upload the files, check the verification and genuine-reviews boxes, and click **Import**.
2. **Stamped on BigCommerce, Judge.me on a new Shopify store.** Go to **Settings > Import reviews > Import from another store > Transfer reviews**, map the columns, choose **Manual product mapping (by reference column)**, then match each product by hand. These reviews aren’t verified.

## Okendo to Judge.me

1. In Okendo, go to **Settings > Import/Export**, click the **Export** icon for reviews, pick a time frame (the docs suggest “All time”) and click **Request Export**.
2. In Judge.me, go to **Settings > Import reviews > Import from apps**, find Okendo and click **Import**.
3. Upload the CSV and click **Import**.

The [Okendo article](https://judge.me/help/en/articles/11697859-migrating-reviews-from-okendo-to-judge-me) says these reviews won’t be verified and won’t appear in the Google Shopping feed.

## What carries over

- **Photos.** The Growave and Rivyo export tables include image links. Air Reviews images show as broken thumbnails in the Judge.me dashboard but, per its article, display correctly on your store.
- **Videos.** Every migration article says videos aren’t imported by default. Edit the reviews afterwards to upload them.
- **Store reviews.** Yotpo site reviews, Trustoo’s **Store reviews** export and Reviews.io “Company Reviews” give you store reviews. They need the All Reviews Page or Floating Reviews Tab to show.
- **Q&A.** The migration articles don’t cover questions. Judge.me has a separate [Q&A import template](https://judge.me/help/en/articles/8223335-importing-q-a).
- **Google Shopping and TikTok Shop.** Only Loox, Yotpo and Stamped (same store) reviews verified via metaobjects go into the Google Shopping feed. Unverified product reviews and store reviews can’t sync to TikTok Shop.

## Moving a Judge.me account from WooCommerce or BigCommerce

Each store has its own Judge.me account, and Judge.me has sunset its WooCommerce and BigCommerce apps. Email support@judge.me from the store owner or admin address to get your file. Then, in your Shopify account, use **Import from another store > Transfer reviews**, map the columns, choose **Manual product mapping (by reference column)** and match products. The WooCommerce article recommends `product_id`, since WooCommerce handles can repeat. Any product you don’t map imports as store reviews.

## Before and after checks

**Before:**
- Open the export and confirm the metaobject column has values (Yotpo, Stamped) if you want verified reviews.
- Fill in Shopify customer names before a verified Loox import.
- Split big files into batches of about 5,000.

**After:**
- Read the results email (usually within 5 minutes) and the [Reviews import log](https://judge.me/help/en/articles/12086833-reviews-import-log).
- Install the Star Rating Badge and Review Widget, and the All Reviews Page for store reviews.
- Re-upload videos.
- Give the Google Shopping count up to a week; the Yotpo article says it updates weekly.

## Mistakes to avoid

- **Importing the same CSV twice.** The Yotpo article warns that re-imports create duplicates. Delete the first batch from the import log, then re-import.
- **Choosing the Judge.me format for a WooCommerce or BigCommerce file.** Both articles say this makes most or all reviews fail; use **Import from another store**.
- **Expecting verification from Okendo or Junip.** Only some sources can be verified at all.
- **Forgetting videos.** They don’t come across on their own.

## How Dana handled it

Dana exported from Loox, filled in a few blank customer names in Shopify, and imported with verification left on. She checked the log, re-uploaded two video reviews and set up her [Review Widget](/blog/judgeme-setup-shopify).

## FAQ

### Is it free to migrate reviews to Judge.me?

Yes, as far as the docs say. Seventeen of the 19 migration articles are marked “Available on the Free plan”, and the pricing page lists **Other Apps & Spreadsheets** on Free. The Ali Reviews and Rivyo articles don’t state a plan.

### Which migrated reviews can be verified?

The docs say Yotpo, Loox, Ryviu and same-store Stamped reviews can be selectively verified. Okendo, Junip, Klaviyo and the others aren’t, and WooCommerce or BigCommerce moves never are.

### Will my old app’s photos come across?

The Growave and Rivyo export tables include image links, and the Air Reviews article says its images show on your store. The docs don’t say for every app, so spot-check a few photo reviews. Videos never come across by default; add them by editing each review.

### Can I move reviews between two Shopify stores?

Yes. Judge.me has a separate [two-store guide](https://judge.me/help/en/articles/13045740-migrating-reviews-between-two-shopify-stores), and those reviews aren’t verified.

**Related:** [Import Reviews to Shopify With Judge.me: CSV to AliExpress](/blog/judgeme-import-reviews) · [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews) · [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
