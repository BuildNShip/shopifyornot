---
title: "Print a GST Invoice on a 4x6 Thermal Label"
description: "4x6 invoice print on a thermal label: the font size, columns and print settings to use, what the tax invoice must still show, and when a packing slip is better."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Thermal Printer", "Printing", "Invoice Template", "Packing Slip"]
keywords: ["4x6 invoice print", "gst invoice thermal printer", "4x6 gst invoice", "thermal label invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-4x6-thermal-label.webp"
    alt: "Poster reading “4x6 label GST invoice” beside a checklist: paper – 4 x 6 in; font – bigger; columns – fewer; margins – none"
---

For a clean 4x6 invoice print, enlarge the text to about 14–16 px, hide the columns you can spare, then set the paper to 4 × 6 in (100 × 150 mm) with no margins. A GST invoice on a label is fine as long as every required detail is still there and readable. If the label is only for packing, print a packing slip and email the invoice instead.

The steps use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s team at Saanjh Cotton Co. in Bengaluru already prints courier labels on a 4 × 6 thermal printer. For every kurta order they then walk to the office laser printer for an A4 invoice. She wanted both from the same machine. Her first try squeezed the A4 invoice onto a label, and nobody could read the GSTIN.

## Invoice or packing slip?

Decide this first, because they need different layouts.

| | Tax invoice on a label | Packing slip on a label |
| --- | --- | --- |
| **What it’s for** | The legal document for the sale | Telling the packer what goes in the box |
| **Tax details** | All of them | None |
| **Fits on 4 × 6** | Short orders | More items, in larger text |
| **Invoice still needed?** | No, this is it | Yes, send it another way |

GST Pro’s [label printer guide](https://docs.gstproindia.com/docs/print-on-a-label-or-thermal-printer-1c8be79d-f161-48dd-9080-2b5fea25a05b) suggests starting from the packing slip for shipping labels, because it has no tax columns. Does the invoice have to go in the box at all? We cover that in [bulk printing GST invoices](/blog/bulk-print-gst-invoices-shopify).

## What a 4 × 6 invoice must still show

Paper size doesn’t change [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html). Before you hide anything, make sure these stay:

- your name, address and GSTIN;
- invoice number and date;
- the buyer’s name, address and GSTIN, if they’re registered;
- HSN code, where it applies to you;
- description and quantity;
- total value and taxable value, after any discount;
- tax rate and amount, split into CGST and SGST, or IGST;
- place of supply with the State name, for inter-State sales;
- delivery address, where it differs from the place of supply;
- whether tax is payable on reverse charge;
- signature or digital signature. An electronic invoice doesn’t need one, but a printed label may, so ask your CA.

For a consumer order under ₹50,000, the rule asks for the buyer’s address only if they request it. Our [GST invoice format guide](/blog/gst-invoice-format) explains each field and when HSN codes are needed.

**B2B orders with an e-invoice** also need the QR code that carries the IRN. A code squeezed onto a crowded label may not scan. We’d keep those on A4.

## Set up the template for a 4x6 invoice print

The template you edit is the one every invoice uses, whether printed, downloaded or emailed. If you also want a normal A4 PDF for customers, read the next section before you start.

1. In GST Pro, go to **Templates**, open **Invoice** and click **Customize**.
2. Open **Branding and Style**. Raise **Body Font Size** and **Heading Font Size** to around 14 to 16 px.
3. In **Overview → Logo**, reduce **Logo Width** or turn off **Show Logo**.
4. In **Line Items → Options**, turn off **Show Product Image**. Turn off vendor, weight and barcode too if you don’t need them.
5. In **Line Items → Line Items Order**, click the eye icon on spare columns.
6. In **Footer**, turn off social links and extra notes.
7. Shorten the terms under **Notes** to one line.
8. Preview your longest common order and click **Save**.

Which columns can go? Keep description, quantity, HSN, taxable value, GST and total. If the total and taxable value are there, unit price and discount are the first to consider, but if you give a discount, it has to be recorded on the invoice. See [showing MRP and discount](/blog/mrp-discount-on-gst-invoice).

### If you want A4 for email and 4 × 6 for the box

Each document type has one active template. Printing and emailing both use it, so one invoice design can’t be A4 for the customer and 4 × 6 for the packer at the same time. These two setups work:

- **Invoice stays A4, packing slip becomes 4 × 6.** Customers get the full invoice by email and the box gets a slip. This suits most stores.
- **Invoice becomes 4 × 6 everywhere.** The emailed PDF uses the compact design too.

### Ask GST Pro AI for a label layout

If resizing isn’t enough, [GST Pro AI](/blog/gst-pro-ai-invoice-template) can rebuild the layout on any paid plan. Turn on **Code Editor**, open the **AI** tab and describe the label:

- “Redesign this packing slip for a 4 × 6 inch thermal label. One column, large text, no images.”
- “Redesign this invoice for a 4 × 6 inch label in one column. Keep GSTIN, invoice number, date, HSN, taxable value, tax rate, tax amounts and total. Black text only.”

Check the preview against the list above, then click **Save**. Leave **Code Editor** on, or your documents go back to the original design.

## Set the paper size and scale

1. Click **Print** on an order and tick the document you want.
2. In the browser’s print dialog, choose your label printer.
3. Open **More settings** and set:

| Setting | Value |
| --- | --- |
| Paper size | 4 × 6 in (100 × 150 mm) |
| Margins | None or Minimum |
| Scale | Fit to page, or lower it until it fits |

4. Print one label before you print a batch.
5. Save this as a print preset, so you don’t set it every time.

If 4 × 6 isn’t in the list, the size usually has to be added in the printer’s own settings on your computer. Thermal printers print in black, so gray shading and colored text come out badly. Use plain black.

If a second label comes out, the content is too tall. The fixes are the same as for [an invoice that prints on two pages](/blog/gst-invoice-two-pages-one-page).

## Can the label carry a QR code?

In GST Pro’s default invoice template, **Overview → QR Code** adds one that links to the order page, invoice number, order name or tracking link. There’s a **Barcode** option as well, which can hold the invoice number, order name or tracking number.

The docs list those settings for the invoice. Other document types have similar sections, so look in the packing slip’s **Overview** too. If it isn’t there, ask GST Pro AI to add it: templates support both QR codes and barcodes. Scan a printed one before you rely on it.

## Shopify’s own option

If you only need a packing slip, you may not need an app. Shopify can [print packing slips on 4 × 6 thermal paper](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) from the **Orders** page: select the orders, then **Print → Print packing slips**. It isn’t a GST invoice, so customers still need one from elsewhere.

## How Ananya handles it now

She left the invoice as A4 and stopped printing it for consumer orders. Customers get it by email. GST Pro AI rebuilt the packing slip as a single column at 4 × 6: order number, items, sizes and quantities in large text, with a barcode of the order name.

Both labels now come off one printer. Boutique orders are the exception, and still go out with an A4 invoice in the parcel. On a new computer, the team prints one test slip and checks its size before starting the day’s batch.

Print too light or too small? See [fixing faint, blurry or tiny invoices](/blog/invoice-print-faint-blurry-tiny).

For a label with only From and To, see [packing slips in GST Pro](/blog/gst-pro-packing-slips).

For something between a label and A4, see [printing GST invoices on A5](/blog/gst-invoice-a5-paper).

## FAQ

### Is a GST invoice on a 4x6 label valid?

Rule 46 lists the details an invoice must have and doesn’t set a paper size. Keep every required detail and make sure it’s readable.

### Why is my invoice tiny on the label?

GST Pro’s documents are designed for A4, so they’re scaled down to fit. Raise the font size and hide columns before you print.

### What is 4x6 in millimeters?

GST Pro and Shopify both list it as 100 × 150 mm.

### Can I print 4 × 6 labels in bulk?

Yes. Select the orders and print them together. Bulk printing in GST Pro needs the Startup plan or above.

**Related:** [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [How to Edit Your GST Invoice Template with GST Pro AI](/blog/gst-pro-ai-invoice-template)
