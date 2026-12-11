---
title: "Debit Notes Under GST: When You Undercharged"
description: "A debit note in GST fixes an invoice that charged too little. When to issue one, what it must show, how to report it, and the buyer’s ITC time limit."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Debit Notes", "GST Pro"]
keywords: ["debit note in gst", "supplementary invoice gst", "when to issue debit note", "debit note itc time limit"]
readingTime: "8 min read"
cover:
    url: "/blog/debit-note-gst-shopify.webp"
    alt: "Poster-style cover: “Billed too little” beside an invoice of Rs 20,000 against an agreed Rs 25,000, fixed with a Rs 5,000 debit note plus GST"
---

Ananya billed a Pune boutique for 100 cushion covers at last season’s price, and forgot the freight on another wholesale order. Both invoices charged too little, and the fix is a debit note in GST, not an edited invoice. Here’s when she must issue one, what it shows, and how the boutique claims the extra credit.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. In March 2026 she invoiced the Pune boutique for 100 cushion covers at the old price. In December, while reconciling, her bookkeeper noticed the boutique had agreed to the new, higher price. Separately, a wholesale order to the Kochi boutique had gone out with free shipping on the invoice, though they had agreed to pay freight.

Both invoices were already reported in GSTR-1. Could she edit them, or did she need a new document? And would the boutiques still get their input tax credit?

## When does the law say she must issue a debit note?

[Section 34(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) applies when the taxable value or tax charged on a tax invoice “is found to be less” than what is payable on that supply. The supplier **shall** issue a debit note to the buyer. It isn’t optional, as a credit note is under Section 34(1).

Both of Ananya’s cases fit:

- **Wrong price:** the agreed price was higher, so the taxable value on the invoice was too low.
- **Missed freight:** under [Section 15(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html), incidental charges the supplier charges the buyer, at or before delivery, are part of the value of the supply. Freight she was owed on that order belonged in the taxable value.

One note can cover several invoices from the same financial year.

**Supplementary invoice?** Same thing. The Explanation to Section 34 says a debit note includes a supplementary invoice, and [Section 2(38)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines a debit note as a document issued under Section 34(3).

## What must the debit note show?

[Rule 53(1A) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) lists the particulars. Notification 5/2026–Central Tax, which replaced several rules from November 1, 2026, didn’t change Rule 53.

| Field | For Ananya’s note to the Pune boutique |
| --- | --- |
| Supplier name, address, GSTIN | Saanjh Cotton Co., Bengaluru, her Karnataka GSTIN |
| Nature of document | “Debit Note” |
| Serial number | Up to 16 characters, unique for the financial year, in one or more series |
| Date of issue | December 2026 |
| Buyer name, address, GSTIN | The Pune boutique and its GSTIN |
| Original invoice(s) | Serial number and date of the March invoice |
| Values | Taxable value, rate of tax, and the tax debited |
| Signature | Hers or an authorized person’s, or a digital signature |

For unregistered buyers, it asks instead for name, address, delivery address, and State name and code. The list overlaps with the [GST invoice format](/blog/gst-invoice-format), but the note always points back to the original invoice.

## How the numbers work

Pune is in Maharashtra, so both notes carry IGST, like the original invoices (see [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained)). Assume a 5% rate, for illustration only. Check the rate for your product in the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

Example: the March invoice billed 100 cushion covers at ₹200 each, a taxable value of ₹20,000. The agreed price was ₹250 each, or ₹25,000.

| | Taxable value | IGST at 5% |
| --- | --- | --- |
| Should have been | ₹25,000 | ₹1,250 |
| Original invoice | ₹20,000 | ₹1,000 |
| **Debit note** | **₹5,000** | **₹250** |

The debit note totals ₹5,250, which the boutique pays her.

Example: the Kochi order should have carried ₹1,000 freight. Freight on goods usually follows the goods’ rate (our post on [GST on shipping charges](/blog/gst-on-shipping-charges-shopify) explains why). At the same illustrative 5%, the debit note shows ₹1,000 taxable value and ₹50 IGST, for ₹1,050.

## Where does it go in her return, and when?

[Section 34(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) says she declares the debit note in the return for the month **it’s issued**, and her tax liability is adjusted then. Ananya’s December notes go in her December GSTR-1, and the extra ₹300 IGST is paid through her December GSTR-3B.

The [GST portal’s GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) puts notes to registered buyers in **Table 9B – Credit / Debit Notes (Registered)**. Notes against large inter-state B2C invoices and exports go in the unregistered tab of 9B, and Table 9C amends a note reported earlier.

Unlike credit notes, Section 34(4) has no November 30 cut-off for declaring a debit note.

**Interest:** the Act ties the liability to the month of the debit note, but whether interest under [Section 50](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html) runs from the original invoice’s due date depends on the facts. A price agreed before the sale but invoiced wrong can be viewed differently from a genuine later price revision. Ask your CA before you file.

## Should she amend GSTR-1 instead?

A debit note records that the supply was worth more than the invoice said. An amendment in Table 9A corrects how a correct invoice was **reported**, such as a mistyped value or the wrong GSTIN. Ananya’s invoices really undercharged, so a debit note fits. Where the line is unclear, let your CA decide; see [fixing a GSTR-1 mistake](/blog/amend-gstr-1-gstr-1a).

## When must the boutique claim the credit?

Under [Section 16(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html), ITC on an invoice or debit note must be taken by November 30 following the end of the financial year “to which such invoice or debit note pertains,” or the date the annual return is filed, whichever is earlier.

From January 1, 2021, the words “invoice relating to such” were dropped before “debit note.” So the clock runs from the debit note’s own financial year, not the original invoice’s.

Example: the original invoice is from March 2026 (FY 2025-26). The debit note is dated December 2026 (FY 2026-27). Read plainly, the Pune boutique can claim the ₹250 until November 30, 2027, or until it files its FY 2026-27 annual return, if that’s earlier.

The note reaches the boutique through the [Invoice Management System (IMS)](/blog/gst-invoice-management-system-ims), where, per the [GST portal’s IMS FAQs](https://tutorial.gst.gov.in/downloads/news/final_faqs_on_ims_22_09_2024.pdf), the buyer can accept, reject or keep pending what the supplier saves or files in GSTR-1. Warn the boutique first, so they don’t reject it as unfamiliar.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns, as [Shopify’s India GST help page](https://help.shopify.com/en/manual/taxes/india-gst) says. Debit notes are outside Shopify too.

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro), which created the original B2B invoices with each boutique’s GSTIN (see [collecting buyer GSTINs](/blog/gst-pro-collect-gstin-b2b)) and IGST by place of supply. It prepares credit notes automatically when an order is refunded, partially refunded or voided in Shopify, but its docs don’t describe debit notes, so she handles those elsewhere.

What she does:

1. **Finds the original invoices** in GST Pro, so each debit note quotes the right invoice number and date.
2. **Has her CA or bookkeeper issue the debit notes** from their accounting software, in a separate series such as `DN/26-27/001`. Rule 53 allows more than one series, and her [invoice numbers](/blog/gst-pro-invoice-numbers) stay untouched.
3. **Sends the notes to both boutiques** and collects the ₹5,250 and ₹1,050.
4. **Gives her CA the details for Table 9B.** She still downloads **GSTR 1 B2B** from GST Pro’s **Reports & Filing** (**Reports** on older versions) for her invoices (see [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports)), but a note made outside the app won’t be in that export, so her CA adds it separately.
5. **Fixes the cause:** an updated price list, and freight agreed in writing.

Whatever app you invoice with, check whether it issues debit notes; if not, issue them elsewhere and get them into Table 9B for the month of issue.

## Good to know

- **Don’t edit or reissue the original invoice.** The note sits alongside it, as a credit note does for refunds; see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **HSN summary:** the GSTR-1 guide checks Table 12’s B2B tab against totals that include 9B (registered), so debit note values belong in the HSN summary too.
- **E-invoicing sellers:** if you must e-invoice, report debit notes on the IRP as well. Per the GSTR-1 guide, notes reported there auto-populate Table 9B. Ananya is below the threshold.
- **Price falls instead of rising:** that’s a credit note, with its own November 30 deadline and ITC reversal conditions under Section 34(2).

## FAQ

### Is a debit note mandatory under GST?

Yes, when an invoice’s taxable value or tax is less than what’s payable. Section 34(3) says the supplier “shall” issue one.

### In which month does the extra tax go?

The month the debit note is issued, under Section 34(4). It goes in that month’s GSTR-1, Table 9B, and the tax is paid through that month’s GSTR-3B.

### What is the ITC time limit for a debit note?

November 30 after the end of the debit note’s own financial year, or the annual return date if earlier, under Section 16(4). The original invoice’s year doesn’t set the clock.

### Is there a deadline for issuing a debit note?

Section 34 sets no outer date for debit notes, unlike credit notes. Issue it as soon as you find the shortfall.

**Related:** [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
