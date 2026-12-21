---
title: "Edited a Shopify Order After the GST Invoice?"
description: "Edited a Shopify order after sending the GST invoice? What changes on the invoice in GST Pro, when a credit or debit note is needed, and what to do for e-invoices."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Order Editing", "Credit Notes", "Invoices"]
keywords: ["edit order after invoice shopify", "invoice not updated after order edit", "revised invoice", "same invoice number"]
readingTime: "6 min read"
cover:
    url: "/blog/edit-shopify-order-after-gst-invoice.webp"
    alt: "Poster-style cover: “Edited after invoicing?” beside an edited order whose invoice was already sent, a different total, and a credit or debit note as the fix"
---

The customer swapped a size, dropped one item or asked for an extra unit, and you edited the order in Shopify. But the GST invoice went out yesterday. Now the order says one thing and the invoice in the customer’s inbox says another. Which one counts, does the invoice update itself, and do you need a new number? Here’s what happens in [GST Pro](https://apps.shopify.com/gst-invoice-pro) and what GST law gives you to fix it.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s order editing help](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders) and [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) on December 11, 2026.**

## What Shopify lets you edit

Per Shopify’s help pages, you can add or remove products, change quantities, update shipping fees, apply or remove manual discounts, and edit customer details. A few limits from Shopify’s [editing considerations](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations):

- You can’t remove fulfilled items or change their quantity. Only unfulfilled items can be edited.
- Orders paid with Shop Pay Installments, and orders with local delivery, can’t be edited.
- Only the app that created an order can edit it.
- Clicking **Update order** recalculates duties and taxes. Changing the shipping address recalculates taxes for the new destination.
- Reports show an edited order as a new order, though no new order is created.

The money side doesn’t settle itself. Per Shopify’s [editing products page](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products):

- **If the total goes up,** you collect the difference by sending the customer an invoice with a checkout link, or by accepting payment.
- **If the total goes down,** the order shows a refund owed, but the refund isn’t done by the edit. You issue it after updating the order.

Hold on to that second point; it decides what GST Pro does.

## What happens to the invoice in GST Pro

GST Pro doesn’t store a frozen copy of the invoice. Its docs say it [builds the invoice fresh](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9) every time you print, download or send it. Two things follow:

- **Open the invoice after the edit and you see the edited order.** Same order, so the same invoice number, with the new items and totals.
- **A PDF you already downloaded or sent doesn’t change.** The customer still has the old one.

GST Pro’s docs don’t describe order edits directly, so check with a test order before relying on this: edit it, then open the invoice and the reports for that month.

**If the edit reduced the total and you refunded the difference,** the order’s payment status becomes partially refunded. GST Pro’s [credit notes page](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443) says it prepares a credit note for every refunded, partially refunded or voided order, for the refunded amount, under **Orders → Credit Notes**. No refund, no credit note: the credit note follows the refund, not the edit.

**If the edit increased the total,** GST Pro’s docs don’t mention debit notes. Check with your CA how to record it (see below).

## What GST law says about changing an issued invoice

A GST invoice isn’t meant to be quietly rewritten once it’s issued. The CGST Act gives you two documents for changes in value after the invoice:

- **Credit note, when the value went down.** [Section 34(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) allows one where the taxable value or tax on the invoice turns out to be more than it should be, or goods are returned. Under section 34(2), it must be declared by November 30 after the end of the financial year, or the annual return date if earlier.
- **Debit note, when the value went up.** Section 34(3) says the supplier **shall** issue one where the invoice’s taxable value or tax is less than it should be. A supplementary invoice counts as a debit note.

What about a “revised invoice”? Under [section 31(3)(a)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) that’s for invoices issued between your registration’s effective date and the date you got the certificate, within one month of the certificate. It isn’t a general way to fix an edited order. More in [revised tax invoice vs credit note](/blog/revised-tax-invoice-credit-note-shopify).

## What to do, case by case

### The total went down (item removed, quantity cut)

1. Edit the order in Shopify and click **Update order**.
2. Issue the refund Shopify shows as owed.
3. Open the credit note GST Pro prepared on the **Credit Notes** tab and send it with **Preview & send** (Startup plan or above), or download and share it.

The original invoice and the credit note together show the sale and the reduction. Use the copy you saved before the edit: a reprint already shows the lower total, so sending it with a credit note could take the item off twice. See [credit notes and refunds in GST Pro](/blog/gst-pro-credit-notes-refunds).

### The total went up (item added, quantity raised)

1. Edit the order, then collect the balance through the invoice link Shopify sends, or accept payment.
2. Ask your CA how to record the extra amount. Section 34(3) calls for a debit note when the original invoice undercharged. Our [debit note guide](/blog/debit-note-gst-shopify) covers what it shows and where it goes in GSTR-1.

### Same total, different item (size or colour swap)

If the swap changes the product, HSN or rate, the reprinted invoice shows the new line under the old invoice number. Whether that’s acceptable, or the change should go through a credit note and a fresh sale, depends on whether the old invoice had already gone to the customer or into a filed return. That’s a call for your CA, not something GST Pro’s docs decide.

### Customer details only (address, name)

The edit changes the bill-to or ship-to on the next printout. If the state changes, so can CGST + SGST versus IGST: see [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify). If GSTR-1 for that month is already filed, read [fixing a mistake in GSTR-1](/blog/amend-gstr-1-gstr-1a).

## If the order already has an e-invoice

An e-invoice is reported to the government’s portal (IRP) with its values, so editing the Shopify order doesn’t change it.

- **Within 24 hours,** GST Pro’s [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) lets you cancel it from the **⋮** menu on the order. The IRP won’t issue a new IRN for the same invoice number afterwards, so plan the re-issue with your CA first.
- **After 24 hours,** it can’t be cancelled. For a reduced order, refund in Shopify, then click **Generate Credit Note** on the **Credit Notes** tab under **B2B & e-Invoicing**.

The errors you may hit along the way are in [GST Pro e-invoice errors](/blog/gst-pro-e-invoice-errors).

## Before you edit next time

- **Edit before you send.** If you have automatic invoice emails on, the invoice may already be out. A quick edit before dispatch beats a credit note after.
- **Don’t rely on the customer’s old PDF matching.** After any edit that changes money, send the updated document: the credit note, or whatever your CA advises for an increase.
- **Leave a reason.** Shopify’s **Reason for edit** note isn’t shown to the customer, but it helps when you match invoices to returns later.

If the invoice doesn’t match the order for some other reason, start with [GST invoice not matching the Shopify order](/blog/gst-invoice-not-matching-shopify-order).

For the address steps, see [changing the shipping address on a Shopify order](/blog/change-shipping-address-shopify-order).

For a refund rather than an edit, see [why the refunded item stays on the invoice](/blog/refunded-item-still-on-gst-invoice).

## FAQ

### I edited the order, will the GST invoice update automatically?

Yes, when you next print, download or send it, because GST Pro builds the invoice fresh each time. A PDF you already sent stays as it was.

### Does the edited invoice get a new invoice number?

Not in GST Pro: the invoice number follows the order, so the reprint keeps it. Changes in value go on a credit note or debit note.

### Removed one item, why is there no credit note?

GST Pro creates credit notes from refunds. Editing the order shows a refund owed, but you still have to issue the refund in Shopify.

### Customer added one more item, what do I do for GST?

Collect the balance, then ask your CA about a debit note. Section 34(3) requires one when the original invoice undercharged.

### Can I issue a revised invoice instead?

Not for an edited order. A revised invoice under section 31(3)(a) is only for sales made while your registration was pending.
