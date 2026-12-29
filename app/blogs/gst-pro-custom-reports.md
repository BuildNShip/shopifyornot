---
title: "Custom GST Reports From Shopify Orders"
description: "Build a custom GST report from Shopify orders: choose the columns your CA needs, add country, company name or payment ID, and download it as a CSV or Excel file."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Reports", "GSTR-1", "Accounting"]
keywords: ["custom gst report shopify", "gst report with company name", "shopify order report for accountant", "shopify gst report csv"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-custom-reports.webp"
    alt: "Poster reading “Custom GST reports” beside a checklist: start – duplicate; fields – choose; dates – set range; export – CSV"
---

To make a custom GST report from Shopify orders, open **Reports & Filing** in [GST Pro](https://apps.shopify.com/gst-invoice-pro), click **New Report Type** and pick the columns you want. If your CA likes the GSTR-1 layout and only needs a few more columns, duplicate the GSTR-1 Full Report instead.

You save the report type once, then generate it for any period. Below are both ways to build it, which fields you can add, and four reports worth setting up.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.** Reports need the Startup plan or above.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru, selling kurtas, T-shirts and bed linen. Her CA files from the standard GSTR-1 report without trouble. But every month he sends the same three requests: the company name next to each buyer’s GSTIN, the delivery country for orders shipped abroad, and something to match against the payment gateway’s settlement.

Ananya was exporting orders from Shopify, deleting columns and pasting in the GST figures by hand. That took an evening, and one month a row shifted and the totals were wrong.

## New report or duplicate? Pick first

| | Start from scratch | Duplicate GSTR-1 Full Report |
| --- | --- | --- |
| **Best for** | Order lists, payment matching, dispatch lists | Your CA’s GSTR-1 working file, plus extra columns |
| **Columns** | Only what you choose, in your order | All the original columns, then yours at the end |
| **File** | CSV | Excel, with the summary formulas |
| **Covers** | Orders or refunds, one or the other | Sales invoices, credit notes and a sales summary |

If you aren’t sure a custom report is needed at all, check the [presets in our GSTR-1 guide](/blog/gst-pro-gstr1-reports) first. GST Pro already has separate B2B, B2C, HSN and GSTR-3B reports.

## Build a custom GST report for Shopify orders from scratch

These steps are from GST Pro’s page on [custom report types](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b):

1. In GST Pro, go to **Reports & Filing**.
2. Click **New Report Type**.
3. Enter a **Name** and a **Description**. Put the purpose in the name, such as “Gateway matching”, so you can tell your reports apart later.
4. Choose the **Category**: **Order report** for sales, or **Refund report** for refunds.
5. Under **Fields to include in report**, add the columns and drag them into order.
6. Click **Save**.

The category matters. An order report won’t give you a refund list, so if your CA wants both, create two report types.

## Or duplicate the GSTR-1 Full Report

1. On the **Generate GST Reports** tab, find **GSTR-1 Full Report**.
2. Click the **⋯** menu next to **Generate Report** and choose **Duplicate**.
3. Name the copy, tick the extra fields and click **Save**.

Your new columns go after the original ones. That’s deliberate: the Excel file has summary formulas that depend on the original column positions. **Don’t move the default columns in Excel**, or the summary can go wrong.

## Which fields can you add?

| You want | Where to find it |
| --- | --- |
| Company name | **Company**, under **Billing Address** or **Shipping Address** |
| Buyer’s GSTIN | **Customer GSTIN**, under **Customer** |
| Delivery country | **Country**, under **Shipping Address** |
| Payment method used | **Payment gateway**, under **Order details** |
| Paid, pending or refunded | **Financial status**, under **Order details** |
| HSN and GST rate | **HSN** and **GST %**, under **GST** |
| Your own GSTIN | **Supplier GSTIN**, under **Supplier Address** |
| SKU, variant and discount | **Line items** |
| Order tags and tracking numbers | **Order details** |

For matching payments, the docs also suggest **payment IDs**. Two things to know before you rely on a column:

- **Company name comes from the address.** If the buyer left the company blank at checkout, the billing company column can be blank too. Our guide to [collecting GSTIN for B2B orders](/blog/gst-pro-collect-gstin-b2b) helps you get both details up front.
- **Line item fields describe products, not orders.** When you add fields like SKU or HSN, check a multi-item order in the file before you sum an order-level column such as total price, so you don’t count the same order twice.
- **Discount per line or per order.** For a discount column next to each item, use **Item Total Discount**. **Total Discount** is the whole order’s discount, so it repeats on every row of a multi-item order. If the figures look like the value before an order-wide code, see [order discount missing on your GST invoice or GSTR-1](/blog/gst-pro-order-discount-not-applied).

## Four custom reports worth saving

**1. Order summary for your accountant.** Order name, invoice number, date, customer, taxable value, CGST, SGST, IGST and total. This is the docs’ own suggestion, and it answers most “send me the month’s sales” requests.

**2. B2B buyer list.** Invoice number, date, billing company, customer GSTIN, billing state, taxable value and total tax. Sort it by GSTIN and look for a company name with no GSTIN beside it. Those are the orders to fix before filing.

**3. Payment gateway matching.** Order name, payment gateway, payment IDs, total price and financial status. Your CA can look up each payment ID in the gateway’s settlement file. See [reconciling Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) for the next step.

**4. Orders shipped abroad.** Order name, invoice number, date, shipping country, total price and total tax. Filter out India in your spreadsheet and check that tax shows as zero if you export without paying IGST. The paperwork side is in [export invoice format](/blog/export-invoice-format-iec-lut-ad-code).

## Generate it for a month

Your saved types appear on the **Generate GST Reports** tab, marked **Custom**. Each has its own button:

1. Click **Generate Report** on the one you want.
2. Choose a period. For a full calendar month, click the first and last dates on the calendar, because **Last 30 days** isn’t the same thing.
3. Under **Select Email**, choose your contact email, your sale email, or **Other Email** to send it straight to your CA.
4. Click **Create report**.

You can leave the page. GST Pro emails the file when it’s ready, and it’s also in the **History** tab with its status. The docs don’t describe a way to run several report types in one go, so start each one separately.

Two habits keep the numbers steady:

- **Fix missing HSN codes first.** Reports use the HSN on each product at the time you generate them.
- **Expect refunds in their own month.** A March sale refunded in April shows as a credit note in April.

If a report shows **Failed**, generate it again, then try a shorter period. More fixes are in [GST Pro report not generating](/blog/gst-pro-report-not-generating).

## How Ananya handles it now

She keeps three report types. One is a duplicate of the GSTR-1 Full Report with the billing company and shipping country added at the end. The second is the gateway matching list. The third is a refund report with the same order name column, so refunds can be matched too.

In the first week of each month, she checks for missing HSN codes, generates all three for the same dates and sends them to her CA’s address using **Other Email**. She no longer edits the files by hand. If he asks for another column, she uses **⋯ > Edit Report Type** and runs it again.

Two uses for these reports: [matching gateway payouts](/blog/match-payment-gateway-settlements-shopify) and [importing sales into BUSY](/blog/shopify-busy-accounting-software).

## FAQ

### Can I add the company name to a GST report?

Yes. Add **Company** from the **Billing Address** or **Shipping Address** fields, either in a new report type or in a duplicate of the GSTR-1 Full Report.

### Does a custom report download as CSV or Excel?

A report type you build from scratch downloads as CSV. The GSTR-1 Full Report, and the layout you get by duplicating it, is an Excel file.

### Can I change the column order?

In a report built from scratch, yes: drag the fields into the order you want. In a duplicated GSTR-1 report, added fields always come after the original columns.

### Can I file GSTR-1 from a custom report?

Use it as a working file, not for upload. For filing, GST Pro has offline CSV files for the government’s tool and [Automatic Filing](/blog/gst-pro-push-gstr1-gst-portal), which saves a draft on the portal.

### Can I delete a custom report type?

Yes, with **⋯ > Delete Report Type**. It can’t be undone. The standard reports can’t be edited or deleted.

**Related:** [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [GST Pro Report Not Generating? Download Past Reports](/blog/gst-pro-report-not-generating) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel)
