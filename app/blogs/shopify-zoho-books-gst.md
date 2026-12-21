---
title: "Shopify to Zoho Books in India: Two Ways to Sync GST"
description: "Shopify Zoho Books integration for Indian sellers: connect the store through Zoho or import a GST invoice CSV. Setup steps, tax names and what to check first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Zoho Books", "Accounting", "Shopify India", "GST Pro"]
keywords: ["shopify zoho books integration", "shopify to zoho books", "import shopify invoices zoho books", "zoho books gst import"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-zoho-books-gst.webp"
    alt: "Poster reading “Shopify to Zoho Books” beside a checklist: option 1 – Zoho's own sync; option 2 – import a CSV; check – HSN and GST; test – one day first"
---

There are two ways to get Shopify sales into Zoho Books in India. You can connect the store through Zoho’s own Shopify integration, or import a CSV of invoices once a month. The Shopify Zoho Books integration saves typing but needs a higher Zoho plan and exact tax names in Shopify. The CSV route takes more work, but its numbers come from the invoices you actually issued.

We’re a Shopify agency, and we don’t build Zoho Books or Zoho Inventory. This is an independent walkthrough based on Zoho’s public help pages. We do build [GST Pro](https://apps.shopify.com/gst-invoice-pro), a GST invoice app for Shopify. It has no direct Zoho Books sync, so it only appears here as a source for the CSV.

**Steps checked against Zoho’s [Shopify integration guide for India](https://www.zoho.com/in/inventory/help/marketplaces/shopify.html), [invoice import help](https://www.zoho.com/in/books/help/invoice/) and [GST import formats](https://www.zoho.com/in/books/kb/gst/gst-import-format.html), and the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s bookkeeper at Saanjh Cotton Co., Bengaluru, moved the books to Zoho Books in November. The purchase bills went in easily. The Shopify sales didn’t: about 400 kurta and bed linen orders a month, each already invoiced with its own GST number. The bookkeeper wanted to connect the store and let it run. Ananya worried that customers would hold one invoice number and the books another.

## Which way suits you?

| | Connect the store | Import a CSV |
| --- | --- | --- |
| **What you need** | A Zoho plan with the Shopify integration | Any file with your invoices in columns |
| **How often** | Syncs on the frequency you choose | When you run it, usually monthly |
| **GST comes from** | The tax rates and names in Shopify | The invoices you issued |
| **Stock** | Can sync stock between the two | Not covered |
| **Main risk** | Wrong tax setup in Shopify, two sets of invoice numbers | Wrong column mapping, importing twice |

Pick one route for sales and keep to it. Running both can put every order in the books twice.

## Way 1: the Shopify Zoho Books integration

Zoho’s [India pricing page](https://www.zoho.com/in/books/pricing/) lists “Integrate Shopify stores (Up to 2)” under the **Elite** plan of Zoho Books. Zoho’s India setup guide is written for **Zoho Inventory**, so check with Zoho which product and plan you need before you pay.

These are the guide’s steps:

1. Click the gear icon to open **Settings**.
2. Under **Integration & Marketplace**, choose **Shopping Cart**.
3. Click **Enable Online Sales**, then **Set Up Now** under **Shopify**.
4. Enter your store’s name, click **Add App** and pick the store.
5. Back in Zoho, click **Connect Shopify** next to the right organisation.

Zoho says to use the same email ID for the Shopify store and the Zoho account.

Then open **Show Details > Configure** and set these before the first big sync:

- **Import From:** the date to start. Use the first day of a month you haven’t entered by hand.
- **Customer Mapping:** all orders under one customer, or custom mapping.
- **Tax Exemption:** what to apply to items that aren’t taxable in Shopify.
- **Sync Frequency:** how often it runs.

### Get the tax names right first

This matters most for GST. Zoho’s guide asks you to set GST rates in Shopify, and says the accepted tax names are **SGST**, **IGST** and **UTGST**. Orders fail to sync if Shopify uses any other tax name.

The guide also says that, for each order that arrives:

- the customer is created as a **Consumer** or as **Overseas**, based on the shipping address;
- the **Place of Supply** comes from the shipping address.

It doesn’t mention reading a business buyer’s GSTIN from the order. If you sell B2B, check a few of those orders by hand, because a B2B sale recorded as a consumer sale goes in the wrong part of GSTR-1.

Zoho’s [What’s New page](https://www.zoho.com/in/books/whats-new.html) also lists syncing sales returns from Shopify to Zoho Books, dated May 19, 2026. Test one refund and confirm that the GST is reversed, not only the money.

## Way 2: import your GST invoices as a CSV

This suits you if an invoice app already creates your GST invoices, because the books carry the same numbers your customers have.

### Step 1: get the file

In GST Pro, a [custom report type](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) downloads as a CSV. Reports need the **Startup** plan or above. Go to **Reports & Filing > New Report Type**, choose **Order report**, and add these fields:

- invoice number, created date and order name;
- customer name and customer GSTIN;
- shipping state;
- item title, SKU, HSN, quantity and GST %;
- the item total without tax.

Our guide to [custom GST reports from Shopify orders](/blog/gst-pro-custom-reports) shows each step.

### Step 2: match Zoho’s format

Zoho reads certain columns only in its own format. From its GST import page:

| Zoho column | What to enter |
| --- | --- |
| **GST Treatment** | `consumer` for a retail buyer, `business_registered_regular` for a registered business, `overseas` for an export |
| **GST Identification Number (GSTIN)** | The full 15 characters |
| **Place of Supply** | The State’s letters, such as `TN` or `KA`, not the number |
| **Item Tax** | `GST5` or `GST18` within your State, `IGST5` or `IGST18` outside it |

A sales report won’t have most of these ready. Add the columns in your spreadsheet with a formula: if the GSTIN is blank, the treatment is `consumer`. If the delivery State isn’t yours, the tax starts with `IGST`. If a rate you use isn’t on Zoho’s list, ask Zoho how to write it.

Download the **sample file** from Zoho’s import page and copy its headings. For HSN codes, set them on your items in Zoho Books first. The [Items import](https://www.zoho.com/in/books/help/items/) takes a CSV as well.

### Step 3: import it

1. In Zoho Books, go to **Sales > Invoices**.
2. Click the **More** icon and choose **Import Invoices**.
3. Click **Choose File**. CSV, TSV and XLS work, up to 10 MB.
4. Leave **Auto-generate Invoice Numbers** unticked. If it’s on, Zoho ignores the numbers in your file.
5. Map each field, and tick **Save these selections for use during future imports**.
6. Read the **Preview**, then click **Import**.

### Step 4: import the refunds

An order report doesn’t list refunds. Create a second report type with the category **Refund report**, then use **Sales > Credit Notes > Import Credit Notes** in Zoho Books. Without it, your books will show more sales and more GST than you owe.

## Check the first month before you trust it

Try ten orders first, then one full month. Include one inside your State, one outside it, a B2B order, a discount and a refund. Compare:

- the number of invoices, and the first and last invoice number;
- taxable value, CGST, SGST and IGST, each on its own;
- credit notes, in the month of the refund.

A few paise per invoice is usually rounding. If totals are out by your full GST amount, the file’s prices include tax and Zoho is adding it again. Use the column without tax, and test again.

Then choose one place to prepare GSTR-1 from, and use the other only to compare.

## How Ananya handles it now

Ananya chose the CSV. Her invoices already had numbers, and her plan didn’t include the Shopify integration. Her bookkeeper keeps two saved report types, one for orders and one for refunds, and a spreadsheet that adds the GST treatment, place of supply and tax name.

The first test went in with new invoice numbers, because **Auto-generate Invoice Numbers** was ticked. They deleted the ten test invoices and imported them again. Now the import runs in the first week of each month, and the bookkeeper matches the totals to the GSTR-1 working file before anything goes to the CA.

## FAQ

### Does Zoho Books integrate with Shopify in India?

Yes. Zoho’s India pricing page lists Shopify integration under the Elite plan, for up to two stores. The India setup guide is in Zoho Inventory’s help.

### Why are my Shopify orders not syncing to Zoho?

Check the tax names in Shopify first. Zoho’s India guide says orders fail to sync if a tax name isn’t SGST, IGST or UTGST. Then check the **Import From** date.

### Can GST Pro sync invoices to Zoho Books?

No, there’s no direct sync. You can download a custom report as a CSV, adjust the columns to Zoho’s format and import it.

### Will importing invoices change my invoice numbers?

Not if **Auto-generate Invoice Numbers** is off. With it on, Zoho Books gives each invoice a number from its own settings.

**Related:** [Accounting Software for a Shopify Store in India](/blog/accounting-software-shopify-india) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify)
