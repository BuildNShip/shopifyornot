---
title: "Print a Small Label for Every Item in a Shopify Order"
description: "Print product labels for Shopify orders, one per unit, with name, variant, SKU and barcode: Shopify’s free options, a Pixi template and label printer settings."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Labels", "Barcodes", "Printing", "Liquid"]
keywords: ["print product labels shopify", "shopify item labels from order", "shopify barcode label per item", "40x30 mm label shopify"]
readingTime: "9 min read"
cover:
    url: "/blog/print-product-labels-shopify-orders.webp"
    alt: "Poster reading “One label per item” beside a checklist: size – 4 x 3 cm; show – name and SKU; barcode – add; copies – one per unit"
---

You can print product labels for Shopify orders in three ways: Shopify’s free Retail Barcode Labels app, a blank document template in your Shopify admin (many labels on one sheet), or a label template in an order printing app such as Pixi. The free app is best for labelling stock. The two templates read the order, so three candles give you three labels.

These are small product stickers with a name, SKU and barcode, not shipping labels.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center, shopify.dev and MDN on December 21, 2026.** We haven’t run the code below on a live store or with your printer. Print one order on plain paper before you use up a roll.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A gift shop asked Nisha to put a sticker on every candle it buys: scent, size, SKU and a barcode its till can read. Its first order had 18 candles in six scents.

Arjun typed the stickers in a spreadsheet. Two scents got swapped, and the shop rang up the wrong candle for a week. Nisha wanted the stickers to come straight from the order, one for each candle.

## Which way fits you?

| | Retail Barcode Labels | Shopify blank template | Pixi template |
| --- | --- | --- | --- |
| Cost | Free app by Shopify | Included with Shopify | Needs Pixi’s Plus plan |
| Reads an order’s items and quantities | No, you pick products and type numbers | Yes, with code | Yes, with code |
| Label sizes | A fixed list of Dymo, Avery and Zebra labels | Many labels on a 4 × 6 inch, Letter or A4 page | You set it in the code. Test it first |
| Code needed | No | Yes | Yes, or ask Pixi AI |

## Option 1: Shopify’s free label app

[Retail Barcode Labels](https://apps.shopify.com/retail-barcode-labels) is made by Shopify and free. It suits a new batch of stock, or a small order.

1. In Shopify admin, open **Apps → Retail Barcode Labels** and click **Print labels**.
2. Select the products and click **Add**.
3. Type the number of labels for each variant.
4. Check the printer settings, then print or save a PDF.

It [supports a set list of sizes](https://help.shopify.com/en/manual/sell-in-person/hardware/barcode-printer/retail-barcode-labels), including Dymo 30252, 30336 and 30332, Avery 5160 and 5167, and several Zebra rolls. Shopify says it can’t print labels in bulk automatically or import quantities from a CSV. If your roll isn’t on the list, use a template.

## Option 2: print product labels from Shopify’s own templates

Shopify lets you create a [blank document template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) with your own HTML, CSS and Liquid. It has a barcode tag, so you may not need an app.

There’s one limit: the admin prints on [4 × 6 inch, Letter or A4 paper](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents). No small label size is listed. So use this for a **sheet of stickers**, not a roll of 4 × 3 cm labels.

1. Go to **Settings → Shipping and delivery**.
2. Under **Documents**, click **Create document**, then **Blank template**.
3. Paste this code. It lays the labels side by side:

```liquid
<style>
  .label {
    display: inline-block;
    box-sizing: border-box;
    width: 40mm;
    height: 30mm;
    padding: 2mm;
    overflow: hidden;
    vertical-align: top;
    break-inside: avoid;
    font: 8pt sans-serif;
  }
</style>

{% for line_item in order.line_items %}
  {% for copy in (1..line_item.quantity) %}
    <div class="label">
      <strong>{{ line_item.title | escape }}</strong><br>
      SKU: {{ line_item.sku | escape }}<br>
      <s-barcode value="{{ line_item.sku | escape }}" height="8" />
    </div>
  {% endfor %}
{% endfor %}
```

4. Click **Preview**, choose an order, then click **Save**.
5. To print, open the order, click **More actions → Print multiple documents**, select your label template and a **Paper size**, then click **Continue to print**.

The inner loop repeats each label for the number of units. If the preview doesn’t show the variant, add `{{ line_item.variant.title | escape }}`. Print on a full-page sticker sheet and cut, or adjust the sizes to fit your pre-cut sheet.

The barcode here holds the SKU. If your customer’s till needs the product barcode, Shopify’s [variable list](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) has `barcode` on the variant, so try `line_item.variant.barcode`. Shopify leaves out a barcode it can’t print, such as one with an empty value, and prints the rest.

## Option 3: a label template in Pixi

Use this to try one label per page on a label roll, or if your documents already live in Pixi. Printing a template with code changes, or one edited by Pixi AI, needs the **Plus** plan.

1. In **Templates**, create a **Final Order** template to turn into your label. A packing slip design is a good start.
2. Click **Customize → Code editor → Query**. Make sure the line items ask for these fields:

```graphql
title
variantTitle
sku
currentQuantity
variant {
  barcode
}
```

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, note how your template’s product loop starts. Then replace the page with this, using your label’s size:

```liquid
<style>
  @page { size: 40mm 30mm; margin: 0; }
  body { margin: 0; }
  .label {
    box-sizing: border-box;
    width: 40mm;
    height: 30mm;
    padding: 2mm;
    overflow: hidden;
    break-after: page;
    font: 8pt sans-serif;
  }
</style>

{% for item in order.lineItems.nodes %}
  {% if item.currentQuantity > 0 %}
    {% for copy in (1..item.currentQuantity) %}
      <div class="label">
        <strong>{{ item.title | escape }}</strong><br>
        {% if item.variantTitle %}{{ item.variantTitle | escape }}<br>{% endif %}
        SKU: {{ item.sku | escape }}<br>
        <img style="max-width: 100%" src='{{ item.variant.barcode | barcode: height: 30, displayValue: true }}'>
      </div>
    {% endfor %}
  {% endif %}
{% endfor %}
```

5. If your product loop started differently from the first `for` line above, use yours.
6. Preview an order with two products and a quantity above one. Count the labels, then save.

[`currentQuantity`](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) leaves out removed and refunded units, so you don’t print stickers for things that aren’t in the box.

Shopify’s API reference now marks the single `barcode` field on a variant as deprecated, in favour of a `barcodes` list. The query above can still use it, but expect to change it one day.

For big orders, also check the number of lines the query asks for. Otherwise the last products [won’t get a label](/blog/shopify-invoice-missing-items-large-orders).

### Barcode or QR code?

Pixi’s [barcode filter](https://pixi.rldocs.com/docs/barcode-filter-documentation-be2ad6b1-3e56-44d0-be4f-81a4c80a6c64) makes Code 128 barcodes. They get wider as the value gets longer, so a long code squeezed onto a 40 mm label may not scan. If so, use a wider label, a shorter value, or the [QR filter](https://pixi.rldocs.com/docs/qrcode-ee0ba22d-4acb-4f70-9709-c90822bbf8cb). Ask the shop which kind its scanner reads.

## Match the page to the label

This part is for label rolls, where each label is its own page. Most problems come from three sizes that don’t agree: the page in the code, the paper size in the printer’s settings, and the label on the roll.

1. **Measure one label**, not the backing paper.
2. **Set the size in the code.** `@page { size: 40mm 30mm; }` means [width first, then height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page/size). For a 2 × 1 inch label, write `2in 1in`, and change `.label` to match.
3. **Create the same paper size** in your label printer’s settings on your computer.
4. In the print window, choose that paper size, set the scale to **100%** or “Actual size”, and margins to none.
5. Print one order and scan every barcode.

| What goes wrong | Try this |
| --- | --- |
| A blank label after each one | Make `.label` 1 mm shorter than the page |
| Label prints tiny in one corner | Wrong paper size, or the scale is set to fit |
| Text is cut off | Shorter title, smaller font, or a bigger label |
| A blank label at the very end | Add `.label:last-child { break-after: auto; }` |

Pixi’s documentation doesn’t cover label paper sizes. The page size is standard CSS, but we can’t promise the PDF will follow it. If it comes out on A4, this method isn’t working with your setup. Use the free label app, a sticker sheet, or a dedicated label app.

## What it won’t do

- **It won’t print by itself.** You open the order and print. Pixi’s docs don’t describe sending labels to a USB label printer automatically.
- **Star auto-print is a different feature.** Pixi can [print each new order on a Star mC-Print3](/blog/pixi-star-printer-auto-print-orders), which is a receipt printer for pick slips.
- **It doesn’t make official product codes.** If a shop asks for UPC or EAN numbers, those come from [GS1](https://help.shopify.com/en/manual/products/details/barcodes). A SKU in a barcode works only where someone has added your SKU to the till.

Your category may also have legal labelling rules, such as price, weight or safety text. A name and SKU sticker doesn’t cover those.

## How Nisha handles it now

Nisha started with Shopify’s blank template and full-page A4 sticker sheets, because she owns a normal printer and no label printer. She printed the order on plain paper first, counted 18 labels, and had the shop scan one.

Now Arjun opens a wholesale order, prints the sheet, cuts it, and sticks one label on each candle as he packs. If a sticker is left over, a candle is missing, so the labels also work as a count. He scans one from each scent before the box is closed.

## FAQ

### Can I print one label per unit instead of one per product?

Yes. That’s what the inner loop in the code does. Without it, you get one label for each line.

### Can I print labels for several orders at once?

Yes. Select the orders in Shopify, then use **Print multiple documents**. Test with two orders first, and check that you can still tell which labels belong to which.

### Can I add the price or an expiry date?

You can print the price from the order. Shopify doesn’t keep a batch or expiry date as a standard field on an order line, so you’d need somewhere to store it, such as a metafield.

### Do I need a thermal label printer?

No. Use Option 2 with sticker sheets, or a sheet size the free app supports, such as Avery 5160. One label per page makes sense only on a roll.

**Related:** [Add Barcodes and QR Codes to Shopify Invoices](/blog/pixi-barcode-qr-code-shopify-invoice) · [Auto-Print Shopify Orders on a Star Printer](/blog/pixi-star-printer-auto-print-orders) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Items Missing From a Large Shopify Order’s Invoice?](/blog/shopify-invoice-missing-items-large-orders)
