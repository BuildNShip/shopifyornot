---
title: "Shopify Size Chart Metafields and Reusable Blocks"
description: "Part 9 of our Shopify size chart series: assign Jotly charts by product metafield, fill dynamic blocks from each product, and reuse one block in every chart."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Metafields", "Tutorial"]
keywords: ["shopify size chart metafield", "reusable size chart blocks", "dynamic size chart shopify", "Jotly dynamic blocks"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-metafield-blocks.webp"
    alt: "Poster-style cover: “Edit once, update everywhere” in teal beside a reusable how-to-measure block and product metafield fit notes."
---

A Shopify size chart metafield setup lets your product data decide which chart shows, and even what part of it says, so you don’t build a chart per product. This part covers metafield assignment, dynamic blocks and reusable blocks in Jotly.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 9 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 8](/blog/shopify-size-chart-by-collection-tag), Nora assigned charts by collection, tag and vendor, and used priority to give Northtide its own chart.

Her leggings share one chart, but they don’t fit the same: compression styles run snug, lounge styles run roomy. Copying the chart per style would mean a dozen near-identical charts, and the same “How to measure” tab was already pasted into every chart.

She moved to Enterprise for dynamic blocks and advanced targeting, put fit details in product metafields that Ezra fills in, and made “How to measure” one reusable block.

## Why it matters

Metafields keep product facts on the product. The chart reads them, so one chart can carry per-product details as products come and go.

## When to use it

- **A shared attribute should decide the chart (fabric, fit type):** metafield-based assignment, covered here.
- **One chart, but each product needs its own fit note, photo or fit position:** dynamic blocks, covered here.
- **The same section appears in many charts:** reusable blocks, covered here.
- **You need two whole guides on one page:** slots in [part 10](/blog/shopify-multiple-size-charts-product-page).

**Plan note:** dynamic blocks are Enterprise only, per Jotly’s help center; reusable blocks are Global and above, per its features page. The metafield assignment article doesn’t name a plan. Enterprise is $24.99 a month, according to Jotly’s pricing page (December 2026).

![A reusable “How to measure” block shared by three Jotly size charts, alongside product metafield fit notes](/blog/jotly/reusable-blocks.webp)

*Image: Jotly App Store listing.*

## How to assign a size chart by product metafield

This shows a whole chart on every product with a specific metafield value. Jotly supports **boolean**, **single_line_text_field** and **color** metafields here, and says it can add types on request.

1. **Check your products have the metafield.** Open a product in Shopify admin and scroll to **Metafields**. Note the namespace and key (for example `custom.fabric_type`) and the values. No metafields? Create definitions under **Settings** → **Custom data** → **Products**.
2. **Create or open the chart.** In Jotly, click **Create New Chart** or open an existing chart.
3. **Target the metafield.** In the **Product Targeting** (or **Where to Show This Chart**) section, select **Product Metafield**, choose the metafield and enter the exact value. Click **Save**.
4. **Test it** on a few product pages with that value.

Nora created a single-line text metafield, `custom.fit_type`, and a “Compression Leggings” chart that targets the value `compression`.

**Rules from the docs:**

- **One chart, one metafield and value.** For “cotton” and “linen”, create two charts or use collections or tags.
- **Values must match exactly,** including capitalization and spacing. “Silk” is not “silk”.
- **No metafield, no match.** Jotly then checks other targeting methods (collections, tags, vendor or the global chart).
- **Product-specific charts still win** over metafield targeting.

## How to use dynamic blocks in a size chart

A dynamic block shows a value from each product’s metafield, so one chart can show each product’s own fit note, model photo or fit scale.

| Block | What it shows | Metafield types it accepts |
| --- | --- | --- |
| **Dynamic text** | The value as text | Single line text, multi-line text, rich text, number, date, URL, link, dimension, weight, volume, rating, lists of these, and JSON |
| **Dynamic image** | An image from the metafield | File (image), list of files (first image shown), and JSON |
| **Dynamic fit scale** | A scale bar positioned by the metafield | Single line text, number, rating, and JSON |

**Before you start:** the metafield needs a definition under **Settings** → **Custom data** → **Products**, or it won’t appear in Jotly. Fill it in on the products where you want the block.

1. Click **Create** for a new chart, or **Edit** on an existing one.
2. Click **Add block to size guide**, scroll to the **Dynamic** group at the bottom and pick **Dynamic text**, **Dynamic image** or **Dynamic fit scale**. The block gets a **Dynamic** badge.
3. Click the **Product metafield** field and choose one. Only accepted types are listed.
4. Set an optional heading, plus **This value is HTML** for text, or **Fallback alt text** and **Desktop max height** / **Mobile max height** for images.
5. Click **Save**, then compare two product pages with different values.

**How the fit scale reads its value:**

| Metafield type | Position |
| --- | --- |
| Single line text | Must match one of the scale’s labels (capitals ignored). No match hides the block |
| Number | Placed between the **start** and **end** values you set. Out-of-range values sit at the nearest end |
| Rating | Placed along the rating’s own scale |

Set the number range to match your data: on the default 0–100 range, 0.5 sits almost at the left edge. For JSON metafields, a **Key inside the JSON** field takes keys like `fit.stretch` or `sizes[0]`.

Nora added a **Dynamic text** block reading `custom.fit_note` and a **Dynamic fit scale** reading `custom.fit_feel`, with labels “Runs small”, “True to size” and “Runs large”. Ezra fills in both from his sheet.

## Reusable blocks

Per Jotly’s features page, you save a block such as “How to measure” once and use it in every chart; change it once and every chart updates. The block list includes **Attach reusable block**.

The help center had no step-by-step article for reusable blocks when we checked, so we won’t guess at the steps. Nora turned her “How to measure” content into one reusable block and attached it to her leggings, shorts and hoodie charts.

## What it can’t do

- **Dynamic blocks show only on product pages.** Elsewhere the block is hidden; the rest of the chart still shows.
- **Product, not variant.** Values don’t change when a shopper picks another variant.
- **No value, no block.** A product without a value shows neither the block nor its heading.
- **The builder preview shows a placeholder,** not real values. Check a product page.
- **Non-image files don’t show** in a dynamic image block.

**Troubleshooting from the docs:**

- **Lock icon on dynamic blocks:** they need Enterprise.
- **Metafield missing from the list:** check it has a definition and an accepted type. Metafields created by other apps often have no definition.
- **Block not showing:** check you’re on a product page, the product has a value and the chart is saved, then reload. A text fit scale value must match a label; JSON keys must be spelled exactly.
- **Fit scale marker misplaced:** check the start and end values.

## How Nora uses it now

Nora’s leggings chart now shows each product’s own fit note and fit scale, compression styles get their own chart by metafield, and “How to measure” lives in one block. Next, she wanted a second, separate guide on some product pages, which led to slots in part 10.

## FAQ

### Can Jotly assign a size chart based on a metafield?

Yes, for boolean, single-line text and color metafields. Choose **Product Metafield** and enter the exact value.

### Can one chart match several metafield values?

No. Create separate charts, or use collections or tags.

### Do dynamic blocks change when a customer picks a variant?

No. They read the product’s metafield, not the variant’s.

### What plan do I need for dynamic and reusable blocks?

Dynamic blocks need Enterprise; reusable blocks need Global or above.

**Next:** [Show More Than One Size Chart on a Product Page](/blog/shopify-multiple-size-charts-product-page).
