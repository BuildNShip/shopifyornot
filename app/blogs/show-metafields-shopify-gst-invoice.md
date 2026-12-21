---
title: "How to Show Shopify Metafields on GST Invoices"
description: "Print product and variant metafields such as size, material, or batch number on Shopify GST invoices: create the metafield, then add it in GST Pro."
date: "2026-12-02"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Metafields", "Invoices", "GST Pro", "Shopify"]
keywords: ["GST Pro invoice metafields", "Shopify metafields on invoice", "Shopify invoice custom fields"]
readingTime: "5 min read"
cover:
    url: "/blog/show-metafields-shopify-gst-invoice.webp"
    alt: "Poster-style cover: a jewellery tax invoice showing purity, weight and hallmark metafields"
---

Shopify products have a fixed set of fields: title, price, SKU, and a few more. Many stores need more on the invoice: a jewellery store needs purity and weight, a clothing brand needs size and fabric, a supplement brand needs a batch number. Metafields are Shopify’s way to store that extra data, and GST Pro can print them on each invoice line.

We build GST Pro, the GST invoice app for Shopify India. This guide covers both halves: creating the metafield in Shopify and showing it on the invoice.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A jewellery store needs purity and net weight on every invoice line, because customers ask for them for insurance and resale. The details are in product descriptions, not on the invoice.

What we do in a case like this: create variant metafields for purity and net weight in Shopify, fill them with a bulk edit, and add `Purity | custom.purity, Net weight | custom.net_weight` under variant metafields in the template. Then we open an invoice with several variants to check each line picks up its own values.

## What a metafield is

A metafield is a custom field with three parts:

- a **namespace**, which groups related fields, usually `custom`;
- a **key**, the field’s name, such as `material`;
- a **value**, filled in per product or per variant.

Together the namespace and key identify it: `custom.material`.

**Product or variant?** Use a product metafield when the value is the same for every variant (material, country of origin). Use a variant metafield when it changes per variant (size, weight, batch).

## Step 1: Create the metafield in Shopify

1. In Shopify admin, go to **Settings → Metafields and metaobjects**.
2. Choose **Products** or **Variants**.
3. Click **Add definition**, give it a name, and note the namespace and key Shopify creates, such as `custom.material`.
4. Pick a type, such as single-line text.
5. Save.

Then fill in the value on each product or variant. Shopify’s [metafield definitions guide](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/creating-custom-metafield-definitions#create-a-custom-definition) covers the details.

For many products, fill values in bulk with Shopify’s bulk editor or a CSV import rather than one at a time.

## Step 2: Show it on the invoice

1. In GST Pro, go to **Templates**, choose your template, and click **Customize**.

   ![GST Pro’s Templates page with the Customize button on the selected invoice template.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-0.webp)

2. Select **Line items**.

   ![The Customize template menu in GST Pro with Line items highlighted.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-1.webp)

3. Turn on **Show product metafields**, **Show product variant metafields**, or both.
4. In the box under each, enter the fields in the format `Label | namespace.key`.

   ![Metafields entered as Size | custom.size in GST Pro’s product and variant metafield boxes.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-3.webp)

5. Click **Save**.

   ![A GST Pro invoice with the size metafield printed under the item name.](/blog/gst-pro/how-to-show-product-and-variant-metafield-in-gst-pro-invoice-5.webp)

The part before the pipe (`|`) is the heading printed on the invoice. The part after it is the metafield. For example:

```text
Material | custom.material
```

prints “Material” with each product’s material value.

To add several, separate them with commas:

```text
Size | custom.size, Fabric | custom.fabric, Batch | custom.batch_number
```

Open an order and view its invoice to check.

**Don’t see these settings?** The settings in the Customize panel depend on the template you chose, so some templates have no metafield boxes. For those, ask **GST Pro AI** in the template editor (paid plans) to add the metafield, or turn on the **Code Editor** and add it in Liquid. GST Pro’s Liquid has three filters for this: `metafield_value` (the formatted value), `metafield_label` (its label), and `metafield_has_value` (whether it has a value, so you can skip empty ones).

**Order metafields.** GST Pro can also show order metafields, for details that belong to the whole order rather than a line item. Use the same routes: a setting if your template has one, otherwise GST Pro AI or the Code Editor.

## Ideas by store type

| Store | Useful metafields |
| --- | --- |
| Clothing | Size, fabric, care instructions |
| Jewellery | Purity, gross and net weight |
| Supplements and food | Batch number, expiry date |
| Electronics | Model number, warranty period |
| Handmade | Artisan name, region |

## Troubleshooting

- **Nothing prints.** Check the namespace and key match exactly, including underscores. `custom.batch_number` and `custom.batchnumber` are different fields.
- **Printed for some items only.** The value is empty on the others. Fill it in, or accept a blank.
- **Product versus variant.** A variant value will not appear if you only turned on product metafields.

## FAQ

### Can GST Pro show Shopify metafields on invoices?

Yes. Turn on product or variant metafields under Line items in the template, and list them as `Label | namespace.key`.

### How do I find a metafield’s namespace and key?

In Shopify admin, under Settings → Metafields and metaobjects, open the definition. It shows the namespace and key, such as `custom.size`.

### Can I show more than one metafield?

Yes. Separate each `Label | namespace.key` entry with a comma.

### Should I use a product or variant metafield?

Product for values shared by every variant, variant for values that change, such as size or batch.

**Back to:** [Customize your GST invoice template](/blog/gst-pro-customize-invoice-template).
