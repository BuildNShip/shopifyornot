---
title: "GST Pro Invoice Setup on Shopify: Tax Settings Guide"
description: "Step one of our GST Pro tutorial series: the tax settings to choose after installing GST Pro on Shopify, from app mode and default GST rate to shipping and exports."
date: "2026-12-06"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "Shopify Apps", "India", "Tutorial"]
keywords: ["GST Pro invoice setup", "GST Pro Shopify", "Shopify GST settings India", "Shopify GST invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-setup-guide-shopify.webp"
    alt: "Poster-style cover: four steps to set up GST Pro, from install to the first invoice"
---

We build GST Pro, the GST invoice app for Shopify India, and this series walks through setting it up properly, one task per guide. This first part covers the tax settings that decide how every invoice is calculated. Get these right before you touch templates or reports.

If you are still deciding whether to use GST Pro at all, start with our [GST Pro review](/blog/gst-pro-shopify-app-review), which covers features, pricing, and alternatives.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** Menu names can change between app versions.

## The series

1. **Tax settings** (this guide)
2. [Add HSN codes and GST rates to products](/blog/gst-pro-hsn-codes-gst-rates)
3. [Set GST for clothing and footwear by sale price](/blog/gst-pro-clothing-footwear-gst-slabs)
4. [Customize GST invoice numbers](/blog/gst-pro-invoice-numbers)
5. [Customize the invoice template](/blog/gst-pro-customize-invoice-template)
6. [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers)
7. [Collect GSTIN from B2B customers](/blog/gst-pro-collect-gstin-b2b)
8. [Set up e-invoicing](/blog/gst-pro-e-invoice-setup)
9. [Generate GSTR-1 and GST reports](/blog/gst-pro-gstr1-reports)
10. [Push GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal)
11. [Generate e-way bills](/blog/gst-pro-e-way-bill-shopify)
12. [Record purchases and track ITC](/blog/gst-pro-purchases-input-tax-credit)
13. [Credit notes and cancelled orders](/blog/gst-pro-credit-notes-refunds)
14. [Connect Tally](/blog/gst-pro-tally-integration)
15. [Edit templates with GST Pro AI](/blog/gst-pro-ai-invoice-template)
16. [Connect Claude or ChatGPT](/blog/gst-pro-claude-chatgpt-mcp)

## In-depth guides

- [GST on shipping charges](/blog/gst-on-shipping-charges-shopify)
- [Zero GST on export orders](/blog/zero-gst-export-orders-shopify)
- [Bulk update HSN codes with a CSV](/blog/bulk-update-hsn-codes-csv-shopify)
- [Switching GST invoice apps mid-year](/blog/switch-gst-invoice-app-shopify)
- [Add a UPI QR code to invoices](/blog/upi-qr-code-gst-invoice-shopify)
- [Show Shopify metafields on invoices](/blog/show-metafields-shopify-gst-invoice)
- [Translate or rename invoice fields](/blog/translate-gst-invoice-shopify)
- [Gmail SMTP setup](/blog/gmail-smtp-shopify-invoice-emails)
- [Which email sends your invoices](/blog/gst-pro-invoice-sender-email)
- [Liquid objects and filters for templates](/blog/gst-pro-liquid-cheat-sheet)
- [Automate invoices with Shopify Flow](/blog/shopify-flow-gst-invoice-automation)
- [Bulk print GST invoices](/blog/bulk-print-gst-invoices-shopify)
- [Invoice download button in customer accounts](/blog/shopify-invoice-download-button-customer-accounts)
- [Collect GSTIN in a cart drawer](/blog/collect-gstin-shopify-cart-drawer)
- [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos)
- [File GSTR-1 B2B with the Offline Tool](/blog/gstr1-b2b-offline-tool-shopify)

## Before you start

Shopify calculates tax at checkout, but it does not produce a GST-compliant invoice. Its own [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says so and points merchants to apps. It also asks you to review its default Indian tax rates rather than accept them. Do that first, so the tax customers pay at checkout matches what your invoices will show.

Have these ready:

- your GSTIN and registered business address;
- the HSN code and GST rate for each product, or at least each product category;
- a recent order you can use as a test.

## Step 1: Keep GST Pro in Default mode

GST Pro has two modes. **Default mode** supports every feature. **Invoice Only mode** prints invoices from Shopify’s data with very limited features, and it does not support reports.

Use Default mode. Invoice Only exists for edge cases; if you pick it, you lose the GSTR reports that save most of the monthly work. If your store offers the choice, it is the **Tax Behaviour** option under **Settings → Taxes**.

## Step 2: Choose which products are taxed

Go to **GST Pro → Settings → Taxes** and find **Taxing options**:

![GST Pro’s tax settings with the Taxing options menu open, showing Tax all products and Tax only taxable products.](/blog/gst-pro/difference-between-tax-all-products-and-tax-only-taxable-products-1.webp)

| Option | What it does |
| --- | --- |
| Tax all products | Applies GST to every product, whatever its Shopify “taxable” status |
| Tax only “Taxable” products | Applies GST only to products with **Charge tax on this product** ticked in Shopify |

That checkbox lives in Shopify, on each product, under **Pricing**.

Which to pick: if you sell exempt goods alongside taxable ones and have already set the checkbox correctly in Shopify, choose **Tax only “Taxable” products**. If your Shopify checkboxes are untidy and everything you sell is taxable, **Tax all products** avoids a missed product being invoiced without GST.

## Step 3: Set a default GST rate

Still under **Settings → Taxes**, scroll to **Default GST Rate** and enter the rate most of your products carry, such as 18 or 5.

![The Default GST Rate field in GST Pro’s tax settings.](/blog/gst-pro/how-to-set-gst-rate-to-all-new-products-including-custom-products-2.webp)

This rate is applied automatically to new products, and to custom items added to an order that have no product behind them. Without it, a product you add next month, or a custom line item on a draft order, could be invoiced at the wrong rate until someone notices.

Print a test invoice with a custom item to confirm the rate appears.

A product with no rate of its own in GST Pro falls back to 18%, which is why an order taxed at 5% in Shopify can print at 18% on the invoice. If the menu on the left of the app shows **Products & HSN** instead of **Products**, the GST rate belongs to the HSN code. There, set the default on the **Collection Rules** tab: find **Apply Default HSN**, enable it and choose your HSN.

## Step 4: Decide how shipping is taxed

Go to **GST Pro → Settings → Taxes** and find **Shipping GST**:

![The Automatic Shipping GST checkbox in GST Pro’s tax settings.](/blog/gst-pro/how-to-add-or-edit-shipping-gst-using-gst-pro-app-1.webp)

- **Automatic.** GST Pro applies the highest GST rate among the products in the order to the shipping charge. An order with a 12% item and a 5% item gets 12% on shipping.
- **Manual.** You enter one fixed percentage for shipping on every order.

Automatic follows the common approach of taxing shipping at the rate of the main supply when shipping is bundled with goods. If your accountant has advised a fixed rate, use Manual. Either way, agree it with them before your first filing, because it changes the tax on every order with a shipping fee.

## Step 5: Zero GST on export orders

Under **Settings → Taxes**, turn on **International / Export orders should have zero GST**. Orders shipped outside India will then show GST as zero.

![The International / Export orders should have zero GST checkbox in GST Pro’s tax settings.](/blog/gst-pro/disable-gst-for-international-orders-0.webp)

Exports are zero-rated, but zero-rating has its own conditions, such as exporting under a Letter of Undertaking or paying IGST and claiming a refund. The setting controls the invoice; your CA should confirm which route applies to you.

## Step 6: Check with a test order

Open a recent order and print its invoice. Check:

- your GSTIN, name, and address are correct;
- each item shows the right HSN code and rate;
- an order to your own state shows CGST and SGST, and an order to another state shows IGST;
- shipping carries the GST you expect.

The CGST/SGST versus IGST split follows the place of supply, which for goods is where delivery ends, under [section 10 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html). If you have not added HSN codes yet, that is the next guide.

## Go deeper

- [GST on shipping charges](/blog/gst-on-shipping-charges-shopify)
- [Zero GST on export orders](/blog/zero-gst-export-orders-shopify)
- [Shopify GST: the complete guide for Indian sellers](/blog/gst-for-shopify-sellers-guide)

Shopify’s own checkout tax is set separately: see [Shopify tax settings for India](/blog/shopify-tax-settings-india).

## FAQ

### What is the difference between Default and Invoice Only mode in GST Pro?

Default mode supports all features, including reports. Invoice Only mode prints invoices from Shopify with limited features and no reports. We recommend Default mode.

### How does GST Pro tax shipping?

In Automatic mode it applies the highest GST rate among the order’s products to shipping. In Manual mode it applies a fixed rate you enter.

### Can GST Pro remove GST from international orders?

Yes. Turn on “International / Export orders should have zero GST” under Settings → Taxes.

### What happens to products added after setup?

They take the Default GST Rate you set under Settings → Taxes, as do custom items added to orders.

**Next:** [Add HSN codes and GST rates to products](/blog/gst-pro-hsn-codes-gst-rates).
