---
title: "GST Invoice Date: Order Date or Dispatch Date?"
description: "Should a Shopify GST invoice carry the order date or the dispatch date? What CGST Section 31 and time of supply say, with month-end, prepaid and COD orders."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Invoices", "Time of Supply", "GST Pro"]
keywords: ["gst invoice date", "invoice date vs dispatch date", "time of supply goods", "prepaid order invoice date"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-date-order-or-dispatch.webp"
    alt: "Poster-style cover: “Order date or dispatch date?” beside an order placed on Dec 28 and shipped on Jan 2, asking which date the invoice and GST return use"
---

A customer ordered a bedsheet set from Ananya’s store at 11 pm on November 30 and paid online. The parcel left her godown on December 2. Her bookkeeper asked a simple question: should the GST invoice say November 30 or December 2? The answer decides which month the sale goes into, and GST law gives a clear outer limit: the invoice can’t come after the goods leave.

**Rules checked against CBIC and GST portal sources on December 11, 2026, plus the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s order export guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Most orders ship within a day or two, so the date rarely matters. At month-end it does. Orders placed on the last two days of November shipped in December, and her November sales figure depended on which date the invoices carried.

She also had cash on delivery orders paid a week after dispatch, and a prepaid order cancelled before it shipped. She wanted one rule for all of them.

## What the law says about the invoice date

[Section 31(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) sets the time for a tax invoice on goods. A registered supplier issues it “before or at the time of” removal of the goods for supply, where the supply involves movement of goods. Where there’s no movement, it’s before or at the time of delivery or making the goods available to the buyer.

“Removal” is defined in [Section 2(96)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html). For goods, it means the supplier (or someone on its behalf) despatching them for delivery, or the buyer (or someone on its behalf) collecting them. For a Shopify order, that’s the moment the parcel is handed to the courier, or picked up from your store.

So the dispatch date is the **latest** an invoice can be issued. Issuing it earlier, for example when the order is placed, is allowed. Issuing it after the parcel has gone is not.

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists the “date of its issue” among the details every tax invoice must carry. The date on the invoice is the date it was issued, not a date you pick for convenience.

## Which month does the sale fall in?

That’s the time of supply. [Section 12(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html) makes it the earlier of:

- the date the invoice is issued, or the last date by which Section 31 requires it; or
- the date the supplier receives payment.

For goods, the payment limb is switched off for most sellers. [Notification 66/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf) says registered persons who haven’t opted for the composition levy pay tax on outward supplies of goods at the time in clause (a) only: the invoice date, or the last date the invoice was due. Our guide to [GST on pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify) covers that notification in more detail.

For a regular taxpayer like Ananya, then, the invoice date decides the month. When payment arrives doesn’t change it.

## How it plays out on her orders

**The month-end order.** Ordered and paid on November 30, dispatched December 2.

| If the invoice is issued on | Time of supply | Return |
| --- | --- | --- |
| November 30, when the order is placed | November 30 | November GSTR-1 |
| December 2, when the parcel leaves | December 2 | December GSTR-1 |
| December 4, after delivery | Too late: Section 31(1) needed it by December 2 | |

Both of the first two are valid. Dating an invoice December 2 when it was issued on November 30, or the reverse, is not. Pick one practice and apply it to every order.

**The prepaid order.** The customer paid at checkout, before anything shipped. Under Notification 66/2017, that early payment doesn’t create a tax liability for goods. The invoice date still decides the month.

**The COD order.** Dispatched December 3, cash collected by the courier and remitted to Ananya on December 10. The invoice is issued by December 3, at dispatch at the latest, and that’s the time of supply. The payment a week later doesn’t move the sale to another date.

**The order cancelled before dispatch.** If Ananya invoices at order placement, an order cancelled the next day already has a tax invoice and a reported sale, so it needs a credit note (see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify)). If she invoices at dispatch, a cancellation before dispatch never had an invoice. That’s the practical trade-off between the two approaches.

## Order date vs dispatch date in Shopify

Shopify keeps both dates. Its [order export guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) lists, among the export columns:

- **Created at:** when the order was completed by the customer.
- **Paid at:** when the payment was captured.
- **Fulfilled at:** when the fulfillment was completed.

When you mark items as fulfilled, Shopify’s [fulfilment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) changes the order’s status to **Fulfilled**. If an order ships in parts, each fulfillment is fulfilled separately, so one order can have more than one fulfilled date.

So Ananya can export the last few days of the month and compare **Created at** with **Fulfilled at**. Any order created in one month and fulfilled in the next is one where the invoice date matters.

## What date does GST Pro use?

[GST Pro](https://apps.shopify.com/gst-invoice-pro) builds its invoices from the Shopify order: its [Liquid template reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb) lists the Shopify order as the object every template uses. The docs’ [UPI QR code example](https://docs.gstproindia.com/docs/upi-qr-codes-in-gst-invoices-3a68e93e-b3dc-4cd0-9c2b-5db4ac7bd3ed) fills its invoice date field from the order’s created date, and the [invoice numbering guide](https://docs.gstproindia.com/docs/custom-invoice-number-set-up-per-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac) says numbers count forward from the first order in April, in order sequence.

To date invoices by dispatch in GST Pro 2.0, go to **Templates** → **Customize** and turn on **Show Invoice Date**. That field prints the order’s fulfilment date, so it stays blank until the order is fulfilled. GST Pro’s reports still use the order’s created date, so tell your CA which date your invoices carry. Test it on one order first: place it, fulfil it a day later, and check the printed date.

**Order entered in Shopify after the sale?** If you add an order days after it happened, or change its date in Shopify later, GST Pro still uses the date the order was created in Shopify. For a single print, you can click the date in the preview on GST Pro’s print page and type the right one. That edit is for that print only: it isn’t saved, and reports and the Tally export keep the created date. So note those orders for your CA. The legal side is in [whether you can backdate a GST invoice](/blog/backdate-gst-invoice-shopify).

## How Ananya handles it on Shopify

- **One rule for the team:** she invoices when the order is placed, so the invoice always exists before the parcel leaves and Section 31(1) is never missed.
- **Month-end check:** on the last working day she exports orders and compares **Created at** with **Fulfilled at**, so her CA knows which invoices fall in this month but ship next month.
- **Cancellations:** an order cancelled after its invoice gets a credit note, never a deleted invoice. In GST Pro, cancelling alone doesn’t create one: the credit note appears once she refunds or voids the order in Shopify. Our [GST Pro credit notes guide](/blog/gst-pro-credit-notes-refunds) shows how.
- **COD:** she doesn’t wait for the courier’s remittance; the invoice already exists.
- **Test order:** she turned on **Show Invoice Date**, fulfilled a test order a day after placing it, and checked the printed date before relying on it.

If you’d rather invoice at dispatch, that works too, as long as every invoice is issued on or before the day the parcel leaves.

If an order leaves in more than one box, see [one GST invoice or two for a partial shipment](/blog/partial-shipment-gst-invoice).

For orders around the year end, see [March 31 orders and the GST year](/blog/march-31-april-1-orders-gst-year).

For orders that haven’t been paid, see [GST invoices for unpaid orders](/blog/gst-invoice-unpaid-pending-orders).

Missed one last month? See [whether you can backdate a GST invoice](/blog/backdate-gst-invoice-shopify).

## FAQ

### Should the GST invoice date be the order date or the dispatch date?

Either can work. Section 31(1) requires the invoice before or at the time the goods are removed for supply, so the dispatch date is the latest it can be. An invoice issued when the order is placed is also valid.

### Customer paid in advance, so is GST due on the payment date?

For goods, no, for regular taxpayers. Notification 66/2017 makes the invoice date (or the last date it was due) the time of supply, not the payment date.

### Order placed on the 30th, shipped on the 2nd. Which month’s return?

The month of the invoice. Invoiced on the 30th, it goes in that month’s GSTR-1; invoiced at dispatch on the 2nd, it goes in the next month’s.

### For COD, should I invoice when the cash comes in?

No. The invoice is due at dispatch at the latest, and the time of supply follows the invoice, not the later payment.

### Can I backdate an invoice to the order date?

The invoice carries the date it was actually issued, under Rule 46. If you want order-date invoices, issue them when the order is placed.
