---
title: "Should Unpaid or Pending Orders Get a GST Invoice?"
description: "Do you need a GST invoice for unpaid orders? For goods, dispatch decides, not payment. See what to do with pending, COD, expired and voided Shopify orders."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Invoices", "COD", "Shopify India", "GST Pro"]
keywords: ["gst invoice for unpaid orders", "gst on pending orders", "payment pending order invoice", "cod order gst invoice before payment"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-unpaid-pending-orders.webp"
    alt: "Poster reading “Not paid yet: invoice?” beside a checklist: paid – not the test; shipped – invoice; COD – invoice; never sent – cancel it"
---

A GST invoice for unpaid orders is needed when the goods leave, even if no money has come in. That’s why a COD parcel ships with an invoice. An order nobody pays for and you never send is different: no goods have moved, so don’t give the buyer a tax invoice for it.

In short, **dispatch decides, not payment**. Here’s how that works for each payment status in Shopify, and how to keep dead orders out of your reports.

**Steps checked against [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) and [section 12 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html), the Shopify Help Center and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

A yoga studio with a GSTIN ordered 50 T-shirts from Ananya Rao’s Saanjh Cotton Co. in Bengaluru, ₹34,000 in all, and chose bank transfer. The invoice email went out as soon as the order was placed. The transfer never came.

Three weeks later the studio’s accountant asked why there was a bill for T-shirts nobody had received. The order still said **Pending**, and it was in Ananya’s sales figures for the month.

## What the law ties the invoice to

Section 31(1) asks for a tax invoice **before or at the time of removal** of goods for supply, where the goods are moved. For an online order, that’s when the parcel goes to the courier. It says nothing about payment.

Payment doesn’t decide the month either. Under [Notification 66/2017](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf), regular taxpayers selling goods pay tax by the invoice date, or the last date the invoice was due. (Composition dealers aren’t covered by it.)

Two things follow:

- **Shipped but unpaid:** the invoice is due, and so is the tax. A customer who pays late doesn’t delay it.
- **Not paid and not shipped:** no goods have left, so section 31(1) hasn’t asked for an invoice yet. [Section 122(1)(ii)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter19/section122_v1.00.html) lists a penalty for issuing an invoice “without supply of goods” in breach of the Act. That’s a good reason not to send tax invoices for orders you may never fill.

You can issue the invoice earlier, when the order is placed, but you’d need to reverse it if the order falls through. We compare the two habits in [order date or dispatch date](/blog/gst-invoice-date-order-or-dispatch).

## GST invoice for unpaid orders: what each status means

These are [Shopify’s payment statuses](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status), with what to do for each:

| Status in Shopify | What it means | Invoice? |
| --- | --- | --- |
| **Pending**, COD | Cash not collected yet | Yes, by the time it ships |
| **Pending**, bank transfer | You’re waiting for the money | When you ship. Send an estimate until then |
| **Authorized** | The card is approved, but you haven’t captured the money | When you ship. Capture before the deadline |
| **Expired** | The money wasn’t captured in time, or the provider couldn’t process it | Not unless you’re still shipping it |
| **Voided** | The hold on the money was released before capture | Not for an order you won’t ship. If one was issued, reverse it |
| **Partially paid** | You’ve captured part of the money | When you ship, for the full supply |
| **Paid** | Money captured, or you marked it paid | By the time it ships |

A trap when you go looking for these: Shopify’s **Unpaid** filter shows Authorized, Pending and Partially paid orders, but **leaves out Expired** ones. Filter for Expired separately.

## Waiting for a bank transfer? Send an estimate

A buyer who pays by transfer needs something to pay against. It doesn’t have to be a tax invoice.

1. In Shopify, create a **draft order** with the products and the customer.
2. Send the buyer an estimate or proforma, clearly marked as one.
3. When the money arrives, accept the payment so the draft becomes an order.
4. Issue the tax invoice from that order, and ship.

[Proforma invoices and draft orders](/blog/gst-invoice-draft-orders-proforma) has the details.

If the buyer already placed the order at checkout, leave it Pending. Once the money is in your bank, open the order, click **Collect payment** and choose [**Mark as paid**](https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/deferred-payments).

## Clear dead orders before you print or report

Do this before the month closes.

1. In Shopify **Orders**, filter by payment status: Pending first, then Expired.
2. Skip COD parcels that are still on the way.
3. For the rest, contact the buyer once and give a date.
4. After that date, open the order and [cancel it](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders). If the payment was never captured, the status changes to **Voided**.
5. Leave **Restock inventory** on, so the items go back on sale.

**Cancel, don’t delete.** Shopify lets you delete orders placed with a manual payment method once they’re cancelled or archived. If your invoice numbers follow your orders, a deleted order leaves [a gap in the series](/blog/skipped-gst-invoice-numbers) with nothing to explain it.

## What GST Pro does with unpaid orders

[GST Pro](https://apps.shopify.com/gst-invoice-pro) can print an invoice for any order, paid or not. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

### Don’t email the invoice too early

Automatic emails send the invoice [when a new order is created](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0). If you take bank transfers, use [Shopify Flow](https://docs.gstproindia.com/docs/send-documents-with-shopify-flow-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) instead:

1. In GST Pro’s **Automation**, turn off **Invoice** for your sending method, so buyers don’t get two.
2. In Shopify Flow, create a workflow with the **Order Paid** trigger.
3. Add GST Pro’s **Send document** action, with the document type `invoice` and `{{order.email}}` as the recipient.
4. Turn it on and test it with one order.

COD orders are paid only after delivery, so this email would arrive late for them. Print their invoice when you pack. Both methods need the Startup plan or above.

### Leave unpaid orders out of a batch

- **Printing:** filter by **Payment status** on GST Pro’s **Orders** page, or in Shopify, before you select orders.
- **ZIP download:** **Bulk download as ZIP** has filters for payment status, plus **Leave out cancelled orders**.

### Check reports separately

The docs for [GST reports](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) describe choosing a period, not a payment status. So don’t expect a report to drop pending orders for you. Clear them in Shopify first. A custom report can also include the **financial status** column, which makes leftovers easy to spot.

### Cancelled unpaid orders get a credit note

When you cancel an unpaid order and Shopify marks it Voided, GST Pro [prepares a credit note](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) for the whole order. The invoice keeps its number and amounts.

Dates matter here: the sale stays in the month of the order, and the credit note falls in the month you cancel. Cancel a November order in November and both sit in one month. Leave it until December and November shows a sale that never happened.

An order that’s only **Expired** isn’t on the docs’ list of statuses that get a credit note. Cancel it and check that it reads Voided. For COD parcels that come back, see [cancelled COD orders in your GST report](/blog/gst-pro-cancelled-cod-orders-report).

## What to ask your CA

- Should we invoice when the order is placed, or at dispatch?
- For an order that was never shipped, do you want a credit note, or the document shown as cancelled in Table 13?
- What if last month’s return already includes one?

## How Ananya handles it now

Ananya cancelled the studio’s order, and it changed to Voided. She sent them the credit note and told their accountant that nothing had been supplied, so there was no credit to claim.

Bulk buyers now get an estimate from a draft order. Her automatic email runs on **Order Paid**, and COD invoices are printed at the packing table. On the 28th of each month she filters for Pending and Expired, and cancels what’s dead.

## FAQ

### Do I need a GST invoice for a COD order before I’m paid?

Yes. The invoice is due before or at the time the goods leave, so it goes with the parcel or is issued before it.

### Do I pay GST on an order the customer never paid for?

If you shipped it, the sale counts until you reverse it, for example when it’s returned. If you never shipped it, no goods were supplied. Ask your CA how to remove it if it’s already in a return.

### Does an expired payment cancel the Shopify order?

Expired is a payment status, not an order status. If you aren’t going to ship the order, cancel it yourself.

### Does GST Pro’s Invoice Only mode mean only paid orders?

No. It’s a limited mode that makes basic invoices from Shopify’s order data, without reports or automation. GST Pro recommends Default Mode.

### Can I send a proforma invoice for a pending order?

Yes, as long as it’s clearly a proforma or estimate. It doesn’t replace the tax invoice you issue when the goods leave.

**Related:** [GST Invoice Date: Order Date or Dispatch Date?](/blog/gst-invoice-date-order-or-dispatch) · [Proforma Invoices and Draft Orders on Shopify: GST](/blog/gst-invoice-draft-orders-proforma) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers)
