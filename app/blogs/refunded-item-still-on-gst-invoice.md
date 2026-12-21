---
title: "Refunded Item Still on the GST Invoice? Here’s Why"
description: "Is a refunded item still showing on your GST invoice? That’s normally right. See when a credit note does the job, when an edit changes the invoice, and what to send."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Refunds", "Credit Notes", "Invoices", "Shopify India"]
keywords: ["refunded item still showing on gst invoice", "partial refund gst invoice", "credit note for partial refund", "final invoice after refund"]
readingTime: "8 min read"
cover:
    url: "/blog/refunded-item-still-on-gst-invoice.webp"
    alt: "Poster reading “Refunded but still listed?” beside a checklist: invoice – 2 items; refund – 1 item; credit note – 1 item; keep – both"
---

A refunded item still showing on GST invoice copies is normally correct. The invoice records what you originally sold, and a separate credit note records what came back. The customer needs both documents, not a new invoice with the item missing.

There’s one common exception: an item you remove **before** the order ships and before the invoice goes out. Then you edit the order, and the invoice should show only what you send.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s refund help](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders) and CBIC circulars and rules on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

A design studio in Mysuru bought a kurta and a T-shirt from Ananya Rao’s Saanjh Cotton Co. in Bengaluru, on its GSTIN. The T-shirt was too small, so the studio sent it back and Ananya refunded it.

The studio’s accountant then asked for the “final invoice”. Ananya printed it again, and the T-shirt was still there, at full price. The accountant wouldn’t book a bill for ₹1,680 when the studio had paid ₹1,050 in the end. Was the invoice wrong?

## Why a refunded item is still showing on the GST invoice

The sale did happen. You sent two items and charged tax on both, so the invoice lists both. What changed came later, and GST has a document for that.

Section 34(1) of the CGST Act, quoted in [CBIC Circular 92/11/2019](https://cbic-gst.gov.in/pdf/circular-cgst-92.pdf), lets a supplier issue a credit note when:

- goods are returned by the buyer;
- goods or services turn out to be deficient; or
- the invoice’s taxable value or tax was more than it should have been.

For returned goods, [Circular 137/07/2020](https://cbic-gst.gov.in/pdf/Circular_Refund_137_7_2020.pdf) says the supplier is required to issue a credit note where a tax invoice had been issued, and declare it in the return for the month the note is issued.

The credit note points back to the invoice. Rule 53(1A) of the [CGST Rules (CBIC’s 2021 copy)](https://cbic-gst.gov.in/pdf/01062021-CGST-Rules-2017-Part-A-Rules.pdf) asks for the number and date of the original tax invoice on it. If you rewrote the invoice as well, the reduction would show up twice.

### Ananya’s order in numbers

These figures use a 5% rate for illustration.

| Document | Taxable value | GST | Total |
| --- | --- | --- | --- |
| Invoice: kurta and T-shirt | ₹1,600 | ₹80 | ₹1,680 |
| Credit note: T-shirt | −₹600 | −₹30 | −₹630 |
| What the sale comes to | ₹1,000 | ₹50 | ₹1,050 |

The accountant’s ₹1,050 is right. It’s the invoice **minus** the credit note, not a figure that should appear on a new invoice.

## What GST Pro does after a refund

[GST Pro](https://apps.shopify.com/gst-invoice-pro) follows the same logic. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

When you refund an order in Shopify, fully or partly, it [prepares a credit note](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) for the refunded amount. The sales invoice is kept. It isn’t deleted, voided or stamped.

To get the pair of documents:

1. In GST Pro, go to **Orders** and find the order.
2. Click **Print**.
3. Under **Templates**, tick both **Invoice** and **Refund / Credit Note**.
4. Check the preview, then print or save as PDF.

You can also open the **Credit Notes** tab, which lists every refunded, partially refunded and voided order. To email the note, use **Preview & send** and select the credit note. Emailing needs the Startup plan or above.

## Refund or edit? It depends on when it happens

This is where most mix-ups start. A **refund** leaves the original sale in place. An **edit** changes the order itself, and GST Pro’s invoice [always reflects the order as it is now](https://docs.gstproindia.com/docs/print-and-download-gst-invoices-8ca44619-71b4-40ff-ac88-cf6726f2364f).

| When the item drops out | What to do in Shopify | What the customer should have |
| --- | --- | --- |
| Before dispatch, invoice not sent | Edit the order and remove the item | An invoice for what you ship |
| Before dispatch, invoice already sent | Edit, then ask your CA how to correct the first invoice | Usually the first invoice and a credit note |
| After dispatch, item returned | Create a return, then refund | The original invoice and a credit note |
| After delivery, item kept, part refunded | Refund an amount | The original invoice, and a credit note if your CA agrees |
| Swapped for another item | Return with an exchange | See [GST on exchange orders](/blog/gst-exchange-orders-shopify) |
| Faulty item replaced free | Send a replacement, no refund | See [GST on free replacements](/blog/gst-free-replacement-defective-goods) |

Shopify helps you keep to this. You [can’t remove an item that’s already fulfilled](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations), so after dispatch a return and refund is the way.

### Removing an item before dispatch

1. Open the order and click **Edit**.
2. Click the **×** beside the item, then update the order.
3. If the customer has already paid, [refund the difference](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products). The edit doesn’t do it for you.
4. Print the invoice **and** any credit note, and read them together.

Step 4 matters. The edit has changed the invoice, and the refund can produce a credit note as well. Together they should equal what the customer finally paid. If the item seems to be taken off twice, ask your CA which document to issue before you send either. Our guide to [editing an order after the GST invoice](/blog/edit-shopify-order-after-gst-invoice) covers price increases and e-invoices too.

## When the refund isn’t tied to an item

Sometimes nothing comes back. You refund ₹200 because a print was slightly off, and the customer keeps the T-shirt.

Shopify lets you change the **Refund amount** in the refund’s summary, so money can go back without a full item. For GST, ask what the ₹200 is for:

- **The goods were deficient, or you overcharged.** Section 34(1) lists both as grounds for a credit note.
- **It was only goodwill.** A discount decided after the sale has its own conditions under section 15(3)(b). Circular 92 says that when they aren’t met, you can still issue a commercial credit note, but it doesn’t reduce the value you pay GST on. Ask your CA which one yours is.

GST Pro’s docs say a partial refund gives a credit note for the refunded amount. They don’t say how an amount with no item is laid out, so open the credit note and check it before it goes out. For B2B buyers, have your CA look at the first one.

**Restocking is separate.** The **Restock items** box decides whether the item goes back into your inventory. It isn’t what creates the credit note.

## The customer wants a “final invoice”

Usually they want proof of the net amount. Send the invoice and credit note in one email, with a line like this:

> Attached are tax invoice [number] for ₹1,680 and credit note [number] for ₹630, for the returned T-shirt. The net amount is ₹1,050. Please record both.

A business buyer needs the credit note as well, because it affects the input tax credit they claimed. Don’t send an altered invoice under the old number. You’d have two versions of one invoice, and only one can match your return.

If the buyer needs to see the refund on the invoice itself, GST Pro’s template settings have **total refunded** and **total outstanding** lines under **Order Totals → [Totals Order](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa)**. They help the reader but don’t replace the credit note.

## If the sale and refund are in different months

The invoice stays in the month of the sale. The credit note goes in the month of the refund. A kurta sold on November 28 and refunded on December 4 is in November’s report as a sale and December’s as a credit note. More in [when the credit note counts](/blog/credit-note-month-cancelled-orders-gst).

If the order has an e-invoice, printing a credit note isn’t enough, because it has to be registered too. See [credit notes in GST Pro](/blog/gst-pro-credit-notes-refunds).

## How Ananya handles it now

Nothing was wrong with the invoice. She ticked **Refund / Credit Note** along with **Invoice**, and sent the studio’s accountant one PDF with both and the net amount in the email. That closed it.

She also changed two habits. When a customer drops an item before dispatch, her team edits the order first and sends the invoice afterwards. And for every business return, the credit note now goes out on the day of the refund, before anyone has to ask.

## FAQ

### Should the GST invoice change after a partial refund?

No. The original invoice stays as it was. The credit note shows the refunded value and tax.

### Why is there no credit note for my order?

Check the payment status in Shopify. GST Pro makes one when it’s **Refunded**, **Partially refunded** or **Voided**. Cancelling a paid order without refunding it isn’t enough.

### Can I delete the refunded item from the invoice?

Not from an invoice you’ve issued for goods you’ve sent. If the order hasn’t shipped and no invoice has gone out, edit the order in Shopify instead.

### Does the customer need the invoice and the credit note?

Yes, especially a business buyer. Together they show the sale, the return and the net amount.

### Does refunding only the shipping need a credit note?

It lowers what the customer paid, and GST Pro prepares a credit note for any partly refunded order. Check the note, and ask your CA if you’re unsure how the shipping should be treated.

**Related:** [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [Edited a Shopify Order After the GST Invoice?](/blog/edit-shopify-order-after-gst-invoice) · [GST on Exchange Orders: Invoice and Credit Note](/blog/gst-exchange-orders-shopify) · [Refunded Next Month: When Does the Credit Note Count?](/blog/credit-note-month-cancelled-orders-gst)
