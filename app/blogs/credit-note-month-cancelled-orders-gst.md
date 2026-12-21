---
title: "Refunded Next Month: When Does the Credit Note Count?"
description: "Sold in November, refunded in December? For a credit note next month GST law uses the month you issue it. See GSTR-1 tables, dates and a worked example."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Credit Notes", "Refunds", "GSTR-1", "GST Pro"]
keywords: ["credit note next month gst", "refund after gstr-1 filed", "credit note date gst", "cancelled order gst return"]
readingTime: "7 min read"
cover:
    url: "/blog/credit-note-month-cancelled-orders-gst.webp"
    alt: "Poster reading “Refunded next month?” beside a checklist: November – sale; December – refund; credit note – December; November – leave as is"
---

For a credit note next month GST law uses the month you issue it, not the month of the sale. So if you sold in November and refunded in December, November’s return keeps the full sale and December’s return takes the reduction.

You don’t reopen or amend November, even if November’s GSTR-1 isn’t filed yet when you make the refund.

**Steps checked against [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru had three orders go wrong around the end of November:

1. A ₹2,000 bed linen set, sold to a customer in Kerala on November 20 and refunded on December 6.
2. A Pune boutique’s ₹20,000 invoice of November 18. It sent back ₹5,000 of kurtas on December 9.
3. An order placed on November 29 and cancelled on December 2, before it was packed.

On December 8 her bookkeeper was preparing November’s GSTR-1 and wanted to take the Kerala order out. It had been refunded already, so why report it?

## Credit note next month: GST’s rule on timing

[Section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) says a credit note is declared in the return for the month in which it was **issued**. There’s an outer limit too, whichever comes first:

- November 30 after the end of the financial year of the sale; or
- the date you file that year’s annual return.

A sale in November 2026 falls in 2026-27. Its credit note has to be declared by November 30, 2027 at the latest.

The portal’s [manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) backs this up. It says a note’s date should be before the end of the tax period you’re filing. A note dated December 6 doesn’t belong in November’s return.

### Two conditions on the reduction

Section 34(2) also limits when your own tax goes down:

- **Registered buyer:** they must have reversed any input credit they claimed on that amount.
- **Other buyers:** you can’t reduce your tax if its cost was passed on to someone else.

For B2C refunds, return the GST along with the price and keep proof of the refund. Ask your CA what evidence they want on file.

## Which GSTR-1 table the refund goes in

It depends on the buyer and the size of the original invoice.

| Original sale | Where a December refund goes |
| --- | --- |
| Buyer with a GSTIN | Table 9B (registered), one line per credit note |
| No GSTIN, another State, invoice above ₹1 lakh | Table 9B (unregistered), one line per credit note |
| All other B2C sales | Table 7, taken off that month’s sales |

Most D2C refunds fall in the last row. The portal’s [Table 7 help page](https://tutorial.gst.gov.in/contextualhelp/Einv/B2CS.htm) says its figures are “net of debit and credit notes”. You won’t find a place to list those refunds one by one, and you don’t need one.

For the ₹1 lakh line, see [B2CL vs B2CS in GSTR-1](/blog/b2cl-b2cs-gstr1-shopify).

## Worked example: two months, two returns

The amounts are before tax, at an illustrative 5% IGST.

**Kerala, B2C, Table 7**

| | November return | December return |
| --- | --- | --- |
| Sales to Kerala in the month | ₹40,000 | ₹30,000 |
| Less refunds made in the month | ₹0 | ₹2,000 |
| **Reported value** | **₹40,000** | **₹28,000** |
| IGST | ₹2,000 | ₹1,400 |

**Pune boutique, B2B**

| | November return | December return |
| --- | --- | --- |
| Table 4A: invoice | ₹20,000 | Nothing |
| Table 9B: credit note | Nothing | ₹5,000 |
| IGST effect | + ₹1,000 | − ₹250 |

The ₹2,000 Kerala sale stays in November’s ₹40,000. The tax comes back through a smaller December figure.

**What if December had no Kerala sales?** That State’s row would be − ₹2,000. GST Pro’s [filing guide](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc) notes that refunds net into B2C Small and can produce negative values. Ask your CA to check any negative row before filing.

## Cancelled before dispatch is a different case

Ananya’s third order never left the godown. [Section 31(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires the tax invoice before or at the time goods are removed for supply. If nothing was removed, that moment never came.

What happens next depends on whether an invoice was already issued:

- **No invoice issued:** there’s no document to reverse. Ask your CA to confirm the order can stay out of the return, along with any advance you received.
- **Invoice already issued or emailed:** don’t just delete it. Your CA should decide between treating it as a cancelled document and issuing a credit note.

GSTR-1’s Table 13 has a count for cancelled documents, so a cancelled number still has a place in the return.

This is where your invoice timing matters. If you email invoices the moment an order arrives, every pre-dispatch cancellation leaves an invoice behind.

## What GST Pro does with these orders

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use on the Indian stores our agency runs. Its [credit notes guide](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) covers the timing:

- **Refunds** are reported in the month they were issued. A March sale refunded in April appears as a credit note in April.
- **Unpaid orders you cancel** become Voided in Shopify. The sale stays in the month of the order, and the credit note falls in the month you cancelled it.
- **Paid orders cancelled without a refund** get no credit note until you refund them.
- **Periods follow Indian Standard Time.** A refund at 11:50 p.m. on November 30 is a November refund.

So the November 29 order shows as a November sale and a December credit note in GST Pro’s reports, once it’s refunded or voided. That may not match how your CA wants a pre-dispatch cancellation treated, so point these out.

### Which date does the credit note show?

[Rule 53(1A)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) needs the note’s own date of issue, plus the number and date of the original invoice. GST Pro’s docs say which month a refund is reported in, but not which date its template prints. Print one note for a cross-month refund and check that both dates are there and make sense.

Also, one GST Pro credit note covers **all** the refunds on an order. If you refund the same order in December and again in January, compare both months’ reports and ask your CA how to document the second refund.

### Pull the right month

1. In **Reports & Filing**, open **Generate GST Reports** and click **Generate Report** on **GSTR-1 Full Report**.
2. Set the dates to December 1 to 31. This gives you December’s refunds, including those for November’s sales.
3. For the PDFs, go to **Orders**, click **Bulk download as ZIP**, use the same dates and tick **Credit notes**. The ZIP has every refund **made** in that range.

Save the report you file from. If you run November again later, compare it with the saved copy before changing anything.

## A month-end routine

1. Finish the month’s refunds in Shopify by the last day. A refund promised in November but made on December 1 is a December refund.
2. List orders cancelled across the month boundary, with the dispatch status of each.
3. Generate the GSTR-1 report and find credit notes with no sale in the same month. They’re expected.
4. Match refunds with your Shopify export, as in [reconciling Shopify with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
5. Send your CA the report with the list from step 2.

Only fix a filed month when something in it was wrong on the day, such as a wrong GSTIN. That’s an [amendment](/blog/amend-gstr-1-gstr-1a), not a credit note.

## How Ananya handles it now

The Kerala order stayed in November’s GSTR-1. The ₹2,000 refund and the boutique’s ₹5,000 note went into December. For the unpacked order, her CA asked for the invoice, the refund date and proof that nothing shipped, then decided how to record it.

Ananya now emails invoices at dispatch instead of at order. She also keeps a short “crossed the month” list, so nobody tries to remove a refunded sale from an earlier return.

## FAQ

### Do I need to amend last month’s GSTR-1 after a refund?

No, not for the refund. The credit note goes in the return for the month you issue it.

### Can I put a December credit note in November’s GSTR-1 if it isn’t filed yet?

No. The return follows the note’s month of issue, and the portal says the note’s date should be before the end of that tax period.

### What is the last date for a GST credit note?

It must be declared by November 30 after the financial year of the sale, or by the date you file the annual return if that’s earlier.

### Where do B2C refunds go in GSTR-1?

Most are taken off that month’s Table 7 figures. Only refunds on inter-State B2C invoices above ₹1 lakh get their own line in Table 9B.

### Does a cancelled order need a credit note if it never shipped?

If no tax invoice was issued, there’s nothing for a credit note to reverse. If one was, ask your CA how to close it.

**Related:** [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a) · [Credit Note Number Same as the Invoice Number?](/blog/credit-note-number-series-gst)
