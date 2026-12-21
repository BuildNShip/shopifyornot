---
title: "Reconcile Shopify Sales with GSTR-1 in Excel"
description: "A GST reconciliation format in Excel for Shopify sellers: match orders, refunds and payouts to GSTR-1 and GSTR-3B, and fix the mismatches that show up most."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Reconciliation", "GST Pro"]
keywords: ["gst reconciliation format in excel", "gst reconciliation", "gstr 1 vs 3b reconciliation", "shopify sales gst report", "gst reconciliation software"]
readingTime: "9 min read"
cover:
    url: "/blog/reconcile-shopify-gstr1-excel.webp"
    alt: "Poster-style cover: matching Shopify orders, GST invoices, credit notes and GSTR-1 against GSTR-3B"
---

Ananya’s Shopify sales report for the month showed one total, and the GSTR-1 her CA prepared for the same month showed another. A GST reconciliation format in Excel is how she found the gap: a row-by-row check that your Shopify sales match what you reported in GSTR-1 and paid in GSTR-3B. Here’s her layout, her monthly steps, and the usual mismatches.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru brand selling cotton kurtas, T-shirts and bed linen on Shopify. Most orders are prepaid through her payment gateway, some are cash on delivery, and boutiques in Kochi and Pune buy wholesale with a GSTIN. Her CA files monthly returns. When the CA sent the GSTR-1 draft, Ananya put it next to her Shopify sales report. The totals didn’t agree.

She couldn’t tell which figure was wrong, or whether both simply counted different things. Her question: how does she line up Shopify, her invoices and the returns so any gap points to a specific order?

## Which records should agree?

Four records describe the same month of sales, and they should agree:

1. **Shopify orders and refunds:** what customers bought and what you gave back.
2. **Your GST invoices and credit notes:** the legal documents behind each sale and refund.
3. **GSTR-1:** what you reported to the government.
4. **GSTR-3B:** what you paid.

Ananya had compared record 1 with record 3 and skipped the invoices in between.

Reconciling matters more now than it used to. The tax liability in GSTR-3B is auto-populated from GSTR-1, GSTR-1A and IFF, and from the July 2025 tax period that liability can’t be edited in GSTR-3B itself, per [GSTN’s advisory of June 7, 2025](https://www.mahagst.gov.in/public/uploads/gstnadvisory/1760596521_352%20Advisory%20regarding%20non-editable%20of%20auto-populated%20liability%20in%20GSTR-3B.pdf) (copy hosted by Maharashtra GST). Corrections go through GSTR-1A for the same period, before GSTR-3B is filed. Catch errors before GSTR-1 goes in, or at the latest before GSTR-3B.

Payouts don’t decide your GST, but matching them confirms every invoiced order was paid and every refund went out.

## Ananya’s GST reconciliation format in Excel

She builds one row per invoice or credit note. These columns cover a typical Shopify store:

| Column | What goes in it | Where it comes from |
| --- | --- | --- |
| Order date | Date the order was placed | Shopify order export |
| Order number | Shopify order name, such as #1001 | Shopify order export |
| Invoice number | GST invoice or credit note number | Your invoice app |
| Document type | Invoice or credit note | Your invoice app |
| Buyer GSTIN | Blank for B2C | Your invoice app |
| Place of supply | State the supply is taxed in | Your invoice app |
| Taxable value | Value before GST, including shipping | Your invoice app |
| CGST | Central tax, intra-state sales | Your invoice app |
| SGST | State tax, intra-state sales | Your invoice app |
| IGST | Integrated tax, inter-state sales | Your invoice app |
| Refund / credit note | Negative values for refunds | Credit notes |
| Net | Taxable value plus tax, less refunds | Formula |
| Payout date | Date the money reached your bank | Payment provider report |
| Status | Matched, or a note on the gap | You |

A summary tab totals taxable value, CGST, SGST and IGST by **B2B vs B2C** and by **place of supply**. Those groupings mirror how GSTR-1 asks for the data, so she compares like with like: the Kochi and Pune boutique invoices in B2B, everything else in B2C.

## How Ananya reconciles, step by step

### 1. Export the Shopify data

Shopify’s help center describes a few exports that help here:

- **Orders:** from the **Orders** page, use **Export orders** to download a CSV of orders, as described in [Exporting orders](https://help.shopify.com/en/manual/orders/export-orders).
- **Sales by order:** the **Total sales by order** finance report lists each sale and return by date, with gross sales, discounts, net sales, shipping, taxes and total sales, per Shopify’s [finance reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report) page.
- **Taxes:** the **Taxes** finance report shows taxes by type, rate and amount.
- **Payouts:** use your payment gateway’s settlement report, which lists each payment, the fees deducted and the date it reached your bank. Ananya’s COD remittances come from her courier, so she pulls that report too.

### 2. Export the GST invoice data

She exports every invoice and credit note issued in the month, with the invoice number, order number, GSTIN, place of supply and the tax split. This is the primary list: GSTR-1 should be built from invoices, not from orders.

### 3. Match on invoice and order number

Both exports go into the workbook. Each invoice number should map to exactly one order number, so she uses `XLOOKUP` (or `VLOOKUP`) on the order number to bring the Shopify totals next to each invoice. Then she flags:

- orders with no invoice;
- invoices with no matching order;
- rows where the invoice total and the Shopify total differ by more than a rupee or two.

### 4. Compare to GSTR-1

She totals the invoice list by B2B, B2C and credit notes, and compares it with the GSTR-1 data her CA prepared or filed. Taxable value and each tax head should match.

### 5. Compare GSTR-1 with GSTR-3B

The portal’s [GSTR-3B FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm) explains that Tables 3.1(a), (b), (c) and (e) and Table 3.2 of GSTR-3B are auto-drafted from GSTR-1 and GSTR-1A. She checks those totals against her summary tab. If they disagree, the fix is in GSTR-1A, not in GSTR-3B.

## Where do the gaps usually come from?

Ananya’s flagged rows fell into familiar patterns, such as a refund issued for an order from the month before.

| Mismatch | Why it happens | What to check |
| --- | --- | --- |
| Refunds in a later month | The sale is in one month, the refund in another | Keep the credit note in the month it’s issued rather than netting it against the sale month |
| Cancelled orders | Cancelled before or after an invoice was issued | If an invoice exists, a credit note should too |
| Shipping GST | Shipping charged but missing from the invoice’s taxable value | Shipping is part of the supply; see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify) |
| B2B buyer without a GSTIN | GSTIN not captured at checkout | The sale lands in B2C; fix the capture going forward |
| Exports | International orders mixed into domestic totals | Keep exports in their own group; see [zero GST on export orders](/blog/zero-gst-export-orders-shopify) |
| Rounding | Tax rounded per line in one system, per order in another | Allow a small tolerance and look for patterns |
| Test orders | Staff or test-gateway orders left in the store | Remove them from both sides, and cancel any invoice properly |
| Wrong place of supply | Billing vs shipping state used inconsistently | Check IGST against CGST+SGST by state |

For the refund paperwork behind the first two rows, see [revised tax invoices and credit notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify).

## What about the purchase side (GSTR-2B)?

GSTR-1 reconciliation covers sales. The purchase side is **GSTR-2B**, the auto-drafted statement of input tax credit built from what your suppliers report, as [CBIC Circular 143/13/2020-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular_refund_143_11_2020.pdf) describes. For a Shopify seller like Ananya, it’s where she checks that credit on her fabric supplier’s bills, payment gateway fees and app or service invoices actually shows up before claiming it. See [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify) for the gateway side.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it [doesn’t create a GST-compliant bill or file your taxes](https://help.shopify.com/en/manual/taxes/india-gst). Its exports give Ananya the order and payment side of the reconciliation; the invoice side comes from her GST invoicing.

She uses [GST Pro](https://apps.shopify.com/gst-invoice-pro), our app, which issues a GST invoice for every Shopify order, with CGST+SGST or IGST split by place of supply, and builds reports from them under **Reports**:

- **GSTR 1 Full Report and Summary:** her invoice-side list and totals for the month, exported to Excel.
- **GSTR 3B Supply Summary:** the totals to compare against GSTR-3B.
- **Custom Report:** an **order report** or a **refund report** with the fields she chooses, for any date range.

Each month the GSTR-1 report gives her the invoice rows, and a refund custom report for the month gives her the refunds. She pastes both into the workbook, matches them against her Shopify export, and sends the summary tab to her CA. GST Pro doesn’t do the reconciliation or check GSTR-2B for her; it gives her clean invoice-side data to reconcile against. More in [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you sell the same way, build the workbook once and reconcile every month before your CA files.

## Good to know

- Reconcile monthly, before the [GSTR-1 due date](/blog/gst-return-filing-dates). A year of gaps is far harder to explain at GSTR-9 time.
- Missing HSN codes won’t break a totals match, but they will hold up GSTR-1; see [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).

For the bank side, see [matching payment gateway payouts to orders](/blog/match-payment-gateway-settlements-shopify).

If marketplace orders are in your Shopify export, see [avoiding double-counted Amazon orders](/blog/amazon-orders-shopify-gst-invoice).

Refunds that cross a month end are covered in [refunded next month](/blog/credit-note-month-cancelled-orders-gst). Running two stores? See [two stores, one GSTIN](/blog/two-shopify-stores-one-gstin).

If some orders aren’t in the report at all, see [why orders go missing](/blog/shopify-orders-missing-gst-report).

## FAQ

### What is GST reconciliation for a Shopify store?

Checking that your Shopify orders and refunds, your GST invoices and credit notes, GSTR-1 and GSTR-3B all show the same figures for the period.

### Why don’t my GSTR-1 and GSTR-3B totals match?

GSTR-3B’s outward liability is auto-populated from GSTR-1 and GSTR-1A, so a gap usually means an amendment or a late credit note. Correct it through GSTR-1A before filing GSTR-3B.

### Which Shopify report shows GST collected?

The Taxes finance report shows taxes by type, rate and amount, and Total sales by order shows taxes per order.

### Does GST Pro reconcile GSTR-2B?

No. GST Pro covers the sales side: invoices, credit notes and GSTR-1 and GSTR-3B reports. GSTR-2B is for your CA or accounting software.

**Related:** [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify).
