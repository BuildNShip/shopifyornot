---
title: "Two Shopify Stores, One GSTIN: Invoices and GSTR-1"
description: "Running two Shopify stores, one GSTIN? File one GSTR-1 for both, give each store its own invoice prefix, and combine the reports without missing a sale."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GSTIN", "GSTR-1", "Invoice Numbers", "GST Pro"]
keywords: ["two shopify stores one gstin", "two brands one gst number", "multiple stores same gstin gstr-1", "additional trade name gst"]
readingTime: "7 min read"
cover:
    url: "/blog/two-shopify-stores-one-gstin.webp"
    alt: "Poster reading “Two stores one GSTIN” beside a checklist: store A – A-1001; store B – B-1001; GSTIN – the same; GSTR-1 – one return"
---

A “two Shopify stores one GSTIN” setup is fine, as long as the same business owns both and sells from the same State. You file one GSTR-1 a month with both stores’ sales in it, and each store needs its own invoice prefix so no number is used twice.

The numbers are the part that catches people. Every Shopify store starts at order #1001, so two stores left on default numbering will issue the same invoice number to two different buyers.

**Steps checked against [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), [section 25 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html), GST portal manuals, Shopify’s Help Center and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. sells kurtas on one Shopify store. In November she moved bed linen to a second store with its own brand name and look. Same company, same Bengaluru godown, same GSTIN.

By December her CA had two reports, and both contained invoice #1012: one for a kurta sent to Mysuru, the other for bedsheets sent to Kochi. Which one was real? Both were.

## Two Shopify stores, one GSTIN: what GST law sees

GST registers the business, not the website. [Section 25(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) gives a person a single registration in a State. Two stores owned by that person in the same State fall under it.

| | Shared by both stores | Separate for each store |
| --- | --- | --- |
| GSTIN and GST returns | Yes | |
| Turnover counted for GST limits | Yes, by PAN | |
| Invoice series | | Yes, by prefix |
| Shopify plan, apps and order numbers | | Yes |
| Brand name and logo | | Yes |

Because turnover is added up by PAN, a small second store can push the whole business past a limit. See [crossing ₹5 crore](/blog/crossing-5-crore-gst-shopify).

**When this isn’t your case:**

- **Different owner or company:** a second business with its own PAN needs its own registration.
- **Different State:** a store shipping from another State generally needs a GSTIN there. See [two GSTINs on one store](/blog/multiple-gstin-shopify-store).
- **You want the brands kept apart:** the law allows separate registrations for separate places of business in one State, under [Rule 11](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule11_v1.00.html). Stock moved between them is then taxed and invoiced, so talk to your CA first.

## Give each store its own invoice prefix

[Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) allows “one or multiple series”. Each number must be unique for the financial year, and no longer than 16 characters. The rule applies to the registered person, so “unique” means across both stores.

| Store | Invoice number | Characters |
| --- | --- | --- |
| Kurtas | `SK/26-27/0001` | 13 |
| Bed linen | `SB/26-27/0001` | 13 |

Duplicates cause trouble in B2B first. The portal’s [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) says an invoice number should be unique for the year. An e-invoice’s [reference number](https://einv-apisandbox.nic.in/irn.html) is also built from your GSTIN, the year, the document type and the document number, so two B2B invoices with the same number clash.

### Set it in Shopify

Shopify says you [can’t change the starting number](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) from 1001, but you can change what surrounds it:

1. In the second store, go to **Settings > General**.
2. Under **Order ID format**, replace the `#` in **Prefix** with letters, such as `SB`.
3. Click **Save**, then repeat in the first store with a different prefix.

### Set it in your invoice app

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use on the Indian stores our agency runs. Install it on each store, then on each one:

1. Go to **Settings → Invoice number & formatting** and choose **Custom invoice numbers**.
2. Click **Add** and pick the financial year.
3. Enter that store’s **Prefix**, check the **Preview**, and click **Save changes**.

If invoices have already gone out with clashing numbers, stop and ask your CA before changing the format. A format applies to the whole financial year, so a reprinted November invoice would carry a new number. Our [invoice number guide](/blog/gst-pro-invoice-numbers) covers starting numbers.

## File one GSTR-1 for both stores

GSTR-1 is filed per GSTIN. Generate each store’s report for the same dates, then combine them:

| GSTR-1 part | How to combine |
| --- | --- |
| Table 4A, B2B invoices | List both stores’ invoices |
| Table 5, large B2C invoices | List both |
| Table 7, other B2C | Add together rows with the same State and rate |
| Table 9B, credit notes | List both |
| Table 12, HSN summary | Add together rows with the same HSN, unit and rate |
| Table 13, documents issued | One row per series, so at least two for invoices |

Tables 7 and 12 are where mistakes happen, because they hold totals. Here’s Table 7 for December, with illustrative figures at 5%:

| Place of supply | Kurta store | Bed linen store | Report this |
| --- | --- | --- | --- |
| Kerala | ₹30,000 | ₹18,000 | ₹48,000 |
| Tamil Nadu | ₹22,000 | ₹0 | ₹22,000 |

### Steps with GST Pro reports

1. On each store, go to **Reports & Filing** and generate the **GSTR-1 Full Report** for the month.
2. Put both files in one workbook, with a column for the store.
3. Search the invoice number column for duplicates.
4. Add up Tables 7 and 12, and list the first and last number of each series for Table 13.
5. Check the combined total against both stores’ Shopify exports, as in [reconciling Shopify with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
6. Send your CA one file, not two.

**Be careful with automatic filing.** GST Pro’s [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc) builds a month’s GSTR-1 from the orders on the store it’s installed on. Its docs don’t cover two stores saving the same GSTIN and month to the portal. Until your CA has a method they trust, use the reports and prepare one combined return.

## Moving stock between the two stores

If both stores ship from the same godown, nothing moves. You’re changing which website lists the item.

If stock moves between two of your premises under the same GSTIN, it generally isn’t a supply. [Section 7](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section7_v1.00.html) looks for a sale or similar deal for consideration, plus a list of exceptions. The exception for transfers without payment needs “distinct persons”, which means separate registrations. The goods still need the right paper on the road: see [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify).

## Which name goes on the second store’s invoices?

Rule 46(a) asks for the supplier’s name, address and GSTIN. That’s your registered business, not the website’s brand.

- **Print the legal name and GSTIN on both.** In GST Pro, it’s **Legal name of business** under **Settings → General**, on each store.
- **Let the logo carry the brand.** Each store has its own logo upload.
- **Add the brand to your registration if your CA advises it.** The GST portal [allows up to nine additional trade names](https://tutorial.gst.gov.in/downloads/news/new_functionalities_compilation_july%202022.pdf) for one GSTIN, through a core field amendment.

## App plans are per store

Shopify says you [manage subscriptions one store at a time](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/shopify-charges). An app you need on both stores is installed and set up on both. GST Pro’s [plans](https://docs.gstproindia.com/docs/plans-order-limits-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) are based on the orders each store receives, so a quiet second store may fit a smaller plan than the first.

Copy the settings across by hand: HSN codes, GST rates, shipping tax and address. A product taxed at 5% in one store and 18% in the other is easy to miss.

## What to ask your CA

- Are these two prefixes fine for the rest of this year, or should we switch on April 1?
- How do you want the duplicate numbers already issued corrected?
- Should the new brand go on our registration as an additional trade name?
- Who combines the reports, and by what date?

## How Ananya handles it now

Her CA listed the clashing invoices and decided how each would be corrected. Since then, kurta invoices start with SK and bed linen with SB, and the order numbers match.

On the 2nd of each month, her bookkeeper exports both reports, checks for duplicates and builds one workbook. Table 13 has a row for each series. Both invoices show Saanjh Cotton Co. and the same GSTIN, under different logos.

## FAQ

### Can I use the same GST number for two Shopify stores?

Yes, if one business with one PAN runs both and sells from the State where that GSTIN is registered.

### Do I file two GSTR-1 returns for two stores?

No. You file one per GSTIN, with both stores’ sales in it.

### Can both stores use the same invoice series?

Only if no number repeats, and two separate Shopify stores don’t share a counter. Separate prefixes are simpler.

### Can I run two brands under one GST registration?

The portal accepts up to nine additional trade names on one GSTIN. Ask your CA whether to add yours.

### Do I need to pay for GST Pro on both stores?

Each store has its own plan. The Free plan covers up to 50 orders a month, but reports need the Startup plan or above.

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Selling From Two States: Two GSTINs on One Store](/blog/multiple-gstin-shopify-store) · [Can GST Invoice Numbers Restart Every Month?](/blog/restart-gst-invoice-number-every-month) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel)
