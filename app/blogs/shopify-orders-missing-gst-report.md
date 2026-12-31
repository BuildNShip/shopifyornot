---
title: "Shopify Orders Missing From Your GST Report? Check These"
description: "Shopify orders missing from your GST report? Check the report type, IST month end, drafts, exports and exempt items, then find each gap with a COUNTIF formula."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTR-1", "Reports", "Excel", "Troubleshooting"]
keywords: ["shopify orders missing from gst report", "gstr-1 report missing orders", "compare shopify orders with gst report", "countif missing orders excel"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-orders-missing-gst-report.webp"
    alt: "Poster reading “Orders missing?” beside a checklist: Shopify – check list; GST report – check list; dates – match; gap – find it"
---

Shopify orders missing from GST report files are often in a different report, or in the next month. A B2C file leaves out buyers with a GSTIN, and an order placed near midnight on the last day can fall on either side of the month. Compare the two lists by order number before you change anything, because the missing order names tell you the cause.

We’ll use [GST Pro](https://apps.shopify.com/gst-invoice-pro) for the report side. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The matching method works with any app’s report.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s order export help](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) on December 21, 2026.**

If the report didn’t generate at all, start with [GST Pro report not generating](/blog/gst-pro-report-not-generating) instead. To see which [GST report for your Shopify store](/blog/gst-pro-gstr1-reports) covers which orders, start with our GSTR-1 report guide.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru exported November’s orders from Shopify: 386. The GST report she sent her CA had 371. Fifteen kurta and bedsheet orders weren’t there, and GSTR-1 was due in a few days.

Her bookkeeper’s first idea was to type the 15 orders into the return by hand. If they were already sitting in another report, that would have counted them twice.

## Which orders belong in which report

Start with the report’s name. These are the ones people mix up most, from GST Pro’s [report list](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0):

| Report | What’s in it | What you won’t find |
| --- | --- | --- |
| **GSTR-1 Full Report** | Sales invoices, credit notes and a summary | Use this one for matching |
| **GSTR-1 B2B** | Buyers with a GSTIN | Ordinary retail orders |
| **GSTR-1 B2C** | Buyers without a GSTIN | Orders where a GSTIN was collected |
| **GSTR-1 B2C Offline Small (CSV)** | Small B2C sales, with refunds netted in | B2B, large B2C and export orders |
| **GSTR-1 Export Offline (CSV)** | Export invoices | Orders delivered in India |

So a wholesale order “missing” from the B2C file is probably in the B2B one.

## Shopify orders missing from GST report files: likely reasons

### Drafts

A draft order isn’t a sale yet. GST Pro turns drafts into [estimates](https://docs.gstproindia.com/docs/estimates-for-draft-orders-45f4cf6b-96cc-4dde-8397-7fbe4e21141a), and you print the invoice once the draft becomes an order. If a customer paid you directly but the draft was never completed, there’s no order to report. Complete it in Shopify, then ask your CA which month the sale belongs to.

### Orders near midnight on the last day

GST Pro’s report periods follow Indian Standard Time. An order placed at 12:15 a.m. IST on December 1 is a December order.

Your Shopify admin may not agree. Go to **Settings → General** and look at **Time zone** under **Store defaults**. A store left on another country’s time shows a different date for orders around midnight. For example, 12:15 a.m. IST on December 1 is still 6:45 p.m. on November 30 in GMT.

### More than one GSTIN

[Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc) makes one filing per GSTIN. Each covers only its own orders, so add them up before you compare.

### Exempt and nil-rated items

Automatic Filing doesn’t generate the nil-rated and exempt section of GSTR-1. The docs say to add those on the GST portal yourself. If you sell something exempt, this is a real gap to fill by hand.

### Exports

Export orders go in the export table, not with your B2C sales.

### An order that stops the filing

A missing HSN code or an unclear Indian state doesn’t make Automatic Filing skip the order quietly. The docs say generation stops, and for address problems the message names up to five orders. Correct those, then generate again.

### Orders above your plan’s limit

Each GST Pro plan covers a number of orders a month. Past it, printing, downloads and invoice emails pause for the extra orders. The docs don’t say whether those orders still appear in reports. Check for it: if every missing order comes from the end of the month, compare your order count with [your plan’s limit](https://docs.gstproindia.com/docs/plans-order-limits-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98).

## Orders you may expect to be missing, but aren’t

- **Cancelled orders.** GST Pro keeps the sale in the month of the order, and puts the credit note in the month you cancelled. See [cancelled COD orders in the GST report](/blog/gst-pro-cancelled-cod-orders-report).
- **Refunded orders.** The refund goes in the month it was made. A November order refunded in December stays in November.
- **Unpaid orders.** GST Pro’s report asks for a period, not a payment status. Don’t expect it to drop pending orders for you. [Clear the dead ones first](/blog/gst-invoice-unpaid-pending-orders).
- **Test orders.** Shopify leaves them out of its sales reports but [includes them in the orders export](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/sales-discrepancies). GST Pro’s docs don’t say how they’re treated, so look for them on both sides.
- **Archived orders.** Archiving only files an order away in the admin. GST Pro’s docs don’t list it as a reason to leave one out.
- **POS orders.** Counter sales are Shopify orders too. If yours are missing, check which GSTIN and location they belong to.

Orders from before you installed GST Pro aren’t ruled out either. Its [HSN guide](https://docs.gstproindia.com/docs/add-hsn-codes-and-gst-rates-a0f978a5-4edf-4c65-8538-4adbb7cb02ad) mentions running reports for older orders. Don’t report them again if another system already did.

## Find the exact orders in 10 minutes

### Step 1: Export the orders from Shopify

1. In **Orders**, click **Export**.
2. Choose **Orders by date** and enter the month.
3. Click **Export orders**. Shopify emails you the CSV.

An order with three products takes three rows. In Excel, copy the **Name** column to a new sheet called `Shopify`, then use **Data → Remove Duplicates** so each order appears once. Keep the original file for its dates.

### Step 2: Get a report with order names

Your invoice number may not be your order number, so you need a column that has both. In GST Pro:

1. Go to **Reports & Filing** and find **GSTR-1 Full Report**.
2. Click **⋯ → Duplicate**, tick **Order name** and save.
3. Generate the copy for the same month.

Reports need the Startup plan or above. Copy the order name column into a sheet called `Report`, in column A.

### Step 3: Mark the missing ones

In the `Shopify` sheet, put this in cell B2 and fill it down:

```text
=IF(COUNTIF(Report!A:A,TRIM(A2))=0,"Missing","OK")
```

Then do the reverse, in B2 of the `Report` sheet:

```text
=IF(COUNTIF(Shopify!A:A,TRIM(A2))=0,"Not in export","OK")
```

`COUNTIF` counts how many times a value appears, so zero means it isn’t there. If everything says “Missing”, look at the format: `#1042` and `1042` don’t match.

### Step 4: Sort the missing orders by cause

Filter for “Missing”, then look for what the orders share.

| What they have in common | Likely cause | What to do |
| --- | --- | --- |
| All have a GSTIN | You’re reading a B2C file | Check the B2B report |
| All on the 1st or last day | Time zone | Check the order time in IST |
| All delivered abroad | Export section | Check the export file |
| All from one location | Another GSTIN | Open that GSTIN’s filing |
| All late in the month | Possibly the plan limit | Compare the order count |
| Nothing in common | Needs a closer look | Open each order in Shopify |

If a few still don’t fit, generate the report again for just that day. When a one-day report includes the order, your dates or your copy of the file were the problem. If it doesn’t, message GST Pro’s support with the report name, the period and the order names.

## Before you add anything by hand

Don’t type a missing order into the return until you know why it’s missing. Check the other sections first, then the next month’s report. If GSTR-1 for that month is already filed, talk to your CA and read [fixing a mistake in GSTR-1](/blog/amend-gstr-1-gstr-1a).

Once every order is accounted for, move on to the amounts. That’s covered in [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel).

## How Ananya handles it now

The formula listed 15 orders and they fell into two groups. Eleven were boutique and guesthouse orders with GSTINs. She’d been counting only the **GSTR-1 B2C** report, and all 11 were in the B2B one.

The other four were placed just after midnight IST on December 1. Her store’s time zone had been left on GMT, so Shopify showed them as November 30. The report was right to leave them for December. Together, 371, 11 and 4 make 386.

Nothing had to be typed in. She corrected the time zone, and now matches order names against the **Full Report** every month before the file goes to her CA.

## FAQ

### Does a GST report include unpaid Shopify orders?

GST Pro’s reports are generated for a period, and the docs don’t offer a payment status filter. Cancel orders you’ll never ship, so they don’t stay as sales.

### Why is an order in Shopify’s November but the report’s December?

It was probably placed around midnight. GST Pro uses Indian Standard Time, while your store may be set to another time zone.

### Are cancelled orders removed from the GST report?

No. The sale stays in the month of the order. When an unpaid order is cancelled or a paid one is refunded, a credit note reverses it.

### Do draft orders appear in GSTR-1?

A draft is a quote until it becomes an order. Convert it when the customer pays, then print the invoice.

### Can I check last year’s orders the same way?

Yes. Pick the older period for both files. Compare with the copy you filed from, because later changes to products or settings can alter a new report.

**Related:** [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [GST Pro Report Not Generating? Download Past Reports](/blog/gst-pro-report-not-generating) · [Should Unpaid or Pending Orders Get a GST Invoice?](/blog/gst-invoice-unpaid-pending-orders) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report)
