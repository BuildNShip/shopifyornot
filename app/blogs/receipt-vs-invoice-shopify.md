---
title: "Receipt vs Invoice on Shopify: Which to Send"
description: "Receipt vs invoice on Shopify: what each one proves, what Shopify sends by itself, and when a buyer needs a tax invoice, an estimate or proof of payment."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Receipts", "Order Documents"]
keywords: ["receipt vs invoice", "shopify receipt", "shopify proof of payment", "shopify invoice or receipt"]
readingTime: "7 min read"
cover:
    url: "/blog/receipt-vs-invoice-shopify.webp"
    alt: "Poster reading “Receipt vs invoice” beside a checklist: invoice – what's owed; receipt – what was paid; estimate – before the order; packing slip – what's inside"
---

Receipt vs invoice comes down to this: an invoice lists what was sold and what it costs, and a receipt shows that the money was paid. Most retail customers are happy with Shopify’s order confirmation, while business buyers usually need an invoice, and sometimes proof of payment as well.

The words get mixed up because one online order is often billed and paid in the same minute. Here’s what Shopify sends by itself, which document fits which request, and what to add.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and CBIC’s GST pages on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A yoga studio ordered forty candles from Nisha and paid by bank transfer. She sent the invoice. The studio’s bookkeeper replied asking for a receipt, so Nisha sent the same invoice again.

It came back a second time. The bookkeeper already had the bill. What they needed was something showing the bill had been paid, with the date and the payment reference.

## Receipt vs invoice: the difference

| Document | The question it answers | When it’s sent |
| --- | --- | --- |
| **Estimate or quote** | What would this cost? | Before the buyer agrees |
| **Invoice** | What was sold, and how much is owed or charged? | When you bill or ship |
| **Receipt** | Was it paid, how much, when and how? | After the payment |
| **Packing slip** | What’s in this box? | With the parcel |
| **Refund document** | What was given back? | After a refund |

An invoice can exist for weeks without being paid, for example when a wholesale buyer has 30-day terms. A receipt can’t: without a payment, there’s nothing to confirm.

## What Shopify sends by itself

**Online orders.** Shopify sends an [order confirmation](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) when a customer places an order, then a shipping confirmation when you fulfil it. If you refund, it sends a refund notification. An order confirmation tells the customer you have their order. It isn’t designed as a tax invoice.

**In-person sales.** With Shopify POS, you can [print, email or text a receipt](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/receipt-management/managing-receipts) at the end of a sale. You can also print a gift receipt, which is proof of purchase without the amount.

**Draft orders.** The **Send invoice** button on a draft order is easy to misread. By default, [that email contains a checkout link](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) so the customer can pay. Think of it as a payment request.

**Printed documents.** You can [print invoices, packing slips and pick lists](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders) from Shopify admin without an app, using templates under **Settings → Shipping and delivery**. Draft orders have to become regular orders before you can print them.

## Which one should you send?

- **A retail customer wants something for their records.** Send an invoice for the paid order. Shopify’s order confirmation may already be enough.
- **A business buyer wants to claim tax or book the expense.** Send a tax invoice with their business details on it.
- **An accounts team says “please send a receipt”.** Ask what it must show. They usually want the amount, the date and how it was paid.
- **The buyer hasn’t agreed yet.** Send an estimate, not an invoice. See [sending quotes from draft orders](/blog/pixi-draft-order-estimates).
- **The parcel is a gift.** Send a gift form or a packing slip, so the recipient doesn’t see prices.
- **An employer or insurer is paying the customer back.** Ask which document they accept before you send one. Some want both.

## If you sell in India: a receipt doesn’t replace a tax invoice

GST law treats the two as separate documents.

A registered seller of taxable goods must issue a **tax invoice** before or at the time the goods are sent, under [section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html). [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what it must contain, starting with your name, address and GSTIN, a serial number and the date.

The same section covers a **receipt voucher or any other document** for an advance payment. [Rule 50](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule50_v1.00.html) sets out its contents, including the amount of advance taken.

So a payment receipt doesn’t let you skip the tax invoice. Our [GST invoice format guide](/blog/gst-invoice-format) covers each field. Other countries have their own rules, so check with your accountant if you sell elsewhere.

## How to show proof of payment on Shopify

Pixi doesn’t have a payment receipt design. Its [Final Order templates](https://pixi.rldocs.com/docs/create-a-template-29f63531-660e-4a15-a608-cebc4092326f) cover invoices, refunds, packing slips, return forms and gift forms, and its Draft Order templates cover estimates. You still have a few honest ways to show that an order was paid.

### Option 1: point to the payment itself

For a bank transfer, reply with the amount, the date you received it, the bank’s reference and the order number. For a card or UPI payment, the buyer also has their own bank or payment app record. Attach the invoice so the two can be matched.

### Option 2: make a separate paid document

You can create a second template in Pixi and change its wording:

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, pick a simple invoice design and click **Proceed with Selected**.
3. Click **Customize** and change the text in the **Customize template** panel. Which text you can edit depends on the design.
4. Preview it on a paid order before you send it to anyone.

This is a workaround, not a real receipt type. Changing the title to “Receipt” doesn’t add the payment date, method or reference. Pixi’s [code editor](https://pixi.rldocs.com/docs/welcome-to-pixi-ea83d6f6-401e-440c-91d7-a67a4efeac44) can pull any order data Shopify exposes, but printing a template with code changes needs the **Plus** plan.

Two cautions if you try it:

- **Never send it for an unpaid order.** Cash on delivery and payment-terms orders aren’t paid when they’re placed. Send it by hand, or from an **Order paid** workflow in Shopify Flow.
- **Leave your tax invoice alone.** Make a new template instead of renaming the one you use for tax.

### Option 3: use your accounting software

If buyers ask for formal receipts every week, make them where you record payments. That’s where the date and bank reference already are.

## How Nisha handles it now

Nisha replied to the studio’s bookkeeper with the transfer amount, the date and the bank reference, and attached the invoice. That closed the request.

She also changed her first question. When a buyer asks for “the receipt”, she asks: “Do you need the bill, or proof that it was paid?” Most want the invoice. For the few who want proof of payment, she has a saved reply with gaps for the amount, date and reference.

Need the invoice to carry its own number? See [Shopify invoice number vs order number](/blog/shopify-invoice-number-vs-order-number).

Selling in India without a GSTIN? See [invoices without a GST number](/blog/invoice-without-gst-udyam-number).

## FAQ

### Is a Shopify order confirmation a receipt?

It confirms the order, and many retail customers keep it as their record. It isn’t designed as a tax invoice. For orders that are paid later, such as cash on delivery, it doesn’t prove payment either.

### Can I use an invoice as proof of payment?

Not by itself. An invoice shows what was charged. Unless it also shows the payment, send the payment date and reference with it.

### Does Shopify send invoices automatically?

Shopify sends order confirmations automatically. You can print invoices from your admin, and an app such as Pixi can [email a PDF invoice](/blog/pixi-email-invoices-automatically) for each order.

### Does Pixi make payment receipts?

There’s no payment receipt template. Pixi has invoice, refund, packing slip, return form, gift form and estimate designs. You can reword a copy of an invoice for paid orders, but check that it shows what your buyer needs.

### Is a packing slip the same as an invoice?

No. A packing slip lists what’s in the parcel. Don’t use it as a bill or as proof of payment.

**Related:** [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates) · [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Download Invoice Button Not Working on Shopify?](/blog/pixi-download-invoice-button-not-working)
