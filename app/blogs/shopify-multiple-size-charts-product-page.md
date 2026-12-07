---
title: "Show More Than One Size Chart on a Product Page"
description: "Part 10 of our Shopify size chart series: show multiple size charts on one product page with Jotly slots, from Slot 2 to Slot 4 and the extra size chart block."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Multiple Size Charts", "Tutorial"]
keywords: ["multiple size charts shopify", "size chart and how to measure shopify", "two size charts on one product page", "Jotly extra size chart block"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-multiple-size-charts-product-page.webp"
    alt: "Poster-style cover: “One product, four guides” in red beside a main size chart and three extra chart slots."
---

Showing multiple size charts on a Shopify product page lets you put a size chart and a separate guide, such as “How to measure,” side by side. Jotly does this with slots: each extra chart lives in Slot 2, 3 or 4 and appears through its own theme block.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 10 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 9](/blog/shopify-size-chart-metafield-blocks), Nora moved Driftline Activewear to Enterprise and let product metafields and reusable blocks fill in the details that change from product to product.

Her sports bras still bring in the most “what size am I?” emails, and many are really about measuring. The measuring steps sit below the table in her chart, and she suspected some shoppers never scrolled that far.

She decided to give sports bras a second “How to measure” button, using a slot.

## Why it matters

Normally, Jotly shows one size chart per product page: the best match. Some products need two kinds of help, like sizes plus how to measure. Slots give each its own button or inline chart instead of one long pop-up.

## When to use it

- **You want a size chart and a separate guide on the same product:** use slots, covered here.
- **You want one chart with sections a shopper can switch between:** tabs may be enough ([part 7](/blog/shopify-size-chart-images-tabs-scale)).
- **You want the same measuring text inside every chart:** use a reusable block ([part 9](/blog/shopify-size-chart-metafield-blocks)).
- **You want different charts on different products:** that’s assignment, not slots ([part 8](/blog/shopify-size-chart-by-collection-tag)).

**Plan note:** Slots are only on the Enterprise plan. According to Jotly’s pricing page (December 2026), Enterprise is $24.99 a month, or about $17.50 a month billed yearly.

## How slots work

Every size chart lives in exactly one place, set by its **Product page placement**:

| Product page placement | Where it appears |
| --- | --- |
| **Main size chart (default)** | Your normal size chart button or inline chart |
| **Extra size chart: Slot 2**, **Slot 3** or **Slot 4** | Only inside a **Jotly extra size chart** block set to that same slot |

Inside each slot, Jotly picks a chart with the same targeting and priority as the main chart, but each slot only looks at its own charts. A Slot 2 chart never competes with or replaces your main chart.

The help center’s example: a shoe size chart as the main chart for the Shoes collection, and a “How to measure your foot” guide in Slot 2 for the same collection. On a product outside Shoes, the Slot 2 block shows nothing.

## How to turn on slots

1. **Subscribe to the Enterprise plan.**
2. **Create a support request** from the Jotly app, or email Jotly’s support, and ask for slots to be turned on.
3. **Look for the new options:** **Product page placement** in the size chart builder and a **Jotly extra size chart** block in the theme editor.

## How to add a second size chart to a Shopify product page

The docs recommend targeting **specific products** for extra charts, because a chart assigned directly to a product always wins in its slot. Collections, tags and vendors also work.

1. Open the Jotly app and click **Create**.
2. In the targeting section, choose **Specific products** and select the products.
3. Build the chart content as usual.
4. Change **Product page placement** from **Main size chart (default)** to a slot, for example **Extra size chart: Slot 2**.
5. Fill in **Button display text**, for example “How to measure.” If you leave it empty, the button uses your normal button text from **Settings**.
6. Click **Save**.

The chart now has a **Slot 2** badge in your chart list. It won’t appear on your store until you add the block for that slot.

## How to add the Jotly extra size chart block

1. In Shopify admin, go to **Online Store** and click **Edit theme**.
2. Open your **product page template** (repeat for each product template that needs it).
3. Click **Add block** in the section where you want it.
4. On the **Apps** tab, select **Jotly extra size chart**.
5. Set **Slot** to the slot you chose in the builder, for example **Slot 2**.
6. Choose the **Display** and **Button text** options (below).
7. Drag the block into position, for example below your main button, and click **Save**.

One block per template is enough; it picks the right chart for each product.

## How the extra size chart looks

**Display** has two options: **Button that opens the size chart** (the default, styled like your main button and opening a pop-up) or **Size chart on the page**, which shows the chart directly with no button.

| Button text option | What the button shows |
| --- | --- |
| **Size chart’s button text** (default) | The chart’s **Button display text**, or your **Settings** button text if that’s empty |
| **Size chart name** | Always the chart’s name |
| **Button text from Jotly settings** | The same text as your main button |

All three are translated if you’ve translated them in Jotly. To restyle the button, add a class in the block’s **CSS Class** field. For a third or fourth chart, repeat with **Slot 3** or **Slot 4**.

## Good to know

- **One chart per slot per product.** A chart assigned directly to the product wins first, then the higher priority, then the most recently created chart. To show two charts, put them in different slots.
- **Slots never fill in for each other.** If a product has a Slot 2 chart but no main chart, the main button won’t show the Slot 2 chart.
- **Product pages only.** The block isn’t shown in quick view pop-ups on collection pages.
- **Reusable blocks can’t go in a slot.**
- **Moving a chart back** means setting **Product page placement** to **Main size chart (default)**.

## If the extra size chart isn’t showing

- **No Product page placement option in the builder:** slots aren’t on for your store yet. Check you’re on Enterprise, then send a support request.
- **No Jotly extra size chart block under Apps:** make sure you’re editing a product template and that slots are on.
- **The block shows nothing:** check the block’s **Slot** matches the chart’s slot exactly, the chart targets this product and is **Active**, the template is saved, the app embed is on, and the block is on this product’s template.
- **Your main chart disappeared:** you probably moved the product’s only matching chart into a slot. Move it back, or create a separate main chart.

## How Nora uses it now

Nora built a “How to measure: sports bras” chart targeted at her sports bras, set it to **Extra size chart: Slot 2** with “How to measure” as the button text, and placed the block under the main button. Next, she turned to her Canadian and Mexican shoppers, who were reading all of this in English.

## FAQ

### Can Shopify show two size charts on one product page?

Jotly shows one by default. With slots on Enterprise, you can add up to three extra charts.

### How do I turn on slots in Jotly?

Subscribe to Enterprise, then send a support request from the app or by email.

### Can the extra chart show directly on the page?

Yes. Set the block’s **Display** to **Size chart on the page** instead of the default button.

### Do extra size charts show in quick view?

No. It shows on product templates only.

### Why did my main size chart disappear?

You probably moved its only matching chart into a slot. Set it back to **Main size chart (default)**.

**Next:** [Translate Your Shopify Size Chart Into Any Language](/blog/shopify-size-chart-translation).
