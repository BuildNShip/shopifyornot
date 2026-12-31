---
title: "Bulk Update HSN Codes with a CSV on Shopify"
description: "Update HSN codes and GST rates for a whole Shopify catalogue with a CSV in GST Pro, and avoid the Excel mistakes, like lost leading zeros, that break invoices."
date: "2026-12-07"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["HSN Codes", "CSV", "Bulk Edit", "GST Pro"]
keywords: ["GST Pro invoice HSN CSV", "Shopify bulk HSN code", "Shopify HSN CSV import"]
readingTime: "6 min read"
cover:
    url: "/blog/bulk-update-hsn-codes-csv-shopify.webp"
    alt: "Poster-style cover: a CSV table of SKUs with updated HSN codes"
---

For a catalogue of a few hundred products with different HSN codes and rates, a spreadsheet is the fastest route. GST Pro, the app we build, emails you every product as a CSV, lets you fill in HSN codes and GST rates, and you upload it back. The process is simple. The mistakes happen in the spreadsheet, so most of this guide is about those.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 22, 2026,** for GST Pro 2.0, where the menu shows **Products & HSN**. V1 notes are [at the end](#on-the-earlier-version-v1). Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A gourmet food store with tea, spices, and dry fruits fills in HSN codes in Excel for a catalogue of several hundred products and uploads the CSV. The next invoices show codes like `902` and `910`: Excel has dropped the leading zero from tea (0902) and spices (0910).

What we do in a case like this: re-download the CSV, import it into Excel with the HSN column set to Text, fix the codes, and upload again. Then we open the **With Missing HSN's** view in GST Pro and spot-check one product from each chapter that starts with zero.

## Step 1: Get the CSV

1. In GST Pro, go to **Products & HSN** and stay on the **Products** tab.
2. Click **Apply HSN manually → Bulk edit as CSV**.
3. Under **Step 1**, enter your email address and click **Send**.
4. Download the `Gst-pro-products.csv` attached to the email.

Imported rows become manual overrides and won’t cover new products. If your products sit in collections, [collection rules](/blog/hsn-collection-rules-default-hsn) need less upkeep.

## Step 2: Edit it safely

### Keep HSN codes as text

This is the mistake we see most. HSN codes for chapters 01 to 09, such as live animals, meat, dairy, vegetables, coffee, tea, and spices, start with a zero. Excel treats them as numbers and drops the zero: `0902` (tea) becomes `902`.

To avoid it:

- **Excel:** import the CSV with **Data → From Text/CSV** and set the HSN column to **Text**, rather than double-clicking the file.
- **Google Sheets:** select the HSN column and choose **Format → Number → Plain text** before typing.

### Do not change the structure

- Keep every column and header exactly as it is.
- Do not add, delete, or reorder columns.
- Do not change the `product id` or `variant id` columns. Keep them as text: Excel can turn long IDs into `8.12E+12`, and GST Pro then rejects the file.
- Set `set manually` to `true` on every row you want applied. Rows left `false` are skipped.

### Use valid rates

Since September 22, 2025, the main GST rates are 5% and 18%, with 40% for a short list of goods and special rates such as 3% for gold and jewellery. Enter the number only, such as `18`, not `18%`. The rate belongs to the HSN code, so use the same rate on every row with that code. For clothing and footwear, also fill `minGst` and `thresholdValue`; see [price-based GST for clothing](/blog/gst-pro-clothing-footwear-gst-slabs).

The file also has `gstBeforeSep25`, `minGstBeforeSep25` and `thresholdValueSept25`. These hold the same values for orders placed before 22 September 2025, when the old rates applied. GST Pro picks the rate from each order’s date, so fill them in if you still print invoices or run reports for older orders ([GST Pro’s CSV guide](https://docs.gstproindia.com/docs/bulk-update-hsn-codes-with-a-csv-f1490f50-d76a-403e-8b6b-2bb43a32319e)). If all your orders are newer, you can leave them alone.

### Use the right length

HSN codes need 6 digits on all invoices if your previous year’s turnover was above ₹5 crore, and 4 digits on B2B invoices up to ₹5 crore, per the [CBIC press release](https://cbic-gst.gov.in/pdf/press-release/Press-release-HSN-code-SAC-issue.pdf). Using 6 or 8 digits throughout is safest.

## Step 3: Upload it

1. Save the file as **CSV**, not as an Excel workbook.
2. Back in **Bulk edit as CSV**, under **Step 2**, click **Upload updated CSV**, choose the file and click **Upload**.
3. If every HSN in the file has one clear rate, click **Confirm and proceed**.
4. Otherwise, resolve the flags, such as **Conflict** (one HSN with different rates), then click **Update N HSN codes**. A large import can take up to 10 minutes.

## Step 4: Check

1. Open the **With Missing HSN's** view on the **Products** tab. It should show none.
2. Spot-check products from each category, especially those whose HSN starts with zero.
3. Print an invoice for an order containing several categories.

## Faster ways for simpler catalogues

A CSV is best when codes vary a lot. If they do not:

- **One code for everything:** turn on **Apply Default HSN** on the **Collection Rules** tab and pick the code.
- **One code per collection:** create a rule on the **Collection Rules** tab.
- **A few odd products:** tick them on the **Products** tab and use **Edit HSN Manually...**.

All of these are in [the HSN codes guide](/blog/gst-pro-hsn-codes-gst-rates).

## On the earlier version (V1)

If your menu shows **Products**, use **Bulk Edit as CSV** and **Upload Updated CSV** on the **Products** page, then check the **Missing HSN and GST** filter. V1’s **More Actions → Sync HSN Codes from Shopify** overwrites codes and can’t be undone, so run it before your CSV edits, not after.

![The Bulk edit as CSV dialog in GST Pro V1, with the Upload updated CSV button highlighted.](/blog/gst-pro/how-to-get-upload-csv-file-in-gst-pro-4.webp)

## FAQ

### How do I bulk update HSN codes in Shopify?

In GST Pro’s Products & HSN page, click Apply HSN manually → Bulk edit as CSV, enter your email and click Send. Fill in HSN and GST, set `set manually` to true, and upload the file.

### Why did my HSN code lose its first zero?

Excel treated it as a number. Format the HSN column as text before editing.

### Should I write 18 or 18% in the GST column?

The number only: 18.

### Where does GST Pro send the product CSV?

To the email address you enter under Step 1 after clicking Bulk edit as CSV.

**Back to:** [Add HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
