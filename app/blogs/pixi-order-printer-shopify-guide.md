---
title: "Pixi Order Printer for Shopify: The Complete Guide"
description: "What Pixi Order Printer does for a Shopify store: invoices, packing slips, gift and return forms, estimates, email, printing, and which plan each feature needs."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Packing Slips", "Tutorial"]
keywords: ["Pixi Order Printer", "Pixi Order Printer guide", "Shopify invoice app", "Shopify packing slip app"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-order-printer-shopify-guide.webp"
    alt: "Poster-style cover: invoices, packing slips, gift notes and return forms as PDFs"
---

Sooner or later a buyer asks for a proper invoice, and a screenshot of the Shopify order page won’t do. Pixi Order Printer, the app we build, turns your Shopify orders into invoices, packing slips, gift and return forms, and estimates, and gets them to customers without copying anything by hand. This guide explains what it does, when to use each part, and where the rest of the series picks up.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.**

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha runs a small Shopify brand selling handmade candles and home fragrance. She sells online, at a weekend market with Shopify POS, and to a few boutiques wholesale. Her part-time packer, Arjun, handles the boxes on busy days.

Her first wholesale buyer, a boutique owner, asked for a proper invoice for their records. Nisha had been sending order screenshots and the odd hand-typed document. Arjun packed from whatever was on screen. Nothing matched, and nothing looked like it came from the same brand.

She decided to fix her paperwork once, properly, before the boutique orders grew. This series follows her store as it grows, one feature at a time.

## Why it matters

Paperwork is where a small store starts to look small. A wholesale buyer needs an invoice they can file. A packer needs a list of what goes in the box. A boutique planning a large order wants a quote before it commits. When each of these is improvised, mistakes creep in and customers notice.

An order document app solves this by building every document from the order data Shopify already holds. You design each document once, and every order fills it in.

## What Pixi does

According to the Pixi docs, Pixi creates invoices, packing slips, refund receipts, return and gift forms, and draft order estimates for your Shopify store. The main pieces:

- **No-code design.** Pick a design, then change colours, fonts, logo, text and columns from the **Customize template** panel.
- **Code when you want it.** The **Code editor** lets you edit a template’s Liquid code, its schema (settings) and its GraphQL query. The query can pull any order data Shopify exposes, including metafields.
- **Pixi AI.** Describe a change in plain words, or attach a reference image, and Pixi AI edits the template (Plus plan).
- **Sending.** Email documents automatically, add a download link to Shopify’s order emails, or send them from Shopify Flow.
- **Auto-print.** Print a pick slip on a Star mC-Print3 printer as soon as an order comes in.

## When to use it

- **A customer needs an invoice:** start with a Final Order invoice template ([part 2](/blog/pixi-create-invoice-template)).
- **Your packer needs a checklist, or a gift shouldn’t look like a bill:** use the packing slip and gift form designs ([part 3](/blog/pixi-packing-slips-gift-return-forms)).
- **Customers keep asking for invoices:** set up email automation ([part 4](/blog/pixi-email-invoices-automatically)), or add a link to Shopify’s own order email ([part 6](/blog/pixi-invoice-link-shopify-order-confirmation)) if you don’t want a second email.
- **Certain orders need their own rules:** use Shopify Flow ([part 8](/blog/pixi-shopify-flow-send-document)).
- **Buyers want a quote first:** use Draft Order estimate templates ([part 10](/blog/pixi-draft-order-estimates)).
- **You pack from paper at a station or a market stall:** auto-print to a Star printer ([part 9](/blog/pixi-star-printer-auto-print-orders)).

## Plan notes

The docs name two plans for these features, Pro and Plus. We don’t list prices here; check the app listing for current plans.

- **Plus plan:** printing draft order estimates, POS printing, Pixi AI, and printing templates with code changes. Plus includes 500 AI credits.
- **Email senders:** **Send via Shopify** and **Send via SMTP Configuration** are Pro and above. **Send via Pixi** is Plus and above.
- **Code changes:** on lower plans, a template with code changes stops printing, and email automations that use it are paused.

## How to get started

The Pixi docs suggest this order:

1. **Create a template.** In Pixi, open **Templates** and click **Create Template** ([part 2](/blog/pixi-create-invoice-template)).
2. **Customize it** in the **Customize template** panel, with Pixi AI, or in the Liquid code ([part 11](/blog/pixi-ai-template-editor), [part 15](/blog/pixi-liquid-schema-custom-templates)).
3. **Set up email automation** so documents reach customers ([part 4](/blog/pixi-email-invoices-automatically)).

You can install Pixi from the [Shopify App Store](https://apps.shopify.com/pixi-order-printer).

## The series

1. [Pixi Order Printer for Shopify: The Complete Guide](/blog/pixi-order-printer-shopify-guide) (this post)
2. [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template)
3. [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms)
4. [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically)
5. [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup)
6. [Add an Invoice Link to Shopify Order Confirmation](/blog/pixi-invoice-link-shopify-order-confirmation)
7. [Resend an Invoice from Shopify Admin](/blog/pixi-quick-send-invoice-shopify-admin)
8. [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document)
9. [Auto-Print Shopify Orders on a Star Printer](/blog/pixi-star-printer-auto-print-orders)
10. [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates)
11. [Customize Shopify Invoices With Pixi AI](/blog/pixi-ai-template-editor)
12. [Show Shopify Metafields on Invoices With Pixi](/blog/pixi-show-metafields-on-invoice)
13. [Add Barcodes and QR Codes to Shopify Invoices](/blog/pixi-barcode-qr-code-shopify-invoice)
14. [Currency Formats for International Shopify Orders](/blog/pixi-currency-format-international-orders)
15. [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates)

## How Nisha uses it now

Nisha installed Pixi and made a short list: an invoice for the boutique, a packing slip for Arjun, and emails so she stops answering “where’s my invoice?” by hand. The first job was the invoice the boutique had asked for, which is where part 2 starts.

Not sure which document a customer is asking for? See [receipt vs invoice on Shopify](/blog/receipt-vs-invoice-shopify).

Coming from Shopify’s own app? See [moving from Shopify Order Printer](/blog/switch-shopify-order-printer-to-pixi).

## FAQ

### What is Pixi Order Printer?

Pixi Order Printer is a Shopify app that creates invoices, packing slips, refund receipts, return and gift forms, and draft order estimates from your store’s orders.

### Do I need to code to customize Shopify invoices in Pixi?

No. You can change colours, fonts, logo, text and columns from the Customize template panel. The Code editor is there if you want full control.

### Can Pixi email invoices to customers automatically?

Yes. Email automations can send documents when an event happens, add a download link to Shopify’s order emails, or send from Shopify Flow.

### Which Pixi features need the Plus plan?

Printing draft order estimates, POS printing, Pixi AI, printing templates with code changes, and the Send via Pixi email sender.

### Can Pixi print orders automatically?

Yes. Pixi can print a pick slip on a Star mC-Print3 printer as soon as an order comes in, without a computer.

**Next:** [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template).
