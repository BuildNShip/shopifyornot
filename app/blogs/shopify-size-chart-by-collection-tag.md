---
title: "Show the Right Size Chart on Each Shopify Product"
description: "Part 8 of our Shopify size chart series: assign Jotly size charts by collection, product, tag or vendor, and use priority to decide which chart wins an overlap."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Chart Assignment", "Tutorial"]
keywords: ["shopify size chart by collection", "assign size chart to products shopify", "different size charts shopify", "Jotly chart assignment"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-by-collection-tag.webp"
    alt: "Poster-style cover: “Every product, the right chart” in blue beside assignment rules by collection, tag, vendor and priority."
---

Assigning a Shopify size chart by collection is the simplest way to put the right chart on every product, and it keeps working as you add products. This part covers every way Jotly assigns charts, plus the priority number that decides which chart wins an overlap.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 8 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 7](/blog/shopify-size-chart-images-tabs-scale), Nora added measuring diagrams, tabs and a fit scale to her charts.

Her own-label charts are assigned by collection: Women’s Leggings, Men’s Shorts and so on. But her partner brand, stocked under the vendor **Northtide**, sizes differently, and its leggings sit in the same Women’s Leggings collection, so they were showing Driftline’s chart. Assigning them one by one would only last until the next delivery.

She decided to move to the Global plan, which adds tag and vendor assignment, and give Northtide its own chart assigned by vendor.

## Why it matters

A shopper who trusts the wrong chart buys the wrong size, and one chart rarely fits a whole catalog. Rule-based assignment lets each product pick up its chart from its collection, tags or brand, not from a hand-kept list.

## When to use it

- **Your product types map neatly to collections:** assign by collection, covered here.
- **One brand in your store runs differently:** assign by vendor, covered here.
- **A fit cuts across collections, like “relaxed-fit”:** assign by tag, covered here.
- **You need per-product details, or charts matched to a product attribute:** use metafields ([part 9](/blog/shopify-size-chart-metafield-blocks)).
- **One product needs two guides at once:** see slots in [part 10](/blog/shopify-multiple-size-charts-product-page).

**Plan note:** products and collections can be assigned on every plan; tags and vendors need Global or above, and advanced rules need Enterprise, according to Jotly’s FAQ and pricing page. Global is $14.99 a month (December 2026).

![Jotly assignment screen showing size charts assigned to all products, a collection, and by tag and vendor, with a rule builder](/blog/jotly/assign-charts.webp)

*Image: Jotly App Store listing.*

## Ways to assign a size chart in Shopify

You assign a chart in step 2 of the create-chart flow, or later by editing the chart.

| Method | What it does | Plan |
| --- | --- | --- |
| **All products** | A global chart, shown as a fallback when nothing more specific is assigned | All plans |
| **Specific products** | Pick individual products from a dropdown | All plans |
| **Collections** | Every product in the chosen collection, including ones added later | All plans |
| **Tags** | Any product with the chosen tag or tags | Global and above |
| **Vendors** | Every product from the chosen vendor | Global and above |
| **Product metafields** | Products with a specific metafield value ([part 9](/blog/shopify-size-chart-metafield-blocks)) | The docs don’t name a plan |

Jotly’s docs call collections “the most common approach”: a “Women’s Dresses” chart on the “Dresses” collection shows on every dress.

## How to assign a size chart by collection

1. Open Jotly in your Shopify admin and click **Create Chart**, or edit an existing chart.
2. Enter a **Chart Name** (internal only), set a **Priority** and set **Status** to **Active**.
3. In the assignment step, choose **Collections** and select one or more from the dropdown.
4. Build or check the chart content, then click **Save**.

New products added to that collection show the chart automatically. Jotly’s FAQ confirms this.

## How to assign a size chart by tag or vendor

**By tag:** select one or more tags, and the chart shows on any product with those tags. The docs suggest this when products across collections share sizing, or when you already tag by fit, style or season. Their example is a “Slim Fit Size Chart” on the tag “slim-fit”.

**By vendor:** select the vendor, and all its products use the chart. As the docs note, brands often size differently.

Nora created a “Northtide Leggings” chart assigned to the vendor **Northtide**. Ezra already tags Driftline’s roomier hoodies `relaxed-fit` in the product sheet, so Nora also made a “Relaxed Fit Hoodie” chart for that tag.

## How Jotly decides which chart shows

When a product matches more than one chart, Jotly uses these rules from its docs:

1. **Specific products win.** A product-specific chart always takes the highest priority and overrides every other targeting method.
2. **Otherwise, the higher Priority number wins.** The **Priority** field decides which chart shows when a product has several charts assigned.
3. **All products is the fallback.** It only shows when no more specific chart is assigned.

Nora’s overlap: a Northtide legging is in the Women’s Leggings collection (Driftline chart) and has the vendor Northtide (Northtide chart). She left the Driftline chart at its default priority and gave the Northtide chart a higher number, so Northtide pieces show the Northtide chart.

| Product | Matches | Shows |
| --- | --- | --- |
| Driftline high-waist legging | Women’s Leggings collection | Women’s Leggings chart |
| Northtide legging | Women’s Leggings collection, vendor Northtide | Northtide Leggings chart (higher priority) |
| Driftline relaxed hoodie | Hoodies collection, tag `relaxed-fit` | Whichever chart has the higher priority |

That last row is the one to watch. Nora gave “Relaxed Fit Hoodie” the higher number so the tag chart wins.

**Specific products as an override:** the docs suggest it for unique items, overriding a collection or tag chart, or testing a new chart on a few products.

## Good to know

- **Draft charts don’t show.** Only charts set to **Active** appear on your store. **Draft** is for charts you’re still preparing.
- **Name charts clearly.** The docs describe the chart name as a label for managing your charts, though a button setting can show it in place of the button text ([part 4](/blog/shopify-size-chart-button-popup-settings)).
- **New products follow the rules.** Products added to an assigned collection pick up the chart automatically, and the docs describe tag and vendor charts as showing on any product with that tag or vendor.
- **Advanced rules are Enterprise.** Jotly’s FAQ lists assignment “by advanced rules” on the Enterprise plan, and its features page describes combining product, collection, tag and vendor conditions. Nora doesn’t use them yet.
- **Chart not showing on a product?** Check that the chart is **Active** and saved, that the product is actually in the collection or has the tag or vendor, that no higher-priority or product-specific chart is overriding it, and that the Jotly app embed is on ([part 2](/blog/jotly-install-first-size-chart)).

## How Nora uses it now

Nora’s own-label charts run by collection, Northtide has a higher-priority vendor chart, and relaxed-fit hoodies get a chart by tag. New Northtide arrivals pick up the right chart on their own. Next, she wanted per-product fit notes inside one chart, which led her to metafields and Enterprise in part 9.

## FAQ

### How do I show different size charts on different Shopify products?

Assign each Jotly chart to specific products, collections, tags or vendors. Products and collections work on every plan; tags and vendors need Global or above.

### Do new products get a size chart automatically?

Yes, if they match an assignment. Jotly’s docs say new products added to an assigned collection show the chart automatically.

### What happens if two charts match the same product?

A product-specific chart always wins. Otherwise, the chart with the higher **Priority** number shows.

### Can I assign a size chart by brand?

Yes, with vendor assignment on Global or above. Select the vendor and all its products use that chart.

### What does the “all products” chart do?

It’s a fallback that shows on any product without a more specific chart.

**Next:** [Shopify Size Chart Metafields and Reusable Blocks](/blog/shopify-size-chart-metafield-blocks).
