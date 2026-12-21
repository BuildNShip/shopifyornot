---
title: "Partial COD Order Cancelled: GST on the Advance You Keep"
description: "Partial COD cancelled: GST usually applies to the advance you keep, at the product’s rate. See the credit note maths, Shopify steps and CA questions."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Partial COD", "Credit Notes", "Returns and RTO", "Shopify India"]
keywords: ["partial cod cancelled gst", "gst on forfeited advance", "gst on advance not refunded", "partial cod rto credit note"]
readingTime: "7 min read"
cover:
    url: "/blog/partial-cod-cancelled-gst-on-advance.webp"
    alt: "Poster reading “Advance kept GST due?” beside a checklist: advance – paid; parcel – refused; order – cancelled; GST – check the advance"
---

If a partial COD order is cancelled and you keep the advance under your terms, treat it as taxable: on CBIC’s reasoning, GST is due on the amount you keep, at the rate of the product. The rest of the invoice still has to be reversed, and that step is easy to miss, because no refund goes out to trigger it.

So a partial COD cancelled GST entry has two parts: the small amount that stays taxed, and the large amount that shouldn’t.

**Rules checked against [CBIC Circular 178/10/2022-GST](https://www.gstcouncil.gov.in/sites/default/files/2024-06/cir-178-08-2022-cgst.pdf), [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), [Shopify’s cancellation help](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru. A customer in Mysuru ordered a bed linen set for ₹2,100, paid a ₹200 advance online and chose to pay the other ₹1,900 on delivery. The courier tried twice, the customer refused the parcel, and it came back.

Her policy says the advance isn’t refunded when a parcel is refused, so she kept the ₹200 and cancelled the order. At month end the sale was still in her GST report at ₹2,100. She’d received ₹200. Was she about to pay GST on ₹2,100?

## Partial COD cancelled: is GST due on the advance you keep?

[Circular 178](https://www.gstcouncil.gov.in/sites/default/files/2024-06/cir-178-08-2022-cgst.pdf) covers cancellation charges and amounts a seller forfeits. Paragraph 11.3 says that when a seller allows cancellation for a fee, or keeps part of the payment, that amount should be assessed as the **principal supply**. So it follows the rate of what was being sold: if the bed linen is taxed at 5%, the ₹200 is too.

Two limits to know:

- **The examples are services.** The circular talks about hotels, tours and tickets. Using it for a refused parcel is our reading, so get your CA’s agreement.
- **There’s an exception.** Money forfeited purely as compensation, such as earnest money on a failed property sale, isn’t taxable. A non-refundable advance written into your store’s terms looks more like the first kind.

Our guide to [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees) covers the circular in full. The advance itself didn’t need GST on the day it arrived, because tax on goods follows the invoice: see [GST on pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify).

## The credit note maths

The invoice went out with the parcel, so ₹2,100 is on record as a sale. A credit note under section 34 brings it down. Assume a 5% rate, for illustration only:

| | Taxable value | GST at 5% | Total |
| --- | --- | --- | --- |
| Original invoice | ₹2,000.00 | ₹100.00 | ₹2,100 |
| Credit note, for what was never collected | ₹1,809.52 | ₹90.48 | ₹1,900 |
| **Advance kept** | **₹190.48** | **₹9.52** | **₹200** |

The ₹200 already includes its GST: ₹200 × 5 ÷ 105 = ₹9.52.

There are two ways to record it:

1. **A credit note for ₹1,900.** The ₹200 stays on the original invoice.
2. **A credit note for the full ₹2,100, and a new invoice for ₹200.**

Both leave ₹9.52 of tax. Ask your CA which one they want, and use it every time.

### What if you also charge for delivery?

If delivery was on the same invoice, the part you give up goes in the credit note and the part you keep stays taxed. What the courier charges you for the return trip is your own cost, not part of the customer’s invoice.

### What if you refund the advance after all?

Then nothing is kept and the whole invoice is reversed. Refund the ₹200 in Shopify, and check that the credit note covers the full ₹2,100, not only the ₹200 that moved.

## What Shopify shows after you cancel

When you cancel a paid order, Shopify asks how to handle the money. If you’re keeping the advance, the option is **Later**, which cancels the order without sending a refund. Shopify’s guide gives these payment statuses:

| What happened to the money | Payment status |
| --- | --- |
| No payment was captured | **Voided** |
| Everything paid was refunded | **Refunded** |
| Part of it was refunded later | **Partially refunded** |

A kept advance fits none of these rows. Money was captured, and none went back. Open the order after cancelling and read the status.

If the parcel shipped, Shopify points you to a return to get the items back into stock. A partly fulfilled order can’t be cancelled at all until you cancel the fulfillment.

## Why there may be no credit note

[GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app we build, prepares a credit note when the payment status is **Refunded**, **Partially refunded** or **Voided**. Its [credit note page](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) says a paid order cancelled without a refund has no credit note until money is refunded.

For a kept advance, that means:

- **The invoice stands at ₹2,100** in the month of the order.
- **There’s no credit note** in the **Orders → Credit Notes** tab.
- **The report shows ₹1,900 too much**, with the GST on it.

This is different from a plain COD order, where nothing was paid. That one becomes **Voided** and gets a full credit note. See [cancelled COD orders still in your GST report](/blog/gst-pro-cancelled-cod-orders-report).

### What to do about it

1. **List these orders before you file.** In Shopify, filter for cancelled orders in the month and look for any with an advance paid and nothing refunded.
2. **Give your CA the list** with the invoice number, invoice total, amount kept and the date the parcel came back.
3. **Agree who records the reversal.** The adjustment for the ₹1,900 has to be made in your books and return, since the app’s report won’t show it.
4. **Test the return route on one order.** GST Pro’s page says items returned without money going back can appear on the credit note when **Show returned line items on invoice** is on, under **Settings → Taxes**. Print the result before you rely on it. The setting also changes past exchange orders.

**Watch the date.** A credit note belongs in the return for the month you issue it, and no later than November 30 after the financial year of the sale, or your annual return date if that’s earlier.

## Are you allowed to keep it?

GST is only half the question. [Rule 4(8) of the Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf) says an e-commerce entity can’t impose cancellation charges on a consumer who cancels after confirming the purchase, unless it bears similar charges when it cancels the order itself. Rule 7 asks sellers who hold their own stock to show return and refund terms, and the cost of return shipping, clearly.

So show the advance and what happens to it before payment, not after a refusal. Ask an adviser whether your terms meet the rule. And if the goods were defective or not as described, rule 7(4) says you can’t refuse a refund.

## Questions for your CA

- Do you accept that the advance we keep is taxed at the product’s rate?
- Credit note for the balance, or a full credit note plus a new invoice?
- Is a refused parcel “returned by the recipient” for section 34? The section doesn’t mention RTO. See [GST on lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments).
- If we cancel before dispatch, which document should show the amount kept?

## How Ananya handles it now

Her CA chose the first method. The ₹2,100 invoice stays, and a ₹1,900 credit note entry goes in the books in the month the parcel comes back. Ananya pays GST of ₹9.52 on that order, not ₹100.

Her team tags every refused partial COD order the day it returns and sends the list with the monthly report. Her checkout now says, next to the advance, that it isn’t refunded if a delivered parcel is refused. If Saanjh cancels an order itself, the full advance goes back.

## FAQ

### Is GST applicable on a forfeited advance?

On the reasoning in Circular 178, yes, when you keep it under agreed cancellation terms and the product is taxable. It takes the product’s rate, and the GST is inside the amount you kept.

### Do I pay GST on the full order value if the customer refused it?

Not once the invoice is reversed. Until a credit note or adjustment is recorded, the full sale stays in your figures.

### Why is there no credit note for my cancelled partial COD order?

GST Pro makes one when Shopify shows the payment as refunded, partially refunded or voided. If you kept the advance, no refund happened, so there’s nothing to trigger it.

**Related:** [GST on Cancellation and Restocking Fees](/blog/gst-on-cancellation-restocking-fees) · [Partial COD Adding GST to the Advance? Why and How to Fix](/blog/partial-cod-gst-added-to-advance) · [GST on Lost, Damaged and RTO Shopify Shipments](/blog/gst-lost-damaged-rto-shipments) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report)
