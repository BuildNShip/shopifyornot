---
title: "Back Up Shopify Invoices: What to Save and How Long"
description: "How to back up Shopify invoices before you switch apps or close a store: which files to save, how to name and check them, and how long tax rules say to keep them."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Backup", "Record Keeping"]
keywords: ["back up shopify invoices", "export shopify invoices", "how long to keep invoices", "close shopify store data", "save shopify invoices as pdf"]
readingTime: "7 min read"
cover:
    url: "/blog/back-up-shopify-invoices.webp"
    alt: "Poster reading “Back up your invoices” beside a checklist: orders – CSV; invoices – PDF; copy – second place; test – open a few"
---

To back up Shopify invoices, save two things: an order export (CSV) for the numbers, and a PDF of each invoice you issued. Keep both somewhere outside Shopify and your invoice app, for as long as your tax office asks. That’s often around six years, which is longer than Shopify promises to hold a closed store’s data.

Do it before you uninstall an app or close the store, not after.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post uses for the PDF part. Most of the steps need only Shopify.

**Steps checked against the Shopify Help Center, the [Pixi documentation](https://pixi.rldocs.com/), GOV.UK, the IRS and India’s CGST Act on December 21, 2026.** This is general information, not tax advice.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha ran a second small store for wedding favours. She stopped selling there and was ready to cancel the plan. Then her accountant asked for every invoice from its last two years.

She had an order list. The invoices were in customers’ inboxes, and the app that made them would be removed along with the store.

## Why the order list isn’t enough

An export is good for totals and searching. It isn’t the document your customer received.

| What to save | What it proves | Where it comes from |
| --- | --- | --- |
| Order export (CSV) | What was sold, to whom, tax, discounts, status | **Orders → Export** |
| Transaction export (CSV) | Which payments were captured, and how | **Orders → Export** |
| Invoice PDFs | The document you gave the customer | Your invoice app, or Shopify’s print page |
| Refund documents and credit notes | Why totals changed later | Your invoice app or accountant |
| VAT invoices made by Shopify | UK and EU tax invoices, if you use them | The order’s **Timeline** or **VAT invoice** section |

HMRC says it plainly for UK VAT: you must [keep a copy of every VAT invoice you issue](https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021).

Reprinting isn’t the same. Print an old order again next year and you’ll get that day’s template and data. A saved PDF stays as it was.

## Step 1: export your orders

1. In Shopify admin, go to **Orders** and click **Export**.
2. Choose **Orders by date** and set the first and last day of a financial year.
3. Under **Export as**, pick a file format, then click **Export orders**.
4. Repeat and click **Export transaction histories** for the payments.

An export by date is [emailed to you and the store owner](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders), and a very large one can take hours. The transaction file includes captured payments only.

The export freezes product details as they were at purchase. Orders can’t be put back into Shopify from the admin, though, so [this file is a record, not a restore point](https://help.shopify.com/en/manual/shopify-admin/duplicate-store).

## Step 2: save the invoices as PDFs

### For orders you already have

If your invoice app has its own bulk download, use that first, because it gives you your real invoice design. In India, [GST Pro’s ZIP download](/blog/bulk-download-gst-invoices-zip) does this.

Otherwise, use Shopify’s own invoice template:

1. In **Orders**, filter to one month and select the orders.
2. Click **Print → Print multiple documents**.
3. Select your invoice and the paper size, then click **Continue to print**.
4. In the preview window, save the file as a PDF.

Shopify allows [up to 1,500 documents at a time](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents). Allow pop-ups first, or nothing will open. Expect one long PDF per batch, so go month by month.

These use Shopify’s template, so they may look different from what an app sent. Note that in the folder. If your tax invoice came from an app, save the app’s version.

### For Pixi invoices you’ve already sent

Pixi’s help docs cover sending PDFs by email, so that’s the route we describe here.

1. In Pixi, open **Email** and click **Create new automation**.
2. Choose **Send via SMTP Configuration** (Pro and above) or **Send via Pixi** (Plus and above).
3. Pick your invoice template.
4. Under **Select Receiver**, choose **Specific Email** and enter an address you keep only for records.
5. Under **When to send email?**, choose **I’ll send manually**.
6. Put the invoice number in the **Attachment name**, then save.

This makes a fresh copy from today’s template. Open any order in Shopify admin, choose [**More actions → Send mail**](https://pixi.rldocs.com/docs/email-quick-send-9ea4e759-8205-4802-abd9-627cc92ae2d6) and pick that automation. This works one order at a time. It suits wholesale invoices, not thousands of orders.

### For every order from now on

Make a second automation just like that one, but choose **Send automatically on trigger event** and pick the event you invoice on. Each new invoice then lands in your records mailbox without any work.

If an order is edited later, send the new version to the same mailbox.

On the **Plus** plan, Pixi’s [App Store listing](https://apps.shopify.com/pixi-order-printer) also includes Google Drive and Dropbox sync. The help docs don’t cover the set-up yet, so check on a few orders that every invoice arrives before you rely on it.

## Step 3: name and store the files

Use names a stranger could understand:

```text
Invoices/
  2025-26/
    01-orders-export.csv
    02-transactions-export.csv
    03-invoices/
      2025-04.pdf
      2025-05.pdf
    04-refunds/
    05-template/
    README.txt
```

In the README, write which app made the invoices, the date you saved them, and the first and last invoice number.

Keep two copies in different places, such as a cloud drive and an external disk. These files hold customers’ personal details, so share the folder only with named people.

## Step 4: check a sample

1. Count the orders in the export for one month, and compare with Shopify.
2. Open the first, last and one middle invoice of that month.
3. Match the number, total and tax with the order.
4. Check one refunded order and one with several products.

In the export, an order with several products takes several rows. Count order numbers, not rows.

## How long should you keep invoices?

| Where | What the official guidance says |
| --- | --- |
| UK, VAT | Generally [at least 6 years](https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021) |
| UK, limited company | [6 years from the end of the financial year](https://www.gov.uk/running-a-limited-company/company-and-accounting-records) the records relate to, longer in some cases |
| US, federal income tax | [3 years in the usual case](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records); 6 or 7 in some cases; with no limit if you don’t file |
| India, GST | [72 months from the due date of the annual return](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html) for that year, longer during an appeal or investigation |

US states and other countries have their own rules. Ask your accountant which period applies to you, and from which date it runs.

## Closing the store? Watch the two-year gap

Shopify says a deactivated store’s information is [guaranteed for 2 years](https://help.shopify.com/en/manual/your-account/manage-orgs-and-stores/manage-pricing-plan/deactivate-store), in case you reopen it. Compare that with the table above.

Two more points from the same page:

- You lose access to the admin when your billing cycle ends.
- All apps are uninstalled when you cancel. So your invoice app goes at that moment, not at the end of the cycle.

So save everything before you click **Cancel plan**.

## Leaving an app but keeping the store

Your orders stay in Shopify. The app’s own data may not: Shopify warns that [some apps store data you can’t recover](https://help.shopify.com/en/manual/apps/uninstalling-apps) after uninstalling. Save your PDFs, template code and numbering settings, then run both apps side by side for a few days. Our guide to [moving from Order Printer to another app](/blog/switch-shopify-order-printer-to-pixi) has a checklist.

## How Nisha handles it now

Nisha put the closure on hold for a week. She exported two financial years of orders and saved the invoices month by month. The count showed one month’s file was short, because she hadn’t selected every order.

Only then did she cancel the plan. On her main store, a copy of each new invoice now goes to a records mailbox, and she does the export every April.

To keep copies as you go, [send every invoice to your accountant automatically](/blog/send-shopify-invoices-to-accountant).

## FAQ

### Does Shopify keep my invoices forever?

Don’t rely on it. For a deactivated store, Shopify guarantees the information for 2 years, which can be shorter than your tax office’s period.

### Can I download all my Shopify invoices at once?

You can print up to 1,500 documents in one go from **Orders** and save them from the preview. Some invoice apps also have a bulk download.

### Is a CSV export enough for my accountant?

It’s enough for totals. If they need the invoices themselves, send the PDFs as well. HMRC, for one, asks VAT-registered businesses to keep a copy of every VAT invoice they issue.

### Will I lose my invoices if I uninstall the app?

The orders stay in Shopify, but the app’s templates, settings and files might not come back. Save them first.

**Related:** [Move From Shopify Order Printer to Another App](/blog/switch-shopify-order-printer-to-pixi) · [Name GST Invoice PDFs by Invoice Number, Not Order Number](/blog/gst-invoice-pdf-file-name) · [Bulk Download GST Invoices as a ZIP From Shopify](/blog/bulk-download-gst-invoices-zip) · [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically)
