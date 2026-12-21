---
title: "Connect GST Pro to Tally and Import Shopify Sales"
description: "Part 14 of our GST Pro series: connect Shopify to Tally Prime with the GST Pro extension and an API key, then import sales and credit note vouchers by date range or by order."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Tally", "Accounting", "Integrations", "Tutorial"]
keywords: ["GST Pro Tally integration", "Shopify Tally Prime", "import Shopify orders into Tally", "Tally sales vouchers Shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-tally-integration.webp"
    alt: "Poster-style cover: “Shopify to Tally” beside steps: generate an API key, load the TDL in Tally, import vouchers"
---

GST Pro, the app we build, can send your Shopify orders into Tally Prime as vouchers, so your accountant stops typing sales in by hand. You set it up once with a GST Pro extension for Tally and an API key. After that, you import sales and refunds from inside Tally whenever you need them. It needs Tally Prime 3.0 or above and GST Pro 2.0, the current version of GST Pro (V2). GST Pro's plans page lists integrations on the Business plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 14 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

Tally Prime is made by Tally Solutions, not by us. This guide covers only the GST Pro side of the connection and the Tally screens our [Tally integration docs](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) walk through.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru D2C apparel brand sells on Shopify, with a few boutiques buying wholesale. Its accountant keeps the books in Tally Prime. Each month they export Shopify orders to a spreadsheet and enter the sales and refunds into Tally line by line. A missed refund or a typo in a total only shows up when the books are matched against the GST reports.

What we do in a case like this: set up the GST Pro extension in Tally once, then import last month’s sales for a short date range first. The accountant checks those vouchers against the GSTR-1 report from GST Pro before importing a full month. When one order changes later, they pull just that order with the single-order import.

## Why connect Shopify to Tally

Your GST invoices come from GST Pro, but your books often live in Tally. When the two are keyed separately, they drift. The sales in your books should agree with the outward supplies you report in GSTR-1, and the refunds should agree with your credit notes.

Importing from GST Pro means Tally gets the same orders your invoices and [GSTR-1 reports](/blog/gst-pro-gstr1-reports) are built from. For the wider picture of how invoicing and accounting fit together, see [accounting software for Shopify sellers in India](/blog/accounting-software-shopify-india).

## Before you start

- **Tally Prime 3.0 or above.**
- **GST Pro 2.0 enabled.** Step 1 covers this.
- **An active internet connection**, for setup and for every import.

The setup has five steps and you only do it once. In the docs’ screenshots, the Tally card in GST Pro is marked **Free preview for a limited time**, so check the card in your own app as well as your plan.

## Step 1: Enable GST Pro 2.0

1. In your Shopify admin, open GST Pro.
2. Go to **View More → Settings → General**.

   ![GST Pro’s All Settings page with arrows pointing to Settings in the app menu and to the General section.](/blog/gst-pro/tally-integration-0.webp)

3. Turn on **Enable GST Pro 2.0**.

   ![The General settings page in GST Pro with the Experience the new GST Pro 2.0 banner and the Enable GST Pro 2.0 toggle.](/blog/gst-pro/tally-integration-1.webp)

Your existing settings are migrated automatically. Review your data after you switch to confirm it looks right. You can switch back to the previous version at any time.

## Step 2: Generate an API key

1. Go to **Settings → Integrations**.

   ![GST Pro’s All Settings page with an arrow pointing to Integrations, described as e-Invoicing Portal (IRP) set-up and Tally.](/blog/gst-pro/tally-integration-2.webp)

2. Find the **Tally** section.
3. Click **Generate API Key**.

   ![The Integrations page in GST Pro with the Tally section highlighted and an arrow pointing to the Generate API Key button.](/blog/gst-pro/tally-integration-3.webp)

4. Copy the key. You will paste it into Tally in Step 5.

   ![The Tally section showing a partly hidden current API key with an arrow pointing to the Copy button, plus Regenerate API Key and Revoke API Key options.](/blog/gst-pro/tally-integration-4.webp)

Treat the key like a password. The card itself says to keep it secure and not share it publicly. If it does get out, the same card has **Regenerate API Key** and **Revoke API Key**.

## Step 3: Download the Tally extension

1. In the same **Tally** section under **Integrations**, click **Download Tally Extension**.

   ![The Tally section in GST Pro’s Integrations page with an arrow pointing to the Download Tally Extension button.](/blog/gst-pro/tally-integration-5.webp)

2. The extension downloads as a .tcp file. Note the folder it lands in.

   ![A Windows Downloads folder showing the downloaded GSTPro_tally.tcp file.](/blog/gst-pro/tally-integration-6.webp)

## Step 4: Load the extension in Tally Prime

Tally calls add-on files like this a TDL. You load it once.

1. Open Tally Prime.
2. Go to **Help → TDL & Add-ons**.

   ![Tally Prime with the F1 Help menu open and an arrow pointing to TDLs & AddOns.](/blog/gst-pro/tally-integration-7.webp)

3. Choose **Manage Local TDLs**.

   ![Tally Prime’s TDL Management screen with an arrow pointing to F4 Manage Local TDLs in the right-hand panel.](/blog/gst-pro/tally-integration-8.webp)

4. Set the path to the folder where the .tcp file was downloaded.
5. Select the GST Pro .tcp file from the list.

   ![Tally Prime’s TDL Configuration window with a file list open and GSTPro_tally.tcp highlighted.](/blog/gst-pro/tally-integration-9.webp)

6. Click **Accept**, then **Quit** to go back.

   ![The TDL Configuration window listing GSTPro_tally.tcp from the Downloads folder with Load TDL set to Yes, and an arrow pointing to Accept.](/blog/gst-pro/tally-integration-10.webp)

   ![Tally Prime’s TDL Management screen showing GST Pro 0.3 configured locally with the status Loaded.](/blog/gst-pro/tally-integration-11.webp)

The extension is now loaded. A **GST Pro** menu appears in the Gateway of Tally.

## Step 5: Add the API key in Tally

1. In Tally Prime, go to **Company → Alter Company**.

   ![The Gateway of Tally with the new GST Pro menu item labelled as added, and an arrow pointing to F3 Company in the right-hand panel.](/blog/gst-pro/tally-integration-12.webp)

2. Find the API key field. The GST Pro extension adds it to the company screen.
3. Paste the key you copied in Step 2.
4. Save with **Accept**.

Setup is complete. Tally is now connected to your GST Pro account.

## Import vouchers into Tally

From the Gateway of Tally, click **GST Pro**. The docs list three import options:

| Option | What it imports |
| --- | --- |
| **Sales** | Sales orders for a date range |
| **Credit Note** | Credit notes for orders placed in a date range that were later refunded or cancelled |
| **Single Loader** | One order, by its order number |

![The Gateway of Tally with the GST Pro menu item highlighted and an arrow pointing to it.](/blog/gst-pro/tally-integration-14.webp)

### Import sales vouchers

1. Click **GST Pro → Sales**.

   ![The GST Pro menu in Tally with Import options Sales, Credit Note, Single Order and Settings, and an arrow pointing to Sales.](/blog/gst-pro/tally-integration-15.webp)

2. Enter the date range, **From Date** and **To Date**.
3. Press Enter to start the import.

   ![The Period for Sales Import window in Tally with From and To dates for March 2026 and a Log Level list open.](/blog/gst-pro/tally-integration-16.webp)

GST Pro sends the orders to Tally and the sales vouchers are created automatically. A summary then shows the total records processed and the total vouchers created. Compare those two numbers with what you expected before you move on.

Credit notes work the same way from the **Credit Note** option, with one catch: the date range is matched against the **order date**, not the refund date. A June refund on a May order is imported only if the range includes the day the order was placed. For a refund on an older order, use the single-order import. For how GST Pro creates credit notes from refunds, see [credit notes and revised invoices](/blog/revised-tax-invoice-credit-note-shopify).

### Import a single order

Use this when one order needs to go in on its own, such as an order that changed after you imported the month.

1. Click **GST Pro → Single Loader**. In the docs’ screenshots, the menu item reads **Single Order**.

   ![The GST Pro menu in Tally with an arrow pointing to Single Order.](/blog/gst-pro/tally-integration-17.webp)

2. Enter the Shopify order number.

   ![The Enter Order Number window in Tally with order number X1054 entered and a Log Level list open.](/blog/gst-pro/tally-integration-18.webp)

3. Press Enter to confirm the import.

Only that order is imported. No date range is needed.

## Before every import

The docs list four checks to run before you import:

- **The API key is in Tally.** It must be added correctly under Alter Company before you import.
- **The extension is loaded.** If the GST Pro menu is missing from the Gateway of Tally, the TDL file did not load. Repeat Step 4.
- **You are online.** Every import needs an active internet connection.
- **The date range has orders.** Check that the range you enter contains valid orders.

If the totals still don’t agree, work through [the Tally and Shopify mismatch checks](/blog/tally-not-matching-shopify-sales).

## What it doesn’t do

The docs describe an import that you start from inside Tally. They don’t describe:

- an automatic or scheduled sync;
- sending anything from Tally back to Shopify or GST Pro;
- importing purchases or vendor bills into Tally (for how input tax credit works, see [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers));
- support for anything older than Tally Prime 3.0, which is the stated prerequisite.

Check imported vouchers with your accountant before you rely on them for filing. GST Pro prepares the data. Your books and returns are still yours and your CA’s to sign off.

If a voucher shows the wrong State, see [Tally wrong state fixes](/blog/tally-wrong-state-shopify-order).

For item names, HSN and stock locations, see [Shopify orders and Tally stock items](/blog/tally-stock-items-godown-shopify).

## FAQ

### Which Tally version does GST Pro work with?

Tally Prime 3.0 or above. You also need GST Pro 2.0 enabled and an internet connection.

### Where do I get the GST Pro API key for Tally?

In GST Pro, go to Settings → Integrations, find the Tally section and click Generate API Key. Paste it into Tally under Company → Alter Company.

### Why don’t I see the GST Pro menu in Tally?

The extension isn’t loaded. Go to Help → TDL & Add-ons → Manage Local TDLs, point it to the folder with the GST Pro .tcp file, select the file and Accept.

### Can I import refunds into Tally?

Yes. The Credit Note option imports credit notes for orders placed in the date range you enter, even if the refund came later.

### Can I import just one Shopify order?

Yes. Use the single-order option and enter the Shopify order number. No date range is needed.

**Next:** [Edit invoice templates with GST Pro AI](/blog/gst-pro-ai-invoice-template).
