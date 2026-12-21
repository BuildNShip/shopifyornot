---
title: "Send Quotes from Shopify Draft Orders with Pixi"
description: "Part 10 of our Pixi series: create a Draft Order estimate template, then email quotes to wholesale buyers with an automation, quick send or Shopify Flow."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Draft Orders", "Estimates", "Wholesale", "Tutorial"]
keywords: ["Pixi Order Printer draft order estimate", "Shopify draft order quote PDF", "Shopify estimate template", "send quote from Shopify draft order"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-draft-order-estimates.webp"
    alt: "Poster-style cover: 'Quote first, order later' in navy beside a Shopify Flow workflow that sends a Pixi document."
---

Wholesale buyers rarely order straight away. They want a quote first: the items, the quantities, the total, on a document they can show their own team. Shopify’s draft orders hold that information, and Pixi Order Printer, the app we build, turns a draft order into a branded estimate you can print or email.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 11, 2026.** This is part 10 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

With pick slips printing themselves at the packing station, Nisha had time to grow wholesale. Two new boutiques were interested, and both asked the same thing: “Can you send us a quote for forty candles in three scents before we commit?”

She was building the quote in a spreadsheet, exporting a PDF, and then rebuilding the same lines as a draft order in Shopify once the boutique said yes. Twice the work, and the prices on the two didn’t always match.

She decided the draft order would be the quote. She’d build it once in Shopify, send a Pixi estimate from it, and convert it when the boutique agreed.

## Why it matters

A quote that comes from the same draft order you’ll later turn into the real order can’t drift from it. The buyer sees exactly what they’ll be invoiced, and you aren’t keeping two versions in sync.

A proper estimate also looks like the rest of your paperwork, which matters to a buyer deciding whether to trust a small supplier.

## When to use it

- **Wholesale or B2B buyers** who need a quote before ordering.
- **Custom or bulk orders** priced per request.
- **The order is already placed?** Use an invoice from a Final Order template: see [part 2](/blog/pixi-create-invoice-template).
- **You want quotes sent automatically on a rule?** Combine this with [Shopify Flow](/blog/pixi-shopify-flow-send-document).

## Plan requirements

Draft Order templates have the estimate designs. Printing draft orders needs the **Plus** plan, and draft order templates need Plus in email automations, quick send and Shopify Flow.

## Step 1: Create an estimate template

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Draft Order**. Draft Order has estimate designs.
3. Pick a design. Use **Preview** to see it, or search by name or category.
4. Click **Proceed with Selected**.

Your new template opens, ready to customise in the **Customize template** panel, the same way you set up your invoice in [part 2](/blog/pixi-create-invoice-template).

## Step 2: Email the estimate with an automation

1. In Pixi, open **Email** and click **Create new automation**.
2. Under **Select Sender**, choose **Send via Pixi** or **Send via SMTP Configuration**.
3. Choose **Draft Order** as the **Order Type**, and your estimate as the **Order template (Email attachment)**.
4. Under **Select Receiver**, choose **Customer** or **Specific Email**.
5. Under **When to send email?**, choose **Send automatically on trigger event** or **I’ll send manually**.
6. Fill in **Subject**, **Reply to**, **CC**, **BCC**, **Message** and **Attachment name**, using the variables listed on the right.
7. Save the automation.

Send via Pixi needs the Plus plan; Send via SMTP Configuration needs Pro and above, and the draft order template itself needs Plus. For SMTP, see [part 5](/blog/pixi-gmail-smtp-setup).

There’s a third sender, **Send via Shopify**, which also takes **Draft Order** as the order type. Instead of a separate email, it gives you a link snippet to paste into a Shopify notification, so the PDF link rides along in an email Shopify sends (Pro and above; the draft order template still needs Plus). Pixi’s [Shopify Email guide](https://pixi.rldocs.com/docs/shopify-email-1d773ac5-cde0-4979-900c-f1b09704fc14) only shows pasting it into the order confirmation, so test it before you rely on it for quotes.

## Step 3: Send it when the quote is ready

If you chose **I’ll send manually**, use quick send:

- **Shopify admin:** open the draft order and choose **More actions → Send email**, then pick the automation. It’s sent straight away.
- **Pixi:** on the **Draft Orders** page, open the **...** menu on the draft order, choose **Send email**, select the automations and click **Send Emails Now**.

More on this in [part 7](/blog/pixi-quick-send-invoice-shopify-admin).

## Or: send estimates with Shopify Flow

1. Copy the estimate’s template ID: open the template in Pixi, then **More Action → Copy template ID**.
2. In Shopify Flow, click **Create workflow** and choose the **Draft order created** trigger.

   ![Shopify Flow’s trigger list with a search for the trigger.](/blog/pixi/flow-integration-2.webp)

3. Add the **Pixi Order Printer** **Send document** action.
4. Use the draft order template’s ID in **Template ID**.
5. Enter `{{draftOrder.id}}` in **Draft order ID**.

   ![The Draft order ID field in Pixi’s Send document action in Shopify Flow.](/blog/pixi/flow-integration-7.webp)

6. Fill in the recipient, subject and message, then click **Turn on workflow**.

The full field list is in [part 8](/blog/pixi-shopify-flow-send-document).

## Tips

- **Name the attachment as a quote**, so the buyer doesn’t mistake it for an invoice.
- **Use manual sending while prices are being agreed.** Draft orders often change before they’re final, so you may not want an email on creation.
- **Star printer users:** the Print orders from setting includes **Draft orders**, if you ever want estimates printed at the packing station.

## How Nisha uses it now

When a boutique asks for a quote, Nisha builds a draft order in Shopify, checks the estimate preview, and quick sends it from More actions. Once the boutique says yes, the same draft becomes the order. With the paperwork working, her next wish was to make every document look properly hers.

If the buyer pays later, see [Net 30 invoices on Shopify](/blog/shopify-net-30-invoice).

To take part of the money first, see [deposit invoices with a balance due](/blog/shopify-deposit-balance-due-invoice).

## FAQ

### How do I send a quote from a Shopify draft order?

With Pixi, create a Draft Order estimate template, set up an email automation for Draft Order, then quick send it from the draft order’s More actions → Send email.

### Can Pixi create estimate PDFs from draft orders?

Yes. Draft Order templates have estimate designs. Printing draft orders needs the Plus plan.

### Which Pixi plan do I need for draft order estimates?

The Plus plan. Draft order templates need Plus for printing, email automations, quick send and Shopify Flow.

### How do I email draft order estimates with Shopify Flow?

Use the Draft order created trigger and Pixi’s Send document action with a draft order template’s ID and `{{draftOrder.id}}` in Draft order ID.

### Can I send an estimate to an address other than the customer’s?

Yes. Choose Specific Email under Select Receiver, or add CC and BCC recipients.

**Next:** [Customize Shopify Invoices With Pixi AI](/blog/pixi-ai-template-editor).
