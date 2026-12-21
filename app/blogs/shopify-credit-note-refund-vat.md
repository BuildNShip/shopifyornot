---
title: "Shopify Credit Note for a Refund: UK and EU Stores"
description: "Need a Shopify credit note after a refund? See when UK and EU business buyers need one, what it must show, and how to make it in Shopify, Pixi or your accounts."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Credit Notes", "VAT", "Refunds", "UK and EU"]
keywords: ["shopify credit note", "shopify credit note for refund", "vat credit note uk", "shopify refund invoice eu"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-credit-note-refund-vat.webp"
    alt: "Poster reading “Refund? credit note” beside a checklist: invoice – keep it; credit note – refer to it; VAT – show it; rules – by country"
---

If you refund a VAT-registered business that you sent a VAT invoice, you’ll usually need to send a credit note too. A Shopify refund doesn’t come with one: it moves the money and can email the buyer, but Shopify’s refund guide doesn’t mention credit notes. You make the Shopify credit note yourself, as an order document or in your accounting software.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center, shopify.dev, HMRC’s VAT Notice 700 and the EU VAT Directive on December 21, 2026.** We haven’t run the code below on a live store, so test it on one order first. This is general information, not tax advice.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha now keeps some candles in a UK warehouse and is VAT-registered there. A gift shop bought four at £20 each plus VAT and paid £96. One arrived cracked, so she refunded £24 in Shopify.

The shop’s bookkeeper wrote back: “We’ve got the £24. Where’s the credit note?” Their books still showed £16 of VAT on that invoice, and £4 of it had just been paid back.

## Does a refund need a credit note?

### In the UK

HMRC’s [VAT Notice 700, section 18.2](https://www.gov.uk/guidance/vat-guide-notice-700) says that when you allow a credit to a customer, you should both adjust the original VAT charge, and you should issue a credit note and keep a copy.

There’s one exception. If the customer can reclaim all the VAT on your supply, you can leave the original VAT charge as it is, provided you both agree. If you still send a credit note, HMRC says it should state “This is not a credit note for VAT”.

**The deadline is short.** To be valid for VAT, HMRC says a credit note must be issued within 14 days of the refund payment being made to the customer.

### In the EU

The [VAT Directive](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101) sets the frame, and each country fills in the detail:

- **Article 90:** when the price is reduced after the supply, the taxable amount is reduced too, under conditions each member state decides.
- **Article 219:** a document that amends the first invoice, and refers to it “specifically and unambiguously”, is treated as an invoice.

So a credit note has to name the invoice it corrects. As it’s treated as an invoice, ask your accountant how your country applies the invoice details in Article 226, which include a date and a sequential number.

### What about ordinary shoppers?

HMRC’s notice says you [don’t need to give VAT invoices](/blog/vat-invoice-shopify-pixi) to customers who aren’t VAT registered. Your own VAT records still have to show the refund. Ask your accountant what they want to see for retail refunds.

## What a credit note must show

This is HMRC’s list for a valid credit note, with where to find each part on a Shopify order:

| HMRC asks for | Where it comes from |
| --- | --- |
| Identifying number and date of issue | You choose the number (see below) |
| Your name, address and VAT number | Fixed text in your template |
| Customer’s name and address | The order |
| Description of the goods | The refunded items |
| Quantity and amount for each one | The refunded items |
| Total credited, excluding VAT | The refund |
| Rate and amount of VAT credited, in sterling | The refund and the order’s tax lines |
| Number and date of the original VAT invoice | Your invoice |

Use the VAT rate from the original sale, not today’s rate, if the two differ.

For Nisha’s cracked candle, that’s 1 candle, £20.00 excluding VAT, 20% VAT of £4.00, total credit £24.00.

## What Shopify gives you by itself

- **The refund email.** Shopify emails the customer by default when you [refund an order](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), unless you turn that off for the refund. Don’t treat that email as a credit note.
- **VAT invoices for some orders.** Shopify can [create VAT invoices](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-invoices) when orders ship to the EU or UK. That page doesn’t mention credit notes.
- **Your own order documents.** In **Settings → Shipping and delivery**, under **Documents**, you can click **Create document** and choose **Blank template**. You write the [HTML and Liquid](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) yourself. The [variable list](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) includes the order’s refunds, with an ID, date, amount and refunded items.

For one or two business refunds a year, that may be all you need.

## Make a Shopify credit note in Pixi

Pixi has refund designs among its **Final Order** templates. Start from one and add what’s missing.

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, then search for a refund design and check it in **Preview**.
3. Click **Proceed with Selected**.
4. Click **Customize** and compare the preview with the table above. Use an order that has a refund.
5. Fill the gaps, either with **Modify with AI** or in the **Code editor**.
6. Save, then print one real refund and check every figure by hand.

A prompt for step 5 could be:

> Change the title to “Credit note”. Show the refund date, the original invoice number and date, and for each refunded item the quantity, amount excluding VAT, VAT rate and VAT amount. Show total credit excluding VAT, total VAT credited and total credit.

Pixi AI and printing a template with code changes both need the **Plus** plan.

### The refund fields to use

If you or a developer edit the query, these come from Shopify’s [Refund](https://shopify.dev/docs/api/admin-graphql/latest/objects/Refund) and [RefundLineItem](https://shopify.dev/docs/api/admin-graphql/latest/objects/RefundLineItem) objects:

```graphql
refunds {
  id
  createdAt
  totalRefundedSet { presentmentMoney { amount currencyCode } }
  refundLineItems(first: 50) {
    nodes {
      quantity
      lineItem { title }
      subtotalSet { presentmentMoney { amount } }
      totalTaxSet { presentmentMoney { amount } }
    }
  }
}
```

Then loop over them in the **Liquid** tab:

```liquid
{% for refund in order.refunds %}
  <h3>Credit note {{ order.name }}-R{{ forloop.index }}</h3>
  <p>Refund date: {{ refund.createdAt | date: "%d %B %Y" }}</p>
  {% for item in refund.refundLineItems.nodes %}
    <p>{{ item.quantity }} × {{ item.lineItem.title }}:
      {{ item.subtotalSet.presentmentMoney.amount }},
      VAT {{ item.totalTaxSet.presentmentMoney.amount }}</p>
  {% endfor %}
{% endfor %}
```

Check four things before you trust it:

- **Prices that include VAT.** Shopify’s reference doesn’t say whether the refund subtotal includes the tax when your prices do. Compare it with a refund you’ve worked out by hand.
- **Refunds with no items.** If you refund an amount without choosing a product, the item list can be empty. Shipping refunds sit in `refundShippingLines`.
- **Several refunds on one order.** The loop prints them all. Print only the one you’re crediting.
- **Pending refunds.** Shopify says a refund record doesn’t prove the money has gone back. Check the payment’s status on the order.

## The credit note number

**Pixi has no separate number series for credit notes.** It prints the Shopify order number. The sample above adds “-R1” or “-R2” to it, giving a reference such as #1052-R1. That identifies the refund, but it isn’t a running sequence of its own.

Ask your accountant whether that’s enough. If you need a series such as CN-001, CN-002:

- **Let your accounting software issue the credit note.** It’s the better choice if you refund businesses often, and it keeps the VAT return in step.
- **Type the number in by hand** for a rare one, and keep a list so none repeats.

Send the customer one official credit note, not one from each tool. If your buyers need structured e-invoices, ask whether the credit note must be structured as well: see [Peppol for Shopify](/blog/peppol-e-invoicing-shopify).

Selling in India? GST credit notes have their own rules. [GST Pro](https://apps.shopify.com/gst-invoice-pro), which we also build, [prepares them from Shopify refunds](/blog/gst-pro-credit-notes-refunds).

## How Nisha handles it now

Nisha sent the gift shop a credit note for £20.00 plus £4.00 VAT, naming the original invoice and its date. She did it the same week, inside the 14 days.

Her accountant wanted a proper CN series, so business refunds now get their credit note from the accounting software. She keeps the Pixi refund document for shoppers who want something in writing. Before refunding a business, she writes the original invoice number in the refund note.

## FAQ

### Does Shopify create credit notes automatically?

We found no mention of one in Shopify’s refund or VAT invoice guides. Shopify can email the customer about the refund. Make the credit note with an order document template, an app or your accounting software.

### Can I just send a new invoice for the lower amount?

Not on its own. HMRC’s route for a reduction is a credit note that refers to the original invoice. Ask your accountant about the rule in your country.

### How long do I have to send a UK credit note?

HMRC says it must be issued within 14 days of the refund payment being made to the customer.

### Do I need a credit note for a partial refund?

The same rules apply to part of an invoice. Credit only what you refunded, with the quantity, amount and VAT for that part.

### Can Pixi number my credit notes CN-001, CN-002?

No. Pixi prints the Shopify order number and has no separate credit note series. Use accounting software if you need one.

**Related:** [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [Shopify Invoice Number vs Order Number: Can They Differ?](/blog/shopify-invoice-number-vs-order-number) · [Peppol E-Invoicing for Shopify B2B Orders in Europe](/blog/peppol-e-invoicing-shopify) · [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds)
