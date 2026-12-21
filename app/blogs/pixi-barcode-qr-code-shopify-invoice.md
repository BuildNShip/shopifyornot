---
title: "Add Barcodes and QR Codes to Shopify Invoices"
description: "Part 13 of our Pixi series: add Code 128 barcodes and QR codes to Shopify invoices and packing slips with Pixi’s barcode and qr Liquid filters and Quick Insert."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Barcode", "QR Code", "Tutorial"]
keywords: ["Pixi Order Printer barcode", "Shopify invoice QR code", "barcode on packing slip Shopify", "Liquid barcode filter"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-barcode-qr-code-shopify-invoice.webp"
    alt: "Poster-style cover: 'Scan it, pack it right' in teal beside a large barcode graphic."
---

When your packer reads product names off a slip, similar items get mixed up. A barcode they can scan, or a QR code a customer can point their phone at, takes the guesswork out. Pixi Order Printer, the app we build, adds both to your documents with two Liquid filters.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 13 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 12](/blog/pixi-show-metafields-on-invoice), Nisha put burn time and wax type on her documents. Arjun liked the extra detail, but he had a different problem. Several of her candles come in near-identical jars, and checking names by eye was slow. He asked for something he could scan.

Nisha had a second idea. Customers often message her asking how to trim a wick or how long to burn a candle the first time. She already has a care-instructions page on her store, so she wanted a QR code on the packing slip that opens it.

## Why it matters

A barcode on each line item lets a packer scan instead of read, which helps when products look alike. A QR code turns a printed document into a link: customers can reach a page on your store without typing a URL.

Both are images generated inside the template, so they print with the document and need no extra labels.

## When to use it

- **Barcode:** to encode a product or variant barcode, SKU, or order reference that a scanner should read.
- **QR code:** to encode a URL or text that a phone camera should open.
- If you only need to show product details as text, use metafields instead (see [part 12](/blog/pixi-show-metafields-on-invoice)).
- If you want to print slips automatically at a packing station, see [part 9](/blog/pixi-star-printer-auto-print-orders).

Editing a template’s code means printing it needs the **Plus** plan.

## Add a barcode

The `barcode` filter turns text or a number into a Code 128 barcode image.

1. Open the template, click **Customize**, then open the **Code editor**.
2. Use **Quick Insert** → **Barcode** to add the code for you, or type it yourself inside the line-item loop:

```liquid
<img src='{{ item.variant.barcode | barcode: height: 40 }}'>
```

3. Check the preview and save.

You can style it with parameters. The docs example:

```liquid
<img src='{{ "sample" | barcode: height: 40, margin: 1, displayValue: true, bgColor: "#fff" }}'>
```

### Barcode parameters

All parameters are optional.

| Parameter | Default | What it does |
| --- | --- | --- |
| `height` | 50 | Height of the barcode, in pixels |
| `displayValue` | false | Shows the encoded text under the barcode |
| `textAlign` | "center" | Aligns that text: "left", "center" or "right" |
| `fontSize` | 12 | Font size of that text, in pixels |
| `bgColor` | "" (transparent) | Background colour |
| `lineColor` | "#000" | Colour of the bars |
| `margin` | 5 | Space around the barcode, in pixels |

Code 128 supports letters, numbers and common symbols. If the value can’t be encoded (for example, non-English characters), no barcode appears.

## Add a QR code

The `qr` filter generates a QR code in your template. It can encode text, URLs or other information that a QR code scanner can read. The docs example:

```liquid
<img src='{{ "https://www.example.com" | qr: width: 5, height: 5, colorDark: "#000", colorLight: "#fff" }}'>
```

Replace the example URL with the page you want, such as your care-instructions page.

### QR code parameters

All parameters are optional.

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `width` | Integer | 100 | Width of the QR code, in units |
| `height` | Integer | 100 | Height of the QR code, in units |
| `margin` | Integer | 1 | Margin around the QR code |
| `colorDark` | Hex colour | "#000" | Colour of the dark squares |
| `colorLight` | Hex colour | "#fff" | Colour of the light squares |

Colours must be valid hex colour codes.

## Troubleshooting

- **No barcode appears.** The value probably can’t be encoded in Code 128, for example because it contains non-English characters. Check the field you are passing in.
- **Variant has no barcode.** If `item.variant.barcode` is empty in Shopify, there’s nothing to encode. Fill it in on the product, or pass a different value.
- **Template stopped printing after the change.** Code changes need the Plus plan to print.

## How Nisha uses it now

Arjun’s packing slip now has a barcode beside each item, built from the variant barcodes Nisha already keeps in Shopify, and a QR code at the bottom that opens her care page. Her next chapter came from further away: her first orders from customers overseas.

For a barcode label on each item, see [printing product labels from orders](/blog/print-product-labels-shopify-orders).

For a QR that thanks the customer, see [thank-you notes on packing slips](/blog/shopify-packing-slip-thank-you-message-qr).

## FAQ

### How do I add a barcode to a Shopify packing slip?

In Pixi Order Printer, open the Code editor and use Quick Insert → Barcode, or add `{{ item.variant.barcode | barcode }}` inside an image tag in the line-item loop.

### What barcode format does Pixi use?

The barcode filter makes Code 128 barcodes, which support letters, numbers and common symbols.

### How do I add a QR code to a Shopify invoice?

Use Pixi’s `qr` Liquid filter on a URL or text inside an image tag, for example a link to a page on your store.

### Why is my barcode not showing on the invoice?

If the value can’t be encoded in Code 128, such as text with non-English characters, no barcode appears.

### Do I need a paid plan to add barcodes in Pixi?

Editing a template’s code means printing it needs the Plus plan.

**Next:** [Currency Formats for International Shopify Orders](/blog/pixi-currency-format-international-orders).
