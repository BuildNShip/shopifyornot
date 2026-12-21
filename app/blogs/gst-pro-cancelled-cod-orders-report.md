---
title: "Cancelled COD Orders Still in Your GST Report?"
description: "Cancelled COD orders still showing in your GST report or invoices? Learn how Shopify voids unpaid orders, what GST Pro does with them, and how to handle RTO parcels."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Credit Notes", "COD", "GSTR-1"]
keywords: ["cancelled order gst report shopify", "void cod order shopify", "rto credit note", "credit note date"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-cancelled-cod-orders-report.webp"
    alt: "Poster-style cover: “Cancelled, but still reported?” beside a cancelled COD order with a voided payment, still in the GST report, and a credit note check"
---

You cancelled a cash-on-delivery order, no money ever came in, and the order is still in your GST report with its full amount. Or a COD parcel came back as RTO and you can’t tell whether it’s been reversed. Both come down to one thing: in [GST Pro](https://apps.shopify.com/gst-invoice-pro), what happens to an order follows its **payment status** in Shopify, not the word “cancelled”. This guide shows what each status does, and the settings that decide what you see.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and Shopify’s help pages on [canceling orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) and [order statuses](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status) on December 11, 2026.**

How credit notes work in general is covered in [credit notes for Shopify refunds in GST Pro](/blog/gst-pro-credit-notes-refunds). This post is about COD orders: cancelled ones, voided ones and RTOs.

## Cancel, void and refund are three different things in Shopify

Shopify keeps the order’s status and its payment status separate. For a COD store, the ones that matter:

| Term | What it means in Shopify |
| --- | --- |
| **Pending** (payment) | Payment isn’t guaranteed yet. Shopify’s [order status page](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status) lists a manual method like Cash on Delivery as one reason |
| **Cancelled** (order) | Processing stops so no one fulfils it. Items are restocked by default |
| **Voided** (payment) | A payment that was never captured is released. An order can still be open with a voided payment |
| **Refunded / Partially refunded** (payment) | Money the customer paid has been returned, in full or in part |

Shopify’s [cancel guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) says what cancelling does to payment:

- If the payment wasn’t captured, the payment status changes to **Voided**.
- If you refund in full at cancellation, it changes to **Refunded**.
- If you pick **Later** for the refund, nothing is refunded yet.

A COD order cancelled before anyone paid never had a payment captured. Open the order after cancelling and check that the payment status reads Voided. That status is what GST Pro acts on.

## What GST Pro does with each status

Per GST Pro’s [credit notes and cancelled orders page](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443):

| Shopify payment status | Credit note in GST Pro |
| --- | --- |
| Voided | Yes |
| Refunded | Yes, for the refunded amount |
| Partially refunded | Yes, for the refunded amount only |
| Cancelled, still Pending or Paid | No, not until the payment is refunded or voided |

Cancelling alone doesn’t create a credit note. If an order is cancelled but its payment still shows Pending or Paid, GST Pro still treats it as a sale.

## Why the cancelled order is still in your report

GST Pro keeps cancelled orders on purpose. The docs say they stay in the **Orders** list with their Shopify payment status, such as Voided or Refunded, because they’re part of your records and still needed for reports. The original sales invoice isn’t deleted, voided or stamped cancelled either. The reversal sits on the credit note.

So a cancelled COD order showing up isn’t a fault. What matters is whether it shows as a sale with a matching reversal, or as zero.

## “Include voided order amounts”: show the amount or zero

The earlier version of GST Pro has an option called **Include voided order amounts** in **Settings → Taxes**. It sets what appears for voided orders:

- **On:** the invoice and reports show the original amounts.
- **Off:** voided orders show zero.

If your COD cancellations are mostly orders cancelled before dispatch and you want them to show as zero, this is the setting to look at. Not every store has it, so check **Settings → Taxes** first. Decide with your CA which way you want it before the month’s report goes out, and keep it the same each month so the numbers stay comparable.

## Keep cancelled orders out of an invoice download

When you download invoices with **Bulk download as ZIP**, turn on **Leave out cancelled orders** to keep them out of the ZIP. This only affects the download. The orders stay in the app and in your records.

## COD parcels that come back as RTO

An RTO is different from a cancellation. The order was fulfilled and shipped, the customer refused it, and no cash was collected.

On the Shopify side, the cancel guide says cancelling a fulfilled order with uncollected payment prevents payment collection, and points you to the returns process to get the items back. Partially fulfilled orders can’t be cancelled at all until you cancel the fulfilment, or you handle them with refunds and returns.

On the GST Pro side, the docs say items returned without money going back, for example on a COD order, appear on the credit note when **Show returned line items on invoice** is turned on in **Settings → Taxes**. Turn that on if you take RTOs back through Shopify returns.

What the docs don’t spell out is whether a return alone, with the payment still Pending, creates a credit note, given that credit notes are tied to refunded, partially refunded or voided payment. Check with one RTO order: process the return in Shopify, then look for the order on the **Credit Notes** tab under **Orders** in GST Pro. If it isn’t there, the payment status hasn’t changed to one GST Pro acts on.

Whether an RTO needs a credit note for GST, and by when, is a legal question we cover in [GST on lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments). Agree the approach with your CA and apply it to every RTO.

## Which month does the credit note fall in?

GST Pro’s docs say a **refund** is reported in the month the refund was made, not the month of the sale. An order sold on 28 March and refunded on 4 April shows as a sale in March and a credit note in April.

A **void** works the same way. The docs say the sale stays in the month of the order, and the credit note falls in the month you cancelled it. So a COD order placed in March and cancelled in April is a sale in March and a credit note in April. Tell your CA about these, especially RTOs you cancel weeks after dispatch.

## A month-end routine for COD stores

1. In Shopify, go through the month’s cancelled COD orders and check each one shows **Voided**, not Pending.
2. For RTOs, finish the return in Shopify so the order’s status is final.
3. In GST Pro, open **Orders → Credit Notes** and confirm the month’s voids and refunds are listed.
4. Generate the month’s GSTR-1 report and look for credit notes from earlier months’ sales. That’s expected.
5. Send your CA the report with a short list of the month’s RTOs.

To print or send credit notes, use **PDF** or **Print** on the order in the Credit Notes tab, or **Bulk download as ZIP** with **Credit notes** chosen. For the reports themselves, see [how to generate GSTR-1 with GST Pro](/blog/gst-pro-gstr1-reports).

Cancelled an order because the payment was fake? See [what to do after a fake UPI payment screenshot](/blog/fake-upi-payment-screenshot-order).

For why shipped orders are reported before delivery, see [GST on delivered orders only](/blog/gst-on-delivered-orders-only-rto).

For pending and expired payments, see [GST invoices for unpaid orders](/blog/gst-invoice-unpaid-pending-orders).

## FAQ

### I cancelled a COD order. Why is it still in my GST report?

GST Pro keeps cancelled orders in your records with their Shopify payment status. A voided order gets a credit note, and on the earlier version of GST Pro, with **Include voided order amounts** off, it shows zero.

### Does cancelling an order in Shopify create a credit note?

Not by itself. GST Pro creates one when the payment is voided, refunded or partially refunded. Cancelling an unpaid COD order should void the payment, so check the status on the order.

### How do I make voided orders show zero on the invoice?

Turn off **Include voided order amounts** in **Settings → Taxes**, if you’re on the earlier version of GST Pro, which has the option. With it on, the invoice and reports show the original amounts.

### RTO came back but no credit note. What do I do?

Turn on **Show returned line items on invoice**, then check the order’s payment status in Shopify. GST Pro creates credit notes only for refunded, partially refunded or voided payments.

### Which month will the credit note go in?

The month you made the refund or cancelled the unpaid order. The sale stays in the month the order was placed.
