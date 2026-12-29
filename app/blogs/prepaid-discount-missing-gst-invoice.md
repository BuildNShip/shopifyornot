---
title: "Prepaid Discount Missing From Your GST Invoice?"
description: "Customer paid less after a prepaid or gateway discount, but the GST invoice shows the full price? Here’s why the discount is missing and how to fix the order."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Discounts", "Checkout", "Troubleshooting"]
keywords: ["prepaid discount not on invoice", "payment gateway discount gst invoice", "checkout app discount shopify", "invoice higher than paid"]
readingTime: "7 min read"
cover:
    url: "/blog/prepaid-discount-missing-gst-invoice.webp"
    alt: "Poster-style cover: “Where’s the prepaid discount?” beside a customer who paid Rs 950 while the invoice shows Rs 1,000 because the discount isn’t on the order"
---

You offer 5% off for paying online. A customer buys a ₹1,000 kurta, pays ₹950 by UPI, and then writes in: “Bill shows ₹1,000 but I paid ₹950.” You open the GST invoice and they’re right. The prepaid discount is nowhere on it. This guide explains where that discount went, why the invoice can’t see it, and how to fix both the order in front of you and the ones still to come.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026, plus [Shopify’s help pages on orders and discounts](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details) and [Section 15 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html).**

If the invoice total matches the order but the GST split looks off, that’s a different problem. See [GST invoice total not matching the Shopify order](/blog/gst-invoice-not-matching-shopify-order).

## Why the invoice shows the full price

An invoice app builds its invoice from the Shopify order: the line items, the discounts, shipping and tax recorded on it. That’s our general reading of how any invoice app works, not something specific to one app. If a discount happened somewhere else and never landed on the Shopify order, the invoice has nothing to print.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) works out GST per line from the product’s HSN and rate, and calculates it on the price after discounts, per its [docs on the 18% rate](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9). The discounts it can apply are the ones on the order. A discount on the whole order, which is how many prepaid offers are set up, is spread across the lines only when [split order discounts](/blog/gst-pro-order-discount-not-applied) is on in **Settings** → **Taxes**. GST Pro’s docs don’t cover discounts given by a payment gateway or checkout app outside the Shopify order, so don’t expect the app to pick those up.

Even **Invoice Only mode** doesn’t change this. Per the docs on [Default Mode vs Invoice Only Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31), that mode “simply uses Shopify’s order data”.

## Where a discount can live on a Shopify order

Shopify records discounts in a few ways:

- **Discount codes and automatic discounts.** Shopify’s [discount types page](https://help.shopify.com/en/manual/discounts/discount-types) describes discounts as codes the customer enters or discounts that apply automatically to the cart. Either way, they’re part of the order.
- **Manual discounts while editing an order.** Shopify’s [order editing guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders) says you can apply manual discounts to specific items or to the whole order.
- **Refunds.** A refund sends money back after the sale. Shopify’s [refund guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders) lets you edit the refund amount, and a partial refund marks the order **Partially refunded**.

A prepaid discount given by a third-party checkout or payment app may not be any of these. Some of these apps offer their own discounts for paying online, and how each one records them on the Shopify order depends on the app. We can’t tell you how a specific provider does it. Their own docs or support can.

Choosing or switching checkout apps? Our comparison of [GoKwik Alternatives: Shopflo, Shiprocket, Razorpay Magic](/blog/gokwik-checkout-alternatives) lists what to ask each vendor about how discounts reach the Shopify order.

## Check one order

Open the order in your Shopify admin and look at three things.

1. **The discount line.** Shopify’s [order details page](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details) says the subtotal in the admin excludes discounts, and discounts are displayed as a separate line item. No discount line means no discount on the order.
2. **The payment events in the timeline.** The same page says payments appear as payment events, and you can expand one and click **Information from the gateway** for more details. Compare the amount captured with the order total.
3. **The invoice.** Open the GST Pro invoice for that order and compare its total with both.

If the order total is ₹1,000, the gateway took ₹950 and there’s no discount line, the ₹50 lives only with the payment or checkout provider. That’s your gap.

## Why it matters for GST

[Section 15(3)(a) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) keeps a discount out of the value of supply when it’s given before or at the time of supply and “duly recorded in the invoice”. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) also asks the invoice to show the taxable value “taking into account discount or abatement, if any”.

So a prepaid discount that isn’t on the invoice isn’t just a cosmetic problem. The invoice shows a higher taxable value and more GST than the sale you actually made. Our guide to [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify) covers the discount rules in more detail.

## Fix the next orders: get the discount onto the Shopify order

This is the fix that lasts.

- **Ask your checkout or payment provider** whether its prepaid discount can be applied as a Shopify discount on the order, as a discount code or an automatic discount, rather than only at the payment step. Ask them to show you a test order where the discount line appears in the Shopify admin.
- **Place a test order** with the prepaid option, open it in Shopify, and check for the discount line. Then open the GST Pro invoice and confirm the total matches what was charged.
- **Keep it consistent.** If you run the same offer in two places, for example a Shopify automatic discount and a gateway offer, check a test order for double discounts too.

## Fix the orders already placed

**Orders whose invoice you haven’t sent yet.** Shopify lets you apply a manual discount when editing an order. GST Pro builds the invoice fresh each time it’s printed, downloaded or sent, per its [docs](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9), so a change on the order shows on the next invoice. GST Pro’s docs don’t cover order edits directly, and an edit can change the order’s payment status, so try it on one order first and check both the order and the invoice before doing more.

**Orders already invoiced and sent.** [Section 34(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) allows a credit note where the taxable value or tax on an invoice is found to exceed what it should be. In GST Pro, credit notes come from refunds: the docs on [credit notes and cancelled orders](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443) say the app prepares one for every order that is refunded, partially refunded or voided in Shopify, and you don’t create them by hand.

A prepaid discount is awkward here, because no money goes back to the customer. GST Pro’s docs don’t cover a credit note without a refund. Ask your CA how to record these orders before you change anything, and see [credit notes and refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) for how the app handles the ones that do involve a refund.

**B2B orders with an e-invoice.** An e-invoice already submitted to the IRP keeps the values that were submitted. GST Pro’s docs say you can cancel it within 24 hours, or issue a credit note after that.

**PDFs already sent.** These don’t change. Once the order is fixed, send the invoice again.

## A quick routine for stores with a prepaid offer

1. Once a week, pick a few prepaid orders and compare the order total, the amount captured and the invoice total.
2. If they don’t match, check for the discount line on the order.
3. Raise any gap with the provider, with the order numbers.
4. Keep a list of affected orders for your CA before the month’s returns.

## FAQ

### Customer paid ₹950 but the invoice shows ₹1,000. Why?

The ₹50 prepaid discount was given by the payment or checkout app and isn’t recorded on the Shopify order. The invoice is built from the order, so it shows the full price.

### Can GST Pro read the discount from my payment gateway?

GST Pro’s docs don’t cover gateway discounts. It calculates GST after the discounts on the Shopify order, so the fix is to get the discount onto the order.

### Should the prepaid discount be on the GST invoice?

Section 15(3)(a) keeps a discount given at the time of sale out of the taxable value only if it’s recorded on the invoice. So yes, it should be.

### How do I fix invoices I’ve already sent?

For unsent invoices, test a manual discount on the order. For invoices already sent or reported, ask your CA about a credit note, since GST Pro’s credit notes follow Shopify refunds.

### Will refunding ₹50 fix it?

No. A refund sends money back to the customer on top of the ₹50 they already saved. Don’t use a refund as a workaround without your CA’s advice.
