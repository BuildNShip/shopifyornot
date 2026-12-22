---
title: "How to Translate or Rename Fields on a GST Invoice"
description: "Print Shopify GST invoices in Hindi or another language, or rename invoice labels to suit your accountant, using GST Pro’s translations. What to keep unchanged."
date: "2026-12-06"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Translations", "Invoices", "Hindi", "GST Pro"]
keywords: ["GST Pro invoice translation", "Shopify invoice Hindi", "translate GST invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/translate-gst-invoice-shopify.webp"
    alt: "Poster-style cover: invoice field labels translated and renamed"
---

An invoice is read by your customer, your customer’s accountant, and occasionally a tax officer. Sometimes the default labels do not suit any of them. A Gujarati wholesale buyer may prefer Gujarati. Your CA may want “Taxable value” where the template says something else. [GST Pro](https://apps.shopify.com/gst-invoice-pro), the app we build, lets you replace the invoice’s labels with your own text, in English or in more than 100 other languages.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are for GST Pro 2.0.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 22, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store selling to small retailers across Gujarat finds buyers prefer Gujarati on paper bills. The CA still needs tax terms they can read at a glance.

What we do in a case like this: make the labels bilingual, such as “Invoice / ઇન્વૉઇસ”, and leave GSTIN, HSN, CGST, SGST, and IGST exactly as they are.

## What you can change

Translations in GST Pro cover the **labels** on a template: headings like “Invoice No.”, “Bill to”, and “Total in words”. They are set per template, so your invoice and your packing slip can use different wording.

They do not change:

- **Order data**, such as product names, customer names and addresses. These print as stored in Shopify.
- **Your own details**, such as your email address, website and social links.
- **Numbers, dates and currency.** Those follow your formatting settings (see below).

You can use translations two ways:

| Use | Example |
| --- | --- |
| **Translate** into another language | “Invoice” → “बीजक” |
| **Rename** in English | “Item” → “Description of goods” |

## Translate the invoice

The [GST Pro guide to translating labels](https://docs.gstproindia.com/docs/translate-invoice-labels-01d12710-f42b-4005-94d3-c47c04a89699) lists Hindi, Bengali, Gujarati, Kannada, Malayalam, Marathi, Punjabi, Tamil, Telugu and Urdu among the languages.

1. In GST Pro, go to **Templates**, open **Invoice** and click **Customize**.
2. In the settings panel, open **Translate labels & content**.
3. Click **Translate All**.
4. Choose a **Language** and click **Translate All** in the small window.
5. Review the preview, then click **Save**.

**Translate All** writes over every field, including wording you typed yourself. Run it first, then make your own changes.

Automatic translation is a starting point. Read the result, especially tax terms, and correct anything that doesn’t match common usage.

**Bilingual invoices.** Translate All gives you the new language only. To keep English as well, edit each field in **Translate labels & content** so it reads “Invoice / बीजक”. This keeps the invoice readable for everyone, including an auditor.

### Labels you can copy

Ask someone who reads the language to check these before you use them: they are common general terms, not official GST translations.

| English | Hindi version | Tamil version |
| --- | --- | --- |
| Tax Invoice | Tax Invoice / कर बीजक | Tax Invoice / வரி விலைப்பட்டியல் |
| Invoice Date | Invoice Date / बीजक दिनांक | Invoice Date / விலைப்பட்டியல் தேதி |
| Ship to | Ship to / भेजने का पता | Ship to / அனுப்பும் முகவரி |
| Description | Description / विवरण | Description / விவரம் |
| Qty | Qty / मात्रा | Qty / அளவு |
| Grand Total | Grand Total / कुल राशि | Grand Total / மொத்தத் தொகை |

Keep labels short: two-language column headings wrap or squeeze the table.

## Rename column labels and totals

Column headings and the labels of the totals lines are **not** in **Translate labels & content**, so Translate All doesn’t change them. Rename them in the [Customize panel](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa), where each one lives:

| Label | Where to rename it |
| --- | --- |
| Column headings (Description, Qty, HS code…) | **Line Items → Line Items Order** |
| IGST, CGST and SGST headings | **Line Items → Tax Split Labels** |
| Totals lines (Total tax, Grand total…) | **Order Totals → Totals Order** |
| **Bill to** heading | **Address → Billing Details** |

These paths are from the default template; other templates have similar sections. Click **Save**, then open an order to check. On paid plans, you can also ask **GST Pro AI** in the same editor to change wording in plain language.

## Check that the script prints

A label can look fine in the editor and still print as empty boxes if the font has no letters for that script.

1. After saving, download one PDF of a real order.
2. Look at every translated label.
3. If you see boxes, go to **Branding and Style → Font Family**, click **Change** and try another built-in font. You can’t upload a font of your own.
4. Download again and check the English text too.

## Pick a date format

Dates aren’t translated. Set them for every template under **Settings → Invoice number & formatting → Date format**. From the [formats doc](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0), for 15 January 2026:

| Style | Prints as | On a translated invoice |
| --- | --- | --- |
| Day first, with slashes | 15/01/2026 | Digits only, reads the same in any language |
| Day first, with dashes | 15-01-2026 | Digits only |
| Day and month name | 15 January, 2026 | Adds an English month name |

GST Pro recommends a day-first format for Indian invoices.

## Text that isn’t a label

Translations only change existing labels. To add your own line, such as an LUT declaration on export invoices, use the **custom note** or **footer note** in the Customize panel for text at the bottom of the invoice. For text anywhere else, ask GST Pro AI or edit the template in the **Code Editor**.

## What to keep recognisable

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what a tax invoice must contain. It doesn’t name a language. It does say the invoice number is a serial of up to 16 characters made of “alphabets or numerals” plus hyphen and slash, so leave it as GST Pro generates it.

GST Pro’s docs note that tax invoices in India are usually issued in English, sometimes alongside a regional language, and suggest checking with your CA before issuing them in a regional language only. Bilingual labels avoid that question.

| Keep as is | Why |
| --- | --- |
| **GSTIN** (yours and the buyer’s) | It identifies you and the buyer; keep it exactly as registered |
| **Invoice number** | Rule 46(b) describes its characters |
| **HSN codes** | Numeric codes your CA matches in returns |
| **CGST, SGST, IGST** | Standard terms; add a translation beside them if you like |
| **Amounts and dates** | GST Pro doesn’t translate them anyway |

Whatever you call the labels, the invoice must still show every required detail. A renamed “Taxable value” must still be the taxable value. Our [GST invoice format guide](/blog/gst-invoice-format) explains each field. Before going regional, ask your CA whether a bilingual invoice suits your B2B buyers, and whether any translated tax term changes its meaning.

## Product names in other languages

Translations change labels, not product titles. If you want product names in another language, that comes from Shopify: you could store a translated name in a metafield and print it as an extra line. See [showing metafields on invoices](/blog/show-metafields-shopify-gst-invoice).

## FAQ

### Can I print a GST invoice in Hindi?

Yes. In the invoice template’s Customize panel, open Translate labels & content, click Translate All and choose Hindi. Then rename the column headings and totals under Line Items and Order Totals.

### Is an English GST invoice mandatory?

Rule 46 lists required contents, not a language. GST Pro suggests checking with your CA before issuing invoices in a regional language only; a bilingual invoice keeps it readable for everyone.

### Can I rename invoice columns without translating?

Yes. Type new names under Line Items → Line Items Order in the Customize panel, or ask GST Pro AI.

### Do translations change product names?

No. Labels only. Product names come from Shopify.

### I’m on the earlier version of GST Pro. Where are translations?

In GST Pro V1, labels were under Settings → Translations. GST Pro keeps a [V1 guide](https://docs.gstproindia.com/docs/uses-of-translations-in-gst-pro-v1-7aac8638-031f-4816-b1aa-eafe3851849c) for it.

**Back to:** [Customize your GST invoice template](/blog/gst-pro-customize-invoice-template).
