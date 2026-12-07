---
title: "Add Images, Tabs and a Fit Scale to Size Charts"
description: "Part 7 of our Shopify size chart series: add a size chart image in Shopify with Jotly, split charts into tabs, and show a fit scale bar in the pop-up and page."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Images and Tabs", "Tutorial"]
keywords: ["how to add size chart image in shopify", "size chart tabs shopify", "fit scale size chart", "Jotly scale bar"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-size-chart-images-tabs-scale.webp"
    alt: "Poster-style cover: “Show them how it fits” in maroon beside size chart and how-to-measure tabs above a runs small to runs large fit scale."
---

If you’ve wondered how to add a size chart image in Shopify, such as a how-to-measure diagram, Jotly does it with an image block. This part covers images and the public URL they need, tabs, and the scale bar that shows whether a product runs small or large.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 7 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 6](/blog/shopify-size-chart-cm-inches), Nora added a cm to inches switch to her charts and kept her “US Size” columns from converting.

The tables were right, but the “what size am I?” emails kept coming. Some shoppers measured their hips in the wrong spot; others asked whether the high-waist leggings ran snug. A table alone answers neither.

She decided to add a measuring diagram, split each chart into a “Size chart” tab and a “How to measure” tab, and add a fit scale to her leggings chart.

## Why it matters

A chart only helps if shoppers measure the way you did. A diagram shows them how, tabs keep a long guide readable, and a fit scale answers “should I size up?” before anyone asks.

## When to use it

- **Shoppers measure in the wrong place:** add an image block with a diagram, covered here.
- **Your guide has a table, instructions and fit notes:** organize them with tabs, covered here.
- **A style runs small or large:** add a scale bar, covered here.
- **The fit differs product by product within one chart:** a dynamic fit scale reads from each product’s metafields ([part 9](/blog/shopify-size-chart-metafield-blocks)).

**Plan note:** images, videos and tables are on every plan, including Free. Tabs and the size scale bar start on Essentials ($6.99 a month, according to Jotly’s pricing page, December 2026). The pricing page also lists a “true to size scale bar” on Global, and Jotly’s pages don’t say how it differs from the scale bar covered here.

![Jotly chart builder with a block list of table, text, image, tabs, video, size scale and grid beside a live preview of a size chart](/blog/jotly/chart-builder.webp)

*Image: Jotly App Store listing.*

## How to get a public image URL for your size chart image

Jotly’s image block takes a link, not an upload.

1. Upload your image to Shopify (the help center’s video shows where).
2. Wait 3–4 seconds.
3. Click the **copy link** button.
4. Use the copied link in your Jotly image block.

The link must point straight at the image file, not a webpage.

## How to add a size chart image in Shopify

1. For an existing chart, click **Edit** on the size chart page, scroll down and click **Add block to size guide**, then select **Image**.
2. For a new chart, you can pick the **Only image** layout, or add an **Image** block at any time.
3. Inside the block, click **Add image**.
4. Paste your image URL and click **Add image** again.
5. If the URL is valid, the image appears in the block. Click **Save** on the chart.

Jotly’s create-chart guide suggests images for measuring diagrams, fit comparison photos and a model wearing the product with measurements, and a **Video** block for measuring tutorials. Its suggested order: instructions, diagram, size table, fit notes.

## How to add tabs to a Shopify size chart

Tabs live inside a **Tabs** block, and each tab holds its own blocks.

**Add the Tabs block**

1. On the chart’s create or edit page, click **Add block to size guide**.
2. Choose **Tabs**.

**Manage the tabs themselves**

| Task | How |
| --- | --- |
| Add a tab | Click the **+** icon, enter a name and click **Save** |
| Rename a tab | Click the arrow button on the tab and select **Rename** |
| Remove a tab | Click the arrow button on the tab and click **Delete** |

**Manage the blocks inside a tab**

- **Add a block:** select the tab, click **Add Blocks** and choose a block. It goes into the selected tab.
- **Remove a block:** click **Delete** on the block and confirm.
- **Hide a block for now:** click the **Eye** button. Hidden blocks aren’t shown to customers.
- **Reorder blocks:** use the **up** and **down** buttons, or drag blocks within the tab.

Jotly’s video tutorials cover each of these: adding, renaming and removing tabs, and adding, removing and reordering blocks inside them.

Nora set up two tabs on each chart: **Size chart** with her table and a short fit note, and **How to measure** with her diagram and three lines of instructions.

## How to add a fit scale bar to a size chart

A scale bar shows how a product fits, from tight to loose or runs small to runs large. It appears in the pop-up, and optionally on the product page.

**Step 1: add the block**

1. On a paid plan, click **Create** for a new chart, or **Edit** on an existing one.
2. Click **Add blocks to size guide** and select **Scale bar**.

**Step 2: customize it**

Adjust the **Theme** (look and colors), the **Scale bar type** (style) and the **Chips** (labels along the scale), plus any other settings in the block. Click **Save**.

Jotly’s AI page lists the styles as line, segments, dots, blocks and gradient, and the labels are yours to change: “Tight, Fitted, Relaxed” is its example.

**Step 3: check the pop-up**

Open a product page that uses the chart and click the size chart button to see it in the pop-up.

**Step 4 (optional): show it on the product page**

1. In Shopify admin, go to **Online Store** and click **Edit theme**.
2. Open your **product page template**.
3. Click **Add block** in the section where you want the scale bar.
4. Open the **Apps** tab and select the **Jotly scale bar** app block.
5. Drag it into place, for example above or below Add to Cart, click **Save** and reload the product page.

Nora labeled her chips “Runs small”, “True to size” and “Runs large”, and placed the **Jotly scale bar** block just above Add to Cart on her product template.

## Editing blocks with AI

Jotly’s AI page says every table, text, tabs and fit scale block in the builder has its own AI button. You describe the change, such as “add a tab called Kids” or “this item runs true to size,” and the block updates in the builder with a short summary. You can undo it in one click, and nothing goes live until you save the chart.

AI never adds images or videos, and never changes the ones you have. Each change counts as one use from a monthly allowance that depends on your plan; Jotly’s AI page doesn’t list the allowance per plan, so check the AI panel, which shows how many uses you have left. Nora built her tabs by hand.

## Good to know

- **Hidden blocks are kept.** The **Eye** button hides a block from customers without deleting it.
- **Scale bar missing from the block list?** It’s only available on paid plans. Check your plan, then reopen the chart builder.
- **Scale bar not showing on your store?** Check that you saved the chart, that the product has this chart assigned, and, for the page block, that you saved the product template. Then clear your browser cache and reload.
- **Can’t find Jotly scale bar under Apps?** The docs say to email Jotly support so they can unblock it.

## How Nora uses it now

Nora’s charts now open on a **Size chart** tab with **How to measure** one tap away, and her leggings show a fit scale in the pop-up and above Add to Cart. Next, Northtide’s partner-brand pieces needed their own chart, so in part 8 she sorted out which chart shows on which product.

## FAQ

### How do I add a size chart image in Shopify?

Upload the image to Shopify, copy its link, then add an **Image** block in Jotly, click **Add image**, paste the URL and click **Add image** again.

### Are tabs available on Jotly’s free plan?

No. Tabs start on Essentials, according to Jotly’s pricing page.

### Can the fit scale show outside the pop-up?

Yes. Add the **Jotly scale bar** app block to your product page template in the theme editor.

### Can I add a video to a size chart?

Yes. Jotly’s create-chart guide lists a **Video** block for measuring tutorials and fit demonstrations, and videos are on every plan.

**Next:** [Show the Right Size Chart on Each Shopify Product](/blog/shopify-size-chart-by-collection-tag).
