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

It’s the 9th, your CA wants last month’s GSTR-1, and the report won’t come. Or there’s no Reports page at all. Or the file came out but your CA needs a column it doesn’t have. This checklist covers the reasons a report doesn’t generate in [GST Pro](https://apps.shopify.com/gst-invoice-pro), how to get a report for any past month, and which file format to use.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.**

For a full walkthrough of the reports themselves, see [how to generate GSTR-1 with GST Pro](/blog/gst-pro-gstr1-reports). This post is for when something isn’t working.

## 1. Your plan or mode doesn’t include reports

Two settings switch reports off completely.

**The plan.** GST Pro’s [plans page](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) lists GST reports from the Startup plan up. On the Free plan there are no reports. Check **Plans and Pricing** in the app. If you cancelled a paid plan, the store moved to Free and paid features stopped straight away.

**The mode.** If your **Settings → Taxes** page has a **Tax Behaviour** option, check it. GST Pro’s page on [Default Mode vs Invoice Only Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31) says Invoice Only mode has no reports or analytics. Switch to Default Mode to get them back, after reading that page: the modes work out GST differently.

## 2. How a report gets generated

The steps from GST Pro’s [reports guide](https://docs.gstproindia.com/docs/generating-reports-in-gst-pro-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0):

1. Go to **Reports** in GST Pro. On the current version of the app the menu item reads **Reports & Filing**.
2. Click **Generate Report** next to the report you want.
3. Choose the date range.
4. Click **Create Report**.

The app then processes the request and builds the file. The docs don’t say how long a downloadable report takes, or whether you can run several at once. If one is slow, give it a few minutes before clicking again.

## 3. Getting last month’s report, or any past month

You don’t need to have downloaded it at the time. Every report is built for the date range you choose, so pick the month you need and generate it again. The [Duplicate GSTR-1 page](https://docs.gstproindia.com/docs/duplicate-gstr-1-report-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) says you can select any date range or period before generating.

Reports you’ve already generated are listed on the [**History** tab of **Reports & Filing**](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0), with their status and period. Click **Download** on a completed one. Still save each file you send your CA. If you change product settings later, check a regenerated month against the copy you filed before relying on it.

Two things to expect in a past month:

- **Refunds sit in the month they were made.** The [credit notes page](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443) says a refund is reported in the month of the refund, not the month of the sale. A March sale refunded in April shows as a credit note in April.
- **Voided orders.** On the earlier version of GST Pro, **Include voided order amounts** in **Settings → Taxes** decides: on, reports show the original amounts; off, voided orders show zero.

## 4. Automatic Filing is stuck or failed

On the current version, the **Automatic Filing** tab builds your GSTR-1 for a month and saves it to the GST portal as a draft. It has its own statuses, listed on the [Push GSTR-1 page](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc):

| Status | What to do |
| --- | --- |
| **Queued / Generating** | Wait. Large months can take a few minutes. You can leave the page; the filing waits under **History → Autofile** |
| **Failed** | Generation stopped before anything reached the portal. Fix the cause below and generate again |
| **Upload failed, retry** | Usually the portal session lapsed. Reconnect the GSTIN with a new OTP and upload the same filing again |
| **Rejected** | Click the error in **History**, fix what it points at, discard and generate a new filing |

The docs list these causes for generation stopping:

- **Products without an HSN code** in the period. Set the HSN, or a default HSN under **Settings**, and regenerate. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Orders with a missing or unresolved Indian place of supply.** The message names up to five of them. Correct the customer’s address on each order in Shopify, then regenerate. Export orders don’t cause this.
- **Duplicate invoice numbers** once characters the GST portal doesn’t allow are removed. Numbers must be unique and at most 16 characters, using letters, digits, `/` and `-`.
- **Refund details not fetched from Shopify.** Retry the filing.

Also check that the GSTIN shows **Connected** under **Settings → Integrations**. The portal session from the OTP lasts around six hours, per the docs. Our [Push GSTR-1 guide](/blog/gst-pro-push-gstr1-gst-portal) covers the full flow.

## 5. The report doesn’t have the column you need

Duplicate the GSTR-1 report and add fields:

1. On **Reports**, click the **⋯** next to **Generate Report** on GSTR-1 and choose **Duplicate**.
2. Name it, select the fields and save.
3. Generate your saved copy from the Reports page.

New fields go at the end, and the original columns keep their order. The docs say this is on purpose, so Excel summaries keep working, and advise against reordering the default columns in Excel.

For something that isn’t GSTR-1 shaped, such as an order list for your bookkeeper, use **Custom Report**: name it, choose **Order** or **Refund** as the type, and pick the fields.

## 6. CSV, Excel or JSON: which file?

| You need | Use |
| --- | --- |
| GSTR-1 working file for your CA | GSTR-1 reports, which download as Excel (.xlsx) |
| B2B invoices for the GST Returns Offline Tool | **GSTR-1 — B2B Offline (CSV)** |
| GSTR-1 saved straight to the portal as a draft | **Automatic Filing**, which builds the return as JSON and uploads it |
| Monthly summary figures | **GSTR 3B — Supply Summary** |

The Push GSTR-1 page says the downloadable reports tab also produces offline JSON/CSV files for you or your CA. Excel is the one to send for checking; the offline files are for upload. To match the report against Shopify and the filed return, see [reconciling Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel).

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

Open **Reports**, click **Generate Report** on the GSTR-1 report, choose last month’s dates and click **Create Report**. You can do this for any past period. If you’ve generated it before, look on the **History** tab first.

### Can I add order ID or other columns to the GSTR-1 report?

Yes. Duplicate the GSTR-1 report, add the fields and save. New fields appear at the end so the original columns stay in place.

### Is the report CSV or Excel?

GSTR-1 reports download as Excel (.xlsx). The B2B Offline report is CSV, for the GST Returns Offline Tool.

### My filing shows “Upload failed, retry”. Do I generate it again?

No. Reconnect the GSTIN with a fresh OTP, open the same filing and upload it again.
