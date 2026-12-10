---
title: "Reconciling GSTR-2B With Your Purchase Register"
description: "GSTR-2B reconciliation for Shopify sellers: why your purchase register shows more ITC than GSTR-2B, the usual mismatches, and a monthly check before GSTR-3B."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["gstr-2b reconciliation", "purchase register vs gstr 2b", "itc mismatch gstr-2b", "gstr-2b vs gstr-3b"]
readingTime: "8 min read"
cover:
    url: "/blog/gstr-2b-purchase-reconciliation.webp"
    alt: "Poster-style cover: “Books vs 2B” beside a purchase register of Rs 50,000 against GSTR-2B of Rs 41,500, an Rs 8,500 gap and Rs 41,000 claimed"
---

Every month, Ananya’s bookkeeper shows more input tax credit in the purchase register than the GST portal shows in GSTR-2B, and her CA has asked for a GSTR-2B reconciliation before each GSTR-3B. The gap is rarely a mystery: it’s usually a handful of late filers, wrong GSTINs and purchases that never go through GSTR-2B at all. Here’s how to sort them, using her October bills.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her part-time bookkeeper records every purchase bill: fabric from mills, packaging, printing, courier and software. For October, the register showed ₹50,000 of credit. GSTR-2B showed ₹41,500.

Her CA won’t claim more than GSTR-2B allows, so the question each month is simple: which bills make up the gap, and what happens to each one?

## Why does GSTR-2B decide the credit?

Because the law says so. [Section 16(2)(aa) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) allows credit only if the supplier has reported the invoice in its statement of outward supplies and the details have been communicated to the buyer. [Rule 36(4) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule36_v1.00.html) spells it out: no credit unless the supplier furnished the invoice in GSTR-1 (as amended in GSTR-1A, if any) or the IFF, and it was communicated in GSTR-2B.

The other conditions still apply: a valid invoice, goods or services actually received, and tax paid by the supplier. Our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) covers them. The [GSTR-2B FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm) also tells taxpayers to reconcile GSTR-2B with their own books, so credit isn’t taken twice, reversals are made and reverse charge tax is paid.

## What’s inside GSTR-2B?

Per the [GST portal’s GSTR-2B manual](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr2b.htm), the summary has four parts:

| Section | What it holds |
| --- | --- |
| **ITC Available** | Credit she can take, and credit notes to net off |
| **ITC not available** | Records where credit isn’t available, such as those past the Section 16(4) time limit or where the place of supply is in the supplier’s own state |
| **ITC Reversal** | Credit to reverse under Rule 37A, where the supplier hasn’t filed GSTR-3B |
| **ITC Rejected** | Records she rejected on the IMS dashboard; these don’t flow into GSTR-3B |

GSTR-2B for a month is generated on the 14th of the next month. It can be downloaded as Excel or JSON from the GSTR-2B download page, and the JSON opens in GSTN’s offline matching tool. The Excel file is what her bookkeeper works from. How the Invoice Management System feeds GSTR-2B is covered in our [IMS guide](/blog/gst-invoice-management-system-ims).

## Why does her register show more than GSTR-2B?

These are the usual buckets:

- **The supplier filed late.** The GSTR-2B FAQ gives the cut-off for monthly filers: documents filed from 00:00 on the 12th of the month to 23:59 on the 11th of the next month. Under [Rule 60(7)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule60_v1.00.html), an October invoice the supplier files on November 15 lands in November’s GSTR-2B, so she claims it in November.
- **The supplier files quarterly.** Quarterly suppliers may use the IFF for the first two months of a quarter, but [Rule 59(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html) makes it optional. If they skip it, October’s invoice waits for their quarterly GSTR-1 and reaches her December GSTR-2B.
- **Wrong GSTIN or details.** An invoice billed to another GSTIN won’t reach her at all. The supplier has to amend it in GSTR-1A or a later return.
- **Bills in the register by mistake.** Duplicates, a quotation booked as a bill, or the same invoice entered by date and again by number.
- **Purchases that never go through GSTR-2B.** Reverse charge on her godown rent from an unregistered landlord, and software bought from abroad, are paid in cash and claimed directly in GSTR-3B. Our [reverse charge guide](/blog/reverse-charge-gst-shopify-sellers) explains the self-invoice and the tables. Leave these out of the match.
- **Imports.** Customs IGST shows in GSTR-2B under **IMPG**, placed by the bill of entry’s reference date, which can be a month later than the bill. See [importing stock](/blog/import-goods-igst-shopify).

And one bucket runs the other way:

- **Blocked credit that GSTR-2B shows as available.** GSTR-2B doesn’t know what she bought. If a restaurant bills a team dinner to her GSTIN, it shows up like any other invoice, but food and beverages are blocked under [Section 17(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html). Per the [GSTR-3B manual](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm), ineligible credit under Section 17(5) is reversed in Table 4B(1).

## Ananya’s October reconciliation

Example: her bookkeeper lines up the October purchase register against the GSTR-2B Excel file, invoice by invoice.

| Item | ITC |
| --- | --- |
| Purchase register, forward-charge bills | ₹50,000 |
| Less: mill invoice filed on November 15 (expect in November’s GSTR-2B) | −₹5,000 |
| Less: quarterly packaging supplier, no IFF (expect in December’s GSTR-2B) | −₹2,000 |
| Less: printing bill raised on a wrong GSTIN (supplier to amend) | −₹1,000 |
| Less: courier bill entered twice in the register (delete) | −₹1,000 |
| Add: team dinner bill in GSTR-2B, not in the register | +₹500 |
| **GSTR-2B, ITC Available** | **₹41,500** |

The sum checks: ₹50,000 − ₹9,000 + ₹500 = ₹41,500.

What her CA claims for October: ₹41,500 auto-fills into Table 4A(5), and ₹500 for the dinner goes in Table 4B(1). Net credit is ₹41,000. Her reverse charge credit on rent and software is claimed separately, as before.

What carries forward: ₹7,000 to watch for in later months, and ₹1,000 to chase with the printer. The ₹1,000 duplicate is simply deleted from the register.

## Can she claim the full register amount anyway?

Not safely. The GSTR-3B manual says Table 4A values are auto-filled from GSTR-2B and can still be edited, but an upward change is highlighted in red with a warning. That’s different from the liability side: GSTN’s [advisory on GSTR-3B](https://www.gst.gov.in/newsandupdates/read/606) made the auto-filled liability non-editable from the July 2025 tax period. That lock is on Table 3 liability, not on credit.

Editing credit upward is also what [Rule 88D](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule88d_v1.00.html) watches for. If GSTR-3B credit exceeds GSTR-2B by an amount and percentage the GST Council recommends, the portal sends an intimation in FORM GST DRC-01C. She then has seven days to pay the excess with interest through DRC-03 or explain the difference. Our [notice reply guide](/blog/gst-notice-reply-online-sellers) covers the forms.

## How long can a missing invoice wait?

Until the Section 16(4) deadline: credit for an invoice can’t be taken after November 30 following the end of the financial year, or after the annual return is filed, whichever is earlier. An October 2026 invoice that still hasn’t reached GSTR-2B by November 30, 2027 is lost. So the carry-forward list needs a monthly nudge to suppliers, not just a note.

If a supplier files GSTR-1 but doesn’t pay its tax through GSTR-3B, the record shows under **ITC Reversal**. That’s [Rule 37A](/blog/rule-37a-itc-reversal), and it’s a separate check.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns ([Shopify’s India GST guide](https://help.shopify.com/en/manual/taxes/india-gst)). Purchase bills don’t pass through Shopify at all.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) isn’t part of this either. Its [Purchases section](/blog/gst-pro-purchases-input-tax-credit) records vendor bills and gives a month-wise GSTR-3B Table 4 summary to cross-check, but it doesn’t reconcile GSTR-2B or file returns. Her bookkeeper keeps the purchase register in her accounting software ([accounting software for Shopify stores](/blog/accounting-software-shopify-india)), and her CA does the match.

GST Pro’s role is the sales side of the same return. It issues a GST invoice for every order, and her CA pulls the **GSTR 1 Full Report and Summary** and **GSTR 1 B2B** reports from **Reports** each month for GSTR-1 ([GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports)). Those B2B invoices are what reach the GSTR-2B of her boutiques in Kochi and Pune. When they reconcile their own credit, her invoices match because the GSTIN and HSN codes were right from the start. Our guide to [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel) covers that side.

If you buy from GST-registered suppliers, run the match between the 14th and your GSTR-3B date, every month, and keep the carry-forward list.

## Good to know

- **Match on GSTIN plus invoice number.** Suppliers often format numbers differently (`INV-104` vs `INV/104`), so normalize before matching.
- **Check the month, not just the amount.** An invoice can sit in a later GSTR-2B, and claiming it twice is the error the FAQ warns about.
- **Credit notes reduce credit.** A supplier’s credit note nets off in GSTR-2B even if your register hasn’t booked it yet.
- **Unknown invoices** in GSTR-2B can be rejected in IMS before you file. See the [IMS guide](/blog/gst-invoice-management-system-ims).
- **Supplier bills** should carry your GSTIN and the fields in [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### Can I claim ITC that isn’t in GSTR-2B?

No. Rule 36(4) allows credit only on invoices communicated in GSTR-2B. Wait for the supplier to file and claim it in that later month.

### When is GSTR-2B generated?

On the 14th of the following month for monthly filers, per the GSTR-2B FAQ. Quarterly filers get it on the 14th after the quarter ends.

### Is the ITC table in GSTR-3B locked?

No. The 2025 lock covers the liability auto-filled from GSTR-1. Credit in Table 4 can be edited, but an increase is flagged and can trigger a DRC-01C intimation.

### Why is reverse charge credit missing from my GSTR-2B?

Reverse charge on purchases from unregistered suppliers, and on imported services, never passes through a supplier’s GSTR-1. You pay it in cash and claim it directly in GSTR-3B.

### Does GST Pro reconcile GSTR-2B?

No. GST Pro handles sales invoices and GSTR-1 reports; the purchase match stays with your bookkeeper and CA.

**Related:** [Input Tax Credit for Shopify Sellers](/blog/input-tax-credit-shopify-sellers) · [GST Invoice Management System (IMS) Explained](/blog/gst-invoice-management-system-ims).
