---
title: "Shopify to Busy Accounting Software: Import Sales by Excel"
description: "No direct link between Shopify and BUSY accounting software? Import sales by Excel: the columns to prepare, BUSY’s import steps, and a one-day test to run first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["Accounting", "BUSY", "Shopify India", "GST Pro"]
keywords: ["shopify busy accounting software", "import sales in busy from excel", "shopify to busy", "busy import vouchers from excel"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-busy-accounting-software.webp"
    alt: "Poster reading “Shopify to BUSY” beside a checklist: export – orders; prepare – the sheet; import – into BUSY; test – one day first"
---

You can move Shopify sales into BUSY with an Excel file: import your items and customers first, then the sales through **Import Vouchers from Excel**. BUSY’s help pages don’t describe a Shopify sync, so for a Shopify BUSY accounting software setup, the spreadsheet is the documented route. The work is mostly in preparing the file.

We’re a Shopify agency, and we don’t build BUSY. This guide is an independent walkthrough based on [BUSY’s public help pages](https://busy.in/faqs/data-conversion/voucher-import-export/1/). We do build [GST Pro](https://apps.shopify.com/gst-invoice-pro), a GST invoice app for Shopify. It has no direct BUSY sync either, so it appears here only as a source for the file.

**Steps checked against BUSY’s help pages and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.** Menu names can vary a little between BUSY versions.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s new accountant at Saanjh Cotton Co., Bengaluru, works in BUSY. The store sends out about 15 kurta and bed linen orders a day, and each already has a GST invoice number. The accountant was typing them in one by one and was three weeks behind. His first attempt at an import failed because half the product names didn’t match.

## What BUSY needs in the Excel sheet

BUSY’s help lists the columns to set up for a voucher import. Here’s where each one comes from on a Shopify store:

| BUSY needs | What to put there |
| --- | --- |
| **Voucher series** | The series your accountant created for online sales |
| **Voucher/Bill Date** | Your GST invoice date |
| **Voucher/Bill Number** | Your GST invoice number, not a new one |
| **Sale/purchase Type** | The sale type in BUSY for that order’s tax: within your State, or to another State |
| **Party name** | The customer, exactly as named in BUSY |
| **Material centre Name** | The stock location in BUSY |
| **Item Name** | The product, exactly as named in BUSY |
| **Quantity, Unit Name, Price** | From the order line |
| **Tax** | Separate columns if tax is added on top of the price |

A sales report won’t contain BUSY’s own names, such as the voucher series, the sale type or the material centre. You add those columns yourself. Ask your accountant for the exact spellings, because BUSY’s troubleshooting page says party names, item names, units, sale types and bill sundries must match what’s in BUSY.

## Step 1: get the sales out of Shopify

Start from your GST invoices, not from Shopify’s order export. Shopify’s export doesn’t carry the invoice number your app gave each order, or the HSN codes set in that app.

If you use GST Pro, a [custom report type](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) gives you a CSV:

1. Go to **Reports & Filing** and click **New Report Type**.
2. Name it “BUSY sales” and choose **Order report**.
3. Add these fields: invoice number, created date, customer name, customer GSTIN, shipping state, item title, variant, SKU, HSN, GST %, quantity, and the item total without tax.
4. Click **Save**, then **Generate Report**, and choose one day.

Reports need the **Startup** plan or above. Other invoice apps may offer a similar file. Open the CSV in Excel, add BUSY’s own columns, and save it as an Excel workbook.

**Shipping needs a decision.** A delivery charge isn’t a product line. Ask your accountant whether to enter it as an item or as a bill sundry, which is BUSY’s term for an extra line such as freight or tax.

## Step 2: import the items and parties first

BUSY’s guide says masters come before vouchers. **Masters** are your lists of items and accounts. A sales voucher can only point to names BUSY already knows.

1. Back up your BUSY company data.
2. Open the **Administration** menu and click **Data Export Import**.
3. Choose **Import Masters from MS Excel**.
4. Select **Items**, link each BUSY field to its Excel column, and fill in the file path, sheet number and starting row.
5. Click **Import**. Then repeat for **Accounts**.

For [items and accounts](https://busy.in/faqs/how-can-i-import-data-from-excel-without-encountering-errors-in-busy-answerid-52147/), BUSY says to start from the first data row, not the heading row, and to leave the end row as 0 to read to the end of the file.

**Do you need every retail customer as a party?** Ask your accountant. Many buyers order once, so some books put them under one party for online sales. Business buyers with a GSTIN need their own account. BUSY can build its GST report from the party master or from the billing and shipping details, so the choice also affects your returns.

## Step 3: import the sales vouchers in BUSY

From BUSY’s [voucher import guide](https://busy.in/faqs/how-can-i-import-data-from-excelcsv-into-busy-answerid-63041/):

1. Go to **Administration → Data Export Import → Import Vouchers from Excel**. Some versions say **Import Vouchers from Excel / Google Sheet**.
2. Select the voucher type **Sales**.
3. Click **Configure**, add a format and give it a name, such as “Shopify daily”.
4. Open that format and enter the Excel column for each field: series, date, bill number, party, item, quantity, price and tax.
5. If items or accounts are missing, you can tick **Create New Master Used in Vouchers** and fill in the master group, tax category and HSN code. Importing masters first is safer, because a misspelt product could become a new item.
6. Choose what BUSY should pick from the item master and what it should calculate.
7. Select the Excel file and enter the sheet number and rows.
8. Click **Import**.

The format is saved, so you map the columns only once.

### Keep your own invoice numbers

BUSY suggests setting the voucher series to **manual** numbering when you import. The [steps](https://busy.in/faqs/data-conversion/voucher-import-export/12/) are under **Administration → Configuration → Voucher Series Configuration**. That way the bill number comes from your file. If BUSY numbers the vouchers itself, your books and your customers’ invoices will carry different numbers.

### Orders with more than one tax rate

A cart with a 5% kurta and an 18% item needs care. BUSY’s help says that if the sale type is **Multi-Rate**, the Excel file must also carry the bill sundry name, percentage and amount. Test one of these orders before a full import.

## Step 4: test one day before a month

Pick a day with a mix: one order in your State, one outside it, one B2B, one with a discount and one with shipping. Import it, then compare:

- **Count:** the number of vouchers against the number of invoices.
- **Taxable value,** then CGST, SGST and IGST, each on its own.
- **First and last bill number.**
- **One B2B voucher:** GSTIN, State and HSN.

If a tax total is too high, check whether your price column already includes GST. Shopify prices in India often do, so use the amount without tax if BUSY is adding it.

Refunds are a separate file. An order report doesn’t list them, so create a second GST Pro report with the category **Refund report**, and ask your accountant which BUSY voucher type to use for credit notes. BUSY takes one file and one sheet at a time.

## If the import fails

These checks come from [BUSY’s troubleshooting pages](https://busy.in/faqs/data-conversion/voucher-import-export/8/):

- Remove formulas and formatting. Paste the values into a new workbook.
- Check that the dates fall in the financial year that’s open.
- Compare the spelling of parties, items, units and sale types.
- Use Excel 2010 or later, installed on the same drive as BUSY.
- Set the Windows region format to **English (United Kingdom)**.

BUSY also says it or its channel partner may charge for doing an Excel import for you. Ask for the price first.

## How Ananya handles it now

Her accountant exported BUSY’s item list, and Ananya added those names to her product sheet as a second column. A lookup on the SKU now turns “Indigo Block Print Kurta / M” into BUSY’s “KURTA INDIGO M”. Retail orders go to one party called “Online Sales”, which her CA agreed to, and the Kochi boutique has its own.

The one-day test brought in 14 vouchers from 15 invoices. The missing one had a space at the end of its item name. Now he imports every Monday for the week before, and refunds on the first of the month.

## FAQ

### Can BUSY connect directly to Shopify?

BUSY’s public help pages don’t describe a direct Shopify connection. Ask BUSY or your channel partner if a third-party connector exists, and test it on a copy of your company.

### Can I import a CSV into BUSY?

BUSY’s help mentions both Excel and CSV, but its steps ask for an Excel sheet number and rows. Saving the CSV as an Excel workbook avoids surprises with dates and long numbers.

### Does GST Pro sync with BUSY?

No. GST Pro’s direct accounting link is with Tally Prime. For BUSY, download a custom report and prepare the import file from it.

### Will BUSY change my GST invoice numbers?

It can if the voucher series numbers itself. Set it to manual and include the bill number in your file.

**Related:** [Accounting Software for a Shopify Store in India](/blog/accounting-software-shopify-india) · [Shopify to Zoho Books in India: Two Ways to Sync GST](/blog/shopify-zoho-books-gst) · [Connect GST Pro to Tally and Import Shopify Sales](/blog/gst-pro-tally-integration) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports)
