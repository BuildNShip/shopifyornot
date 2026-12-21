---
title: "Currency Formats for International Shopify Orders"
description: "Part 14 of our Pixi series: set the currency and currency format on Shopify invoices in Pixi Settings, and use money_format in code for a custom format."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Currency", "International", "Tutorial"]
keywords: ["Pixi Order Printer currency format", "Shopify invoice currency", "Shopify money format invoice", "international order invoice"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-currency-format-international-orders.webp"
    alt: "Poster-style cover: 'One store, every currency' in ochre beside Pixi's Standards and Currency settings."
---

The first time a customer abroad orders from you, the invoice suddenly matters in a new way. They read the totals in their own terms, and a confusing currency or number format makes even a correct invoice look wrong. Pixi Order Printer, the app we build, lets you set the currency and how amounts are written on your documents.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 11, 2026.** This is part 14 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

By [part 13](/blog/pixi-barcode-qr-code-shopify-invoice), Nisha’s packing slips had barcodes for Arjun and a QR code to her care page. Then a few orders arrived from customers outside India, after a gifting post was shared abroad.

One of those customers replied to her invoice email asking which currency the total was in, and why the number was written the way it was. The invoice was correct, but it didn’t read clearly to someone outside her usual market. Nisha decided to look at how Pixi shows currency before more overseas orders came in.

## Why it matters

Currency is the part of an invoice people check most carefully. A missing symbol, an unexpected separator or decimals in the wrong place can make a customer doubt the amount, and a doubted invoice turns into an email you have to answer.

Pixi gives you two levels of control: a store-wide setting for the currency and its format, and a code-level filter when one template needs something different.

## When to use it

- **Use Settings** to change the currency shown on invoices and pick one of the standard formats for every document.
- **Use the code filter** when a template needs its own format, such as a specific symbol before the amount.
- If you want other order details on the invoice, such as product metafields, see [part 12](/blog/pixi-show-metafields-on-invoice).

## Set the currency and format in Settings

1. Click **Settings** in the left sidebar of the Pixi app.
2. Under **Standards & Currency**, find **Currency format**. The currency symbol is part of the format, so type the symbol you want with a variable from **See available variables**, for example `Rs. {{amount}}`.
3. Press **Save** in the top-right corner.

   ![Pixi’s Standards & Currency settings with the Date format and Currency format fields.](/blog/pixi/currency-0.webp)

The docs also refer to this setting as **Settings → Standards & Currency → Currency format**.

### Currency format variables

Pixi replaces each variable with the amount from Shopify.

| Variable | What it shows |
| --- | --- |
| `{{ amount }}` | Amount with decimals |
| `{{ amount_with_comma_separator }}` | Amount with decimals and comma separator |
| `{{ amount_no_decimals }}` | Amount without decimals |
| `{{ amount_no_decimals_with_comma_separator }}` | Amount without decimals and comma separator |
| `{{ amount_with_apostrophe_separator }}` | Amount with apostrophe separator |

## Set a custom format in a template

When one template needs its own format, change it in the code.

1. Click **Templates** in the left sidebar.
2. Select your template and click **Customize**.
3. Open the **Code editor** (on the **Liquid** tab).
4. In the billing section of the invoice, add a money filter to the amount.

   ![Pixi’s code editor with a money_format filter on an amount, beside the invoice preview.](/blog/pixi/currency-1.webp)

The docs example replaces:

```liquid
{{ order.totalPriceSet.presentmentMoney.amount }}
```

with:

```liquid
{{ order.totalPriceSet.presentmentMoney.amount | money_format: '${{amount}}' }}
```

Code editing is a Plus plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused.

## Tips

- **Try Settings first.** A format from the variables list applies to every document and needs no code.
- **Check every amount.** If you add a filter in code, apply it to each total in the billing section, not just one, so the invoice reads consistently.
- **Preview a real order.** Look at an international order in the preview before you save.

## How Nisha uses it now

Nisha set her currency format in Settings using one of the listed variables, and now her overseas invoices read the way her customers expect. With her store now selling to boutiques, market shoppers and customers abroad, she asked a developer friend to build one custom template her whole team could adjust without code.

For the customs paperwork, see [commercial invoices for international orders](/blog/shopify-commercial-invoice-customs).

## FAQ

### How do I change the currency on a Shopify invoice?

In Pixi Order Printer, click Settings, set **Currency format** under Standards & Currency to the symbol and variable you want (for example `Rs. {{amount}}`), and press Save.

### How do I change the currency format on invoices?

In Pixi Settings, replace the default `{{amount}}` in the currency format with one of the available variables, such as `{{ amount_with_comma_separator }}`.

### Can I show amounts without decimals on a Shopify invoice?

Yes. Use `{{ amount_no_decimals }}` or `{{ amount_no_decimals_with_comma_separator }}` as the currency format in Pixi Settings.

### How do I use money_format in a Pixi template?

In the template’s Code editor (**Customize → Code editor**), add `| money_format: '${{amount}}'` to an amount, as in the docs example for the order total.

### Does a custom currency format in code need the Plus plan?

Yes. Code editing is a Plus plan feature, and on lower plans a template with code changes stops printing.

**Next:** [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates).
