---
title: "Moving From Billing Software to Shopify: B2B Customers"
description: "Import B2B customers with GSTIN to Shopify from your old billing software: map the columns, check each GSTIN, then get it onto GST invoices without retyping orders."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GSTIN", "B2B", "CSV Import", "GST Pro", "Store Setup"]
keywords: ["import b2b customers gstin shopify", "shopify customer csv gstin", "move customers from billing software to shopify", "gstin format check"]
readingTime: "7 min read"
cover:
    url: "/blog/billing-software-to-shopify-b2b-customers.webp"
    alt: "Poster reading “Billing software to Shopify” beside a checklist: export – party list; check – 15-char GSTIN; import – customer CSV; GSTIN – metafield + app"
---

Shopify’s customer CSV has no GSTIN column, so you can’t import B2B customers with their GSTIN in one go. Import the customers first, keep each GSTIN in a customer metafield as your record, then add it to your GST invoice app so it prints on invoices.

This guide covers the whole move: exporting from your old billing software, mapping the columns, checking the GSTINs, and what has to stay in the old software.

We’re a Shopify agency running stores for Indian brands, and we build [GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app used in the last steps.

**Steps checked against [Shopify’s customer import guide](https://help.shopify.com/en/manual/customers/import-export-customers), [Shopify B2B company settings](https://help.shopify.com/en/manual/b2b/companies-and-customers/creating-companies), the [GST Pro documentation](https://docs.gstproindia.com/) and the CGST Act and Rules on December 22, 2026.**

## A Ludhiana knitwear wholesaler leaves desktop billing

*Vikram is a fictional composite, not a real client: we made him up to show a move many Indian wholesalers make.*

Vikram sells woollen sweaters and shawls to about 80 shops across north India. For years he billed them from desktop software. Now his buyers want to reorder online, so he’s moving to Shopify in the middle of the financial year.

The party list exports fine. The trouble is the GSTIN: Shopify’s import has nowhere obvious to put it, and without it his B2B invoices are useless to the shops claiming input tax credit.

## Where a GSTIN can live in Shopify

| Place | Can a CSV fill it? | What it’s good for |
| --- | --- | --- |
| **Default Address Company** column | Yes | The shop’s name. It’s part of the address, not a tax field |
| A customer metafield, such as `custom.gstin` | Yes, once the metafield is defined | A clean record of the number on each customer |
| A B2B company location’s **Tax ID** | Not with Shopify’s own import. Shopify points to Matrixify, a third-party app, for bulk company imports | Stores using Shopify B2B companies, catalogs and payment terms |
| GST Pro’s B2B customer list | No. You add each one by hand | What GST Pro prints under **Bill to** |

GST Pro’s docs say it prints GSTINs that it collected on your store, or that you [added to the customer in GST Pro](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b). They don’t say it reads a GSTIN from an imported address or metafield, so don’t count on that.

Don’t paste the GSTIN into the company column either (“Kapoor Hosiery 03ABCDE1234F1Z5”). It then turns up on shipping labels and in every address you copy.

## Step 1: Export the party list from your old software

Export customers, not ledgers. You want one row per buyer with:

- Trade name and legal name (the one on their GST registration)
- Contact person, email and mobile number
- Billing address, city, PIN code and state
- GSTIN
- Your old party or ledger code, so you can trace them later

Save it as CSV UTF-8. Format the mobile, PIN and GSTIN columns as **Text** before you edit anything, so the spreadsheet doesn’t strip leading zeros or a “+91”.

## Step 2: Check every GSTIN before it goes in

A GSTIN has 15 characters. [Rule 10 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule10_v1.00.html) splits them into two for the State code, ten for the PAN (or TAN), two for the entity code and one checksum character.

Add a check column in Google Sheets, with the GSTIN in column G:

```text
=REGEXMATCH(UPPER(TRIM(G2)), "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]{3}$")
```

`FALSE` means a typo, a space inside the number or a missing character. It checks the usual PAN-based shape only, so a rare TAN-based registration will also show `FALSE`: look at those by hand.

Then two quick checks by eye:

- **State code.** Buyers in Punjab should start with 03, like Vikram’s own Ludhiana GSTIN. Himachal Pradesh is 02 and Delhi is 07; the [e-invoice portal’s master codes](https://einvoice1.gst.gov.in/Others/MasterCodes) list the rest. A Shimla shop whose number starts with 03 needs a question.
- **Status.** For big accounts, search the number on the [GST portal’s taxpayer search](https://services.gst.gov.in/services/searchtp). A correct-looking number can be cancelled. See [how to verify a GSTIN](/blog/verify-gstin-online).

## Step 3: Map the columns to Shopify’s customer CSV

First create the metafield: in Shopify admin, go to **Settings → Custom data → Customers**, add a **Single line text** definition, and set the namespace and key to `custom.gstin`. Shopify imports a metafield only if its definition already exists.

| Old software | Shopify column |
| --- | --- |
| Contact person | **First Name**, **Last Name** |
| Email | **Email** |
| Mobile | **Phone**, with +91 |
| Trade name | **Default Address Company** |
| Address lines | **Default Address Address1**, **Default Address Address2** |
| City, PIN | **Default Address City**, **Default Address Zip** |
| State | **Default Address Province Code** |
| Country | **Default Address Country Code**: `IN` |
| GSTIN | `customer.metafields.custom.gstin` |
| Party code | **Note** |
| (none) | **Tags**: `wholesale` |
| (none) | **Accepts Email Marketing**: `no` unless they agreed |

For the State column, export one existing Shopify customer and copy the code format it uses. Leave **Tax Exempt** as `no`: a GSTIN doesn’t make a buyer exempt from GST.

A three-row test file, with made-up numbers:

```csv
First Name,Last Name,Email,Phone,Default Address Company,Default Address City,Default Address Country Code,customer.metafields.custom.gstin,Tags,Note
Harpreet,Singh,harpreet@example.com,+919800000001,Singh Woollens,Amritsar,IN,03ABCDE1234F1Z5,wholesale,Party code P-114
Meenu,Arora,meenu@example.com,+919800000002,Arora Garments,Shimla,IN,02FGHIJ5678K1Z3,wholesale,Party code P-207
Rakesh,Jain,rakesh@example.com,+919800000003,Jain Hosiery,Delhi,IN,07LMNOP9012Q1Z8,wholesale,Party code P-031
```

Import it from **Customers → Import**, open the three profiles, then import the rest. If two rows share an email or phone number, Shopify imports only the last one, so merge duplicates in your old list first. The full import checklist is in [importing customers with a CSV](/blog/shopify-import-customers-csv).

## Step 4: Put the GSTIN where invoices read it

In GST Pro, for each buyer:

1. Go to **Customers** and click **Add B2B Customer**.
2. Search for the customer you just imported and select them.
3. Enter the GST number and company name. Use the legal name from the registration.
4. Click **Submit**.

Adding a GSTIN by hand works on every GST Pro plan. GST Pro doesn’t check numbers entered this way against the GST registry, which is why Step 2 comes first. Copy each one from your metafield column to avoid retyping errors.

Check one buyer: print any order of theirs from **Orders** and look under **Bill to**.

For new buyers who sign up later, let them enter the GSTIN themselves on the cart or at checkout. See [collecting customer GSTINs](/blog/gst-pro-collect-gstin-b2b).

## Step 5: Carry on the invoice series

[Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for a consecutive serial number, in one or more series, unique for the financial year. Note the last invoice number your old software issued before you take the first Shopify order.

You can continue that series or start a new one with a different prefix. Both are allowed. Never reuse a number. The setup, including the starting-number sum, is in [switching invoice apps mid-year](/blog/switch-gst-invoice-app-shopify).

## What stays in the old software

The customer CSV brings over names and addresses only. It doesn’t carry:

- **Past invoices.** Old sales stay invoiced in the old software. Don’t reissue them from Shopify.
- **Outstanding balances.** Opening balances and unpaid bills belong in your accounts, not in Shopify.
- **Credit notes on old sales.** Issue them against the original invoice, from where it was made.

Keep the old data readable. [Section 36 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html) requires records to be kept until 72 months after the due date of the annual return for that year. Export the invoice register and party ledgers to PDF or Excel before your licence lapses.

Before the switch, ask your CA:

1. Should I continue the invoice series or start a new one this year?
2. How should both series appear in this year’s GSTR-1?
3. Where should opening balances for each buyer live from now on?

## How the move went for Vikram

His check column flagged six GSTINs, mostly stray spaces. One had another State’s code: a buyer’s second branch. He fixed them, imported his 80 shops and added them in GST Pro from the metafield column in one evening.

**Related:** [Import Customers to Shopify With a CSV, Without Mistakes](/blog/shopify-import-customers-csv) · [Switching GST Invoice Apps on Shopify Mid-Year](/blog/switch-gst-invoice-app-shopify) · [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [How to Verify a GSTIN Before a B2B Sale](/blog/verify-gstin-online)
