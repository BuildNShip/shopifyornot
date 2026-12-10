---
title: "How to Translate or Rename Fields on a GST Invoice"
description: "Print Shopify GST invoices in Hindi or another language, or rename invoice labels to suit your accountant, using GST Pro’s translations. What to keep unchanged."
date: "2026-12-06"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Translations", "Invoices", "Hindi", "GST Pro"]
keywords: ["GST Pro invoice translation", "Shopify invoice Hindi", "translate GST invoice"]
readingTime: "5 min read"
cover:
    url: "/blog/translate-gst-invoice-shopify.webp"
    alt: "Poster-style cover: invoice field labels translated and renamed"
---

An invoice is read by your customer, your customer’s accountant, and occasionally a tax officer. Sometimes the default labels do not suit any of them. A Gujarati wholesale buyer may prefer Gujarati. Your CA may want “Taxable value” where the template says something else. GST Pro, the app we build, lets you replace the invoice’s labels with your own text.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store selling to small retailers across Gujarat finds buyers prefer Gujarati on paper bills. The CA still needs tax terms they can read at a glance.

What we do in a case like this: make the labels bilingual under Translations, such as “Invoice / ઇન્વૉઇસ”, and leave GSTIN, HSN, CGST, SGST, and IGST exactly as they are.

## What you can change

Translations in GST Pro cover the **labels** on the invoice: headings like “Invoice”, “Bill to”, “Qty”, “Rate”, and “Total”. They do not change your data, such as product names or addresses, which come from Shopify.

You can use it two ways:

| Use | Example |
| --- | --- |
| **Translate** into another language | “Invoice” → “बीजक” |
| **Rename** in English | “Item” → “Description of goods” |

## Translate the invoice

1. In Shopify, open **GST Pro → Settings → Translations**.

   ![GST Pro’s All Settings page with Translations highlighted.](/blog/gst-pro/uses-of-translations-in-gst-pro-0.webp)

2. You will see a list of the fields used on the invoice.
3. Clear a field and type the translated text.

   ![GST Pro’s Translations page with Hindi labels entered for Discount and Round off.](/blog/gst-pro/uses-of-translations-in-gst-pro-1.webp)

4. Repeat for each field, then click **Save**.
5. Open an order’s invoice to check.

   ![A GST Pro invoice with Hindi labels in its totals section.](/blog/gst-pro/uses-of-translations-in-gst-pro-2.webp)

**Bilingual invoices.** You can type both languages in one label, such as “Invoice / बीजक”. This keeps the invoice readable for everyone, including an auditor.

## Rename column labels

Column headings are renamed the same way. On the stores we set up, they sit in the same Translations list as the other fields.

1. In **GST Pro → Settings → Translations**, find the column label, such as Quantity.
2. Clear it and type your wording, such as “Item” → “Description” or “HSN” → “HSN/SAC”.

   ![GST Pro’s translations with the Quantity label being edited.](/blog/gst-pro/uses-of-translations-in-gst-pro-5.webp)

3. Save, and check an invoice.

   ![A GST Pro invoice with the renamed Quantity column.](/blog/gst-pro/uses-of-translations-in-gst-pro-6.webp)

**Other ways to rename a label.** Translations are not the only route. In **Templates**, click **Customize** on your template: the **Customize panel** has label settings, though what it offers depends on the template. On paid plans, you can also ask **GST Pro AI** in the same editor to change wording in plain language.

## Text that isn’t a label

Translations only change existing labels. To add your own line, such as an LUT declaration on export invoices, use the **custom note** or **footer note** in the Customize panel for text at the bottom of the invoice. For text anywhere else, ask GST Pro AI or edit the template in the **Code Editor**.

## What to keep recognisable

GST law does not prescribe a language for invoices, but [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) does prescribe what an invoice must contain. Whatever you call the labels, the invoice must still clearly show:

- your GSTIN, and the buyer’s if registered;
- the invoice number and date;
- HSN codes;
- taxable value, tax rates, and tax amounts for CGST, SGST, or IGST;
- place of supply for interstate sales.

Keep tax terms like **GSTIN**, **HSN**, **CGST**, **SGST**, and **IGST** as they are, even in a translated invoice. They are what officers and accountants look for.

## Product names in other languages

Translations change labels, not product titles. If you want product names in another language, that comes from Shopify: you could store a translated name in a metafield and print it as an extra line. See [showing metafields on invoices](/blog/show-metafields-shopify-gst-invoice).

## FAQ

### Can I print a GST invoice in Hindi?

Yes. Replace each label under GST Pro Settings → Translations with the Hindi text.

### Is an English GST invoice mandatory?

The rules list required contents, not a language. A bilingual invoice keeps it readable for everyone.

### Can I rename invoice columns without translating?

Yes. Edit the column labels under Settings → Translations, or use the Customize panel or GST Pro AI in Templates.

### Do translations change product names?

No. Labels only. Product names come from Shopify.

**Back to:** [Customize your GST invoice template](/blog/gst-pro-customize-invoice-template).
