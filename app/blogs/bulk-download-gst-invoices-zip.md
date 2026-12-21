---
title: "Bulk Download GST Invoices as a ZIP From Shopify"
description: "Bulk download GST invoices from Shopify as a ZIP with a separate PDF for each order: date ranges, the 2,000-order limit, file names and a ZIP that never came."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Bulk Download", "Invoices", "Record Keeping"]
keywords: ["bulk download gst invoices", "download all shopify invoices", "gst invoice zip download", "gst invoice pdf bulk"]
readingTime: "7 min read"
cover:
    url: "/blog/bulk-download-gst-invoices-zip.webp"
    alt: "Poster reading “All invoices one ZIP” beside a checklist: orders – pick dates; limit – 2,000 orders; download – as ZIP; arrives – by email"
---

To bulk download GST invoices from Shopify, open **Orders** in [GST Pro](https://apps.shopify.com/gst-invoice-pro), click **Bulk download as ZIP**, choose a date range and enter your email. You get a ZIP with a separate PDF for each order, for up to 2,000 orders per export. This guide covers splitting bigger periods, naming the files, and what to do when the ZIP doesn’t arrive.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [bulk ZIP guide](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926) on December 21, 2026.** The feature is in early access: it’s free for now and may move to a paid plan later.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling kurtas, T-shirts and bed linen. Her CA asks for every sales invoice and credit note from April to September, as separate PDFs named by invoice number. That’s about 2,600 orders.

She picks the whole six months and the export stops, because it’s over the limit. She tries a shorter range, sees no email after ten minutes and clicks the button twice more. Now she isn’t sure what’s running.

## ZIP or bulk print: which one do you need?

| | Bulk ZIP | Bulk print |
| --- | --- | --- |
| What you get | One PDF per order, inside ZIP files | One long PDF or printout |
| Orders at a time | Up to 2,000 | Up to 250 |
| How you pick orders | Date range and filters | Tick orders in the list |
| Delivered | Links by email and on the **Orders** page | Straight away in your browser |
| Best for | Your CA, records, audits | Packing |

For packing, follow [how to bulk print GST invoices](/blog/bulk-print-gst-invoices-shopify).

## How to bulk download GST invoices

1. In GST Pro, go to **Orders**.
2. Click **Bulk download as ZIP**.
3. Choose the **Date range**.
4. Set the **Filters** if you want to leave orders out. You can leave out cancelled orders, filter by payment and fulfilment status, or use order tags.
5. Under **Documents to include**, tick **Invoices**, **Packing slips** or **Credit notes**. You can pick the template for each one.
6. Under **Delivery**, enter the email address that should get the download links.
7. Click **Send bulk zip**.

Each document type comes in its own ZIP, and very large exports are split into several parts. Download every part before you send them on.

**Credit notes ignore the filters.** They cover every refund made in the date range, whatever the order’s status. A refund made in October for a September order belongs to the October export. That’s useful to know when you compare the files with your reports.

## Splitting more than 2,000 orders

The limit counts orders, not files, so one export of 2,000 orders can hold invoices, packing slips and credit notes for all of them. If your range has more, GST Pro stops and asks for a smaller one.

### Split by date

Use whole calendar months where you can. They match your returns, and they’re easy to check later. Two rules stop gaps and repeats:

- **Start each range the day after the last one ended.** April 1–30, then May 1–31. Don’t do April 1 to May 1 and then May 1 to May 31, or May 1 appears twice.
- **Write down each range as you start it.** The starting file name format shows the invoice number, not the date.

If one month is over 2,000 orders, split it: the 1st to the 15th, then the 16th to month-end.

### Split by tag

Tags help when one set of orders needs its own file, such as wholesale.

- **Only orders tagged** keeps just the orders with your tag. If more than 2,000 orders have it, use the same tag with separate date ranges that don’t overlap.
- **Leaving out a tag** does the opposite: you get every order without it.

GST Pro’s public guide describes only the second option so far. If your export window doesn’t show **Only orders tagged**, tag the orders you don’t want instead, and leave those out.

Credit notes ignore the tag filter, so they cover every refund in the date range. For a full record of a period, dates are safer than tags.

### Check the total

Compare the number of invoice PDFs with the number of orders for the same dates and filters. Documents that couldn’t be generated are listed on the **ZIP exports** card, usually because of a missing HSN code. Fix those products, then download those orders again.

## Set the file names first

Do this before a big export, since a new format only helps files created after you save it. The [PDF file name settings](https://docs.gstproindia.com/docs/set-pdf-file-names-f5448d6b-4eb4-44f5-b094-0ae314f58a54) are under **Settings → Invoice number & formatting → PDF file name**.

| Format | Example |
| --- | --- |
| `{{invoice_number}}-{{doc_type}}` (the starting format) | INV-1450-Invoice.pdf |
| `{{order_number}}-{{doc_type}}` | 1450-Invoice.pdf |
| `{{fy_short}}-{{doc_type}}-{{order_number}}` | 26-27-Credit-Note-1450.pdf |

Keep the invoice or order number in the format so every file has its own name, and keep `{{doc_type}}` so an invoice and its credit note don’t share one. Slashes become dashes in file names.

## The ZIP didn’t arrive. What now?

Don’t click **Send bulk zip** again yet. Each click can add another export to the queue, and GST Pro prepares them one after another. Up to five can wait in line.

Check these in order:

1. **The ZIP exports card on the Orders page.** It shows progress, such as “Preparing invoices: 120 of 364”. If it’s counting, wait. You can leave the page.
2. **The size of the export.** A few orders take about a minute. Large exports take much longer, because every PDF is prepared separately.
3. **The card’s download links.** When the export finishes, you can download from the card without the email.
4. **The email address.** Check for a typo in the address you entered, then look in spam.
5. **The expiry date.** Links work for 3 days after the export finishes. After that, start a new export.
6. **Your monthly order limit.** Your plan’s limit still applies to the orders in an export. See **Plans and Pricing**.

If you started the same export twice, click **Cancel** on the card for the one you don’t need.

## How Ananya handles it now

She cancelled the duplicates and ran April to June as one export, since those months came to fewer than 2,000 orders. July to September went second. She ticked **Invoices** and **Credit notes**, and left cancelled orders in because her CA wanted to see them.

Both finished while she was packing. She downloaded the files from the **Orders** page the same day, since the links last only three days, and saved them in a folder for each quarter. Two invoices were listed as failed. Both had a new pillow cover with no HSN code, so she added it and downloaded those two separately.

Now she exports each month on the 1st for the month before. One small ZIP is easier to check than six months at once, and her CA never has to ask.

To change what each file is called, see [naming invoice PDFs by invoice number](/blog/gst-invoice-pdf-file-name).

For what else to keep and for how long, see [backing up Shopify invoices](/blog/back-up-shopify-invoices).

Moving office? [Save old invoices before you change the address](/blog/change-business-address-gst-invoice).

## FAQ

### How many invoices can I download at once?

Up to 2,000 orders per export. For more, split the period into shorter date ranges and queue them, up to five at a time.

### Can I download invoices as separate PDFs instead of one file?

Yes. That’s what the ZIP export does. Bulk printing gives you one combined PDF.

### How long do the download links work?

Three days after the export finishes. The card shows the date. After that, run the export again.

### Can I send the ZIP straight to my CA?

Yes. Enter your CA’s email address under **Delivery**. The invoices include customer names and addresses, so check the address before you send.

### Are the PDFs copies of what customers received?

Not always. They’re created when you run the export, so they show each order as it is now, in the template you choose. If you need the exact file a customer received, use the PDF from the original email.

**Related:** [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [GST Invoice Still Using the Old Template?](/blog/gst-invoice-still-old-template)
