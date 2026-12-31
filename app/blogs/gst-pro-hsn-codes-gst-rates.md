---
title: "How to Add HSN Codes and GST Rates in GST Pro"
description: "Part two of our GST Pro series: add HSN codes and GST rates to Shopify products one at a time, by collection rule, with a default HSN, by CSV, or from the Shopify admin."
date: "2026-12-06"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "HSN Codes", "GST", "Shopify Apps", "Tutorial"]
keywords: ["GST Pro invoice HSN code", "Shopify HSN code", "Shopify GST rate for products", "HSN code on GST invoice", "hsn code invoice shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-hsn-codes-gst-rates.webp"
    alt: "Poster-style cover: a table of items with HSN codes and GST rates set"
---

Every line on a Shopify GST invoice needs an HSN code and a GST rate, and GST Pro takes both from the HSN assigned to the product. This guide shows the five ways to fill them in on GST Pro 2.0, from a single product to a catalogue of thousands, with short notes for the earlier version. We build GST Pro, so these are the routes we point merchants to most.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.** This is part 2 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## How many HSN digits you need

This depends on your aggregate turnover in the previous financial year. From April 1, 2021, per the [CBIC press release](https://cbic-gst.gov.in/pdf/press-release/Press-release-HSN-code-SAC-issue.pdf) on Notification 78/2020-CT:

| Turnover | HSN on invoices |
| --- | --- |
| Above ₹5 crore | 6 digits, on all invoices |
| Up to ₹5 crore | 4 digits, mandatory on B2B invoices |

Even where 4 digits is enough, using 6 digits throughout costs nothing and keeps you ready as you grow. Your CA can confirm the right code for each product.

## First: add your HSN codes and rates

In GST Pro 2.0, where the menu shows **Products & HSN**, each HSN code carries its GST rate and products are assigned to a code. So start with the code list.

1. Go to **Products & HSN** and open the **All HSN's** tab.
2. Click **Add HSN**.
3. In **HSN Code**, click **Find HSN** and type a code or a description, such as `6109` or `t-shirt`.
4. Pick the matching entry. GST Pro fills in the code and a suggested GST rate.
5. Check the **GST Rate**, then click **Save Changes**.

Confirm suggested rates with your CA. Each code also stores a rate for orders before 22 September 2025. See the docs on [adding HSN codes and GST rates](https://docs.gstproindia.com/docs/add-hsn-codes-and-gst-rates-a0f978a5-4edf-4c65-8538-4adbb7cb02ad).

## Option 1: One product at a time

Use this for a handful of products or a correction.

1. Go to **Products & HSN** and stay on the **Products** tab.
2. Find the product, then click the **⋯** button on its row. The **HSN Classification** window opens.
3. Turn on **Manually override**, select the HSN, and click **Save changes**.

The product’s **Source** now shows **Manual**, and this override beats every route below. For several ticked products, use **Edit HSN Manually...** above the list.

## Option 2: A whole collection

Useful when every product in a collection shares a code, such as all men’s T-shirts.

1. Go to **Products & HSN** and open the **Collection Rules** tab.
2. Click **New Rule** (or **Create rules** if you have none yet) and enter a **Rule name**.
3. Under **Applying to collections**, pick one or more collections.
4. Under **HSN to be set by Rule**, click **Select HSN** and pick the code.
5. Check the **Results** panel, then click **Save**.

A rule keeps working: new products in that collection pick up the code. Our guide to [collection rules and a default HSN](/blog/hsn-collection-rules-default-hsn) covers ordering and exceptions.

## Option 3: Every product at once

If your entire catalogue shares one HSN code, set it as the default HSN:

1. Add the code on the **All HSN's** tab.
2. Open the **Collection Rules** tab and turn on the **Apply Default HSN** switch.
3. Click **Pick default HSN**, choose the code, and click **Save**.

The default only fills gaps, including new products and custom items on orders. It never replaces a code set another way. See the docs on the [default HSN](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b).

## Option 4: Edit a CSV

The best route for a large catalogue with many different codes.

1. On the **Products** tab, click **Apply HSN manually → Bulk edit as CSV**.
2. Enter your email address and click **Send**. The product CSV arrives in that inbox as an attachment.
3. Fill in the `hsn` and `gst` columns, and set `set manually` to `true` on each row you want applied. Leave the product and variant IDs as they are.
4. Back in **Bulk edit as CSV**, click **Upload updated CSV**, then review any flagged codes and confirm.

Each imported row becomes a manual override. Our [CSV guide](/blog/bulk-update-hsn-codes-csv-shopify) covers the spreadsheet mistakes to avoid.

## Option 5: From the Shopify admin

You can also pick an HSN without opening GST Pro. On a product page in your Shopify admin, add the **Edit Product HSN** block from **Blocks**, then search for the code and click **Select**. On the product list, tick several products and choose **Edit HSN/GST**.

That code isn’t a manual override, so a matching collection rule still wins.

The current version doesn’t read the HS tariff codes on your Shopify products, which are for customs per [Shopify’s HS code guide](https://help.shopify.com/en/manual/international/shipping/hs-codes).

## On the earlier version (V1)

If your menu shows **Products**, you’re on V1, where the rate sits on each product:

- **One product:** select it on **Products**, click **Edit Products**, enter the HSN and GST, and save.
- **A collection:** click **Filter**, choose the collection, select all, and use **Bulk Edit Filtered Products**.
- **Every product:** **More Actions → Bulk Edit for All Products**. It overwrites every product.
- **CSV:** **Bulk Edit as CSV**, then **Upload Updated CSV**.
- **Shopify HS codes:** **More Actions → Sync HSN Codes from Shopify**. It replaces codes already in GST Pro and can’t be undone, so export a CSV first.

![GST Pro V1’s edit dialog with fields for the HSN number and GST percentage.](/blog/gst-pro/setting-up-hsn-and-gst-2.webp)

The [V1 docs](https://docs.gstproindia.com/docs/update-gst-and-hsn-for-products-v1-a7cc9c42-43bf-4ca1-905c-c901e9621c28) cover each route.

## Find products you missed

On the **Products** tab, open the **With Missing HSN's** view. It lists products that print without an HSN and fall back to 18%. Run it after every import and before every month-end; a single new product without a code produces an incomplete invoice and an HSN summary that does not match. On V1, use the **Missing HSN and GST** filter on the **Products** page.

## Why it matters at filing time

Since May 2025, GSTR-1 Table 12 is split into B2B and B2C tabs and HSN codes must be chosen from a dropdown, per the [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf). Clean codes on products mean the HSN summary in [GST Pro’s GSTR-1 report](/blog/gst-pro-gstr1-reports) drops straight in.

## Go deeper

- [Bulk update HSN codes with a CSV](/blog/bulk-update-hsn-codes-csv-shopify)

## FAQ

### How do I show the HSN code on my Shopify invoice?

Assign an HSN to the product with any of the five options above. GST Pro then prints that code and its GST rate on the product’s line of every invoice. For a custom line item, which has no product record, click **Edit HSN & GST** on the GST Pro print page and give it an HSN there.

### Can I bulk update HSN codes in GST Pro?

Yes. On GST Pro 2.0, use a collection rule, a default HSN, **Edit HSN Manually...** on ticked products, or **Apply HSN manually → Bulk edit as CSV** on the **Products & HSN → Products** tab.

### Does GST Pro read HS codes from Shopify?

Not on the current version. It keeps its own HSN list under Products & HSN. On the earlier version (V1), More Actions → Sync HSN Codes from Shopify copies them, replacing existing codes, and can’t be undone.

### How do I find products without an HSN code?

Open the With Missing HSN's view on the Products tab under Products & HSN. On V1, filter the Products page for missing HSN or GST.

### Where is the product CSV sent?

To the email address you enter after clicking Bulk edit as CSV.

**Next:** [Set GST for clothing and footwear by sale price](/blog/gst-pro-clothing-footwear-gst-slabs).
