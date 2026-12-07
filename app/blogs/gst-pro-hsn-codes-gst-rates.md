---
title: "How to Add HSN Codes and GST Rates in GST Pro"
description: "Part two of our GST Pro series: add HSN codes and GST rates to Shopify products one at a time, by collection, in bulk, by CSV, or by syncing Shopify HS codes."
date: "2026-12-06"
updated: "2026-12-07"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "HSN Codes", "GST", "Shopify Apps", "Tutorial"]
keywords: ["GST Pro invoice HSN code", "Shopify HSN code", "Shopify GST rate for products", "HSN code on GST invoice"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-hsn-codes-gst-rates.webp"
    alt: "A row of kraft product boxes with blank paper tags beside a wooden rubber stamp."
---

Every line on a GST invoice needs an HSN code and a GST rate, and GST Pro takes both from the product. This guide shows the five ways to fill them in, from a single product to a catalogue of thousands. We build GST Pro, so these are the routes we point merchants to most.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 7, 2026.** This is part 2 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## How many HSN digits you need

This depends on your aggregate turnover in the previous financial year. From April 1, 2021, per the [CBIC press release](https://cbic-gst.gov.in/pdf/press-release/Press-release-HSN-code-SAC-issue.pdf) on Notification 78/2020-CT:

| Turnover | HSN on invoices |
| --- | --- |
| Above ₹5 crore | 6 digits, on all invoices |
| Up to ₹5 crore | 4 digits, mandatory on B2B invoices |

Even where 4 digits is enough, using 6 digits throughout costs nothing and keeps you ready as you grow. Your CA can confirm the right code for each product.

## Option 1: One product at a time

Use this for a handful of products or a correction.

1. Open **Products** in GST Pro.
2. Select the product and click **Edit Products**.

   ![A product selected on GST Pro’s Products page, with the Edit Products button.](/blog/gst-pro/setting-up-hsn-and-gst-1.webp)

3. Enter the HSN code and GST rate, then **Save**.

   ![GST Pro’s edit dialog with fields for the HSN number and GST percentage.](/blog/gst-pro/setting-up-hsn-and-gst-2.webp)

## Option 2: A whole category or collection

Useful when every product in a collection shares a code, such as all men’s T-shirts.

1. Open **Products** in GST Pro and click the search button.
2. Click **Filter** and choose the category or collection.

   ![The Filter menu on GST Pro’s Products page, choosing a collection.](/blog/gst-pro/setting-up-hsn-and-gst-6.webp)

3. Select all the products shown, then click **Edit** (or **Bulk Edit Filtered Products**).

   ![All products in a filtered collection selected on GST Pro’s Products page, with the Edit Products button.](/blog/gst-pro/setting-up-hsn-and-gst-7.webp)

4. Enter the HSN code and GST rate, then **Save**.

Every product in that filter now carries the same code and rate.

## Option 3: Every product at once

If your entire catalogue shares one HSN code and rate:

1. Go to **GST Pro → Products**.
2. Click **More actions** and choose **Bulk edit for all products**.

   ![The Bulk edit all products dialog in GST Pro with HSN number and GST percentage fields.](/blog/gst-pro/bulk-edit-gst-and-hsn-1.webp)

3. Enter the GST rate and HSN code, then **Save**.

Use this carefully. It overwrites every product, including any you had already set differently.

## Option 4: Edit a CSV

The best route for a large catalogue with many different codes.

1. On the GST Pro **Products** page, click **Email me the CSV file**. It goes to the contact email in GST Pro settings.
2. Open the file in Excel or Google Sheets and fill in the HSN and GST columns.
3. Back on the same page, choose **Upload updated CSV file**.

   ![The Bulk edit as CSV dialog with Email me the CSV file and Upload updated CSV file.](/blog/gst-pro/how-to-get-upload-csv-file-in-gst-pro-1.webp)

One catch from our own documentation: the CSV goes to the contact email under **GST Pro → Settings → General → Store details**. That same email prints under the supplier address on invoices. If you change it to receive the file somewhere else, change it back afterwards.

## Option 5: Sync HS codes already in Shopify

If you sell internationally, you may already have HS codes on your products in Shopify, in the **HS tariff code** field described in [Shopify’s HS code guide](https://help.shopify.com/en/manual/fulfillment/shopify-shipping/hs-codes).

1. Go to **GST Pro → Products**.
2. Click **More actions**.
3. Choose **Sync HS codes from Shopify**.

   ![The More actions menu on GST Pro’s Products page with Sync HS codes from Shopify.](/blog/gst-pro/hs-code-sync-from-shopify-2.webp)

Shopify’s field needs at least 6 digits, per its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst). The first digits of an international HS code generally match India’s HSN at the same level, but India’s HSN extends to 8 digits for some uses, so check a sample after syncing.

## Find products you missed

Use the filter on the GST Pro **Products** page to show products missing an HSN code or GST rate. Run it after every import and before every month-end; a single new product without a code produces an incomplete invoice and an HSN summary that does not match.

## Why it matters at filing time

Since May 2025, GSTR-1 Table 12 is split into B2B and B2C tabs and HSN codes must be chosen from a dropdown, per the [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf). Clean codes on products mean the HSN summary in [GST Pro’s GSTR-1 report](/blog/gst-pro-gstr1-reports) drops straight in.

## Go deeper

- [Bulk update HSN codes with a CSV](/blog/bulk-update-hsn-codes-csv-shopify)

## FAQ

### Can I bulk update HSN codes in GST Pro?

Yes. Use Bulk edit for all products, bulk edit a filtered collection, or download the product CSV, edit it, and upload it.

### Does GST Pro read HS codes from Shopify?

Yes. Use More actions → Sync HS codes from Shopify on the GST Pro Products page.

### How do I find products without an HSN code?

Filter the GST Pro Products page for products missing HSN or GST.

### Where is the product CSV sent?

To the contact email in GST Pro Settings → General. That email also appears on invoices, so change it back if you edit it.

**Next:** [Set GST for clothing and footwear by sale price](/blog/gst-pro-clothing-footwear-gst-slabs).
