---
title: "Import a Size Chart From Excel Into Shopify"
description: "Part 5 of our Shopify size chart series: paste a size chart table from Excel into Jotly, copy tables between charts and hide the cm/inch label on columns."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Import", "Tutorial"]
keywords: ["shopify size chart table", "import size chart shopify", "size chart excel", "Jotly import table"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-import-excel.webp"
    alt: "Poster-style cover: “From spreadsheet to size chart” in olive beside an Excel table being imported into a Jotly size table."
---

A Shopify size chart table doesn’t have to be typed in cell by cell. If your measurements already live in Excel or Google Sheets, Jotly lets you paste the whole table in one go, copy a table from one chart to another, and hide the unit label on the columns.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 5 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 4](/blog/shopify-size-chart-button-popup-settings), Nora removed the button underline and set the pop-up title to show each chart’s name.

Her three free charts covered only women’s leggings, sports bras and hoodies. Ezra’s spreadsheet also had men’s shorts, men’s hoodies and women’s shorts, and the Free plan stops at three size guides. Typing every row again by hand wasn’t appealing either.

She decided to move to the Essentials plan for unlimited charts, and to paste Ezra’s tables straight from the spreadsheet.

## Why it matters

Copying measurements by hand invites typos, and a wrong number in a size chart sends customers to the wrong size. Pasting from the sheet your team already maintains keeps the chart and the source in step.

## When to use it

- **Your sizes are in Excel, Google Sheets or a document:** import the table.
- **Two charts share the same layout:** copy the table between charts.
- **You don’t want the cm/inch label on your columns:** hide the unit.
- **You need customers to switch between cm and inches:** see [part 6](/blog/shopify-size-chart-cm-inches).
- **You want tabs or several tables in one chart:** see [part 7](/blog/shopify-size-chart-images-tabs-scale).

**Plan note:** according to Jotly’s pricing page (December 2026), Essentials costs $6.99 a month, adds unlimited charts, and has a 7-day free trial, billed through Shopify. The pricing page also lists “import & export” on Essentials, while the help articles and FAQ describe **Import Table** without a plan of their own.

![Jotly chart builder with a block list of table, text, image, tabs, video, size scale and grid beside a live preview](/blog/jotly/chart-builder.webp)

*Image: Jotly App Store listing.*

## How to import a size chart from Excel

1. Open your spreadsheet and copy the table.
2. In Jotly, open the chart and click the **Import table** button in the Table block.
3. Paste the copied text into the textarea.
4. Click **Import**.

The table fills in straight away. Jotly’s create-chart guide adds that the same steps work for Google Sheets, a document or a table on an existing product page: select the whole table by dragging over it, copy it with Ctrl+C or Cmd+C, and paste. It then suggests reviewing the imported values and fixing anything that looks off. Jotly’s video tutorials title this one “How to import a size chart from Excel or Google Sheets.”

## Pasting from a PDF, a website or an email

Jotly’s AI page describes the table importer in more detail:

- **Paste from almost anywhere:** Excel, Google Sheets, a PDF, a supplier’s website, Word or an email.
- **Columns are worked out for you,** whether they’re separated by tabs, commas, semicolons, pipes or spaces.
- **Messy pastes get rebuilt.** If the text is too messy to read, such as one value per line from a PDF, AI rebuilds it as a table and shows a preview before anything changes.
- **Values are copied exactly.** Nothing is rounded, converted or made up.
- **Nothing is saved until you save** the chart, and every change can be undone.

AI uses come from a monthly allowance that depends on your plan and resets each billing period. Only a messy paste that AI rebuilds counts as a use; pastes Jotly can read without AI don’t. If one of Ezra’s pastes ever needed rebuilding, that table would count as one use.

Here is the kind of table Nora pasted for men’s shorts, using her own hypothetical numbers:

| Size | Waist (in) | Inseam (in) |
| --- | --- | --- |
| S | 28–30 | 7 |
| M | 31–33 | 7 |
| L | 34–36 | 7.5 |
| XL | 37–39 | 7.5 |

## How to copy a size chart table between charts

Copying keeps the layout and values, so you only edit what changes.

1. Click **Edit** on the original chart.
2. In the table block, click **Copy Table**.
3. Go back to the chart that needs the table and click **Edit**.
4. In the table block, click **Import Table**.
5. In the import table pop-up, select **“Jotly Table”**.
6. Paste the copied table into the textarea.
7. Click **Import**.

## How to hide cm/inch from the size chart table

By default, Jotly shows a unit (cm/inch) on the table columns. To remove it:

1. Click **Edit** on the chart from the charts page.
2. In the table block, check **“Hide unit (cm/inch) from table”**.
3. Click **Save**.

## Editing after import

Imported tables can be edited like any other. From the create-chart guide:

| Task | How |
| --- | --- |
| Change a value | Click the cell |
| Add a row or column | **+ Add Row** or **+ Add Column** |
| Remove a row or column | The delete icon |
| Reorder | Drag and drop rows or columns |

## Good to know

- **Review after every import.** Jotly’s own guide suggests checking the imported values before saving.
- **Copied tables need the “Jotly Table” option.** A table copied with **Copy Table** goes in through **Import Table** with **“Jotly Table”** selected.
- **Hiding the unit is about the column label.** The docs describe it as removing the default (cm/inch) from the table columns; turning unit conversion on or off is a separate setting, covered in [part 6](/blog/shopify-size-chart-cm-inches).
- **Bulk update and delete:** listed on the Essentials plan; Jotly’s support can walk you through it.
- **Multiple tables in one chart** and **tabs** are also on Essentials; [part 7](/blog/shopify-size-chart-images-tabs-scale) covers them.

## How Nora uses it now

Nora now has six charts on Essentials. Ezra pastes each new table from his sheet, and when the men’s hoodie chart needed the same layout as the women’s one, Nora copied the table across and changed the numbers. Customers in Canada and Mexico think in centimeters, though, so she needed the unit switch working properly, which is part 6.

## FAQ

### Can I import a size chart from Excel into Shopify?

Yes. Copy the table in Excel, click **Import table** in Jotly’s Table block, paste it into the textarea and click **Import**.

### Does it work with Google Sheets?

Jotly’s create-chart guide says you can import from Excel, Google Sheets, a document or an existing product page by copying and pasting the table.

### How do I reuse a table from another chart?

Click **Copy Table** in the original chart, then **Import Table** in the new one, choose **“Jotly Table”**, paste and click **Import**.

### How do I remove “cm” or “inch” from the table columns?

Check **“Hide unit (cm/inch) from table”** in the table block and click **Save**.

### Do I need a paid plan to import tables?

Jotly’s pricing page lists import and export on Essentials. Check the app if you’re on Free.

**Next:** [Size Chart cm to Inches Switch on Shopify](/blog/shopify-size-chart-cm-inches).
