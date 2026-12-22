---
title: "GSTR-1 Report from Shopify: Generate It with GST Pro"
description: "Generate a GSTR-1 report from Shopify orders with GST Pro: B2B, B2C and HSN tables, a GSTR-3B summary, a GSTR-1 draft on the GST portal, and reports for your CA."
date: "2026-12-07"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTR-1", "GST Returns", "Reports", "Tutorial"]
keywords: ["gstr 1 report shopify", "gst report for shopify store", "shopify gstr-1", "gstr-3b summary", "gstr-1 format"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-gstr1-reports.webp"
    alt: "Poster-style cover: GSTR-1 sections for B2B, B2C large, B2C small and HSN summary"
---

A GSTR-1 report from Shopify is where monthly GST filing either drops straight into the return or turns into an afternoon of spreadsheet work. GST Pro, the app we build, turns Shopify orders and refunds into the reports your CA files from. Reports are on the Startup plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.** This is part 9 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

GST Pro prepares the reports and, on GST Pro 2.0, can save your GSTR-1 to the portal as a draft. Filing itself still happens on the [GST portal](https://www.gst.gov.in), by you or your CA.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store’s CA builds GSTR-1 each month from Shopify order exports: sorting B2B from B2C, matching HSN codes by hand, and working out which orders were interstate. Refunds from the previous month are easy to miss.

What we do in a case like this: generate the GSTR-1 Full Report for last month and send it to the CA alongside their usual working, so they can compare the two once before switching. If they want extra columns, such as order ID or payment gateway, we duplicate the GSTR-1 Full Report with those fields added at the end.

## The preset GST reports for a Shopify store

In GST Pro 2.0, go to **Reports & Filing** and open the **Generate GST Reports** tab. These are the presets most stores use, per the [Generate GST reports](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) doc:

| Report | What it is for | Format |
| --- | --- | --- |
| GSTR-1 Full Report | Sales invoices, credit notes and a sales summary for GSTR-1 | Excel |
| GSTR-1 B2B | Invoices and credit notes for registered buyers | Excel |
| GSTR-1 B2C | Invoices and credit notes for consumers | Excel |
| GSTR-3B Supply Summary | Your GST liability for the period | Excel |
| HSN-wise summary of outward supplies (B2B) | B2B totals by HSN code | Excel |
| HSN-wise summary of outward supplies (B2C) | B2C totals by HSN code | Excel |
| GSTR-1 B2B Offline (CSV) | B2B invoices for the government’s Returns Offline Tool | CSV |

There is also an offline CSV for [each other GSTR-1 section](https://docs.gstproindia.com/docs/gstr-1-offline-csv-files-6055ebed-2bcf-4b63-a27c-465290c90a2c): GSTR-1 B2CL Offline (CSV), GSTR-1 B2C Offline Small (CSV), GSTR-1 CDNR Offline (CSV), GSTR-1 CDNUR Offline (CSV) and GSTR-1 Export Offline (CSV). For the two HSN files, see [filling Table 12](/blog/hsn-summary-gstr-1-table-12).

On the earlier version (V1), where the menu shows **Reports**, the presets had longer names, such as GSTR-1 Full Report and Summary.

## GSTR-1 format: what the return asks for

GSTR-1 is the return for outward supplies, filed in a fixed table format. These are the tables a typical Shopify store fills in, and where its orders land:

| GSTR-1 table | What goes in it | Shopify orders that land here |
| --- | --- | --- |
| 4 · B2B | Invoices to registered buyers, invoice by invoice | Orders with a buyer GSTIN |
| 5 · B2C (Large) | Inter-state invoices to unregistered buyers above ₹1 lakh, invoice by invoice | Large orders shipped to another state |
| 6 · Exports | Export invoices, including zero-rated supplies | International orders |
| 7 · B2C (Others) | All other consumer sales, summarized by state and rate | Most D2C orders |
| 9B · Credit and debit notes | Notes issued against earlier invoices | Refunds and returns |
| 12 · HSN summary | Totals by HSN code, split into B2B and B2C | Every taxable order |
| 13 · Documents issued | Invoice and credit note number ranges | Your invoice series |

The ₹1 lakh line for Table 5 was lowered from ₹2.5 lakh by Notification 12/2024–Central Tax. For the full list of returns and dates, see [GST return due dates](/blog/gst-return-filing-dates).

## Generate a report

1. On **Reports & Filing → Generate GST Reports**, click **Generate Report** next to the report you need.

   ![GST Pro’s Reports page on the earlier version (V1), with the preset GST reports.](/blog/gst-pro/gstr1-b2b-offline-csv-file-0.webp)

2. Choose the period. For the whole of last month, click its first and last day on the calendar.
3. Under **Select Email**, pick where the file should go.
4. Click **Create report**. You can leave the page while it builds.

GST Pro emails you the file. You can also download it from the **History** tab once its status is **Completed**. GSTR-1 reports come out in Excel (.xlsx), so your CA can check them before filing.

## Check the data before you file

The report is only as good as the orders behind it. Before each filing:

- **HSN codes.** Check **Products & HSN → Products → With Missing HSN's** for anything missing (on V1, filter the **Products** page). Since May 2025, GSTR-1 Table 12 splits HSN into B2B and B2C tabs and requires HSN from a dropdown, per the [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf). See [adding HSN codes](/blog/gst-pro-hsn-codes-gst-rates).
- **B2B GSTINs.** Orders from businesses without a GSTIN land in B2C. See [collecting GSTIN](/blog/gst-pro-collect-gstin-b2b).
- **Refunds.** Check they appear as credit notes in the period they were issued.
- **Interstate split.** Glance at IGST against CGST+SGST. A sudden change usually means a tax setting changed.

## Save GSTR-1 to the portal with Automatic Filing

On the current version of GST Pro (V2), the menu item reads **Reports & Filing** and the page has an **Automatic Filing** tab. It builds the GSTR-1 for a month from your orders and refunds, shows you every value, and saves the return to the GST portal as a draft. It never files the return: you log in to gst.gov.in, compare the numbers, and **Submit** and **File** with EVC or DSC yourself. Stores on the earlier version do not have the tab.

In outline:

1. Turn on API access for your GSTIN on gst.gov.in, under **My Profile → Manage API Access**.
2. Connect the GSTIN in GST Pro under **Settings → Integrations**, on the GSTR-1 portal card, with an OTP.
3. On the **Automatic Filing** tab, click **Generate** on the **Push GSTR-1 to portal** row and pick the month, year and GSTIN.
4. When it shows **Ready for review**, click **Review & upload**, check the tables, then **Upload to GST portal**.

It covers B2B invoices (4A), B2C Large (5), B2C Small (7), exports (6A), credit notes (9B) and the HSN summary (12). Amendments, advances, nil-rated and exempt supplies, and documents issued (Table 13) are not generated; add those on the portal before you file. For exports, the port code, shipping bill number and shipping bill date are left empty for you to add. It handles monthly filing only; quarterly filing (QRMP / IFF) is marked as coming soon.

Our full walkthrough is in [Push GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal).

## Build a custom report

For anything the presets do not cover, such as an order listing for your bookkeeper:

1. On **Reports & Filing**, click **New Report Type**.
2. Enter a **Name** and a **Description**.
3. Choose the **Category**: **Order report** or **Refund report**.
4. Add the fields you need, such as customer name or order total, and drag them into order.
5. Click **Save**. The report type appears in the list marked **Custom**. Generate it for any period, as a CSV.

On V1, this was the **Custom Report** button on the **Reports** page.

## Duplicate GSTR-1 for your CA

If your CA wants the GSTR-1 report with extra columns:

1. On the **Generate GST Reports** tab, find **GSTR-1 Full Report**, click the **⋯** next to **Generate Report**, and choose **Duplicate**.

   ![The Duplicate option next to the GSTR-1 report, on the earlier version (V1) of GST Pro.](/blog/gst-pro/gstr1-report-duplication-0.webp)

2. Name the copy, tick the extra fields, and click **Save**.

   ![The Duplicate Report form on the earlier version (V1) of GST Pro, with a name, description, and fields to include.](/blog/gst-pro/gstr1-report-duplication-1.webp)

3. Your copy appears in the list marked **Custom**. Click **Generate Report** on it.

New fields are added at the end of the report. This keeps the original columns in place, because the Excel summary calculations rely on their positions. Do not reorder the original fields.

## Upload B2B invoices with the GST Offline Tool

For larger B2B volumes, your CA may prefer the government’s Returns Offline Tool over typing invoices into the portal. If you file monthly and are on the current version of GST Pro, [Automatic Filing](/blog/gst-pro-push-gstr1-gst-portal) is the quicker alternative: it saves the whole GSTR-1, not only B2B, as a draft on the portal.

1. In GST Pro, go to **Reports & Filing → Generate GST Reports** and generate **GSTR-1 B2B Offline (CSV)**.
2. On the GST portal, go to **Downloads → Offline Tools → Returns Offline Tool**, then download and install it.
3. Open the tool and click **New**. Enter your GSTIN, return period, and financial year carefully, then **Proceed**.
4. Click **Import Files** and choose **B2B, SEZ, DE Invoices – 4A, 4B, 6B, 6C**.
5. Click **Import CSV** and select the file from GST Pro.
6. Click **View Summary**, check there are no errors or missing values, then **Generate File** to create the JSON.
7. Log in to the GST portal, open GSTR-1 for the period, and upload the JSON.

## A monthly routine we would follow

1. **First week of the month:** check for products missing HSN, and orders from businesses missing a GSTIN.
2. **Before the GSTR-1 due date:** generate the GSTR-1 Full Report for the previous month and send it to your CA, or save the return to the portal with Automatic Filing and let your CA review and file it.
3. **Before GSTR-3B:** generate the GSTR-3B Supply Summary so the totals match GSTR-1. Our [GSTR-3B report guide](/blog/gstr-3b-report-shopify) walks through that match table by table.
4. **Year-end:** review credit notes before the November 30 deadline under [section 34](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html).

## Go deeper

- [File GSTR-1 B2B with the Offline Tool](/blog/gstr1-b2b-offline-tool-shopify)

If your accountant wants other columns, you can [build a custom GST report](/blog/gst-pro-custom-reports).

To share these with your CA, see [giving an accountant access safely](/blog/shopify-accountant-access).

Order count too low? See [orders missing from your GST report](/blog/shopify-orders-missing-gst-report).

## FAQ

### Can GST Pro generate GSTR-1 from Shopify orders?

Yes. Go to **Reports & Filing → Generate GST Reports** and generate the GSTR-1 Full Report. There are also separate GSTR-1 B2B and GSTR-1 B2C reports.

### Does GST Pro file my GST return?

No. It prepares the reports, and on the current version its Automatic Filing tab can save your GSTR-1 to the GST portal as a draft. Submitting and filing with EVC or DSC is always done on gst.gov.in, by you or your CA.

### Can I add fields to the GSTR-1 report?

Yes. Duplicate the GSTR-1 Full Report, tick the extra fields, and save. New fields are added at the end.

### Can I upload B2B invoices with the Returns Offline Tool?

Yes. Generate GSTR-1 B2B Offline (CSV) in GST Pro and import it into the tool’s B2B section.

**Next:** [Push GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal).
