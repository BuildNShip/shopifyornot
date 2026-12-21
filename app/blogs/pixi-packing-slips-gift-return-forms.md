---
title: "Packing Slips, Gift and Return Forms in Pixi"
description: "Part 3 of our Pixi series: set up Shopify packing slips, gift forms, return forms and refund documents in Pixi, and add product details with Add Metafield."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Packing Slips", "Gift Orders", "Returns", "Tutorial"]
keywords: ["Pixi Order Printer packing slip", "Shopify packing slip", "Shopify gift receipt", "Shopify return form"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-packing-slips-gift-return-forms.webp"
    alt: "Poster-style cover: a packing slip without prices, a gift note and a return form"
---

An invoice tells the customer what they paid. It doesn’t help the person packing the box, and it’s the wrong thing to slip into a gift. Pixi, the app we build, has separate designs for packing slips, gift forms, return forms and refunds, so each job gets the right document.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 3 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 2](/blog/pixi-create-invoice-template), Nisha made her first branded invoice and sent it to the boutique.

Then the packing table caught up with her. Arjun had been packing from the invoice, and a couple of orders went out with a candle missing: the invoice was built for customers, not for someone ticking items off. Around the same time, a customer ordered a gift set to be sent straight to a friend, and Nisha didn’t want the friend opening a box with prices inside.

She decided each of these needed its own document: a packing slip for Arjun, a gift form for gift orders, and a return form so customers knew how to send something back.

## Why it matters

Different people read different documents. A packer needs item names, variants and quantities laid out to check against. A gift recipient needs a friendly note, not a bill. A customer making a return needs to know what to fill in. When one document tries to do all three jobs, it does none of them well.

## When to use it

- **Packing mistakes:** a packing slip design, with the product details your packer needs.
- **Gift orders:** a gift form design. Check it in **Preview** to confirm what it shows before you rely on it.
- **Returns:** a return form design to include in the box.
- **Refunds:** a refund design, for a record of what was refunded.
- **A printed slip the moment an order arrives:** pair a template with a Star printer ([part 9](/blog/pixi-star-printer-auto-print-orders)).

## How to set it up

All of these designs sit under **Final Order**. According to the docs, Final Order has invoice, refund, packing slip, return form and gift form designs.

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**.
3. Find the design you want. You can search by name or category, and use **Preview** to see each one.
4. Click **Proceed with Selected**.
5. The new template opens, ready to customize.

Repeat for each document you need. Nisha made three: a packing slip, a gift form and a return form.

## Customize each document

Open each template and click **Customize** to use the **Customize template** panel. You can change colours, fonts, logo, text and columns, and the settings control things like labels and which details to show.

For each document, think about who reads it:

- **Packing slip:** keep the columns your packer needs and drop anything that slows them down.
- **Gift form:** keep the tone warm and check in the preview that nothing you don’t want the recipient to see is showing.
- **Return form:** make sure the text explains what the customer should do.

## Add product details with Add Metafield

Metafields hold extra information about products, variants and orders, such as dimensions or materials. For a packing slip, that might be the detail that separates two similar items.

Most templates have **Product Metafields**, **Variant Metafields** and **Order Metafields** settings in the **Customize template** panel.

1. Open the template and click **Customize**.
2. Find the **Product Metafields**, **Variant Metafields** or **Order Metafields** setting.
3. Click **Add Metafield** and pick the metafield.
4. It appears on the document. No code needed.

If a template has no metafield settings, the other route is editing its GraphQL query. That counts as a code change, so printing the template needs the Plus plan. [Part 12](/blog/pixi-show-metafields-on-invoice) covers both ways in detail.

## Tips

- If a design shows **No-Code Customizations Unavailable**, it has no schema. Click **explore other templates** to pick one with no-code settings.
- Code editing is a Plus plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused.

## How Nisha uses it now

Arjun now packs from a packing slip with the product details he needs, gift orders get a gift form, and every box has a return form. The paperwork was sorted; the next problem was her inbox, full of customers asking for invoices, which is part 4.

To let buyers mark an order as a gift, see [sending a slip without prices](/blog/shopify-gift-invoice-without-prices).

To get a signature on delivery, see [making a delivery note](/blog/shopify-delivery-note).

To finish the slip nicely, [add a thank-you note and QR code](/blog/shopify-packing-slip-thank-you-message-qr).

## FAQ

### How do I make a packing slip for Shopify orders in Pixi?

In Pixi, open Templates, click Create Template, choose Final Order, pick a packing slip design and click Proceed with Selected.

### Does Pixi have a gift form for Shopify gift orders?

Yes. Final Order templates include gift form designs. Use Preview to check what a design shows.

### Can I add product details like materials to a packing slip?

Yes. Most templates have Product, Variant and Order Metafields settings. Click Add Metafield, pick the metafield, and it appears on the document.

### Which document designs does Pixi have for orders?

Final Order has invoice, refund, packing slip, return form and gift form designs. Draft Order has estimate designs.

### Do I need the Plus plan to show metafields?

Not with Add Metafield in the Customize panel. Editing the template’s query is a code change, so printing that template needs the Plus plan.

**Next:** [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically).
