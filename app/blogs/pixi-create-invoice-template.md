---
title: "How to Create an Invoice Template in Pixi"
description: "Part 2 of our Pixi series: create a branded Shopify invoice template, choose Final Order or Draft Order, preview designs, and customize it without code."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Templates", "Tutorial"]
keywords: ["Pixi Order Printer invoice template", "Shopify invoice template", "customize Shopify invoice", "Pixi Create Template"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-create-invoice-template.webp"
    alt: "Poster-style cover: an invoice template with logo, layout and fonts ready to preview"
---

An invoice is often the only document a customer files from your store, and a plain one makes a small brand look smaller. Pixi, the app we build, gives you ready-made invoice designs you can brand without touching code. This guide walks through creating your first template.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 2 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 1](/blog/pixi-order-printer-shopify-guide), Nisha’s first wholesale buyer asked for a proper invoice, and she installed Pixi to sort out her paperwork.

Her problem now is simple: she has never made an invoice that looks like her brand. Her candles come in a warm, earthy palette, and her old documents were black text on white with no logo. She wanted something the boutique could file and that looked like it came from her.

She decided to start from a ready-made design rather than build one from scratch, then change the logo, colours and text to fit.

## Why it matters

A customer judges a store by everything it sends, including the paperwork. An invoice with your logo, your colours and clear details reads as a business they can trust with a repeat order. A messy one raises questions, especially for wholesale buyers who keep records.

Starting from a template also saves you from formatting work. Pixi fills in the order details for every order, so you design once.

## When to use it

- **You need your first invoice, receipt or packing document:** start here.
- **You want a quote or estimate before an order exists:** pick **Draft Order** instead. Printing draft orders needs the Plus plan; [part 10](/blog/pixi-draft-order-estimates) covers estimates.
- **You already have templates in another app:** use **Migrate from other apps** or **Import template** on the same page.
- **You want changes the panel can’t make:** see [Pixi AI](/blog/pixi-ai-template-editor) or [Liquid and schema](/blog/pixi-liquid-schema-custom-templates).

## How to create a template

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order** or **Draft Order**.
   - **Final Order** has invoice, refund, packing slip, return form and gift form designs.
   - **Draft Order** has estimate designs. Printing draft orders needs the Plus plan.
3. Pick a design. Use **Preview** to see it, or search by name or category.
4. Click **Proceed with Selected**.
5. Your new template opens, ready to customize.

On the same page, you can also **Import template** from a .zip file, or use **Migrate from other apps**.

## How to customize it without code

Pixi’s no-code settings live in the **Customize template** panel. From there you can change colours, fonts, logo, text and columns. The docs describe these as settings such as your logo, colours, labels and which details to show.

1. Open the template from **Templates**.
2. Click **Customize**.
3. Work through the settings in the panel and check the preview as you go.
4. Save the template.

A few things worth knowing:

- **Logo and signature.** Templates can use the store logo or signature you set in **Settings**, so you only upload them once.
- **Metafields.** Most templates have **Product Metafields**, **Variant Metafields** and **Order Metafields** settings. Click **Add Metafield** to show extra details such as materials. [Part 12](/blog/pixi-show-metafields-on-invoice) goes further.
- **Currency.** Currency and currency format are set in **Settings**. See [part 14](/blog/pixi-currency-format-international-orders).

## Troubleshooting

### The Customize panel says “No-Code Customizations Unavailable”

The panel gets its settings from the template’s schema. If a template has no schema, the panel has nothing to show. You can:

- Click **explore other templates** in the message to choose a template that has no-code settings.
- Click **code editor** to change the template’s Liquid code directly, or open the **Schema** tab and click **Initialize** to add no-code settings yourself.

Code editing is a Plus plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused. If you’re not on Plus, picking another template is the safer route.

## How Nisha uses it now

Nisha picked an invoice design under **Final Order**, added her logo, switched the colours to her brand palette, and sent the boutique its first proper invoice. The next problem showed up at the packing table, which is where part 3 begins.

If you print in more than one script, see [why Japanese, Korean or Arabic text goes missing in a PDF](/blog/invoice-pdf-missing-japanese-korean-arabic).

For a sharp logo and matching colors, see [adding your logo and brand colors](/blog/shopify-invoice-logo-brand-colors).

For address and note problems, see [address missing or cut off](/blog/shopify-invoice-address-missing-cut-off) and [order notes not showing](/blog/order-notes-not-showing-shopify-invoice).

## FAQ

### How do I create an invoice template on Shopify with Pixi?

In Pixi, open Templates, click Create Template, choose Final Order, pick an invoice design and click Proceed with Selected.

### What is the difference between Final Order and Draft Order templates?

Final Order has invoice, refund, packing slip, return form and gift form designs. Draft Order has estimate designs, and printing draft orders needs the Plus plan.

### Can I customize a Shopify invoice without code?

Yes. The Customize template panel lets you change colours, fonts, logo, text and columns.

### Can I bring my templates over from another invoice app?

The Create Template page has Import template, for a .zip file, and Migrate from other apps.

### Why does my template say no-code customizations are unavailable?

The template has no schema, so the Customize panel has no settings. Pick another template, or add a schema in the code editor (a Plus plan feature).

**Next:** [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms).
