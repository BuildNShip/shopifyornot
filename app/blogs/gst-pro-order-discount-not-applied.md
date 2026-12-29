---
title: "Order Discount Missing on Your GST Invoice or GSTR-1?"
description: "GST invoice discount not applied? Turn on Split order discounts in GST Pro so a sitewide code lowers each line’s taxable value, GST and ₹2,500 slab. Worked numbers."
date: "2026-12-29"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Discounts", "GSTR-1", "Troubleshooting", "Apparel"]
keywords: ["gst invoice discount not applied", "order discount missing gst invoice", "gstr-1 shows full price after discount", "split order discount line items gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-order-discount-not-applied.webp"
    alt: "Poster reading “Discount missing?” beside a checklist: Settings – Taxes; split order discounts – tick it; new report – generate; filed months – ask your CA"
---

GST invoice discount not applied after a sitewide code? When a code or automatic discount on the whole order is missing from the invoice or GSTR-1, turn on **Split order discounts to individual line items** in GST Pro, under **Settings → Taxes**. With it on, the order discount is spread across the items, so each line’s taxable value and GST are worked out after the discount, on invoices and in reports.

With it off, the invoice and reports can show each line at its value before the order discount.

This guide covers [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s help on amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) and [Section 15 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) on December 29, 2026.**

## A winter sale that didn’t reach the invoices

*Pooja is a fictional composite, not a real client: we invented her to show a discount problem plenty of Indian Shopify stores hit.*

Pooja sells woollen kurtis and stoles from Ludhiana. For a winter sale she ran a 10% code on the whole store. Orders came through at the lower price, but the GST invoices showed every line at full value, her GSTR-1 working file did the same, and some kurtis that sold under ₹2,500 after the code were still taxed at 18%.

## GST invoice discount not applied: turn on the split

1. In GST Pro, go to **Settings → Taxes**.
2. Tick **Split order discounts to individual line items**.
3. Click **Save**.
4. Open one discounted order’s invoice and check that each line now shows a lower taxable value.

## Why an order discount is different from a line discount

A product discount, such as 20% off one collection, is already part of each line’s price.

An order discount sits on the order as a whole. Shopify’s help says that when an amount off discount applies to all products, it’s “applied proportionally across all items in the cart.” The invoice has to do the same split before it can work out each line’s GST, and that’s what the setting does. How the split works across items at different GST rates, with more worked numbers, is in [Order Discount on Items With Different GST Rates](/blog/gst-order-discount-mixed-rates).

The law wants the discounted figure. [Section 15(3)(a)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) leaves out of the value of supply a discount given before or at the time of supply “if such discount has been duly recorded in the invoice”. [Rule 46(k)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks the invoice for the taxable value “taking into account discount or abatement, if any”.

## Pooja’s order, before and after

One order: a woollen kurti at ₹2,700 and a stole at ₹1,500, prices including GST. The 10% code takes ₹420 off a ₹4,200 order, so the customer pays ₹3,780. Split by line value, the kurti carries ₹270 and the stole ₹150.

GST Pro’s price-based rate for apparel is set at a ₹2,500 threshold: 5% at or below, 18% above. Taxable value is the line price divided by (1 + rate).

| Line | Split off: price used | Rate | Taxable value | GST | Split on: price used | Rate | Taxable value | GST |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kurti | ₹2,700 | 18% | ₹2,288.14 | ₹411.86 | ₹2,430 | 5% | ₹2,314.29 | ₹115.71 |
| Stole | ₹1,500 | 5% | ₹1,428.57 | ₹71.43 | ₹1,350 | 5% | ₹1,285.71 | ₹64.29 |
| **Order** | **₹4,200** | | **₹3,716.71** | **₹483.29** | **₹3,780** | | **₹3,600.00** | **₹180.00** |

Split off, the invoice adds up to ₹4,200 on a ₹3,780 sale, with ₹303.29 more GST. Split on, it equals what the customer paid.

A ₹3,200 kurti in the same sale drops to ₹2,880 and stays at 18% (₹2,440.68 taxable, ₹439.32 GST), because it’s still above the threshold after the discount.

## How the split moves kurtis across the ₹2,500 slab

GST Pro [compares the threshold with the price of one unit after discounts](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032). When an order discount isn’t split, it never reaches the unit price, so the ₹2,700 kurti is checked at ₹2,700 and lands on 18%. Split, it’s checked at ₹2,430 and lands on 5%.

On that one kurti, at the same ₹2,430 price, the two rates mean ₹370.68 or ₹115.71 of GST: a ₹254.97 gap per piece.

Two things the setting doesn’t decide for you:

- **What threshold to enter.** Whether ₹2,500 is compared with the price including or excluding GST is open, and it matters for prices between ₹2,500 and ₹2,625. See [₹2,500 Clothing GST Slab: Before or After Discount?](/blog/gst-2500-clothing-slab-discount).
- **How to set up the slab.** The HSN setup and the 2.0 vs earlier version thresholds are in [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs).

## What happens to invoices and reports you’ve already made

Saving the setting doesn’t rewrite anything already generated. Invoices are different, because GST Pro builds them fresh each time.

| What | After you turn the split on |
| --- | --- |
| Invoice you open, print or download again | Recalculated with the current setting |
| Invoice PDF already sent to a customer | Unchanged; send it again if needed |
| Report generated before the change, downloaded again | Same figures as before |
| New report for the same period | New figures, with the split |
| Next month’s report | Uses the new setting |

1. **Don’t regenerate or re-download periods you’ve already filed** to “fix” them. A reprinted invoice from a filed month will now show the split figures, which won’t match what went into that return.
2. **Ask your CA** how to treat any difference in a filed month.
3. **Let the current or next month’s report** pick up the new setting, and check one discounted order in it against its invoice.

## See the discount as a column in GSTR-1

Leave the standard GSTR-1 Full Report as it is and [duplicate it with extra fields](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b):

1. Go to **Reports & Filing** and open the **Generate GST Reports** tab.
2. On the **GSTR-1 Full Report** row, click the **⋯** menu and choose **Duplicate**.
3. Name the copy, for example “GSTR-1 with discounts”.
4. Tick **Item Total Discount** and click **Save**.

Pick **Item Total Discount**, not **Total Discount**. **Total Discount** is the whole order’s discount, and it repeats on every row of a multi-item order, so summing it counts the same discount twice or more. On Pooja’s order, the item column shows ₹270 and ₹150; the order column would show ₹420 on both rows.

Added fields go after the original columns; don’t move the default ones in Excel, because the summary formulas depend on their positions. More on custom columns is in [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports).

## Check one order before you trust the month

1. Pick an order with an order-level code and two or more items.
2. Open the GST Pro invoice: each line’s taxable value plus GST should equal its discounted price.
3. Check that any apparel piece that dropped under the threshold now shows the lower rate.
4. Generate your duplicated GSTR-1 report for a short period and find the same order: the **Item Total Discount** values should add up to the order’s discount.

## Questions to ask your CA

1. For a month already filed at the pre-discount values, how should we treat the difference, if at all?
2. Should a reprinted invoice from a filed month be sent to the customer, or left as issued?
3. Is our ₹2,500 threshold compared with the price including or excluding GST?

**Related:** [Order Discount on Items With Different GST Rates](/blog/gst-order-discount-mixed-rates) · [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order) · [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [Show MRP and Discount on a GST Invoice](/blog/mrp-discount-on-gst-invoice)
