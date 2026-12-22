---
title: "GST Pro Report Not Generating? Download Past Reports"
description: "GST report not generating in GST Pro, or need last month’s GSTR-1? Check plan and mode, fix stuck filings, get past reports, add columns and pick the right format."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTR-1", "Reports", "Troubleshooting"]
keywords: ["gst report not generating", "download gst report shopify", "gstr-1 report shopify", "monthly gst report"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-report-not-generating.webp"
    alt: "Poster-style cover: “Report stuck in the queue?” beside checks for the date range, a report that isn’t ready, picking past months and downloading Excel"
---

It’s the 9th, your CA wants last month’s GSTR-1, and the report won’t come. Or there’s no **Reports & Filing** page at all. Or the file came out but your CA needs a column it doesn’t have. This checklist covers the reasons a report doesn’t generate in [GST Pro](https://apps.shopify.com/gst-invoice-pro), how to get a report for any past month, and which file format to use.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

For a full walkthrough of the reports themselves, see [how to generate GSTR-1 with GST Pro](/blog/gst-pro-gstr1-reports). This post is for when something isn’t working.

## 1. Your plan or mode doesn’t include reports

Two settings switch reports off completely.

**The plan.** GST Pro’s [plans page](https://docs.gstproindia.com/docs/plans-order-limits-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) lists GST reports from the Startup plan up. On the Free plan there are no reports. Check **Plans and Pricing** in the app. If you cancelled a paid plan, the store moved to Free and paid features stopped straight away.

**The mode.** If the reports page shows *Tax fields are not compatible when using Invoice only mode*, your store is in Invoice Only mode. GST Pro’s page on [Default Mode vs Invoice Only Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31) says that mode has no reports or analytics. Click **Change settings** on the message and set the tax behaviour to **Default** after reading that page: the modes work out GST differently.

## 2. How a report gets generated

The steps from GST Pro’s [Generate GST reports](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) doc, for GST Pro 2.0:

1. Go to **Reports & Filing** and stay on the **Generate GST Reports** tab.
2. Click **Generate Report** next to the report you want.
3. Choose the period, or click a start and end date on the calendar.
4. Under **Select Email**, pick where the file should go.
5. Click **Create report**.

A banner shows **Report generation in progress**. Large periods take a few minutes. You can leave the page; GST Pro emails you when the file is ready. If the **History** tab shows **Failed**, generate it again, then try a shorter period to find the order causing it.

On the earlier version (V1), where the menu shows **Reports**, you choose the dates and click **Create Report**.

## 3. Getting last month’s report, or any past month

You don’t need to have downloaded it at the time. Every report is built for the period you choose, so pick the month you need and generate it again. The [custom report types page](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) says a saved report can be generated for any period, as often as you like.

Reports you’ve already generated are listed on the [**History** tab of **Reports & Filing**](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0), with their status and period. Click **Download** on a completed one. Still save each file you send your CA. If you change product settings later, check a regenerated month against the copy you filed before relying on it.

Two things to expect in a past month:

- **Refunds sit in the month they were made.** The [credit notes page](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) says a refund is reported in the month of the refund, not the month of the sale. A March sale refunded in April shows as a credit note in April.
- **Voided orders.** On GST Pro 2.0, a cancelled unpaid order gets a credit note in the month you cancelled it; the sale stays in its own month. On V1, **Include voided order amounts** in **Settings → Taxes** decides: on, reports show the original amounts; off, voided orders show zero.

## 4. Automatic Filing is stuck or failed

On GST Pro 2.0, the **Automatic Filing** tab builds your GSTR-1 for a month and saves it to the GST portal as a draft. It has its own statuses, listed on the [Push GSTR-1 page](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc):

| Status | What to do |
| --- | --- |
| **Queued / Generating** | Wait. Large months can take a few minutes. You can leave the page; the filing waits under **History → Autofile** |
| **Failed** | Generation stopped before anything reached the portal. Fix the cause below and generate again |
| **Upload failed, retry** | Usually the portal session lapsed. Reconnect the GSTIN with a new OTP and upload the same filing again |
| **Rejected** | Click the error in **History**, fix what it points at, discard and generate a new filing |

The docs list these causes for generation stopping:

- **Products without an HSN code** in the period. Set the HSN in **Products & HSN**, or a default HSN under **Collection Rules**, and regenerate. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Orders with a missing or unresolved Indian place of supply.** The message names up to five of them. Correct the customer’s address on each order in Shopify, then regenerate. Export orders don’t cause this.
- **Duplicate invoice numbers** once characters the GST portal doesn’t allow are removed. Numbers must be unique and at most 16 characters, using letters, digits, `/` and `-`.
- **Refund details not fetched from Shopify.** Retry the filing.

Also check that the GSTIN shows **Connected** under **Settings → Integrations**. The portal session from the OTP lasts around six hours, per the docs. Our [Push GSTR-1 guide](/blog/gst-pro-push-gstr1-gst-portal) covers the full flow.

## 5. The report doesn’t have the column you need

Duplicate the GSTR-1 Full Report and add fields:

1. On the **Generate GST Reports** tab, click the **⋯** next to **Generate Report** on **GSTR-1 Full Report** and choose **Duplicate**.
2. Name it, tick the extra fields and click **Save**.
3. Your copy appears in the list marked **Custom**. Click **Generate Report** on it.

New fields go at the end, and the original columns keep their order. The docs say this is on purpose, so Excel summaries keep working, and advise against reordering the default columns in Excel.

For something that isn’t GSTR-1 shaped, such as an order list for your bookkeeper, click **New Report Type**: name it, choose **Order report** or **Refund report** as the **Category**, and pick the fields. These download as CSV. On V1 the button was **Custom Report**.

## 6. CSV, Excel or JSON: which file?

| You need | Use |
| --- | --- |
| GSTR-1 working file for your CA | **GSTR-1 Full Report**, which downloads as Excel (.xlsx) |
| Table 12 HSN figures | **HSN-wise summary of outward supplies (B2B)** and **(B2C)** |
| GSTR-1 sections for the GST Returns Offline Tool | **GSTR-1 B2B Offline (CSV)** and the other **Offline (CSV)** reports |
| GSTR-1 saved straight to the portal as a draft | **Automatic Filing**, which builds the return as JSON and uploads it |
| Monthly summary figures | **GSTR-3B Supply Summary** |

Excel is the one to send for checking; the offline CSVs are for upload through the Offline Tool. To match the report against Shopify and the filed return, see [reconciling Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel).

## 7. Orders seem to be missing

Check these before assuming the report is wrong:

- **Date range.** Periods in Automatic Filing follow Indian Standard Time, per the docs. An order placed just after midnight on the 1st belongs to the new month.
- **Plan order limit.** Each plan covers a number of orders a month. GST Pro’s docs say invoice printing, PDF downloads, links and emails pause past the limit, but they don’t say whether those orders still appear in reports. Compare the order count in the report with Shopify’s for the same dates.
- **More than one GSTIN.** Automatic Filing makes one filing per GSTIN, so each covers only its own orders.

If the app itself won’t load, see [Shopify app won’t open or shows a blank page](/blog/shopify-app-wont-open-admin).

To track down each missing order, see [orders missing from your GST report](/blog/shopify-orders-missing-gst-report).

If printing and emails stopped mid-month too, see [checking your monthly order limit](/blog/gst-pro-monthly-order-limit).

## FAQ

### Why is my GST report not generating?

Check you’re on the Startup plan or above and in Default Mode. If Automatic Filing stops, the docs list products without HSN codes, orders with no clear place of supply and invoice numbers the portal won’t accept as causes.

### How do I download last month’s GSTR-1?

Open **Reports & Filing → Generate GST Reports**, click **Generate Report** on **GSTR-1 Full Report**, choose last month’s dates and click **Create report**. You can do this for any past period. If you’ve generated it before, look on the **History** tab first.

### Can I add order ID or other columns to the GSTR-1 report?

Yes. Duplicate the GSTR-1 Full Report, tick the fields and save. New fields appear at the end so the original columns stay in place.

### Is the report CSV or Excel?

GSTR-1 reports download as Excel (.xlsx). The **Offline (CSV)** reports, such as GSTR-1 B2B Offline (CSV), are CSV for the GST Returns Offline Tool. Custom report types are CSV too.

### My filing shows “Upload failed, retry”. Do I generate it again?

No. Reconnect the GSTIN with a fresh OTP, open the same filing and upload it again.
