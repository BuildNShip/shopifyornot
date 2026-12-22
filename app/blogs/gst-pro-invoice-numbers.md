---
title: "How to Customize GST Invoice Numbers in GST Pro"
description: "Part four of our GST Pro series: set a GST invoice number series with prefixes, suffixes, and a new series each financial year, and start from any number."
date: "2026-12-06"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Numbers", "GST", "Tutorial"]
keywords: ["GST Pro invoice number", "Shopify GST invoice number", "invoice number series financial year"]
readingTime: "5 min read"
cover:
    url: "/blog/gst-pro-invoice-numbers.webp"
    alt: "Poster-style cover: an invoice number format with prefix, starting number and yearly reset"
---

A Shopify order number is not a GST invoice number. GST law needs a consecutive series that is unique for each financial year, and most businesses want their own prefix on it. GST Pro, the app we build, lets you set a series for each financial year and start it from any number you choose.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 4 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## What the law asks for

Under [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), an invoice needs a consecutive serial number:

- no longer than 16 characters;
- made of letters, numbers, hyphens (-), and slashes (/);
- unique for the financial year.

Keep that 16-character limit in mind when you choose a prefix. `INV/2026-27/00001` is 17 characters and too long; `IN/26-27/00001` fits.

## Set up your invoice series

1. In GST Pro, go to **Settings → Invoice number & formatting** and choose **Custom invoice numbers**.

   ![The Invoice number format setting in GST Pro with Custom Invoice Numbers selected and a table of financial years.](/blog/gst-pro/customize-invoice-number-1.webp)

2. Pick the financial year to edit, or click **Add** to set up a new one.
3. Enter a **prefix** and **suffix**. To run your own series instead of Shopify’s order numbers, turn on **Start with custom number every financial year** and enter the **First invoice number**.
4. Check the **preview** and adjust until the sample looks right, then save.

   ![The Add new invoice format dialog in GST Pro with prefix, suffix, first invoice number, and a preview.](/blog/gst-pro/customize-invoice-number-2.webp)

Because each financial year has its own settings, you can set next year’s prefix in advance, such as moving from `26-27` to `27-28`, and it will apply from April 1.

## Start the series from a specific order

Sometimes the series has to begin at a particular order: you installed GST Pro mid-year, or your previous tool already issued invoices up to a number.

GST Pro always counts forward from the first order in April. Whatever you enter as the first invoice number goes to that first April order, and every order after it gets the next number in sequence. To make a particular order land on a particular number, work backwards:

> **Starting number = desired number − (order position − 1)**

**Example.** You want the 1,235th order of the year to be invoice #1.

- Starting number = 1 − (1,235 − 1) = **−1,233**
- Enter −1233 as the **First invoice number**.

Negative numbers are allowed for exactly this case. Earlier orders get numbers below 1, which you will not issue, and the 1,235th becomes #1.

**Example.** Your old tool stopped at invoice 540, and GST Pro takes over at the 600th order of the year. You want that order to be 541.

- Starting number = 541 − (600 − 1) = **−58**

Print the invoice for that order to confirm before going live.

## Tips

- **Do not change the series mid-year** once invoices are out. Gaps and repeats are what an auditor looks for.
- **Refunds have their own documents.** Credit notes are issued against the original invoice; see [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) and our guide to [credit notes in GST Pro](/blog/gst-pro-credit-notes-refunds).
- **Several GSTINs.** If you are registered in more than one state, each registration needs its own series. Plan prefixes per location.
- **Ignore the legacy guide.** GST Pro’s older method lives under “Customize Invoice Numbers (Legacy)” in the docs. The financial-year settings above replace it.

## Go deeper

- [Switching GST invoice apps mid-year](/blog/switch-gst-invoice-app-shopify)

Format saved but the order number still prints? See [why your custom invoice number isn’t showing](/blog/custom-invoice-number-not-showing).

Before a new financial year starts, read [orders around March 31](/blog/march-31-april-1-orders-gst-year). Opening a new store? See [test orders and invoice numbers](/blog/shopify-test-orders-gst-invoice-numbers).

Want a fresh 001 each month? See [whether GST invoice numbers can restart every month](/blog/restart-gst-invoice-number-every-month).

With a second store on the same GSTIN, [give each store its own prefix](/blog/two-shopify-stores-one-gstin).

Rebuilding on a new Shopify account? See [invoice numbers when you move to a new store](/blog/new-shopify-store-gst-invoice-numbers).

## FAQ

### Can I add a prefix to GST invoice numbers in GST Pro?

Yes. Go to **Settings → Invoice number & formatting**, choose **Custom invoice numbers** and add a prefix and suffix.

### Can the invoice number restart every financial year?

Yes. Each financial year has its own format, and the count runs forward from the first order in April. Set up a series for each year.

### Which order gets the first invoice number?

The first order in April. The number you enter goes to that order, and the count runs forward from there.

### How long can a GST invoice number be?

Up to 16 characters, using letters, numbers, hyphens, and slashes, under Rule 46.

**Next:** [Customize the invoice template](/blog/gst-pro-customize-invoice-template).
