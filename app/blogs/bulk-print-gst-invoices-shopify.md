---
title: "How to Bulk Print GST Invoices on Shopify"
description: "Print GST invoices for many Shopify orders at once from the Orders page, in batches of 50, and set up a daily packing routine that never misses an invoice."
date: "2026-12-04"
updated: "2026-12-07"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Bulk Print", "Invoices", "GST Pro", "Fulfillment"]
keywords: ["GST Pro invoice bulk print", "Shopify bulk print invoices", "print GST invoices Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/bulk-print-gst-invoices-shopify.webp"
    alt: "Poster-style cover: three selected orders ready to print as one PDF of GST invoices"
---

Many Indian D2C stores pack a printed GST invoice in every box. Printing them one order at a time is slow, and it is easy to miss one. GST Pro, the app we build, adds a **Print GST Invoice** option to Shopify’s Orders page so you can print a whole batch at once. Bulk printing is on the Startup plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 7, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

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

4. Click the **⋯** menu at the top of the table and choose **Print GST Invoice**.

   ![Shopify’s Orders page with orders selected and Print GST Invoice in the actions menu.](/blog/gst-pro/how-to-bulk-print-gst-invoices-with-gst-pro-on-shopify-1.webp)

5. Click **Print**, or choose **Save as PDF** to keep a file.

   ![GST Pro’s print preview of a GST invoice with the Print button.](/blog/gst-pro/how-to-bulk-print-gst-invoices-with-gst-pro-on-shopify-2.webp)

**Shopify lets you select up to 50 orders at a time,** so 50 invoices is the most you can print in one go. For more, print in batches of 50.

## A daily packing routine

1. **Filter** Orders to **Unfulfilled** and **Paid**.
2. **Sort** by date, oldest first.
3. **Print** invoices in batches of 50.
4. **Pick and pack**, putting each invoice in its box.
5. **Fulfil** the orders in Shopify once packed.

Because fulfilled orders drop out of the Unfulfilled filter, tomorrow’s batch starts clean and nothing is printed twice.

## Print a packing slip too

GST Pro also produces packing slips: a list of items without prices, for the warehouse. Many stores print a packing slip for picking and the invoice for the box.

## Printer tips

- **A4 printers** print the standard template as designed.
- **Thermal label printers** can print invoices, but the default font may be too small. GST Pro’s custom CSS fixes it; see [the invoice template guide](/blog/gst-pro-customize-invoice-template).
- **Save as PDF first** for a big batch. If the printer jams, reprint from the file rather than selecting orders again.

## FAQ

### How do I print multiple GST invoices on Shopify?

Select orders on Shopify’s Orders page, open the ⋯ menu, and choose Print GST Invoice.

### How many invoices can I print at once?

Up to 50, because Shopify lets you select up to 50 orders at a time.

### Do I need to put a printed invoice in every parcel?

Not always. Electronic invoices are valid without a signature. But B2B buyers and some couriers ask for a printed copy.

### Which GST Pro plan includes bulk printing?

Startup and above.

**Back to:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
