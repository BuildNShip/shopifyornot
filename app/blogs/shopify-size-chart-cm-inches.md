---
title: "Size Chart cm to Inches Switch on Shopify"
description: "Part 6 of our Shopify size chart series: let shoppers switch a Jotly size chart between cm and inches, and stop size codes like US or EU sizes from converting."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Unit Conversion", "Tutorial"]
keywords: ["size chart cm to inches", "size guide cm to inches", "shopify size chart unit conversion", "Jotly unit conversion"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-cm-inches.webp"
    alt: "Poster-style cover: “Cm or inches, their choice” in amber beside cm, in and mm switches above a size table in inches."
---

A size chart cm to inches switch lets every shopper read your measurements in the units they grew up with, without you keeping two copies of the same chart. This part covers Jotly’s unit conversion: how to turn it on or off, which units it handles, and how to keep columns like “US Size” from being converted along with the measurements.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 6 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 5](/blog/shopify-size-chart-import-excel), Nora moved to Essentials and imported Ezra’s spreadsheet tables straight into her Driftline Activewear charts.

Those tables are in inches, which suits her US customers. But Nora ships to Canada and Mexico, and shoppers there tend to measure in centimeters. A few had already emailed to ask for a cm version. Her leggings chart also has a “US Size” column (0–2, 4–6 and so on), and those numbers are size codes, not measurements.

She decided to keep entering values in inches, switch on conversion to centimeters, and mark the size-code column so it stays exactly as written.

## Why it matters

A chart that only speaks one unit makes some shoppers do math before they can pick a size, and math is where mistakes creep in. A one-click toggle keeps a single source of truth: you edit one table, and both units stay in step.

## When to use it

- **You sell across borders, or your values come from a supplier in another unit:** turn on conversion, covered here.
- **A column or row holds size codes, not measurements:** disable conversion just for that column or row, covered here.
- **You don’t want “(cm/inch)” printed in your column headers:** hide the unit label, as shown in [part 5](/blog/shopify-size-chart-import-excel).
- **You also want a how-to-measure diagram next to the numbers:** see [part 7](/blog/shopify-size-chart-images-tabs-scale).
- **Your charts will be read in French or Spanish too:** see [part 11](/blog/shopify-size-chart-translation).

**Plan note:** unit conversion is included on every Jotly plan, Free included, according to Jotly’s pricing page (December 2026). Nora is on Essentials for other reasons.

## Which units Jotly converts

Jotly’s FAQ says it converts between **cm, inches, mm, feet and meters** automatically. The App Store listing describes the same set as “cm/inches/mm/ft/m”.

Each table block has its own unit settings, so one chart can be in inches while another is in centimeters.

| Setting | What it does |
| --- | --- |
| **Original Unit** | The unit of the values you type or import into the table |
| **Convert To** | The unit shoppers can switch to on your store |
| **Enable Unit Conversion** | Turns the toggle on or off. If set to “No”, shoppers don’t see a unit toggle |

Jotly’s own example: enter values in centimeters, choose inches under **Convert To** and enable conversion, and customers can switch between cm and inches with one click. All values convert automatically.

## How to add a cm to inches switch to your size chart

You set this up in the table block, either when you first build a chart or later.

1. Open Jotly in your Shopify admin and click **Edit** on the chart (or **Create Chart** for a new one).
2. Find the **Table** block.
3. Set **Original Unit** to the unit your numbers are in. For Nora, that’s inches.
4. Set **Convert To** to the other unit. For Nora, centimeters.
5. Turn conversion on. The create-chart article calls this dropdown **Enable Unit Conversion**; the enable/disable article calls it **Allow conversion**. Either way, choose **Yes**.
6. Click **Save**.

Open a product page that uses the chart, open the size chart and try the toggle.

## How to turn unit conversion off

If a chart should only ever show one unit, for example a ring chart that uses size numbers only:

1. Click **Edit** on the charts page.
2. In the **Table** block, find the **Allow conversion** dropdown.
3. Select **No**, then save.

With conversion off, the unit toggle disappears for that table.

## How to stop a column or row from converting

Columns like **UK SIZE**, **US SIZE** or **EU SIZE** hold absolute values, and Jotly lets you exclude them from conversion while the rest of the table still converts.

1. Click **Edit** on the chart and go to the table.
2. Add `**` (two asterisks) right after the column name or the row name you want to exclude.
3. Save the chart.

The `**` markers only live in the Jotly admin. Jotly’s docs say they won’t be visible on your store.

Here’s how Nora’s leggings table looks in the admin, with her own measurements in inches:

| Size | `US Size**` | Waist | Hip | Inseam |
| --- | --- | --- | --- | --- |
| XS | 0–2 | 25 | 35 | 28 |
| S | 4–6 | 27 | 37 | 28 |
| M | 8–10 | 29 | 39 | 28 |
| L | 12–14 | 31.5 | 41.5 | 28 |
| XL | 16 | 34 | 44 | 28 |

On the store, the column reads “US Size”. When a shopper switches to centimeters, waist, hip and inseam convert, and the US Size column stays put.

The same marker works on a row. Jotly’s example adds it to a row name, `XS**`, to keep that row unconverted. Use whichever matches how your table is laid out: sizes across the top means column markers; sizes down the side with a size-code row means row markers.

## Good to know

- **Conversion is set per table block.** If a chart has [several tables or tabs](/blog/shopify-size-chart-images-tabs-scale), check the settings on each one.
- **Match Original Unit to your data.** It’s the unit of the values in the table, so check it whenever you import a table from a supplier or a spreadsheet in a different unit.
- **The `**` goes after the name.** It’s added to the column or row header, not to the values.
- **Hiding the unit label is a separate setting.** The **Hide unit (cm/inch) from table** checkbox removes the default “(cm/inch)” from your column headers, as covered in [part 5](/blog/shopify-size-chart-import-excel). It doesn’t turn conversion off.
- **No toggle on your store?** Check that conversion is set to **Yes** in the table block and that you saved the chart.

## How Nora uses it now

Nora’s charts are entered in inches with conversion to centimeters on, and every “US Size” column is marked with `**`. Ezra keeps updating one table per product type instead of two. Next, she wanted to show shoppers how to measure and how each style fits, so she added images, tabs and a fit scale in part 7.

## FAQ

### Can Shopify size charts switch between cm and inches?

Shopify doesn’t have a built-in size chart, but Jotly adds a cm and inches toggle to its table blocks. It also converts mm, feet and meters.

### Is Jotly’s unit conversion free?

Yes. Unit conversion is included on the Free plan, according to Jotly’s pricing page.

### How do I stop the US size column from converting?

Add `**` after the column name in the Jotly admin, for example `US Size**`. Shoppers won’t see the asterisks.

### Can I turn the unit toggle off for one chart?

Yes. In that chart’s table block, set **Allow conversion** to **No** and save.

### Do I need to enter my measurements twice?

No. Enter them once in your **Original Unit**, and Jotly converts them to the **Convert To** unit when shoppers switch.

**Next:** [Add Images, Tabs and a Fit Scale to Size Charts](/blog/shopify-size-chart-images-tabs-scale).
