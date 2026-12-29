---
title: "How to Bulk Print GST Invoices on Shopify"
description: "Bulk print GST invoices on Shopify: select orders on the Orders page, print them as one PDF with GST Pro, and set up a daily packing routine that misses none."
date: "2026-12-04"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Bulk Print", "Invoices", "GST Pro", "Fulfillment"]
keywords: ["bulk gst invoice shopify", "bulk print invoices shopify", "print gst invoices", "print gst invoices for many orders"]
readingTime: "5 min read"
cover:
    url: "/blog/bulk-print-gst-invoices-shopify.webp"
    alt: "Poster-style cover: three selected orders ready to print as one PDF of GST invoices"
---

Many Indian D2C stores pack a printed GST invoice in every box, which makes bulk GST invoice printing on Shopify a daily job. Printing them one order at a time is slow, and it is easy to miss one. GST Pro, the app we build, adds **Print GST Invoice** to Shopify’s Orders page so you can print a whole batch at once. Bulk printing is on the Startup plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## Do you need a printed invoice in the box?

GST law requires that an invoice is issued for each supply. Under [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), an electronic invoice needs no signature, so emailing it or offering a download meets that need for most consumer orders.

A printed copy in the box still helps:

- **B2B buyers** often want a paper copy with the goods.
- **Couriers and marketplaces** may ask for an invoice with the shipment.
- **Customers** who never open emails still have it.

## Print a batch

1. In Shopify admin, go to **Orders**.
2. Filter to the orders you are packing, such as **Unfulfilled**.
3. Select them: tick the box in the table header to select every order on the page, or tick orders one by one.

   ![Shopify’s Orders page with the header checkbox that selects every order on the page.](/blog/gst-pro/how-to-bulk-print-gst-invoices-with-gst-pro-on-shopify-0.webp)

4. Click the **⋯** (More actions) button and choose **Print GST Invoice** under **Apps**.
5. On the GST Pro print page, choose the documents under **Templates** and the copies under **Select invoice types**.
6. Wait for the previews to load, then click **Print**. Choose **Save as PDF** in the print dialog to keep a file.

The [GST Pro docs](https://docs.gstproindia.com/docs/bulk-print-gst-invoices-5ae786a3-3e4b-4cbd-a265-9f81d2c8deae) set the limit at 250 orders at a time, so split a bigger day into batches.

Need separate PDFs for your accountant instead of a print run? [Download the invoices as a ZIP](/blog/bulk-download-gst-invoices-zip).

## A daily packing routine

1. **Filter** Orders to **Unfulfilled** and **Paid**.
2. **Sort** by date, oldest first.
3. **Print** the invoices for the whole batch.
4. **Pick and pack**, putting each invoice in its box.
5. **Fulfil** the orders in Shopify once packed.

Because fulfilled orders drop out of the Unfulfilled filter, tomorrow’s batch starts clean and nothing is printed twice.

## Print a packing slip too

GST Pro also produces packing slips: a list of items without prices, for the warehouse. Many stores print a packing slip for picking and the invoice for the box.

## Printer tips

- **A4 printers** print the standard template as designed.
- **Thermal label printers** can print invoices, but the text shrinks. Raise the font sizes in the template first; see [printing on a 4x6 label](/blog/gst-invoice-4x6-thermal-label).
- **Save as PDF first** for a big batch. If the printer jams, reprint from the file rather than selecting orders again.

If one invoice keeps running onto a second sheet, see [how to fit a GST invoice on one page](/blog/gst-invoice-two-pages-one-page).

Using a label printer? See [printing a GST invoice on a 4x6 thermal label](/blog/gst-invoice-4x6-thermal-label).

If your courier panel prints an invoice too, see [which invoice to use](/blog/shiprocket-invoice-vs-gst-invoice). For a sheet with no prices, see [packing slips in GST Pro](/blog/gst-pro-packing-slips).

If the print window never opens or a preview stays blank, see [GST Pro invoice won’t print, preview or download](/blog/gst-pro-invoice-not-printing).

## FAQ

### How do I print multiple GST invoices on Shopify?

Select orders on Shopify’s Orders page, click the **⋯** (More actions) button, choose **Print GST Invoice**, then click **Print** once the previews load.

### How many invoices can I print at once?

Shopify shows 50 orders per page. Tick the header checkbox, then click the **Select all** link that appears at the top of the list to include the rest of the filtered orders. GST Pro prints up to 250 orders at a time, so filter by date to keep each batch at 250 or fewer.

### Do I need to put a printed invoice in every parcel?

Not always. Electronic invoices are valid without a signature. But B2B buyers and some couriers ask for a printed copy.

### Which GST Pro plan includes bulk printing?

Startup and above.

**Back to:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
