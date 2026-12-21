---
title: "Can You Report GST Only on Delivered Orders?"
description: "GST on RTO orders in GSTR-1: you can’t report delivered orders only. Why an RTO is invoiced, then credited, and how to find RTO parcels in Shopify each month."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "RTO", "GSTR-1", "GST Pro"]
keywords: ["gst on rto orders gstr 1", "gst only on delivered orders", "cod rto gst return", "delivered orders report shopify gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-on-delivered-orders-only-rto.webp"
    alt: "Poster reading “GST on only delivered?” beside a checklist: shipped – invoice; refused – RTO; comes back – credit note; skipping it – not a fix"
---

No, you can’t build GSTR-1 from delivered orders alone. GST on goods is tied to the invoice and dispatch, not to delivery or payment, so a parcel you shipped is a reported sale even if it comes back. For GST on RTO orders, GSTR-1 usually shows the sale first and a credit note afterwards.

The credit note takes the tax on a returned parcel back out of your figures. So you reverse RTOs rather than leaving them out.

**Steps checked against [section 12](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html), [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) and [section 34](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) of the CGST Act, Shopify’s help pages and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru shipped 200 cash on delivery kurtas in November. By early December, 150 were delivered, 40 had come back and 10 were still with the courier. The courier paid her for 150, so she asked her CA to file GST on 150.

The CA said no. All 200 had left her godown on tax invoices in November.

## Why delivery isn’t the trigger

Three rules fit together:

- **The invoice is due at dispatch.** Section 31(1) asks for it before or at the time goods are removed for supply.
- **Tax follows the invoice.** Under section 12(2) and [Notification 66/2017](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf), a regular taxpayer selling goods is liable at the invoice date, or the last date the invoice was due.
- **A returned parcel is reversed with a credit note.** Section 34 allows one when goods are returned by the recipient, and it goes in the return for the month you issue it.

Delivery and COD collection don’t appear in any of them. See [invoice dates](/blog/gst-invoice-date-order-or-dispatch) for the timing in detail.

Section 34 doesn’t mention RTO by name, and a refused parcel was arguably never accepted. A credit note is still the usual way to reverse it. The legal detail and the November 30 deadline are in [GST on lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments).

## Which orders can stay out?

| What happened | Was it a reported sale? | What usually follows |
| --- | --- | --- |
| Cancelled before dispatch, no invoice issued | No | Nothing to report |
| Cancelled before dispatch, invoice already issued | Ask your CA | Credit note, or shown as cancelled in Table 13 |
| Shipped and delivered | Yes | The invoice stands |
| Shipped, still in transit | Yes | The invoice stands for now |
| Shipped and returned (RTO) | Yes | Credit note in the month you issue it |

So “leave it out” only works for orders that never shipped and never had an invoice.

## GST on RTO orders in GSTR-1: a worked month

Each kurta has a taxable value of ₹1,000, with an illustrative 5% rate. Of the 40 returns, Ananya processed 25 in November and 15 in December.

| | Orders | Taxable value | Tax |
| --- | --- | --- | --- |
| Invoiced in November | 200 | ₹2,00,000 | ₹10,000 |
| Credit notes issued in November | 25 | −₹25,000 | −₹1,250 |
| **November figures** | | **₹1,75,000** | **₹8,750** |
| Credit notes issued in December | 15 | −₹15,000 | −₹750 |

Filing on 150 delivered orders would have shown ₹1,50,000 for November. That’s ₹25,000 short, made up of 15 parcels not yet reversed and 10 still on the road.

The December credit notes reduce December’s figures. She doesn’t reopen November. Most COD orders are small B2C sales, which have no credit note table, so [refunds are netted](/blog/b2cl-b2cs-gstr1-shopify) into the B2C Small totals.

There’s a second problem with skipping. Table 13 asks how many documents you issued, and the [GST portal’s manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) treats it as mandatory. If you issued 200 invoices and reported 150, the count won’t agree with your sales.

## Find your RTO orders in Shopify

1. On the **Orders** page, add the [**Delivery status** filter](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders). Choices include **Delivered**, **Failed delivery**, **Attempted delivery** and **No status**.
2. Add **Fulfillment status: Fulfilled** and **Payment status: Pending**, so you see shipped orders nobody has paid for.
3. Compare the list with your courier’s RTO report. Treat the courier’s report as the main record.
4. Add an `RTO` tag to each order that came back.

Don’t rely on the delivery status alone. Shopify updates it by itself only for [carriers it supports](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment), and most of that list is overseas carriers. For others, the status changes only if your courier’s app updates it or someone clicks **Mark as delivered**. An order with no status isn’t proof of an RTO.

## Reverse each RTO in Shopify

A tag doesn’t reverse anything. The order has to be cancelled or refunded.

**COD order, nothing collected:**

1. Open the order and click **More actions** > **Cancel order**.
2. Choose a reason. Check **Restock inventory** against what came back in good condition.
3. Click **Cancel order**.
4. Check that the payment status now reads **Voided**.

**Prepaid order:** refund the customer, in full or for the items returned. The status becomes **Refunded** or **Partially refunded**.

Shopify’s [cancel guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) warns that cancelling a fulfilled order stops you from collecting payment, so wait until the courier confirms the return. A partially fulfilled order can’t be cancelled until you cancel the fulfillment. If the buyer paid an advance, see [cancelled partial COD orders](/blog/partial-cod-cancelled-gst-on-advance).

## Can GST Pro report delivered orders only?

No. [GST Pro](https://apps.shopify.com/gst-invoice-pro)’s reports have no filter for delivered orders. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

What it does do, per its [credit notes page](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443):

- An unpaid order you cancel becomes **Voided** and gets a credit note automatically, whether or not it had shipped.
- A refunded or partially refunded order gets one too.
- The sale stays in the month of the order. The credit note falls in the month you cancelled or refunded.
- An RTO you haven’t cancelled or refunded has no credit note, so it still counts as a full sale.

### Make a delivery status list for your CA

You can add delivery status to a [custom report](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b). Reports need the Startup plan or above.

1. Go to **Reports & Filing** and click **New Report Type**.
2. Choose **Order report** as the category.
3. Add order name, invoice number, created date, financial status, fulfilment status, **delivery status**, tracking numbers, order tags and total price.
4. Click **Save**, then generate it for the month.
5. In your spreadsheet, filter for orders that are fulfilled, still pending and not delivered.

The delivery status column only repeats what Shopify has, so the same caution applies. Use this as a checklist of parcels to chase. Don’t file from it. For more columns, see [custom GST reports](/blog/gst-pro-custom-reports).

## Keep RTOs in the right month

- **Process returns weekly.** A parcel back on November 28 that you cancel on December 3 becomes a December credit note.
- **Don’t cancel old orders after filing without telling your CA.** They change the current month’s figures.
- **Already filed on delivered orders only?** Don’t hide the difference in next month’s total. Ask your CA about [fixing a filed GSTR-1](/blog/amend-gstr-1-gstr-1a).

## What to ask your CA

1. Do you want a credit note for every RTO?
2. How do we treat orders cancelled before dispatch when an invoice already exists?
3. Were earlier months filed on delivered orders only, and how do we correct them?

## How Ananya handles it now

She filed November with all 200 invoices and 25 credit notes. The other 15 were cancelled in December and reduced that month’s total.

Every Friday, her team opens the courier’s RTO report, checks each parcel in, tags the order and cancels it. On the last working day, she runs the delivery status report and looks for shipped orders older than 20 days with no payment. Those go to the courier as a question. She no longer uses the COD remittance to work out her sales.

## FAQ

### Is GST payable on RTO orders?

The sale counts once it’s invoiced and dispatched. A credit note then reverses the tax. If both fall in the same month, they cancel out in that month’s figures.

### The courier hasn’t paid me for the COD order. Do I still report it?

Yes. For goods sold by a regular taxpayer, the time of supply follows the invoice, not the payment.

### My RTO order has no credit note in GST Pro. Why?

Its payment status hasn’t changed. Cancel the unpaid order so it becomes **Voided**, or refund a paid one. See [cancelled COD orders in your GST report](/blog/gst-pro-cancelled-cod-orders-report).

### Should an order cancelled before dispatch be in GSTR-1?

If no invoice was issued and nothing shipped, there’s no sale to report. If an invoice was issued, ask your CA whether to credit it or show it as cancelled.

**Related:** [GST on Lost, Damaged and RTO Shopify Shipments](/blog/gst-lost-damaged-rto-shipments) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a)
