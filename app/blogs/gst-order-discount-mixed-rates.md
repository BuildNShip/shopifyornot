---
title: "Order Discount on Items With Different GST Rates"
description: "An order discount on items with different GST rates is split across lines by price in Shopify. See how that changes taxable value per rate, with worked numbers."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Discounts", "Shopify India", "GST Invoice", "GST Pro"]
keywords: ["order discount different gst rates", "discount code mixed gst rates", "shopify discount split across items", "gst on discounted order"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-order-discount-mixed-rates.webp"
    alt: "Poster reading “One code, two GST rates” beside a checklist: tea (5%) – -₹120; kettle (18%) – -₹180; GST before – ₹331.72; GST after – ₹298.55"
---

When a discount code takes money off the whole order, Shopify spreads it across the items in proportion to their prices, so each line carries its own share. GST is then worked out line by line on the discounted price, at that line’s own rate. If an order mixes items with different GST rates, you never apply the discount to one total and tax the remainder at a single rate.

**Rates checked against [Notification No. 9/2025-Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications) and steps against [Shopify’s help on amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), [Shopify’s tax overrides help](https://help.shopify.com/en/manual/taxes/tax-overrides), [Shopify’s GST in India FAQ](https://help.shopify.com/en/manual/taxes/india-gst) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

## A ₹300 code on a tea-and-kettle order

*Farhan is a fictional composite, not a real client: we invented him to show a question that comes up in many Indian Shopify stores.*

Farhan runs a Lucknow shop selling loose-leaf tea, along with steel infusers, stovetop kettles and electric kettles. For a weekend offer he made a ₹300 off code that works on the whole order. The first order to use it had two packs of tea at ₹600 each and an electric kettle at ₹1,800, so ₹3,000 before the discount and ₹2,700 after.

His bookkeeper asked: tea and the electric kettle have different rates, so which item does the ₹300 come off, and does that change the GST?

## How an order discount splits across different GST rates

Shopify answers the first half. Its help page on amount off discounts says that when the discount applies to all products, it’s “applied proportionally across all items in the cart.”

So on Farhan’s order:

- Tea is ₹1,200 of ₹3,000, which is 40%. It takes 40% of the discount: ₹120.
- The kettle is ₹1,800 of ₹3,000, which is 60%. It takes ₹180.

A few things to know about the split:

- **Shopify rounds the shares.** In its own example, a $50 discount on a $50 item and a $100 item comes out as $16.50 and $33.50, not an exact one-third and two-thirds. Use the per-line amounts on the order instead of redoing the division yourself.
- **A percentage code gives the same result.** 10% off every line reduces each line in proportion, so a 10% code on this order lands exactly where the ₹300 code does.
- **A product discount is different.** A code limited to certain products or collections only reduces those items. By default, a fixed amount off specific products comes off once per order. If you clear **Only apply discount once per order**, the amount comes off each eligible item instead.

## The worked numbers

Farhan’s three kinds of product don’t all sit at different rates. Since September 22, 2025, the rates come from [Notification No. 9/2025-Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), and its schedules put them here:

| Item | Heading | Entry in the notification | Central tax | Total GST |
| --- | --- | --- | --- | --- |
| Loose-leaf tea | 0902 | Schedule I, S. No. 34: “Tea, whether or not flavoured” | 2.5% | 5% |
| Steel infuser or stovetop kettle | 7323 | Schedule I, S. No. 416: “Table, kitchen or other household articles of iron & steel; Utensils” | 2.5% | 5% |
| Electric kettle | 8516 | Schedule II, S. No. 489: “other electro-thermic appliances of a kind used for domestic purposes” | 9% | 18% |

Total GST is central tax plus an equal State tax, or IGST at the combined rate on an inter-state order. Later amendments to the notification, up to No. 02/2026 in force from November 1, 2026, didn’t change these three entries.

So a tea-and-infuser order is all at 5%, and the split doesn’t change the GST. The mixed case is tea with an electric kettle, which is the order below. Your CA should confirm the heading for each product you sell.

Prices include tax, as on most Indian stores. Taxable value is the discounted line price divided by (1 + rate), and GST is the rest.

| Scenario | Tea line (5%) | Electric kettle line (18%) | Total taxable value | Total GST |
| --- | --- | --- | --- | --- |
| No discount | ₹1,200 → ₹1,142.86 + ₹57.14 | ₹1,800 → ₹1,525.42 + ₹274.58 | ₹2,668.28 | ₹331.72 |
| ₹300 order code, split by price | ₹1,080 → ₹1,028.57 + ₹51.43 | ₹1,620 → ₹1,372.88 + ₹247.12 | ₹2,401.45 | ₹298.55 |
| ₹300 off the tea only | ₹900 → ₹857.14 + ₹42.86 | ₹1,800 → ₹1,525.42 + ₹274.58 | ₹2,382.56 | ₹317.44 |
| ₹300 off the kettle only | ₹1,200 → ₹1,142.86 + ₹57.14 | ₹1,500 → ₹1,271.19 + ₹228.81 | ₹2,414.05 | ₹285.95 |

The customer pays ₹2,700 in each of the three discounted rows. The GST is not the same, because it depends on which rate the discount lands on:

- With the order code, the ₹300 is shared, and the total GST falls by ₹33.17.
- If the whole ₹300 came off the 5% tea, GST would fall by only ₹14.28.
- If it came off the 18% kettle, GST would fall by ₹45.77.

So the split matters. Your invoice and return should follow the split that happened on the order. The last two rows are what a product-specific code would give, which is a different offer.

### If your prices exclude tax

If your prices exclude GST, the split is the same and GST is added on top of each discounted line:

| Line | After discount | GST | Line total |
| --- | --- | --- | --- |
| Tea (5%) | ₹1,080 | ₹54.00 | ₹1,134.00 |
| Electric kettle (18%) | ₹1,620 | ₹291.60 | ₹1,911.60 |
| **Order** | **₹2,700** | **₹345.60** | **₹3,045.60** |

For tax-inclusive prices, Shopify gives the formula it uses in its help on [including taxes in prices](https://help.shopify.com/en/manual/taxes/include-exclude-taxes): Tax = (Tax rate × Price) / (1 + Tax rate). The first table applies that to each discounted line.

## Make sure each line has the right rate first

The split only helps if each product carries the right rate. Shopify doesn’t set GST by product type for you. Its [GST in India FAQ](https://help.shopify.com/en/manual/taxes/india-gst) suggests a hidden collection for each tax category, with a tax override on each one:

1. In your Shopify admin, go to **Products → Collections** and click **Add collection**. Add the products for one rate, such as all your tea, and click **Save**.
2. Go to **Settings → Taxes and duties** and click **India**.
3. In **Product overrides**, click **Add override**.
4. Pick the collection, choose the region, enter the **Tax rate** and click **Add override**.

Repeat for each rate. Shopify’s FAQ also says that Shopify “doesn’t create a GST-compliant bill”, so the invoice comes from an app or your billing software.

## What the invoice should show for each line

If you use [GST Pro](https://apps.shopify.com/gst-invoice-pro), the rate doesn’t come from Shopify’s tax line. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

Its docs cover a discounted mixed-rate order like this:

- **Rate per line.** GST Pro [works out the GST on each line](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9) from the HSN code and rate saved for that product in the app. A product with no rate falls back to 18%.
- **After discounts.** The same doc says GST is calculated on the price after discounts, and the amount the customer paid is split into taxable value and GST. For an order-wide code like this one, that needs **Settings** → **Taxes** → **Split order discounts to individual line items** turned on, so the ₹300 reaches each line; see [split order discounts](/blog/gst-pro-order-discount-not-applied).
- **Discount column.** The invoice template’s **Line Items** section has [columns you can show or hide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa), including discount and taxable value. Show both, and the reader can see the ₹120 and ₹180 on their own lines.
- **Price-based rates.** For goods whose rate depends on price, GST Pro [compares the threshold with the price of one unit after discounts](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032). With [split order discounts](/blog/gst-pro-order-discount-not-applied) on, an order code can push a unit below the threshold. See [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs).

Whether a discount has to be on the invoice to come off the taxable value, and how a discount given after the sale works, is covered in [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify).

## Checklist before you run an order-wide code

1. Every product has an HSN and rate, in Shopify’s overrides and in your invoice app.
2. You know whether the code is **Amount off order** (split across all items) or **Amount off products** (only the chosen items).
3. You’ve placed one test order with items at two rates and compared the per-line discount on the order with the invoice.
4. The invoice shows the discount and taxable value for each line, not only a total.
5. The sum of taxable value and GST across lines equals what the customer paid.
6. Your CA has seen a sample invoice and agreed how the month’s report treats it.

## FAQ

### Can I choose which item takes the order discount?

Not with an order discount: Shopify splits it across all items by price. If you want the money off one product, make a product discount for that product instead. It’s a different offer, and the invoice should show it as it happened.

### Why does the GST on my invoice differ from the tax Shopify showed at checkout?

Usually a rate mismatch. Shopify uses your overrides, while an invoice app may use its own HSN rates. Fix the rate in both places. See [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order).

### What should I ask my CA?

Ask whether your invoice shows the discount the way they want for each line, whether order codes and product codes need any different treatment in your books, and to confirm the heading and rate for each product you sell, especially items like kettles where an electric and a stovetop version fall under different headings.

**Related:** [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify) · [Show MRP and Discount on a GST Invoice](/blog/mrp-discount-on-gst-invoice) · [Prepaid Discount Missing From Your GST Invoice?](/blog/prepaid-discount-missing-gst-invoice) · [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order)
