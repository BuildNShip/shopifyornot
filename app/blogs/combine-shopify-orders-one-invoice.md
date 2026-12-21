---
title: "Combine Two Shopify Orders Into One Invoice"
description: "Customer ordered twice and wants one bill? How to combine Shopify orders into one invoice, what it does to payments, stock and tax, and when to keep both."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Order Editing", "Draft Orders", "B2B"]
keywords: ["combine shopify orders into one invoice", "merge shopify orders", "one invoice for two orders shopify", "consolidated invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/combine-shopify-orders-one-invoice.webp"
    alt: "Poster reading “Two orders one invoice?” beside a checklist: order 1 – $40; order 2 – $25; one total – $65; plan first – then edit"
---

To combine Shopify orders into one invoice, you first need one order. Add the second order’s items to the first, then cancel the second, or replace both with a new draft order. If either order has already shipped, keep both invoices and send a short summary with them.

We didn’t find a button for merging two orders in Shopify’s guides. The **Merge fulfillment** option you may have seen [joins shipments inside one order](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment), not two separate orders.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app mentioned in this post. Pixi makes one document per order, so it can’t put two orders on one invoice.

**Steps checked against the Shopify Help Center and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer bought three candles from Nisha for ₹1,800. Forty minutes later they remembered a second gift and placed another order for two diffusers at ₹1,200. Each order also had ₹80 shipping, and both were paid by card.

Then came the email: “Can I have one invoice for everything? My office only reimburses one bill.”

Nothing had been packed. No invoice had gone out either. That’s the best moment to fix it.

## Which route fits your two orders?

| Your situation | Best route |
| --- | --- |
| Neither order has shipped, and the second one is small | Edit the first order, cancel the second |
| Neither has shipped, and prices or discounts need reworking | One new draft order, cancel both |
| One or both have shipped | Keep both invoices, send a summary |
| A tax invoice has already been issued | Keep both, and ask your accountant before you cancel anything |
| The customer only wants one parcel | Ship together. No need to merge the orders |

Ask the customer what they need before you start. “One invoice” sometimes means “one PDF to forward”, and that needs no changes in Shopify.

## Combine Shopify orders into one invoice by editing

1. Open the **first** order and click **Edit**.
2. Click **Product**, choose the items from the second order, then click **Done**. If the same variant is already on the order, [raise its quantity instead](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products).
3. Check the total, then click **Update order**.
4. Send the customer an invoice for the difference, or accept the payment.
5. When that payment is in, open the **second** order and click **More actions → Cancel order**.
6. Under **Refund payment**, choose **Original payment method**. Keep **Restock inventory** selected, then click [**Cancel order**](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders).
7. Print or send the invoice for the first order. It now covers everything.

Collect first and cancel second. If the customer doesn’t pay the difference, you still have two good orders.

### What it does to the money

The payment on the second order stays with that order. Shopify’s editing steps give you two choices when a total goes up: send an invoice, or accept a payment. So the customer pays again and gets a refund for the cancelled order.

Here’s Nisha’s case:

| | First order | Second order |
| --- | --- | --- |
| Paid at the start | ₹1,880 | ₹1,280 |
| After the edit | ₹3,080, so ₹1,200 is due | No change |
| After cancelling | Paid in full | ₹1,280 refunded |

The customer ends up ₹80 better off, because one shipping charge is gone. But for a few days they’ve paid twice, so warn them first. You also lose a little: Shopify says [card transaction fees aren’t returned](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) when you refund.

### When you can’t edit the order

[Shopify’s editing rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations) list several limits:

- Local delivery orders and Shop Pay Installments orders can’t be edited.
- Orders with a pending payment may not allow item changes.
- You can’t add a product bundle during an edit.
- You can’t add a discount code. You can add a manual discount to a line instead.
- Shipping isn’t recalculated. Add a custom charge if the parcel is now heavier.

## Or replace both with one draft order

This works better if you agreed a new price, or the first order can’t be edited.

1. Open the larger order and click [**Duplicate**](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft). Shopify makes a draft with the same items and customer.
2. Add the items from the other order. Check every price, because the draft uses today’s product details.
3. In the **Payment** section, click [**Send invoice**](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/send-draft).
4. Once it’s paid, the draft becomes a new order. Cancel the two old ones and refund them.

Don’t mark the draft as paid while you wait. Shopify warns that the payment link in the invoice then stops working.

Watch your stock too. Until you cancel the old orders, their units are still set aside, so the last few of a product may look sold out.

## Keep two invoices and send a summary

If goods have left your building, this is nearly always the right answer. The two sales happened, and both invoices are correct.

1. Send both invoice PDFs in one email.
2. In the message, list each invoice number, date and total, then the grand total.
3. Write “Summary only. Not an invoice.” above the list.

Nisha’s would read: #1131, ₹1,880. #1132, ₹1,280. Total ₹3,160. For a wholesale buyer who orders every week, make a proper [statement of account](/blog/shopify-customer-statement-of-account) instead.

In Pixi, you can email each invoice from its order with [quick send](/blog/pixi-quick-send-invoice-shopify-admin), which needs **Pro** or above.

## Can one invoice legally cover several orders?

In some places, yes. It has to be made outside Shopify, usually in accounting software.

- **EU:** Article 223 of the [VAT Directive](https://taxation-customs.ec.europa.eu/document/download/f0fd8a90-9997-484f-920a-9084ecf294e0_en) says countries must allow summary invoices for several supplies when the VAT on them becomes chargeable in the same calendar month. Countries may allow longer periods.
- **UK:** HMRC’s [record-keeping notice](https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021) explains how to record an invoice that shows more than one supply.
- **India:** Don’t cancel a tax invoice you’ve already issued just to tidy up. A drop in value normally goes through a credit note. Read [editing an order after the GST invoice](/blog/edit-shopify-order-after-gst-invoice) first.

If you do make a summary invoice in accounting software, don’t also leave the separate Shopify invoices in circulation as tax invoices. The same sale could be counted twice. Ask your accountant which number goes in your records and how to handle the Shopify copies.

## Only want to ship them together?

You can pack two orders in one box and leave the paperwork alone. Put both packing slips inside and add the same tracking number to both orders.

To catch these early, Shopify Flow’s documentation has an [example workflow](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/advanced-workflows) that spots a customer who ordered more than once in a day and puts the orders on hold.

## Check the result

- The first order lists every item, with the right quantities.
- Its balance is zero.
- The second order shows as cancelled and refunded, and its stock is back.
- The new PDF matches the order total. If it doesn’t, your template may be printing old values: see [invoice totals wrong after an edit](/blog/invoice-wrong-after-editing-shopify-order).
- The cancelled order has a note saying where its items went, so its number doesn’t look like a missing sale later.

## How Nisha handles it now

Nisha told the customer they’d pay ₹1,200 now and get ₹1,280 back. She edited the first order, waited for the payment, then cancelled the second. One invoice for ₹3,080 went to the customer’s office.

She now checks for repeat names before she prints the day’s invoices. If the orders have already shipped, she sends both invoices and a three-line summary.

If the second order was a mistake, see [duplicate orders on Shopify](/blog/shopify-duplicate-orders).

## FAQ

### Can I merge two Shopify orders?

We found no merge option for separate orders in Shopify’s guides. You can move the items into one order by editing it, then cancel the other.

### Can Pixi print two orders on one invoice?

No. Pixi makes one document per order. Combine the orders in Shopify first, or send both PDFs with a summary.

### Do I have to refund the second order?

If you cancel it and the customer pays for its items on the first order, yes. Otherwise they’ve paid twice.

### Can I combine orders from two different customers?

Not cleanly. Each order belongs to one customer. If they work for the same company, keep the orders apart and send one statement.

### What if one order was already fulfilled?

Leave it alone. Fulfilled items can’t be removed in an edit. Send both invoices with a summary.

**Related:** [Statement of Account for Shopify: List Unpaid Invoices](/blog/shopify-customer-statement-of-account) · [Invoice Totals Wrong After Editing a Shopify Order?](/blog/invoice-wrong-after-editing-shopify-order) · [Edited a Shopify Order After the GST Invoice?](/blog/edit-shopify-order-after-gst-invoice) · [Shopify Invoice Number vs Order Number: Can They Differ?](/blog/shopify-invoice-number-vs-order-number)
