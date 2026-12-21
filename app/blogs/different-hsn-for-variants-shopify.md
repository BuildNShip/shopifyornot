---
title: "Different HSN Codes for Variants of One Shopify Product"
description: "Need a different HSN for variants of one Shopify product? When the code really changes, how to set it by variant in Shopify and GST Pro, and when to split it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "HSN Codes", "Product Variants", "Shopify India"]
keywords: ["different hsn for variants", "shopify variant hsn code", "multiple hsn one product", "hsn code by material"]
readingTime: "7 min read"
cover:
    url: "/blog/different-hsn-for-variants-shopify.webp"
    alt: "Poster reading “Two variants two HSN codes” beside a checklist: product – one; override – on; variants – group them; each group – own HSN"
---

Yes, you can use a different HSN for variants of one product. In GST Pro, turn on **Manually override** for the product, click **Apply Different HSN to Selected Variants** and pick the code for each group. Sizes and colors rarely need this. A change in fabric, material or type of item often does.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the app we use for these steps. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [product and variant HSN guide](https://docs.gstproindia.com/docs/set-the-hsn-for-a-single-product-or-variant-cfab36d5-f3f0-444d-bd1c-9eabbfa26398) and [Shopify’s HS code help](https://help.shopify.com/en/manual/international/shipping/hs-codes) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, lists one product called “Everyday Tee” with two options: size and fabric. The fabrics are cotton and a polyester blend. She also added a “Baby” size last month. Every variant prints HSN 6109. A boutique buyer’s accountant asked why a baby’s T-shirt carries the same code as an adult’s, and Ananya didn’t know whether it mattered.

## When do variants need a different HSN?

An HSN code follows what the item is and what it’s made of. These examples use descriptions from the [GST portal’s HSN directory](https://tutorial.gst.gov.in/downloads/HSN_SAC.xlsx):

| The variants differ by | Example | Does the code change? |
| --- | --- | --- |
| **Size or color only** | M and L, red and blue | Usually not |
| **Knitted or woven** | Knitted clothing is in chapter 61; clothing that isn’t knitted is in chapter 62 | Yes, from the first two digits |
| **Baby or adult** | Knitted T-shirts are 6109; knitted babies’ garments are 6111 | Yes, at four digits |
| **Fiber** | T-shirts of cotton are 6109 10; of other textile materials, 6109 90 | Only from the fifth digit |
| **Different items** | A bedsheet is 6302; stuffed bedding such as a quilt is 9404 | Yes, at four digits |

The fiber row shows why your digit count matters. If you print four digits, cotton and polyester tees are both 6109. If you print six, they split. Businesses with a turnover above ₹5 crore in the previous year need six digits, and e-invoices need six or eight. Our [HSN guide](/blog/hsn-codes-shopify-products) has the rule and common codes.

Classification depends on the exact product, such as the blend or the size at which a garment stops being a baby’s. Take the borderline ones to your CA with the fabric label.

### A different price isn’t a different HSN

A costlier variant can have a higher GST rate under the same code, as with clothing above ₹2,500 a piece. Don’t create a second code for that. Set the price rule on the HSN instead: see [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs).

## Set a different HSN for variants in GST Pro

Add the codes first. Under **Products & HSN → All HSN’s**, every code you need should be listed with its GST rate, because the rate belongs to the code.

1. In GST Pro, go to **Products & HSN** and stay on the **Products** tab.
2. Find the product and click **⋯** on its row. The **HSN Classification** window opens.
3. Turn on **Manually override** and select the HSN most variants use. It applies to all of them.
4. Click **Apply Different HSN to Selected Variants**.
5. Click **Select Variants...** and choose the ones that need another code.
6. They appear as a group marked **Specifically applied**. Choose the group’s code under its own **HSN set Manually**.
7. For a third code, click **Add Another Variant Group** and repeat.
8. Click **Save changes**.

To change a group later, use its pencil button. The bin button removes it.

### If the same split repeats across many products

Setting groups by hand is fine for five products and slow for fifty. If your variant names are consistent, use a rule:

1. Open **Products & HSN → Collection Rules** and create or edit the rule for that collection.
2. Click **Add Exception**.
3. Set **If Variant Name** to **Contains** and type the word, such as **Polyester**.
4. Choose the HSN for the exception and click **Save**.

Upper and lower case don’t matter. If a variant matches two exceptions, the first in the list applies. New products in that collection are covered as well, which manual groups can’t do. Check short words with care: “Baby” would also catch a color called “Baby Blue”. More on this in [HSN rules and defaults](/blog/hsn-collection-rules-default-hsn).

### If you prefer a spreadsheet

GST Pro’s [CSV export](https://docs.gstproindia.com/docs/bulk-update-hsn-codes-with-a-csv-f1490f50-d76a-403e-8b6b-2bb43a32319e) has a row for each product, and extra rows for variants that already have their own HSN. So the CSV is good for correcting variant codes you’ve set before. Its guide doesn’t describe adding rows for other variants, so set those in the app first.

Three rules for the file:

- Leave **product id** and **variant id** alone, and format both columns as text.
- Enter **true** under **set manually** on each row you want applied.
- Use one GST rate per HSN. Two rates on the same code are flagged as a **Conflict**.

The full steps are in [bulk updating HSN codes by CSV](/blog/bulk-update-hsn-codes-csv-shopify).

## What about the HS code field in Shopify?

Shopify stores an HS code too, mainly for customs. In its data, the code sits on the inventory item, and [each variant has its own](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem). You can enter it when you add variants, or in bulk:

1. Go to **Settings → Taxes and duties**.
2. In **Customs information**, open the menu and click **Export with CSV**.
3. Fill in **HS Code** on each variant’s row. The file includes every variant.
4. Use **Import with CSV** to upload it.

Two limits for GST:

- Shopify’s field takes 6 to 13 digits, so a four-digit HSN won’t fit.
- The current GST Pro doesn’t copy codes from this field. Its docs say the sync belongs to the earlier version. Set the HSN in GST Pro even if Shopify already has one.

Fill in Shopify’s field if you ship abroad. For Indian invoices, the code in GST Pro is the one that prints.

## Check that it worked

Place a test order with one of each variant and open the invoice. Each line should show its own HSN and GST rate. Then check the HSN report for the period, because sales are totalled by code there.

A code you change today also applies to older orders you print again, and to reports you run again. If you’ve already filed with the wrong code, keep the filed copy and ask your CA how to correct it.

**Be careful with Clear all manual overrides.** You’ll find it under **Apply HSN manually**. It switches off every product override, removes all variant overrides and can’t be undone.

## When to make it two products

Variant codes solve the invoice. Splitting the product is better when:

- the variants are really different things, such as a bedsheet and a quilt;
- you want separate collections, discounts or ads for each;
- your team keeps picking the wrong variant when packing.

Keep one product when shoppers compare the options side by side, such as cotton or polyester in the same design.

## How Ananya handles it now

Her CA confirmed the codes. Saanjh prints four digits, so cotton and polyester both stay on 6109. The baby size moved to 6111, set as one variant group on the product.

She then went further and listed the baby tee as its own product, because parents were searching for it. For future launches, her product sheet has a “fabric and type” column. If any variant differs there, she checks the HSN before it goes live.

## FAQ

### Can one product have two HSN codes in Shopify?

Yes. Shopify stores the HS code for each variant, and GST Pro lets you set an HSN for each group of variants.

### Do different sizes need different HSN codes?

Usually not. A size change matters when it changes what the item is, such as a baby’s garment and an adult’s. Ask your CA where the line falls.

### Can the variants have different GST rates?

Yes, if their HSN codes carry different rates. In GST Pro the rate belongs to the code, so each variant takes the rate of its own HSN.

### Why don’t I see Apply Different HSN to Selected Variants?

The product has only one variant, or **Manually override** is off. Turn the override on first.

### Do variant codes stay when I add a new size?

The docs don’t say which code a new variant gets. The product’s own HSN is meant for all its variants, so open **HSN Classification** after adding one and check.

**Related:** [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [One HSN Code for Every Product: Rules and Defaults](/blog/hsn-collection-rules-default-hsn) · [Bulk Update HSN Codes with a CSV on Shopify](/blog/bulk-update-hsn-codes-csv-shopify) · [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs)
