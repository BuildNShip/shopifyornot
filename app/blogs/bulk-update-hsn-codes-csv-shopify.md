---
title: "Bulk Update HSN Codes with a CSV on Shopify"
description: "Update HSN codes and GST rates for a whole Shopify catalogue with a CSV in GST Pro, and avoid the Excel mistakes, like lost leading zeros, that break invoices."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["HSN Codes", "CSV", "Bulk Edit", "GST Pro"]
keywords: ["GST Pro invoice HSN CSV", "Shopify bulk HSN code", "Shopify HSN CSV import"]
readingTime: "6 min read"
cover:
    url: "/blog/bulk-update-hsn-codes-csv-shopify.webp"
    alt: "Poster-style cover: a CSV table of SKUs with updated HSN codes"
---

For a catalogue of a few hundred products with different HSN codes and rates, a spreadsheet is the fastest route. GST Pro, the app we build, emails you every product as a CSV, lets you fill in HSN codes and GST rates, and upload it back. The process is simple. The mistakes happen in the spreadsheet, so most of this guide is about those.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A gourmet food store with tea, spices, and dry fruits fills in HSN codes in Excel for a catalogue of several hundred products and uploads the CSV. The next invoices show codes like `902` and `910`: Excel has dropped the leading zero from tea (0902) and spices (0910).

What we do in a case like this: re-download the CSV, import it into Excel with the HSN column set to Text, fix the codes, and upload again. Then we filter GST Pro’s Products page for missing HSN and spot-check one product from each chapter that starts with zero.

## Step 1: Get the CSV

1. Go to **GST Pro → Products**.
2. Click **Bulk Edit as CSV**.
3. Enter your email address and click **Send**.
4. Check that inbox: the email has the product CSV attached. Download the file.

## Step 2: Edit it safely

### Keep HSN codes as text

This is the mistake we see most. HSN codes for chapters 01 to 09, such as live animals, meat, dairy, vegetables, coffee, tea, and spices, start with a zero. Excel treats them as numbers and drops the zero: `0902` (tea) becomes `902`.

To avoid it:

- **Excel:** import the CSV with **Data → From Text/CSV** and set the HSN column to **Text**, rather than double-clicking the file.
- **Google Sheets:** select the HSN column and choose **Format → Number → Plain text** before typing.

### Do not change the structure

- Keep every column and header exactly as it is.
- Do not add, delete, or reorder columns.
- Do not change product or variant IDs. They link each row to its product. Edit only the HSN and GST value columns.

### Use valid rates

Since September 22, 2025, the main GST rates are 5% and 18%, with 40% for a short list of goods and special rates such as 3% for gold and jewellery. Enter the number only, such as `18`, not `18%`. For clothing and footwear, use both the GST and Min GST columns; see [price-based GST for clothing](/blog/gst-pro-clothing-footwear-gst-slabs).

### Use the right length

HSN codes need 6 digits on all invoices if your previous year’s turnover was above ₹5 crore, and 4 digits on B2B invoices up to ₹5 crore, per the [CBIC press release](https://cbic-gst.gov.in/pdf/press-release/Press-release-HSN-code-SAC-issue.pdf). Using 6 or 8 digits throughout is safest.

## Step 3: Upload it

1. Save the file as **CSV**, not as an Excel workbook.
2. Back on **GST Pro → Products**, choose **Upload Updated CSV**.

   ![The Bulk edit as CSV dialog in GST Pro with the Upload updated CSV button highlighted.](/blog/gst-pro/how-to-get-upload-csv-file-in-gst-pro-4.webp)

3. Select the file and upload.

## Step 4: Check

1. Use the **Missing HSN and GST** filter on the GST Pro **Products** page. It should show none.
2. Spot-check products from each category, especially those whose HSN starts with zero.
3. Print an invoice for an order containing several categories.

## Faster ways for simpler catalogues

A CSV is best when codes vary a lot. If they do not:

- **One code for everything:** **More Actions → Bulk Edit for All Products**.
- **One code per collection:** filter by collection and use **Bulk Edit Filtered Products**.
- **HS codes already in Shopify:** **More Actions → Sync HSN Codes from Shopify**. It overwrites codes already in GST Pro wherever Shopify has one, and cannot be undone, so run it before your CSV edits, not after.

All of these are in [the HSN codes guide](/blog/gst-pro-hsn-codes-gst-rates).

## If your menu shows Products & HSN

On the newer version of GST Pro, where the menu on the left shows **Products & HSN**, the GST rate belongs to the HSN code. Add each code and its rate on the **All HSN's** tab first, then use **Bulk edit as CSV** on the **Products** tab to assign HSNs. The **With Missing HSN's** view lists products still falling back to 18%. If one HSN covers everything, enable **Apply Default HSN** on the **Collection Rules** tab instead.

## FAQ

### How do I bulk update HSN codes in Shopify?

In GST Pro, click Bulk Edit as CSV, enter your email and click Send, fill in HSN and GST in the file you receive, and upload it with Upload Updated CSV.

### Why did my HSN code lose its first zero?

Excel treated it as a number. Format the HSN column as text before editing.

### Should I write 18 or 18% in the GST column?

The number only: 18.

### Where does GST Pro send the product CSV?

To the email address you enter after clicking Bulk Edit as CSV.

**Back to:** [Add HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
