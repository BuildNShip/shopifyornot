---
title: "Clothing and Footwear GST by Price in GST Pro"
description: "Part three of our GST Pro series: set price-based GST for clothing and footwear, 5% up to ₹2,500 and 18% above, so every Shopify invoice uses the right slab."
date: "2026-12-06"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "Apparel", "Footwear", "Tutorial"]
keywords: ["GST Pro invoice clothing", "Shopify clothing GST", "GST on clothes above 2500", "footwear GST rate"]
readingTime: "5 min read"
cover:
    url: "/blog/gst-pro-clothing-footwear-gst-slabs.webp"
    alt: "Poster-style cover: clothing GST slabs decided by per-item price"
---

Clothing and footwear are the products where a single GST rate per product does not work. The rate depends on the price each piece sells for, so a kurta at full price and the same kurta on sale can fall in different slabs. Shopify has no built-in way to switch rates by price. GST Pro, the app we build, has a setting for exactly this.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.** This is part 3 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify). Confirm your products’ classification with your CA.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A kurta brand sells most pieces between ₹1,800 and ₹3,200, and runs a festive sale that takes several ₹2,800 pieces down to ₹2,400. Before September 22, 2025 its products were set to one rate each. After the change, two things go wrong at once: pieces above ₹2,500 are still invoiced at the old 12%, and sale items that dropped under ₹2,500 are invoiced at the full-price rate.

What we do in a case like this: open the HSN code the apparel uses, set 18% as the GST rate with 5% up to a ₹2,500 threshold, and check that every apparel product is assigned to that code. Then we place two test orders, one at exactly ₹2,500 and one at ₹2,501, and check both invoices before the next sale goes live.

## The rule since September 22, 2025

The GST rate changes that took effect on September 22, 2025 set these slabs, per the [government’s factsheet](https://pib.gov.in/FactsheetDetails.aspx?Id=150293):

| Product | Sale value up to ₹2,500 | Sale value above ₹2,500 |
| --- | --- | --- |
| Apparel and clothing accessories (per piece) | 5% | 18% |
| Footwear (per pair) | 5% | 18% |

Before that date, the apparel threshold was ₹1,000 and the higher rate was 12%. If you are correcting old invoices, the old slabs apply to supplies made before the change.

## Which version of GST Pro do you have?

Look at the menu, because the two versions treat the threshold differently.

| Your menu shows | Version | Where the rate lives | Threshold for “up to ₹2,500” |
| --- | --- | --- | --- |
| **Products & HSN** | GST Pro 2.0 | On the HSN code | **2500** |
| **Products** | Earlier (V1) | On each product | **2501**, for whole-rupee prices |

The steps below are for GST Pro 2.0. The earlier version is covered briefly [at the end](#on-the-earlier-version-v1).

## How GST Pro 2.0 handles it

The GST rate belongs to the HSN code, and every product assigned to that code uses it. For clothing and footwear, the code holds two rates and a price threshold.

GST Pro compares the threshold with the selling price of one unit after discounts. On each invoice line:

- if the selling price is **at or below** the threshold, it uses **GST Rate upto threshold**;
- if the selling price is **above** the threshold, it uses **GST Rate**.

## Step 1: Set the price-based rate on the HSN

1. In GST Pro, go to **Products & HSN** and open the **All HSN’s** tab.
2. Click the pencil button on the code you use for clothing or footwear. If it isn’t in your list yet, click **Add HSN**, then **Find HSN** to search for it.
3. Enter 18 as the **GST Rate**.
4. Turn on **GST rate varies with selling price**.
5. Enter the **Selling price threshold** and 5 as the **GST Rate upto threshold**.
6. Click **Save Changes**.

## Step 2: Set the threshold carefully

This is the step to get exactly right. The law gives 5% to items **up to and including** ₹2,500. In GST Pro 2.0, the lower rate applies [at or below the threshold](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032), so enter **2500**. A piece at exactly ₹2,500 stays at 5%, and one at ₹2,501 moves to 18%.

Test both edges with real orders: one item at ₹2,500 and one just above.

## Step 3: Make sure every product uses that code

The rate only reaches products assigned to that HSN. GST Pro picks a product’s HSN in this order: manual override, collection rule, HSN stored on the product, then default HSN.

- **Collection rules**, such as “Kurtas → your apparel HSN”, also cover new products added later.
- **Apply Default HSN** on the **Collection Rules** tab catches anything no rule reaches.
- **Bulk edit as CSV** on the **Products** tab works too. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).

Then open the **With Missing HSN’s** view on the **Products** tab. Products listed there have no HSN and fall back to 18%, whatever their price.

## On the earlier version (V1)

On the earlier version (V1), where the menu shows **Products**, the rate sits on each product instead:

1. Go to **Settings → Taxes**, find **I sell clothes / footwear**, turn on **Selling price – Lower slab (After Sept 22, 2025)** and enter the threshold.
2. On the **Products** page, set **GST** to 18 and **Min GST** to 5 on apparel and footwear, and the same rate in both for everything else.

![V1 only: the I sell clothes and/or footwear setting in the earlier version of GST Pro, with selling price thresholds for before and after September 22, 2025.](/blog/gst-pro/new-gst-slabs-september-22-2025-1.webp)

V1 uses GST when the price is **equal to or above** the threshold, so enter 2501 for whole-rupee prices. A threshold of 2500 would wrongly put a ₹2,500 piece at 18%.

![V1 only: the Products page in the earlier version of GST Pro, with a GST field and a Min GST field for each product.](/blog/gst-pro/new-gst-slabs-september-22-2025-0.webp)

## Things to watch

- **“Sale value” is the price the item sells for.** GST Pro checks the price of one unit after discounts, so a discount that brings a ₹2,800 shirt to ₹2,400 moves it into the 5% slab. If the discount is an order-wide code, turn on [split order discounts](/blog/gst-pro-order-discount-not-applied) in **Settings** → **Taxes** so it reaches each line. Check with your CA how your discounts and tax-inclusive prices should be treated, and test a discounted order.
- **Per piece, not per order.** Three ₹1,200 shirts in one order each stay at 5%. The slab applies to each item’s value, not the order total.
- **Shipping.** With automatic shipping GST, shipping takes the highest rate in the order. See [the tax settings guide](/blog/gst-pro-setup-guide-shopify).
- **Shopify’s checkout tax.** GST Pro sets the rate on the invoice. Make sure Shopify’s tax setup charges customers consistently, or the tax collected and the invoice will differ.

Running a sale near the line? See [whether a discount moves a piece under ₹2,500](/blog/gst-2500-clothing-slab-discount).

## FAQ

### What is the GST rate on clothes under ₹2,500?

5% per piece for apparel with a sale value up to ₹2,500, and 18% above, from September 22, 2025.

### Does the GST slab apply per item or per order?

Per piece for apparel and per pair for footwear, not per order.

### What threshold should I enter in GST Pro?

On GST Pro 2.0 (**Products & HSN** in the menu), enter 2500 as the **Selling price threshold** on the HSN: the lower rate applies at or below it. On the earlier version (V1), where the menu shows **Products**, enter just above ₹2,500, such as 2501 for whole-rupee prices, because V1 applies the higher rate at prices equal to or above the threshold.

### Can GST Pro handle the old ₹1,000 slab?

Yes. In GST Pro 2.0, each HSN has a second period, **Jan 1, 2024 → Sep 22, 2025**, on the left of the HSN dialog. Enter the old rate, threshold and lower rate there, and GST Pro uses them for orders placed before that date. Ask your CA before correcting older invoices.

**Next:** [Customize GST invoice numbers](/blog/gst-pro-invoice-numbers).
