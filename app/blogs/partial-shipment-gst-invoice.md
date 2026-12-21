---
title: "Order Shipped in Two Boxes: One GST Invoice or Two?"
description: "Partial shipment GST invoice rules for Shopify: when one invoice covers two boxes, when to raise two, what travels with each parcel, and e-way bill limits."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Invoices", "Delivery Challan", "GST Pro"]
keywords: ["partial shipment gst invoice", "one order two shipments gst invoice", "delivery challan for second consignment", "shopify partial fulfillment invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/partial-shipment-gst-invoice.webp"
    alt: "Poster reading “Two boxes one invoice?” beside a checklist: order – one; box 1 – ships today; box 2 – ships later; invoice – before box 1"
---

One GST invoice can cover an order shipped in two boxes, as long as you issue it before the first box leaves and both boxes ship from the same GSTIN. The second box then travels on a delivery challan that points back to that invoice. Raise two invoices when two GSTINs supply the goods, or when you’d rather bill each dispatch as it goes.

This guide explains the partial shipment GST invoice rules, what goes in each box, and how to set it up on Shopify.

**Steps checked against [section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), [Rule 55 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html), [Shopify’s fulfillment help](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru got a ₹68,000 order from a homestay in Coorg: 40 bedsheet sets and 40 pillow covers. The pillow covers were ready on December 29. The bedsheets needed another week. The homestay wanted the first box now.

Her packer had two questions. Does the invoice for the whole order go in the first box? And what goes in the second one, a week later and in a new month?

## What the law says about a partial shipment GST invoice

**The starting rule.** Section 31(1) says a tax invoice for goods must be issued before or at the time they are removed for supply. An invoice for the full order, issued before the first box leaves, is in time for both boxes. An invoice issued after a box has gone is late. See [order date or dispatch date](/blog/gst-invoice-date-order-or-dispatch).

**The rule for goods sent in parts.** Rule 55(5) covers goods transported “in a semi knocked down or completely knocked down condition or in batches or lots”. The steps it sets are:

1. Issue the **complete invoice** before the first consignment is dispatched.
2. Issue a **delivery challan** for each later consignment, with a reference to the invoice.
3. Send each consignment with its challan and a **certified copy of the invoice**.
4. Send the **original invoice** with the last consignment.

The rule doesn’t mention online orders. The words “batches or lots” seem to fit one order sent in two loads, but ask your CA to confirm that reading for your goods.

**Continuous supply is different.** Section 31(4) ties invoices to statements or payments for a *continuous* supply of goods. Section 2(32) limits that to recurring supplies under a contract that you invoice periodically. A single order split into two boxes isn’t that.

## One invoice or two? A quick guide

| Your situation | What usually fits |
| --- | --- |
| Two boxes, same GSTIN, leaving the same day | One invoice, issued before they leave |
| Two boxes, same GSTIN, days apart | One full invoice before box one, then a challan for box two |
| You want to bill only what has shipped | A separate invoice for each dispatch, on separate orders |
| Boxes ship from two States with two GSTINs | Two invoices, one from each GSTIN |
| The second item may never arrive in stock | A separate invoice for each dispatch, so you don’t bill goods you can’t send |

The two-GSTIN case isn’t a choice. Each registration is its own supplier, so each bills what it ships. See [two GSTINs on one Shopify store](/blog/multiple-gstin-shopify-store).

## What to put in each box

For one invoice and two dispatches from the same GSTIN:

| | Box 1 | Box 2 |
| --- | --- | --- |
| **Invoice** | Certified copy of the full invoice | Original invoice |
| **Delivery challan** | Rule 55(5) asks for one on *subsequent* consignments; ask your CA if you want one here too | Yes, quoting the invoice number |
| **Packing slip** | Items in this box | Items in this box |

A packing slip isn’t a GST document. It only tells the customer what’s inside, so it can’t replace the challan.

## How the split works in Shopify

[Shopify’s help](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) lets you ship part of an order:

1. In **Orders**, open the order.
2. In the **Unfulfilled** section, open the menu and click **Split fulfillment**.
3. Select the items for the second box and click **Split fulfillment** again.
4. When box one leaves, click **Mark as fulfilled** on its section only and add its tracking number.
5. Repeat for box two.

It’s still one order with one order number. Splitting a fulfillment doesn’t create a second order or a second bill.

## What GST Pro does with a split order

[GST Pro](https://apps.shopify.com/gst-invoice-pro) works from the Shopify order: one order gets one invoice, however many boxes it ships in. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

Three limits to know:

- **Two locations, one invoice.** If you use a GSTIN per location, [the docs](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7) say an order split between two locations uses one of them for the whole invoice: the first location that still has items to fulfil. That doesn’t suit an order supplied by two GSTINs.
- **No delivery challans.** You make those in your own numbered series. See [delivery challans](/blog/stock-transfer-delivery-challan-shopify).
- **No per-parcel e-way bills.** For an order shipped in several parcels, generate them on the e-way bill portal.

**If each box needs its own invoice, make it two Shopify orders.** This is simplest before the customer pays. For a phone or wholesale order, create two draft orders, one per dispatch. Each becomes its own order with its own invoice number.

For an order already paid online, removing items changes the total and can leave a refund owed, which leads to a credit note. Read [editing an order after the GST invoice](/blog/edit-shopify-order-after-gst-invoice) first.

## Do both boxes need an e-way bill?

Check each consignment. The limit is a consignment value above ₹50,000, tax included, counted on the invoice or challan that covers the movement. For movement inside your State, your State’s own limit applies.

The [e-way bill portal’s FAQ](https://ewaybillgst.gov.in/Staticpages/faq.aspx) covers one invoice moving in several vehicles under Rule 55(5). It says a separate e-way bill has to be generated for each consignment, based on its delivery challan and vehicle number.

If no e-way bill is needed, the paperwork still travels. [Rule 55A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55a_v1.00.html) says the vehicle carries a copy of the invoice.

## What about month-end?

With one invoice dated December 29, the whole ₹68,000 is a December sale, even though the bedsheets leave in January. With two invoices, each dispatch falls in the month of its own invoice.

Neither is a trick to move tax around. Choose the method that suits how you ship, and don’t switch between them just to change the month.

## How Ananya handles it now

She issued one full invoice on December 29, before the pillow covers left. A certified copy went in box one. The bedsheets went out on January 5 with a delivery challan quoting the invoice number, plus the original invoice. Her CA agreed the order counted as goods sent in lots, and she checked Karnataka’s e-way bill limit for each consignment.

Now she asks one question before confirming a bulk order: “Is everything ready to ship?” If a delay is likely to run past two weeks, she sends two draft orders, and each dispatch gets its own invoice.

For how to split the parcels in Shopify, see [splitting an order by vendor](/blog/split-shopify-order-by-vendor).

To record what was handed over each time, see [making a delivery note](/blog/shopify-delivery-note).

## FAQ

### Can I ship one order in two parts with a single GST invoice?

Yes, when the same GSTIN supplies both parts and the full invoice is issued before the first part leaves. Rule 55(5) then asks for a delivery challan with each later consignment.

### Which box does the original invoice go in?

Under Rule 55(5), the original goes with the last consignment. Earlier ones carry a certified copy.

### Does Shopify create a second invoice when I split a fulfillment?

No. The order stays as one order, and Shopify [doesn’t create a GST-compliant bill](https://help.shopify.com/en/manual/taxes/india-gst) for it either. GST Pro also makes one invoice per order.

### What if the second item goes out of stock after I’ve invoiced everything?

Refund the customer for that item and issue a credit note for its value and tax. See [credit notes for Shopify refunds](/blog/gst-pro-credit-notes-refunds).

### Can I send the second box with only a packing slip?

No. A packing slip isn’t a tax document. Use a delivery challan that refers to the invoice, plus the invoice copy.

**Related:** [GST Invoice Date: Order Date or Dispatch Date?](/blog/gst-invoice-date-order-or-dispatch) · [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify) · [Selling From Two States: Two GSTINs on One Store](/blog/multiple-gstin-shopify-store) · [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders)
