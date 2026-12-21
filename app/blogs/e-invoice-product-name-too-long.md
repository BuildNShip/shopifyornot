---
title: "E-Invoice Fails on a Long Product Name or Service Item"
description: "E-invoice product description too long? The portal allows 300 characters and no double quotes. Shorten the name, fix service codes and push the order again."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "HSN Codes", "Troubleshooting"]
keywords: ["e-invoice product description too long", "e-invoice product name 300 characters", "e-invoice service item sac code", "irp hsn does not belong to goods"]
readingTime: "8 min read"
cover:
    url: "/blog/e-invoice-product-name-too-long.webp"
    alt: "Poster reading “Name too long?” beside a checklist: limit – 300 characters; title – shorten; service – SAC code; then – try again"
---

Is your e-invoice product description too long? The portal accepts 3 to 300 characters per item, and one bad line rejects the whole invoice. It also refuses the double quote mark, which is easy to miss in names like `King 78" x 72"`. Shorten the product name in Shopify, take out the quote marks, and check the item’s code before you push again.

Service lines such as stitching need a service code, not the HSN of a kurta. This guide covers both in [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [e-invoice portal’s invoice schema](https://einv-apisandbox.nic.in/version1.03/generate-irn.html), its [error list](https://einvoice1.gst.gov.in/others/geterrorcodes/INV) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru e-invoices its business orders. A homestay in Coorg ordered king-size bed linen sets, and also sent in 12 of its own old duvet covers to be shortened. Her team added the shortening as a custom item called “Stitching”.

The order wouldn’t get an IRN. The bed linen’s name was a full paragraph, written that way so shoppers could find it in search. The stitching line had picked up the store’s bed linen HSN.

## What the portal accepts for each item

These limits come from the government’s published schema, whichever app you use.

| Field | Rule | What goes wrong |
| --- | --- | --- |
| Product description | 3 to 300 characters | A very long name, or a one-letter custom item |
| Characters in the description | No double quote `"` and no backslash `\` | Sizes in inches, such as `60"` |
| HSN or SAC code | Digits only: 4, 6 or 8 | A missing code, spaces or a 5-digit code |
| Is it a service? | Y or N on every item | A service code on a line marked as goods, or the reverse |

GST Pro asks for a [6 or 8 digit code](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) on every product, so use that and not 4 digits.

## Find the cause from the error

1. In GST Pro, open **B2B & e-Invoicing** and find the order. If an automatic e-invoice didn’t go through, it shows **Failed**, with a **Review invoice** button.
2. Look at step 1, **Verify details**. Errors GST Pro has found are shown there.
3. If the rejection came from the portal in step 2, read the text and match it below.

| What the message says | Look at |
| --- | --- |
| It mentions length, a pattern, or the description (`PrdDesc` is the portal’s name for that field) | The product name |
| *The HSN does not belong to Goods* (3047) | A service code on a line sent as goods |
| *The HSN does not belong to Service* (3048) | A goods code on a line sent as a service |
| *The portal needs 6 or 8 digit HSN or SAC codes* | A code that’s too short |

The portal says that when data doesn’t fit its schema, the error text gives the check that failed. So read the whole message, not only the number. For other errors, see [GST Pro e-invoice errors](/blog/gst-pro-e-invoice-errors).

## E-invoice product description too long: how to shorten it

### Why Shopify names get this long

A Shopify line can be a product title plus a variant title, and the variant title joins every option. A name written for search, with three long options after it, adds up quickly.

| | Title | Variant | Together |
| --- | --- | --- | --- |
| **Before** | “Handloom Cotton Bed Linen Set for King Size Beds, One Fitted Sheet, One Duvet Cover with Coconut Shell Buttons and Two Pillow Covers, Hand Block Printed in Natural Indigo, Pre-Washed, 300 Thread Count, Made in Karnataka, Hotel and Homestay Collection” | `King 78" x 72", Deep Pocket 12" / Indigo with White Border / Monogram on Pillow Covers` | 339 characters |
| **After** | “Cotton Bed Linen Set, King, Block Print Indigo” | `78 x 72 in / Indigo / Monogram` | 79 characters |

The first one breaks both rules: it’s over 300, and it has quote marks. GST Pro’s docs don’t say exactly which parts of the name go to the portal, so keep the title and variant together under 300.

### Fix the product for future orders

1. In Shopify, go to **Products** and open the product.
2. Shorten the **Title** to what it is, the material and one key detail. Move the rest to the description, where shoppers can still read it.
3. Shorten the option values. Write `78 x 72 in`, not `78" x 72"`.
4. Click **Save**.

Keep the name specific enough to describe the goods, because [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for a description on the invoice. 

### Fix the order that’s already stuck

Renaming the product may not change this order. Shopify keeps the title [as it was when the order was created](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem). In step 1, GST Pro’s docs describe editing the **Bill to** details, the HSN and the GST rate, but not the item’s name.

If the order hasn’t been fulfilled, you can swap the line:

1. Rename the product first.
2. Open the order in Shopify and click **Edit**.
3. Click **Product**, add the renamed product with the same variant and quantity, and click **Done**.
4. Remove the old line with the **×**.
5. Check the total before you update. [Discounts don’t always carry over](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products), and shipping isn’t recalculated.
6. Go back to **B2B & e-Invoicing**, check step 1 and push again.

If the order has shipped, or the buyer already has an invoice for it, don’t swap lines on your own. Send GST Pro support the order number and the full error text, and ask your CA before any issued document changes.

## Stitching, fitting and other service lines

A service has its own code, called a SAC. CBIC’s [classification of services](https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST-Annexure.pdf) puts all services in Chapter 99, so a SAC starts with 99. The code for a kurta starts with 61 or 62.

A line you type into an order is a custom item, with no product behind it. If you’ve set a default HSN, GST Pro [gives custom items that code and its rate](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b). That’s wrong for a service. An e-invoice can go through with the wrong code, so don’t treat an IRN as proof that the line is right.

To correct one order:

1. Open the order’s print page in GST Pro and click **Edit HSN & GST**.
2. Click **Edit HSN** next to the custom item and choose the service code. The change is saved for that order only.
3. If the code isn’t in your list, add it with its rate under **Products & HSN → All HSN’s** first.
4. Give the item a clear name of three characters or more, such as “Alteration of duvet covers”.
5. Generate the e-invoice and check that line in step 1 before you push.

If the portal still answers with 3047 or 3048, the code and the goods-or-service mark don’t agree. GST Pro’s docs don’t describe a setting for that mark. Check the code, then send support the order number.

**Is it really a service?** Not always. Altering the customer’s own item is one. Stitching a garment from your fabric is usually part of selling the garment, so a separate “stitching” line may be the wrong approach. Our guide to [GST on custom stitching and alterations](/blog/gst-custom-stitching-alterations) covers the codes and rates. Confirm yours with your CA.

If you sell a service often, create a product for it and set its code once.

## Check your catalog before the next order

1. Export your products from Shopify as a CSV.
2. Add a column with the length of each title (`=LEN(A1)` in a spreadsheet) and sort by it.
3. Look at anything over 150 characters, then at its option values.
4. Search the titles and options for `"`.

Aim for titles under about 80 characters. That’s our suggestion, not a rule.

## How Ananya handles it now

She renamed the bed linen set and changed the size option to `78 x 72 in`. The order hadn’t shipped, so she swapped the line, checked that the total was the same, and pushed again.

Her CA confirmed that shortening the homestay’s own duvet covers was a service and gave her the code to use. She set it on that order, then created an “Alteration” product with the code saved.

New products now follow one naming pattern: type, size, color. Her team turns on **Automatically generate e-invoices** and looks for **Failed** on the **Orders** tab every evening, so a bad name is found the same day.

## FAQ

### What is the character limit for a product name in an e-invoice?

300 characters for each item’s description, with a minimum of 3, according to the portal’s published schema.

### Which special characters are not allowed in an e-invoice?

The double quote `"` and the backslash `\`. Write “in” or “inch” for inches.

### Can I edit the product name inside GST Pro before pushing?

The docs describe editing the buyer’s details, HSN and GST rate in step 1, but not the item’s name. Change it in Shopify.

### Do services need an HSN code on an e-invoice?

They need a service code, which starts with 99. It goes in the same field as the HSN.

**Related:** [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors) · [How to Set Up E-Invoicing on Shopify with GST Pro](/blog/gst-pro-e-invoice-setup) · [Credit Note E-Invoice Errors: 2305, 2189 and No HSN](/blog/credit-note-e-invoice-errors) · [GST on Custom Stitching and Alterations](/blog/gst-custom-stitching-alterations)
