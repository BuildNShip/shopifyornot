---
title: "How to Customize Your GST Invoice Template in GST Pro"
description: "Part five of our GST Pro series: add tracking details, metafields, translations, a UPI QR code, and label-printer styles to your Shopify GST invoice."
date: "2026-12-06"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Metafields", "UPI", "Tutorial"]
keywords: ["GST Pro invoice template", "Shopify GST invoice template", "customize Shopify invoice"]
readingTime: "4 min read"
cover:
    url: "/blog/gst-pro-customize-invoice-template.webp"
    alt: "Poster-style cover: a tax invoice with logo, brand colors, fields and footer options"
---

Once the tax settings are right, the invoice itself is where a store shows its brand and saves its support team questions. This guide covers the template changes merchants ask us about most. We build GST Pro. Most changes below happen in the template editor under **Templates**; your business details and label wording live under **Settings**.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 5 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

Whatever you change, keep the fields GST law requires. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists them, including your GSTIN, HSN codes, taxable value, tax rates and amounts, and place of supply for interstate sales.

## Three ways to edit a template

1. Go to **Templates** in GST Pro.
2. Pick the document type: **Invoice**, **Packing Slip**, **Draft Order** or **Refund**.
3. Click **Customize** on your current template. To try a different design, click **Preview & Personalize** on it, or **Select** to switch to it.
4. Make your changes and click **Save**.

The editor gives you three ways to make a change:

- **Customize panel.** Toggles, labels, colors, fonts and logo settings. Use **Search settings** at the top to find a field. The settings on offer depend on the template.
- **GST Pro AI.** Describe the change in plain language. It is available on paid plans. See [Edit templates with GST Pro AI](/blog/gst-pro-ai-invoice-template).
- **Code Editor.** Turn on the **Code Editor** switch to edit the template's Liquid code.

If you already work in Claude or ChatGPT, you can also edit V2 templates from there; see [Connect Claude or ChatGPT](/blog/gst-pro-claude-chatgpt-mcp).

**If the Customize panel is empty**, with the message "This template does not have no-code customizations set up", the template has no schema behind it. Edit it in the code editor, open the **Schema** tab and click **Initialize** to start one, ask GST Pro AI, or go back and pick a template that has no-code settings.

Nothing changes until you click **Save**. After that, every invoice uses the new template the next time it is printed, downloaded or sent, including invoices for older orders. PDFs you already downloaded or sent stay as they were. To undo your edits, turn on the Code Editor switch and click **Reset**. That returns the template to the latest original version and cannot be undone.

## Show tracking details

Customers who keep the invoice can find their shipment from it. Whether this option exists depends on your template. In templates that offer it, open **Templates → Customize**, look under **Overview** (or use **Search settings**) and tick the options to show the tracking company and tracking number.

   ![The Overview section of GST Pro’s template editor with the tracking company and tracking number options.](/blog/gst-pro/set-up-tracking-details-2.webp)

## Show product and variant metafields

Metafields let you print details Shopify does not have a field for, such as size, material, or a batch number. GST Pro can print product, variant and order metafields; the exact settings depend on your template. Create the metafield in Shopify first, following [Shopify’s metafield guide](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/creating-custom-metafield-definitions#create-a-custom-definition).

1. Go to **Templates**, choose your template, and click **Customize**.
2. Select **Line items**.
3. Turn on **Show product metafields** and **Show product variant metafields**.

   ![The Show product metafields and Show product variant metafields options in GST Pro’s Line items settings.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-2.webp)

4. In the box, enter each metafield as `Label | namespace.key`. For example, `Size | custom.size` prints the heading “Size” and the value of the `custom.size` metafield.
5. Separate several metafields with commas: `Size | custom.size, Material | custom.material`.
6. Click **Save**, then open an order to check.

**Product weight** has its own switch, so it needs no metafield: in GST Pro 2.0, turn on **Show product weight** under **Line items**. It prints each item’s weight under it, on invoices and packing slips. The earlier version of GST Pro can’t show it, even with template code.

## Rename fields and translate the invoice

In **Templates**, click **Customize** on the template, then open **Translate labels & content**. Type your own wording into any field, or click **Translate All** and pick a language. Column headings and totals lines aren’t in that list: rename them under **Line Items → Line Items Order** and **Order Totals → Totals Order**. Translations are set per template.

You can use it two ways:

- **Translate** the invoice into another language, such as Hindi or Tamil, for customers who prefer it.
- **Rename** fields in English, such as changing labels like “Item” or “Qty” to match your accountant’s preferred wording.

Keep tax terms recognizable; a renamed “Taxable value” must still be the taxable value.

## Add a UPI QR code for B2B payments

For B2B orders paid by bank transfer, a UPI QR code on the invoice lets the buyer scan and pay the exact amount.

On the current version, the **QR Code** setting under **Overview** can’t hold a payment link, so the code goes into the template itself:

1. Go to **Templates → Invoice → Customize** and turn on **Code Editor**. Leave it on, or the code won’t print.
2. Open the **AI** tab and ask GST Pro AI to add a UPI payment QR code, giving your UPI ID and payee name. Or paste the code from [GST Pro’s guide](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb) into the **Liquid** tab.
3. Check the preview and click **Save**.

Our [UPI QR code guide](/blog/upi-qr-code-gst-invoice-shopify) has the full steps, including a version that asks only for the balance due.

Test the QR code with a small amount before sending it to customers.

## Print on a label printer

GST Pro’s documents are [designed for A4](https://docs.gstproindia.com/docs/print-on-a-label-or-thermal-printer-1c8be79d-f161-48dd-9080-2b5fea25a05b), so text shrinks on a small label. To make it readable:

1. Go to **Templates**, open the document and click **Customize**.
2. Under **Branding and Style**, raise **Body Font Size** and **Heading Font Size**. Start around 14 to 16 px.
3. Hide what the label doesn’t need, such as the product image and spare columns.
4. Click **Save**, choose your label size in the print dialog and print one test.

For the full steps, see [printing a GST invoice on a 4x6 label](/blog/gst-invoice-4x6-thermal-label). For half-sheet paper, see [A5 GST invoices](/blog/gst-invoice-a5-paper).

## Logo, business details, and templates

Your legal name, GST number, phone, emails, website, logo and signature are not typed into the template. Set them once under **Settings → General** and every document picks them up; your store address is under **Settings → Addresses**. The Customize panel then controls how the logo, colors and fonts look. GST Pro has several templates; pick the one closest to what you need before customizing, since changes are saved per template.

## Go deeper

- [Add a UPI QR code to invoices](/blog/upi-qr-code-gst-invoice-shopify)
- [Show Shopify metafields on invoices](/blog/show-metafields-shopify-gst-invoice)
- [Translate or rename invoice fields](/blog/translate-gst-invoice-shopify)
- [Liquid objects and filters for the Code Editor](/blog/gst-pro-liquid-cheat-sheet)

Made your changes but still seeing the old design? Check [which template is active](/blog/gst-invoice-still-old-template).

Logo missing or blurry? See [how to fix it](/blog/gst-invoice-logo-not-showing).

## FAQ

### How do I show tracking numbers on a GST Pro invoice?

In templates that offer it, open Templates → Customize and turn on the tracking company and tracking number options, usually under Overview. Use Search settings if you cannot find them.

### Can GST Pro print Shopify metafields on invoices?

Yes. GST Pro can print product, variant and order metafields. In templates with the setting, turn them on under Line items and enter them as `Label | namespace.key`.

### Can I translate my GST invoice?

Yes. In the template’s Customize panel, **Translate labels & content** lets you replace labels with your own text or another language. Rename column headings and totals lines under Line Items and Order Totals.

### Can I add a UPI QR code to an invoice?

Yes. Ask GST Pro AI to add one, or paste the code into the template’s Code Editor. See [adding a UPI QR code](/blog/upi-qr-code-gst-invoice-shopify).

**Next:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
