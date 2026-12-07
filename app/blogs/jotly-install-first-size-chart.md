---
title: "Install Jotly and Create Your First Size Chart"
description: "Part 2 of our Shopify size chart series: install Jotly, create your first size chart from a template, set priority and status, then enable the app embed."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Setup", "Tutorial"]
keywords: ["how to create size chart in shopify", "shopify size chart template", "shopify size guide", "create a Jotly size chart"]
readingTime: "6 min read"
cover:
    url: "/blog/jotly-install-first-size-chart.webp"
    alt: "Poster-style cover: “Your first size chart” in blue beside four steps: install Jotly, create a chart, assign it, enable the app embed."
---

Knowing how to create a size chart in Shopify starts with one well-built chart for your best-selling product. This part follows Jotly’s create-chart guide from the first click to a live button: naming, priority, status, assignment, templates and blocks, then switching Jotly on in your live theme.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 2 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 1](/blog/shopify-size-chart-guide), Nora mapped out the short path to a size chart and chose to start on Jotly’s Free plan.

Women’s leggings are her best seller, and they draw the most “what size am I?” emails. Ezra has the waist and hip numbers in a spreadsheet, but nothing on the product page explains how the sizes run.

She decided to build one leggings chart first, check it on her live store, and only then move on to the next product type.

## Why it matters

A chart that’s set up right the first time saves rework later. The name, priority and assignment you choose now decide which products show the chart, and the app embed decides whether anything shows at all.

## When to use it

- **You’ve just installed Jotly:** follow this part from the top.
- **Your chart is built but nothing shows on the store:** skip to the app embed steps below.
- **You want to change where the button sits:** see [part 3](/blog/shopify-size-chart-button-placement).
- **You already have a table in Excel or Google Sheets:** see [part 5](/blog/shopify-size-chart-import-excel).

**Plan note:** everything in this part works on the Free plan, which allows up to 3 size guides.

## How to create a size chart in Shopify with Jotly

Install Jotly from the Shopify App Store, open it in your Shopify admin and click **Create Chart**.

1. **Enter a Chart Name.** It’s for your own reference, so make it descriptive, like the docs’ “T-Shirt Size Chart” or “Kids Clothing Sizes.”
2. **Set the Priority.** When a product has more than one chart, the higher number wins. You can leave the default for now.
3. **Set the Status.** **Active** publishes the chart for its assigned products; **Draft** saves it without showing it. The docs suggest **Active** so you can see your result.

## How to assign your first size chart

Next, choose where the chart appears. The create-chart guide lists these options:

| Option | What it does |
| --- | --- |
| **All products** | A global chart, used as a fallback when no more specific chart applies |
| **Specific products** | Picked one by one; product-specific charts always take the highest priority |
| **Collections** | Every product in the collection, including ones added later |
| **Tags** | Any product with the chosen tags |
| **Vendors** | Every product from a chosen vendor |
| **Product metafields** | Products with a specific metafield value (advanced) |

The guide lists all six without a plan, but Jotly’s FAQ and pricing page put tags and vendors on Global and above. On Free, stick to all products, specific products or collections. [Part 8](/blog/shopify-size-chart-by-collection-tag) goes deeper on assignment.

## Start from a Shopify size chart template

![Jotly template picker with tops, dresses, jeans, shoes, kids and rings, next to a sample tops size chart](/blog/jotly/templates.webp)

*Image: Jotly App Store listing.*

You then pick a starting point:

- **Use a Template:** a prebuilt layout you customize. Jotly’s FAQ describes 123 templates for men, women, unisex, kids, baby and pets, covering clothing, shoes, jewelry, swimwear and more.
- **Start From Scratch:** you build every element yourself. Choosing **From Scratch** shows a set of common layouts, such as a simple size table.

Charts are built from **blocks**, which you can add, remove and rearrange.

## How to set up the size table

In the table block, three dropdowns control units:

1. **Original Unit:** the unit you type your values in.
2. **Convert To:** the unit customers can switch to.
3. **Enable Unit Conversion:** set to “No” and customers won’t see a unit toggle.

To fill the table, either click **Import Table** and paste a table copied from a spreadsheet, document or web page, then click **Import**, or edit by hand: click a cell, use **+ Add Row** and **+ Add Column**, delete with the delete icon, and drag rows and columns to reorder them.

Nora works in inches, so she set **Original Unit** to inches and **Convert To** to cm. Her hypothetical leggings table:

| Size | Waist (in) | Hip (in) |
| --- | --- | --- |
| XS | 24–25 | 34–35 |
| S | 26–27 | 36–37 |
| M | 28–29 | 38–39 |
| L | 31–32 | 41–42 |
| XL | 34–35 | 44–45 |

## Add text, images and video blocks

The docs suggest extra blocks around the table: **Text** for measuring steps, fit notes or care details; **Image** for measuring diagrams or fit photos; and **Video** for measuring tutorials. Their suggested order is instructions, then a measurement diagram, then the size table, then fit notes. When you’re happy, click **Save**. An **Active** chart is now live for its assigned products, but only once Jotly is enabled in your theme.

## How to enable Jotly in your live theme

1. In the Jotly admin, go to **Settings** and click **Enable App Embed**.
2. Your live theme’s customizer opens. Click **Save** in the top right, then close the tab and return to Jotly’s settings.
3. In the button placement options, select **Add anywhere in your product page** and click **Save**.
4. Click the **Add Block** button that now appears below that option.
5. In the theme customizer, drag the Jotly app block onto your product page. The docs recommend just above the Add to cart button.
6. Click **Save** in the customizer.

Finally, open a product page with a chart assigned and click the button to confirm the chart opens.

## Good to know

- **The app embed is a one-time step.** It loads the code Jotly needs on your store.
- **Button not showing?** The docs suggest checking that you clicked **Save** in both Jotly and the customizer, that the product has a chart assigned, and that the app embed is on, then clearing your browser cache.
- **No Add Block button?** It only appears after you select **Add anywhere in your product page** and click **Save**.
- **Button in the wrong place?** Go to **Online Store › Themes**, click **Customize**, open a product page, drag the Jotly app block and click **Save**.
- **The app block needs a Theme 2.0 theme.** [Part 3](/blog/shopify-size-chart-button-placement) covers other options.

## How Nora uses it now

Nora’s “Women’s Leggings” chart is **Active**, assigned to her Leggings collection, and opens from a button just above Add to cart. She used one of her three free charts. Next, she wanted to see whether that spot was the best one for her store, which is part 3.

## FAQ

### How do I create a size chart in Shopify?

Install a size chart app such as Jotly, click **Create Chart**, add your measurements, assign the chart and enable the app embed in your theme.

### What does Priority do in Jotly?

It decides which chart shows when a product has more than one assigned. Higher numbers win, and product-specific charts always take top priority.

### Why isn’t my Active chart showing?

Usually the app embed isn’t enabled, the product has no chart assigned, or a save was missed in Jotly or the theme customizer.

### Can I prepare a chart without publishing it?

Yes. Set **Status** to **Draft** and it stays hidden until you switch it to **Active**.

### Can I paste a size chart I already have?

Yes. Click **Import Table** in the table block, paste the copied table and click **Import**. [Part 5](/blog/shopify-size-chart-import-excel) covers this in detail.

**Next:** [Where to Put the Size Chart Button on Shopify](/blog/shopify-size-chart-button-placement).
