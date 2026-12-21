---
title: "B2CL vs B2CS in GSTR-1 for Shopify Orders"
description: "B2CL vs B2CS in GSTR-1: which consumer orders go invoice by invoice in Table 5, which are summarized in Table 7, and where credit notes and fixes go."
date: "2026-12-08"
updated: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GSTR-1", "GST Pro"]
keywords: ["b2cl vs b2cs", "b2c large gstr-1", "b2cs gstr-1", "gstr-1 tables"]
readingTime: "8 min read"
cover:
    url: "/blog/b2cl-b2cs-gstr1-shopify.webp"
    alt: "Poster-style cover: “Large or small?” in amber beside a list sorting B2C orders into B2CL, B2CS and B2B."
---

A customer in Delhi ordered four bed linen sets from Ananya’s store, and the invoice came to just over ₹1 lakh. Her CA said it raised the B2CL vs B2CS question in GSTR-1: this invoice belonged in B2CL, reported on its own, not in the usual B2CS summary. Here’s where the line falls, and why.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Nearly all her orders come from consumers without a GSTIN, and her CA summarizes them each month in GSTR-1. Then a prepaid order came in from Delhi for four bed linen sets, from a buyer furnishing a guest house, with no GSTIN.

What makes this invoice “large”? Would the same order from Mysuru count? And if the buyer returns a set, where does the credit note go?

## What are B2CL and B2CS?

Both cover sales to unregistered buyers. The split comes from [Rule 59(4) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html), which asks for:

- **invoice-wise** details of inter-State supplies to unregistered persons with an invoice value of more than ₹1 lakh;
- **consolidated** details of all intra-State supplies to unregistered persons, for each rate of tax;
- **State-wise consolidated** details of inter-State supplies to unregistered persons with an invoice value up to ₹1 lakh, for each rate of tax.

On the GST portal, these become two tiles in GSTR-1:

| GSTR-1 table | Portal name | What goes in | How it’s reported |
| --- | --- | --- | --- |
| 5A, 5B | B2C (Large), or B2CL | Inter-State invoices to unregistered buyers above ₹1 lakh | Invoice by invoice: place of supply, invoice number, date, total value, taxable value by rate |
| 7 | B2C (Others), or B2CS | All intra-State sales to unregistered buyers, plus inter-State ones up to ₹1 lakh | One line per place of supply and rate, net of debit and credit notes |

That’s how the [GST portal’s GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and its [Table 7 help](https://tutorial.gst.gov.in/contextualhelp/Einv/B2CS.htm) describe them.

## Is the ₹1 lakh line new?

Fairly. It was ₹2.5 lakh until July 2024. Notification No. 12/2024-Central Tax, dated July 10, 2024, substituted “one lakh rupees” in Rule 59(4) from August 1, 2024, as the footnotes to [Rule 59](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html) record. The portal guide applies ₹1 lakh from the August 2024 tax period onwards.

Inter-State orders between ₹1 lakh and ₹2.5 lakh that used to sit in B2CS now go in B2CL.

## Which of Ananya’s orders are B2CL?

Both tests must be met: the supply is **inter-State**, and the **invoice value is more than ₹1 lakh**.

The portal checks the **Total Invoice Value** field when you add a B2CL record, and rejects anything at or under ₹1 lakh. So the test is on the invoice total, not only the taxable value. Assume a 5% rate in these examples, for illustration only; check your own rate on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

Example: the Delhi order is four sets at ₹24,000 each, a taxable value of ₹96,000. IGST at 5% is ₹4,800, so the invoice total is ₹1,00,800. It’s inter-State and over ₹1 lakh: **Table 5, B2CL**, with Delhi as the place of supply.

Example: a buyer in Mysuru places the same ₹1,00,800 order. It’s intra-State (CGST ₹2,400 plus SGST ₹2,400), so it goes in **Table 7, B2CS**, however large it is.

Example: a buyer in Kolkata orders ₹90,000 worth. The total is ₹94,500, under the line, so it joins the **West Bengal, 5%** row of Table 7.

A few points her CA flagged:

- **It’s per invoice, not per customer.** Ten ₹20,000 orders from the same Delhi buyer in a month are ten B2CS invoices, not one B2CL entry.
- **Place of supply decides “inter-State”.** For consumer orders, the delivery address on the invoice decides when billing and delivery differ, under [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf). Our [CGST, SGST and IGST guide](/blog/cgst-sgst-igst-explained) walks through it.
- **A buyer with a GSTIN is B2B, not B2C.** If the guest house had given a GSTIN, the invoice would go in Table 4 at any value.
- **Invoice numbers matter.** Each B2CL invoice is reported by number, which the portal expects to be unique in the financial year. See [what a GST invoice must show](/blog/gst-invoice-format).

A consignment that size also crosses the ₹50,000 e-way bill line in [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html); see [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

## Where does a credit note go?

That depends on which table the original invoice was in.

**Against a B2CL invoice:** Table 9B, Credit/Debit Notes (Unregistered), known as CDNUR. The portal guide says you pick the type **B2CL** from a drop-down, and the place of supply is always inter-State.

Example: the Delhi buyer returns one set. Ananya issues a credit note for ₹24,000 plus ₹1,200 IGST, ₹25,200 in all. It goes in 9B CDNUR as type B2CL, for the month the note is issued.

**Against B2CS orders:** no separate entry. Table 7 is reported net of credit notes, so the month’s figures for that place of supply and rate are reduced.

Example: Karnataka sales at 5% are ₹3,00,000 taxable for the month, and refunds on earlier Karnataka orders bring credit notes of ₹20,000. Her CA reports ₹2,80,000 in the Karnataka, 5% row.

[Section 34(2) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) requires credit notes in the return for the month of issue, and no later than November 30 after the financial year ends, or the annual return if earlier. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## What if a B2CL or B2CS entry is wrong?

- **Before GSTR-3B for the same month:** GSTR-1A. [Rule 59(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html) lets you amend or add outward supplies after GSTR-1 but before GSTR-3B for that period. Per the [GSTN FAQ on GSTR-1A](https://tutorial.gst.gov.in/downloads/news/creative_faqs_on_gstr1a_fo_cr25785.pdf), it’s filed once a period and closes when GSTR-3B is filed. This route matters more now: GSTN announced that GSTR-3B liability auto-filled from GSTR-1 and 1A would be non-editable from the July 2025 tax period. Confirm the current position with your CA.
- **In a later month:** amendment tables in a later GSTR-1. The portal guide uses **Table 9A, Amended B2C (Large) Invoice** for B2CL and **Table 10, Amended B2C (Others)** for B2CS, and you pay only the difference.

The later route has limits. [Section 37(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section37_v1.00.html) bars corrections after November 30 following the financial year, or the annual return if earlier. Section 37(5) bars filing GSTR-1 details more than three years after the due date. If a B2CL invoice slipped into Table 7 by mistake, ask your CA how to move it; it’s a fix across two tables.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it doesn’t issue GST-compliant invoices or file returns, as its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says. Sorting B2C sales into Tables 5 and 7 happens outside Shopify.

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) to create a GST invoice for every order, with IGST on her Delhi order and CGST plus SGST on Karnataka orders. Each month, under **Reports & Filing** (**Reports** on older versions), she generates:

- **GSTR 1 Full Report and Summary** for her CA’s full working;
- **GSTR 1 B2C** for her consumer sales;
- **GSTR 1 B2B** for her boutique buyers.

On the current version, there’s also a separate file for each: **GSTR-1 B2CL Offline (CSV)** for Table 5 and **GSTR-1 B2C Offline Small (CSV)** for Table 7, both made for the government’s Returns Offline Tool ([GST Pro’s guide](https://docs.gstproindia.com/docs/gstr-1-offline-csv-files-6055ebed-2bcf-4b63-a27c-465290c90a2c)). GST Pro’s [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) does split them: its review page shows **B2C Large (Table 5)** and **B2C Small (Table 7)** as separate tables before it saves the draft, for monthly filers. On the earlier version, her CA works from the B2C report, picking out inter-State invoices over ₹1 lakh for Table 5 and summarizing the rest by State and rate for Table 7. If her CA wants extra columns, she builds a **Custom Report** (an order report or a refund report) with the fields they choose, for the month’s date range. Refunds come through as credit notes, which her CA matches against Table 9B or nets into Table 7.

Two settings help. Collecting the buyer’s GSTIN at checkout moves business buyers into B2B; see [collecting GSTIN with GST Pro](/blog/gst-pro-collect-gstin-b2b). Invoice numbers run per financial year, so each B2CL invoice has a unique number; see [invoice numbering](/blog/gst-pro-invoice-numbers). The report steps are in [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

Whatever tool you use, check every month for consumer orders over ₹1 lakh that ship out of your State.

## Good to know

- **Exports aren’t B2CL.** International orders go in Table 6A, and their credit notes use the export types in CDNUR. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).
- **HSN summary:** since the May 2025 period, Table 12 has separate B2B and B2C tabs. B2CL and B2CS sales both go in the B2C tab, per the [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf).
- **Matching your books:** Tables 5, 7 and 9B should tie back to Shopify sales less refunds. See [reconciling Shopify with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
- **Filing:** see [how to file GSTR-1 and GSTR-3B online](/blog/how-to-file-gst-return-online).

For the HSN table, see [filling Table 12 for B2B and B2C](/blog/hsn-summary-gstr-1-table-12).

## FAQ

### What is the B2CL limit in GSTR-1?

An invoice value of more than ₹1 lakh on an inter-State sale to an unregistered buyer. It was ₹2.5 lakh until July 2024.

### Does a large intra-State B2C order go in B2CL?

No. All intra-State sales to unregistered buyers go in Table 7 (B2CS), whatever the value.

### Is B2CS reported invoice by invoice?

No. Table 7 is a summary, one line per place of supply and tax rate, net of credit and debit notes.

### Where do I report a credit note on a B2CL invoice?

In Table 9B, Credit/Debit Notes (Unregistered), with the type set to B2CL.

### Does GST Pro file GSTR-1?

No. It prepares reports such as GSTR 1 B2C and GSTR 1 Full Report and Summary, and on its current version it can [save GSTR-1 to the GST portal as a draft](/blog/gst-pro-push-gstr1-gst-portal). You or your CA still submit and file on the portal.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Generate GSTR-1 from Shopify with GST Pro](/blog/gst-pro-gstr1-reports) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel).
