---
title: "How to Customize Your GST Invoice Template in GST Pro"
description: "Part five of our GST Pro series: add tracking details, metafields, translations, a UPI QR code, and label-printer styles to your Shopify GST invoice."
date: "2026-12-06"
updated: "2026-12-07"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Metafields", "UPI", "Tutorial"]
keywords: ["GST Pro invoice template", "Shopify GST invoice template", "customize Shopify invoice"]
readingTime: "4 min read"
cover:
    url: "/blog/gst-pro-customize-invoice-template.webp"
    alt: "A blank letterhead with a gold border, a fountain pen, a wax seal stamp, and fabric swatches."
---

Once the tax settings are right, the invoice itself is where a store shows its brand and saves its support team questions. This guide covers the template changes merchants ask us about most. We build GST Pro, and every change below happens under **Templates → Customize**.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 7, 2026.** This is part 5 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

Whatever you change, keep the fields GST law requires. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists them, including your GSTIN, HSN codes, taxable value, tax rates and amounts, and place of supply for interstate sales.

## Show tracking details

Customers who keep the invoice can find their shipment from it.

1. Go to **GST Pro → Templates → Customize**.
2. Open **Overview**.
3. Tick **Show tracking company** and **Show tracking no**.

   ![The Overview section of GST Pro’s template editor with the tracking company and tracking number options.](/blog/gst-pro/set-up-tracking-details-2.webp)

## Show product and variant metafields

Metafields let you print details Shopify does not have a field for, such as size, material, or a batch number. Create the metafield in Shopify first, following [Shopify’s metafield guide](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/creating-custom-metafield-definitions#create-a-custom-definition).

1. Go to **Templates**, choose your template, and click **Customize**.
2. Select **Line items**.
3. Turn on **Show product metafields** and **Show product variant metafields**.

   ![The Show product metafields and Show product variant metafields options in GST Pro’s Line items settings.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-2.webp)

4. In the box, enter each metafield as `Label | namespace.key`. For example, `Size | custom.size` prints the heading “Size” and the value of the `custom.size` metafield.
5. Separate several metafields with commas: `Size | custom.size, Material | custom.material`.
6. Click **Save Template**, then open an order to check.

## Rename fields and translate the invoice

**Settings → Translations** lists every label on the invoice. Clear a label and type your own.

You can use it two ways:

- **Translate** the invoice into another language, such as Hindi or Tamil, for customers who prefer it.
- **Rename** fields in English. Under **Translations → Line items** you can change labels like “Item” or “Qty” to match your accountant’s preferred wording.

Keep tax terms recognisable; a renamed “Taxable value” must still be the taxable value.

## Add a UPI QR code for B2B payments

For B2B orders paid by bank transfer, a UPI QR code on the invoice lets the buyer scan and pay the exact amount.

1. Go to **Templates → Customize → Overview** and turn on **Show QR code**.
2. Give it a **QR title**, such as “Scan to pay”.
3. In **QR content**, enter a UPI payment link. The field accepts Liquid variables, so the amount and invoice number fill in per order.

A dynamic UPI link includes your UPI ID (`pa`), payee name (`pn`), and amount, along with GST details and the invoice number. Our documentation has a full example using variables such as `{{order.current_total_price}}`, `{{order.invoice_number}}`, and `{{order.store_gst_number}}`, based on NPCI’s specification. This is an advanced feature; contact GST Pro support and we will help you set up the link for your bank.

Test the QR code with a small amount before sending it to customers.

## Print on a label printer

GST Pro templates work on thermal label printers, but the default font can print too small. Fix it with custom CSS:

1. Go to **Templates → Customize → Branding and style → Custom CSS**.
2. Paste:

```css
.template-invoice,
.template-invoice *,
.template-invoice table.styled-table td,
.template-invoice table.sublime td {
  font-size: 13px !important;
}
```

3. Save and print a test. Adjust the size until it suits your labels.

## Logo, colours, and templates

Under **Branding and style** you can add your logo and adjust the look. GST Pro has several templates; pick the one closest to what you need before customizing, since changes are saved per template.

## Go deeper

- [Add a UPI QR code to invoices](/blog/upi-qr-code-gst-invoice-shopify)
- [Show Shopify metafields on invoices](/blog/show-metafields-shopify-gst-invoice)
- [Translate or rename invoice fields](/blog/translate-gst-invoice-shopify)

## FAQ

### How do I show tracking numbers on a GST Pro invoice?

Templates → Customize → Overview, then tick Show tracking company and Show tracking no.

### Can GST Pro print Shopify metafields on invoices?

Yes. Turn on product or variant metafields under Line items and enter them as `Label | namespace.key`.

### Can I translate my GST invoice?

Yes. Settings → Translations lets you replace every label with your own text or language.

### Can I add a UPI QR code to an invoice?

Yes. Turn on Show QR code in the template and enter a UPI payment link in QR content. Contact support for help building the link.

**Next:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
