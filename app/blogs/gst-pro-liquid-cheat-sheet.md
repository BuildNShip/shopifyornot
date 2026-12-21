---
title: "GST Pro Liquid Cheat Sheet: Objects and Filters"
description: "Every object and filter you can use in GST Pro invoice templates, from money and amount_in_words to qr and metafield_value, plus what the code editor won’t accept."
date: "2026-12-11"
updated: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Liquid", "Invoice Template", "Code Editor"]
keywords: ["GST Pro Liquid", "GST invoice Liquid filters", "Shopify invoice template code", "amount in words invoice"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-liquid-cheat-sheet.webp"
    alt: "Poster-style cover: a Liquid cheat sheet for GST Pro invoice code, from amount_in_words to qr and barcode"
---

GST Pro templates are written in Liquid, the same template language Shopify uses. Most changes never need code: the Customize panel and GST Pro AI cover them. But when you open the Code Editor, you want one page that lists what you can work with. This is that page.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.** This post builds on our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

Ananya runs a D2C kurta store. Her developer is comfortable with Shopify themes and wants to tidy the invoice by hand: print the copy type (Original, Duplicate) in the header, add the total in words for her wholesale buyers, and show a QR code. First he wants to know what exists and what will break.

What we do in a case like this: keep the reference below open, make one change at a time, check it in the preview on a real order, and save only when the invoice still carries every field GST law needs.

## Where the code lives

1. Go to **Templates** and pick the document type: **Invoice**, **Packing Slip**, **Draft Order** or **Refund**.
2. Click **Customize** on your template.
3. Turn on the **Code Editor** switch.

The code editor has three tabs:

| Tab | What it holds |
| --- | --- |
| **Liquid** | The template itself |
| **Query** | The order data the template loads |
| **Schema** | The no-code settings shown in the Customize panel |

If a template shows “This template does not have no-code customizations set up”, it has no schema. Open the **Schema** tab and click **Initialize** to start one. See GST Pro’s page on [no-code customizations](https://docs.gstproindia.com/docs/no-code-customizations-unavailable-b1694fe7-9bbd-4814-a9f2-be0717b2e2ef).

## Objects you can use

From GST Pro’s [Liquid template reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb):

| Object | What it holds |
| --- | --- |
| `order` | The Shopify order (`draftOrder` for draft orders) |
| `settings` | Your GST Pro settings |
| `tax` | The tax breakdown for the invoice |
| `invoiceNumber` | The invoice number |
| `invoiceType` | `original`, `duplicate` or `triplicate` |
| `einvoice` | E-invoice details (IRN, acknowledgement) when generated |
| `supplierAddress` | The seller address used on the invoice |
| `config` | The template’s no-code settings |

Two notes that save time:

- **`invoiceType` is lowercase.** To print “Original” rather than “original”, add the standard `capitalize` filter: `{{ invoiceType | capitalize }}`.
- **Draft orders use `draftOrder`**, not `order`. Code copied from an invoice template into an estimate template needs that change.

Your business details, such as legal name, GSTIN, phone, email and logo, aren’t typed into the template. They come from **Settings → General**, and the store address from **Settings → Addresses**. Change them there, not in code.

## Standard Liquid filters

All standard Liquid filters work, such as `date`, `upcase`, `split`, `plus` and `round`. The full list is in the [LiquidJS filter reference](https://liquidjs.com/filters/overview.html).

## GST Pro filters

GST Pro adds its own filters on top:

| Filter | What it does |
| --- | --- |
| `money` | Formats an amount in your currency format (default `₹ {{ amount }}`) |
| `money_format` | Formats an amount with a currency format and number of decimals you choose |
| `raw_money` | The plain amount, without a currency symbol |
| `amount_in_words` | Writes a number in words |
| `calculate_gst` | The GST breakdown for a line item |
| `qr` | A QR code image, with size and colour options |
| `barcode` | A barcode image, with size and colour options |
| `image_url` | Resizes an image URL |
| `icon_tag` | Renders an icon |
| `metafield_value` | A metafield’s formatted value |
| `metafield_label` | A metafield’s label |
| `metafield_has_value` | Whether a metafield has a value |

Which one to reach for:

- **Totals and prices:** `money` for the normal invoice look, `raw_money` when you need the bare number (inside a payment link, for example), and `money_format` when one amount needs a different format or number of decimals from the rest.
- **Total in words:** `amount_in_words`, handy if your wholesale buyers ask for the total in words.
- **Metafields:** check `metafield_has_value` first so an empty metafield doesn’t leave a bare label, then print `metafield_label` and `metafield_value`.

The reference names the options for `money_format`, `qr` and `barcode` but doesn’t show their exact argument syntax, and the same goes for the metafield filters. Rather than guess, ask [GST Pro AI](/blog/gst-pro-ai-invoice-template) to write that line, then read the code it produces. For product and variant metafields you don’t need code at all: turn them on under **Line items** with `Label | namespace.key`, as in [showing metafields on invoices](/blog/show-metafields-shopify-gst-invoice).

## A worked example from the docs

The best real example of GST Pro Liquid in the docs is the UPI payment code from the [UPI QR code guide](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb). It goes in the **Liquid** tab and shows how objects and filters fit together:

```liquid
{% assign upi_note = invoiceNumber | url_encode %}
{% assign upi_link = 'upi://pay?pa=yourname@bank&pn=Your%20Business%20Name&cu=INR&am=' | append: tax.totals.totalPrice | append: '&tn=' | append: upi_note %}
<img src="{{ upi_link | qr }}" width="120" height="120" alt="UPI payment QR code">
```

- `tax.totals.totalPrice` is the order’s current total. Use `tax.totals.totalOutstanding` for the balance due.
- `url_encode` makes the slashes in an invoice number safe inside a link.
- `append` joins the pieces.
- `qr` turns the finished link into an image, so it goes inside `src`.

Setting it up end to end is covered in [adding a UPI QR code to GST invoices](/blog/upi-qr-code-gst-invoice-shopify).

## What the code editor won’t accept

- **No `include`, `render` or `layout` tags.** Keep each template in a single file.
- **A field the query doesn’t load can’t print.** If something comes out blank on an order that has it, check the **Query** tab. Our post on [order notes and tags on invoices](/blog/gst-pro-order-notes-tags-invoice) walks through this.

## Saving and undoing

Nothing changes until you click **Save**. After that, every invoice uses the new template the next time it’s printed, downloaded or sent, including invoices for older orders. PDFs you already downloaded or sent stay as they were.

To start over, turn on the **Code Editor** switch and click **Reset**. That returns the template to the latest original version and can’t be undone, so copy your code somewhere safe first.

Whatever you change, keep the fields [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires on a tax invoice, including your GSTIN, HSN codes, taxable value, tax rates and amounts, and place of supply for interstate sales.

For totals in words and Indian commas, see [amount in words on a GST invoice](/blog/amount-in-words-gst-invoice).

## FAQ

### What template language does GST Pro use?

Liquid, the same language Shopify uses. GST Pro’s docs point to LiquidJS for the standard filters, and those work alongside GST Pro’s own.

### How do I show the amount in words on a GST invoice?

Use GST Pro’s `amount_in_words` filter on the amount in the template’s Liquid tab, or ask GST Pro AI to add a “total in words” line for you.

### Can I use include or render in a GST Pro template?

No. The `include`, `render` and `layout` tags aren’t supported. Keep the whole template in one file.

### How do I print “Original” or “Duplicate” on the invoice?

Use the `invoiceType` object. It holds `original`, `duplicate` or `triplicate` in lowercase, so add `capitalize` to print it with a capital letter.

### Why does a field print blank after I add it?

The template’s query probably doesn’t load that field. Check the Query tab in the Code Editor, or ask GST Pro AI to add the field to the query.
