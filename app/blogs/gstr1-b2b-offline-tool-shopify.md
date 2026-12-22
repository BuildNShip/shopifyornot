---
title: "File GSTR-1 B2B from Shopify with the Offline Tool"
description: "Upload Shopify B2B invoices to GSTR-1 with the GST Returns Offline Tool: generate the CSV in GST Pro, import it, create the JSON, and upload it to the portal."
date: "2026-12-05"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GSTR-1", "GST Returns", "Offline Tool", "GST Pro", "B2B"]
keywords: ["GST Pro invoice GSTR-1 offline", "Shopify GSTR-1 B2B", "GST returns offline tool", "GSTR-1 utility"]
readingTime: "4 min read"
cover:
    url: "/blog/gstr1-b2b-offline-tool-shopify.webp"
    alt: "Poster-style cover: four steps to file GSTR-1 B2B with the offline tool"
---

Typing B2B invoices into the GST portal one at a time is fine for five invoices and painful for five hundred. The government’s **Returns Offline Tool** lets you import invoices from a file instead, check them on your computer, and upload one JSON file to the portal. Many sellers know it as the “GSTR-1 utility”.

GST Pro, the app we build, exports Shopify B2B invoices in the format the tool expects. This guide walks through the whole route, for you or your CA.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify). GST reports, including the offline CSV, are on GST Pro’s Startup plan and above.

## When to use it

| Situation | Best route |
| --- | --- |
| A handful of B2B invoices a month | Enter them directly on the portal |
| Monthly filer on GST Pro V2 | Automatic Filing pushes GSTR-1 to the portal as a draft |
| Dozens or hundreds of B2B invoices | Offline Tool with GST Pro’s CSV |
| A CA filing for you | Send them GST Pro’s GSTR-1 report or offline CSV |

**On GST Pro V2, check Automatic Filing first.** Stores on the current version of GST Pro have **Reports & Filing → Automatic Filing**, which builds the month’s GSTR-1 from your orders and saves it to the GST portal as a draft. It never files: you still submit and file on gst.gov.in. See [pushing GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal).

The offline route in this guide is still the one to use when:

- **You file quarterly** under QRMP or use IFF. Automatic Filing is monthly only for now.
- **Your store is on the earlier version of GST Pro**, which has no Automatic Filing tab.
- **You need a table Automatic Filing doesn’t build.** It covers B2B (4A), B2C Large, B2C Small, exports (6A), credit notes, and the HSN summary. Amendments, advances, nil-rated and exempt supplies, and documents issued are not generated, so you add those on the portal. For exports, add the port code and shipping bill details yourself.

The offline CSV covers the B2B section of GSTR-1, Table 4: invoices to registered buyers, SEZ supplies, and deemed exports. The current version of GST Pro also has [offline CSVs](https://docs.gstproindia.com/docs/gstr-1-offline-csv-files-6055ebed-2bcf-4b63-a27c-465290c90a2c) for B2CL, small B2C, credit notes and exports, imported the same way. The HSN summary comes from its [GSTR-1 reports](/blog/gst-pro-gstr1-reports).

## Before you start

- Every B2B order has a correct GSTIN. Orders without one are not B2B in the return. See [collecting GSTIN](/blog/gst-pro-collect-gstin-b2b).
- Every product has an HSN code. See [adding HSN codes](/blog/gst-pro-hsn-codes-gst-rates).
- You know the return period, and whether you file monthly or quarterly.

## Step 1: Generate the CSV in GST Pro

1. Go to **GST Pro → Reports & Filing** and stay on the **Generate GST Reports** tab. On V1, the menu reads **Reports**.
2. Select **GSTR-1 B2B Offline (CSV)** and click **Generate Report**.
3. Choose the return period, pick the address under **Select Email**, and click **Create report**.

   ![GST Pro V1’s Reports page with GSTR-1 B2B Offline (CSV) highlighted.](/blog/gst-pro/gstr1-b2b-offline-csv-file-0.webp)

4. Download the file from the email, or from the **History** tab.

## Step 2: Install the Returns Offline Tool

1. On the [GST portal](https://www.gst.gov.in), go to **Downloads → Offline Tools → Returns Offline Tool**.

   ![The GST portal’s Downloads menu with Offline Tools and Returns Offline Tool.](/blog/gst-pro/gstr1-b2b-offline-csv-file-1.webp)

2. Click **Download**.
3. Extract the zip file, open it, and run the installer. It works on Windows.

   ![The extracted Returns Offline Tool folder with the GST Offline Tool installer.](/blog/gst-pro/gstr1-b2b-offline-csv-file-3.webp)

## Step 3: Import the CSV

1. Open the tool and click **New**.

   ![The start screen of the GST Offline Tool.](/blog/gst-pro/gstr1-b2b-offline-csv-file-4.webp)

2. Enter your **GSTIN**, the **return period**, and the **financial year**. Check these carefully; a wrong period means the file will not upload.
3. Click **Proceed**.
4. Click **Import Files**.
5. Choose the section **B2B, SEZ, DE Invoices – 4A, 4B, 6B, 6C**.

   ![The Offline Tool’s section list with B2B, SEZ, DE Invoices selected.](/blog/gst-pro/gstr1-b2b-offline-csv-file-7.webp)

6. Click **Import CSV** and select the file from GST Pro.

## Step 4: Check and generate the JSON

1. Click **View Summary**.
2. Look for errors, red flags, or missing values. Common ones: an invalid GSTIN, a missing place of supply, or a rate that does not match the tax amount.
3. Fix errors at the source, in Shopify or GST Pro, then export again. Fixing them only in the tool leaves your records and your return out of step.
4. Click **Generate File**. The tool creates a `.json` file.

   ![The Offline Tool’s summary screen with the Generate File button.](/blog/gst-pro/gstr1-b2b-offline-csv-file-9.webp)

## Step 5: Upload to the portal

1. Log in to the [GST portal](https://www.gst.gov.in).
2. Open GSTR-1 for the same return period.
3. Choose to prepare offline and upload the JSON file.
4. Wait for processing, then check the summary on the portal before you file.

## Deadlines

Monthly filers file GSTR-1 by the 11th of the next month. Quarterly filers under the QRMP scheme can upload B2B invoices for the first two months through the Invoice Furnishing Facility (IFF), and file GSTR-1 for the quarter. Uploading B2B invoices on time matters to your buyers: their input tax credit depends on your invoices appearing in their records.

## FAQ

### What is the GST Returns Offline Tool?

A free government tool for preparing GST returns on your computer. It imports invoice files and creates a JSON file to upload to the portal.

### Which GSTR-1 section does GST Pro’s offline CSV fill?

B2B, SEZ, and deemed export invoices: 4A, 4B, 6B, 6C.

### Does the Offline Tool work on Mac?

The tool is distributed as a Windows installer. Use a Windows computer, or ask your CA to run it.

### Can GST Pro upload GSTR-1 to the portal without the Offline Tool?

On GST Pro V2, yes for monthly filers: **Reports & Filing → Automatic Filing** saves GSTR-1 to the portal as a draft. You still file it yourself on gst.gov.in.

### Why did my JSON upload fail?

Usually a mismatch: a wrong GSTIN, return period, or financial year entered in the tool.

**Back to:** [Generate GSTR-1 and GST reports](/blog/gst-pro-gstr1-reports).
