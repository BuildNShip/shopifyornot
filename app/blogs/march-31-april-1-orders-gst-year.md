---
title: "Orders Around March 31: Which GST Year Do They Fall In?"
description: "Financial year change and your GST invoice: which year do orders placed around March 31 fall in, and how do Shopify’s time zone and a new series affect them?"
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Invoice Numbers", "GSTR-1", "GST Pro"]
keywords: ["financial year change gst invoice", "march 31 order april invoice gst", "new invoice series april 1", "shopify time zone order date"]
readingTime: "7 min read"
cover:
    url: "/blog/march-31-april-1-orders-gst-year.webp"
    alt: "Poster reading “March 31 or April 1?” beside a checklist: store time zone – check; new series – April 1; invoice date – decides; return – right month"
---

At a financial year change, the GST invoice date decides the year, not the order date or the day the money arrives. An invoice issued on March 31 belongs to the old year and one issued on April 1 belongs to the new one, as long as it was issued before the goods left.

If an order placed just after midnight on April 1 shows as March 31 in Shopify, or the reverse, check your store’s time zone. It should match India.

**Steps checked against [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) and [section 12](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html) of the CGST Act, [Shopify’s store settings help](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, ran a year-end bed linen sale that closed at midnight on March 31. A customer in Pune ordered at 12:12 am on April 1. Shopify showed the order as March 31.

Her store had been set up by a freelancer abroad, and its time zone was still US Eastern. In the same week, 14 orders placed on March 31 were waiting to be packed on April 2. Her bookkeeper asked which of them belonged in the old year, and which number each invoice should carry.

## Three dates, one that counts

| Date | Where you see it | What it decides |
| --- | --- | --- |
| Order date | Shopify, **Created at** in the [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) | Nothing in GST by itself |
| Invoice date | On the tax invoice | The month and year of the sale |
| Dispatch date | Shopify, **Fulfilled at** in the export | The last day the invoice can be issued |

Section 31(1) asks for the invoice before or at the time goods are removed for supply. Under section 12(2) and [Notification 66/2017](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf), a regular taxpayer selling goods owes tax at the invoice date, or the last date the invoice was due. An early payment doesn’t change that.

We cover the choice between the two in [order date or dispatch date](/blog/gst-invoice-date-order-or-dispatch). Here’s how it plays out at year end:

| Order placed | Invoice issued | Parcel leaves | Financial year of the sale |
| --- | --- | --- | --- |
| March 30 | March 30 | March 31 | 2026-27 |
| March 31 | March 31 | April 2 | 2026-27 |
| March 31 | April 2 | April 2 | 2027-28 |
| March 31 | April 4 | April 2 | Late: it was due by April 2 |
| April 1, 12:12 am | April 1 | April 3 | 2027-28 |

Rows two and three show why you need one rule: the same order can fall in either year, depending on when you invoice. Follow the practice you’ve used all year, and don’t pick the date order by order to move a sale.

## Why Shopify shows the wrong day

India is 5 hours 30 minutes ahead of UTC. If your store is set to another time zone, orders near midnight can land on a different day:

| Real time in India | Store time zone | Date the store’s clock shows |
| --- | --- | --- |
| April 1, 12:12 am | US Eastern | March 31, 2:42 pm |
| April 1, 12:12 am | UTC | March 31, 6:42 pm |
| March 31, 10:00 pm | Singapore | April 1, 12:30 am |

To set it:

1. In Shopify, go to **Settings > General**.
2. In **Store defaults**, open the **Time zone** list and choose the one for India.
3. Click **Save**.

The setting does more than change a label. Shopify’s help says [discount start and end times](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) and [Live View](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/live-view) follow it too, so a “midnight” sale may end at the wrong hour.

Shopify’s page doesn’t say what happens to the dates shown on past orders when you change it. So do it well before March 31, export your orders first, and compare a few late-night orders before and after.

## Financial year change: the GST invoice number

[Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for a consecutive number of up to 16 characters that’s “unique for a financial year”. It doesn’t say you must go back to 1 on April 1. A new series with the year in the prefix is an easy way to keep numbers unique.

`SCC/26-27/4188` can be the last invoice of one year and `SCC/27-28/0001` the first of the next. Both are 14 characters.

If March 31 orders are invoiced on April 2, ask your CA which series they take.

## What GST Pro does at year end

[GST Pro](https://apps.shopify.com/gst-invoice-pro) works from the order. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Its docs confirm four things that matter here:

- **The number follows the year the order was placed.** An order placed on March 31 uses the 2026-27 format even if it ships in April. See [customize invoice numbers](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795).
- **Each year needs its own format.** Add 2027-28 before April 1. Orders in a year with no format show the Shopify order number.
- **Report periods follow Indian Standard Time.** If your store runs on another time zone, a [GST Pro report](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) can put a midnight order in April while Shopify shows March.
- **Refunds go in the month they were issued**, not the month of the sale.

The docs don’t describe numbering or reporting by dispatch date. If you invoice at dispatch, orders placed in March and packed in April need a decision from your CA before you file.

To add the format, go to **Settings → Invoice number & formatting**, click **Add** under **Custom format settings**, choose the year and update the prefix. On April 1, click **Select order** in the **Preview** and check the first and last orders around midnight. Our guide to [GST Pro invoice numbers](/blog/gst-pro-invoice-numbers) has the full steps.

## Which GSTR-1 does it go in?

The one for the month of the invoice. March invoices go in March’s return, which you file in April, and April invoices go in April’s. See [GST return due dates](/blog/gst-return-filing-dates).

**Refunds in April for March orders.** The sale stays in March. The credit note goes in the return for the month you issue it, under [section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html).

The year of the sale still matters for the deadline, because the last date is November 30 after the financial year in which the supply was made, or your annual return date if that’s earlier:

- Sale on March 31, 2027: no later than November 30, 2027.
- Sale on April 1, 2027: no later than November 30, 2028.

## A checklist for the last week of March

1. Check the store’s time zone in **Settings > General**.
2. Add next year’s invoice number format, with the new year in the prefix.
3. Dispatch what you can by March 31, and invoice it the way you always do.
4. On April 1, export orders for March 30 to April 2, with **Created at** and **Fulfilled at**.
5. List orders placed in March and shipped in April. Ask your CA which year and series they take.
6. Check that the last March number and first April number are where you expect.
7. Ask about this year’s turnover. It sets your [HSN digits](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf) for the new year.
8. If you export, arrange a [new LUT](/blog/export-invoice-lut-shopify), since each one covers a single financial year.
9. If your store’s clock was wrong, ask your CA whether any late-night orders were reported in the wrong month.

## How Ananya handles it now

The Pune order was placed on April 1 in India, so it went in the new year. Ananya always invoices when the order is placed, so the 14 March 31 orders kept their March invoices and 2026-27 numbers, even though they shipped on April 2.

She changed the store’s time zone to India the same week, after exporting the month’s orders. A reminder on March 15 now covers the time zone, the new number format and the LUT.

If a buyer asks for a March date in April, read [why you can’t backdate a GST invoice](/blog/backdate-gst-invoice-shopify).

## FAQ

### An order was placed on March 31 but shipped on April 2. Which year is it?

The year of the invoice. Issued on March 31, it’s the old year. Issued at dispatch on April 2, it’s the new one. Keep to one practice.

### Why does Shopify show my April 1 order as March 31?

The usual reason is a store time zone behind India’s. Check **Settings > General > Store defaults**.

### Must invoice numbers restart at 1 on April 1?

Rule 46 asks for a consecutive number that’s unique for the financial year. It doesn’t ask for a restart.

### The customer paid in March and I invoiced in April. Is it March income for GST?

For goods sold by a regular taxpayer, the payment date doesn’t set the time of supply. The invoice date does. Income tax and your books may treat it differently, so ask your CA.

**Related:** [GST Invoice Date: Order Date or Dispatch Date?](/blog/gst-invoice-date-order-or-dispatch) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Invoice Still Shows the Shopify Order Number? Fix It](/blog/custom-invoice-number-not-showing) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates)
