---
title: "Clothing and Footwear GST by Price in GST Pro"
description: "Part three of our GST Pro series: set price-based GST for clothing and footwear, 5% up to ₹2,500 and 18% above, so every Shopify invoice uses the right slab."
date: "2026-12-06"
updated: "2026-12-10"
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

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 3 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify). Confirm your products’ classification with your CA.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A kurta brand sells most pieces between ₹1,800 and ₹3,200, and runs a festive sale that takes several ₹2,800 pieces down to ₹2,400. Before September 22, 2025 its products were set to one rate each. After the change, two things go wrong at once: pieces above ₹2,500 are still invoiced at the old 12%, and sale items that dropped under ₹2,500 are invoiced at the full-price rate.

What we do in a case like this: turn on the clothing and footwear setting, set 18% as GST and 5% as Min GST on every apparel product with a bulk edit, and set the threshold to match the app version: 2500 on the current one, just above ₹2,500 on the earlier one. Then we place two test orders, one at exactly ₹2,500 and one at ₹2,501, and check both invoices before the next sale goes live.

## The rule since September 22, 2025

The GST rate changes that took effect on September 22, 2025 set these slabs, per the [government’s factsheet](https://pib.gov.in/FactsheetDetails.aspx?Id=150293):

| Product | Sale value up to ₹2,500 | Sale value above ₹2,500 |
| --- | --- | --- |
| Apparel and clothing accessories (per piece) | 5% | 18% |
| Footwear (per pair) | 5% | 18% |

Before that date, the apparel threshold was ₹1,000 and the higher rate was 12%. If you are correcting old invoices, the old slabs apply to supplies made before the change.

## Which version of GST Pro do you have?

Look at the menu, because the two versions treat the threshold differently.

| Your menu shows | Version | Threshold for “up to ₹2,500” |
| --- | --- | --- |
| **Products & HSN** | Current | **2500** |
| **Products** | Earlier (V1) | **2501**, for whole-rupee prices |

**On the current version**, the price-based rate sits on the HSN code:

1. Go to **Products & HSN → All HSN’s** and edit the code you use for clothing or footwear.
2. Enter 18 as the **GST Rate**.
3. Turn on **GST rate varies with selling price**.
4. Enter **2500** as the **Selling price threshold** and 5 as the **GST Rate upto threshold**.
5. Click **Save Changes**.

The lower rate applies [at or below the threshold](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032), so a piece at exactly ₹2,500 stays at 5%. Skip to [things to watch](#things-to-watch).

**On the earlier version**, follow the rest of this guide.

## How the earlier version handles it

Each product gets two rates: a **GST** field for the higher slab, and a **Min GST** field for the lower one. You set one price threshold for the store.

GST Pro compares the threshold with the selling price of one unit after discounts. On each invoice line:

- if the selling price is **below** the threshold, GST Pro uses Min GST;
- if the selling price is **equal to or above** the threshold, it uses GST.

## Step 1: Turn on the setting

1. Go to **GST Pro → Settings → Taxes**.
2. Find **I sell clothes / footwear**.
3. Turn on **Selling price – Lower slab (After Sept 22, 2025)** and enter your threshold.

   ![The I sell clothes and/or footwear setting in GST Pro, with selling price thresholds for before and after September 22, 2025.](/blog/gst-pro/new-gst-slabs-september-22-2025-1.webp)

   *The help center example uses 2500. Enter 2501, as explained in Step 2.*

## Step 2: Set the threshold carefully

This is the step to get exactly right. The law gives 5% to items **up to and including** ₹2,500. This version of GST Pro switches to the higher rate when the price is **equal to or above** the threshold.

So the threshold must sit just above ₹2,500. If your prices are in whole rupees, a threshold of 2501 means a piece priced at ₹2,500 stays at 5% and one at ₹2,501 moves to 18%. A threshold of exactly 2500 would wrongly put a ₹2,500 piece at 18%.

Test both edges with real orders: one item at ₹2,500 and one just above.

## Step 3: Fill in both rates on each product

The **Products** page in GST Pro now shows a **GST** and a **Min GST** field for each product. For apparel and footwear, set:

![GST Pro’s Products page with a GST column and a lower-slab GST column for each product.](/blog/gst-pro/new-gst-slabs-september-22-2025-0.webp)

- **GST:** 18
- **Min GST:** 5

For products in your store that are not price-dependent, set both fields to the same rate.

The [bulk editing options](/blog/gst-pro-hsn-codes-gst-rates) work here too, so you can update a whole collection at once.

## Things to watch

- **“Sale value” is the price the item sells for.** GST Pro checks the price of one unit after discounts, so a discount that brings a ₹2,800 shirt to ₹2,400 moves it into the 5% slab. Check with your CA how your discounts and tax-inclusive prices should be treated, and test a discounted order.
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

On the current version (**Products & HSN** in the menu), enter 2500: the lower rate applies at or below the threshold. On the earlier version, enter just above ₹2,500, such as 2501 for whole-rupee prices, because it applies the higher rate at prices equal to or above the threshold.

### Can GST Pro handle the old ₹1,000 slab?

Orders placed before September 22, 2025 use the rate saved for that earlier period. Use the current threshold for supplies from September 22, 2025, and ask your CA before correcting older invoices.

**Next:** [Customize GST invoice numbers](/blog/gst-pro-invoice-numbers).
