---
title: "Revised Tax Invoice and Credit Notes on Shopify"
description: "A revised tax invoice isn’t how you fix a wrong bill. Learn when GST needs a credit note or debit note instead, and how Shopify refunds and edits map to each."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Credit Notes", "GST Pro"]
keywords: ["revised tax invoice", "credit note in gst", "gst credit note format", "shopify refund gst", "debit note gst"]
readingTime: "9 min read"
cover:
    url: "/blog/revised-tax-invoice-credit-note-shopify.webp"
    alt: "Poster-style cover: a credit note issued against an earlier invoice for returned goods"
---

After her festive sale, Ananya had a run of returns and partial refunds, and her first instinct was to “revise the invoice.” Under GST, a revised tax invoice has one narrow job: re-issuing invoices for sales made while your registration was pending. What a refund usually calls for is a credit note (the value went down) or a debit note (the value went up).

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru Shopify store selling cotton kurtas, T-shirts and bed linen. Her festive sale went well, and then the returns came: whole orders sent back, single T-shirts swapped for another size, and a few partial refunds for a faded print. The Kochi boutique that buys wholesale also returned part of a bed linen order. She processed every refund in Shopify.

Her bookkeeper then asked for the GST paperwork. Which document does each refund need, and is “revising” the old invoices the answer?

## Is a revised tax invoice what she needs?

No. [Section 31(3)(a) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) lets a registered person issue a revised invoice against invoices already issued between the **effective date of registration** and the date the registration certificate was issued. You have **one month** from the date of the certificate to do it.

This happens when registration is granted with a retrospective effective date.

[Rule 53(1) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) lists what it must show, including the words “Revised Invoice”, a serial number of up to 16 characters unique for the financial year, and the number and date of the original invoice. [Rule 53(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) allows one consolidated revised invoice for all supplies to an unregistered recipient in that period.

**It is not the fix for a wrong invoice.** A wrong rate, a missed item, or a refund after the sale goes through a credit note or debit note under Section 34. Ananya’s festive returns belong there.

## When does a refund call for a credit note?

[Section 34(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) allows a credit note when, after a tax invoice is issued:

- the taxable value or tax on the invoice is more than it should be;
- the customer returns the goods;
- the goods or services turn out to be deficient; or
- from November 1, 2026, a post-sale discount is given under [Section 15(3)(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) (inserted by the Finance Act, 2026).

Her returned kurtas fit the second ground. One credit note can cover several invoices from the same financial year.

### How long does she have?

[Section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) says you declare a credit note in the return for the month you issue it, and **not later than November 30 after the end of the financial year** of the original supply, or the date you file the annual return, whichever is earlier.

Example: a sale on February 10, 2026 falls in FY 2025-26. A credit note for it must be declared by November 30, 2026, or earlier if you file your annual return before then.

### When doesn’t it reduce her tax?

The proviso to Section 34(2), substituted with effect from October 1, 2025, says your output tax doesn’t go down if:

- a **registered** buyer hasn’t reversed the input tax credit linked to the credit note; or
- in other cases, the tax has been passed on to someone else.

For a B2B order, tell the buyer when you issue a credit note. Ananya tells the Kochi boutique about its bed linen credit note.

## What must her credit note show?

[Rule 53(1A)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) sets the contents of a credit or debit note:

| Field | What to show |
| --- | --- |
| Supplier details | Your name, address and GSTIN |
| Nature of document | “Credit Note” or “Debit Note” |
| Serial number | Consecutive, up to 16 characters (letters, numbers, `-` and `/`), unique for the financial year |
| Date of issue | The date you issue the note |
| Registered buyer | Name, address and GSTIN (or UIN) |
| Unregistered buyer | Name, address, delivery address, and state name and code |
| Original document | Serial number(s) and date(s) of the tax invoice(s) it adjusts |
| Values | Taxable value, rate of tax, and the tax credited or debited |
| Signature | Signature or digital signature of you or your authorized representative |

## What if an order goes up instead?

A debit note is the reverse. Under [Section 34(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), if the taxable value or tax on an invoice is **less** than it should be, you must issue a debit note. You declare it in the return for the month it’s issued. Section 34 counts a supplementary invoice as a debit note.

On a Shopify store, the usual case is an order edit that raises the price after invoicing, like a customer adding a bedsheet after Ananya has invoiced.

## Where do her credit notes go in GSTR-1?

The [GST portal’s GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) uses two tiles:

| Tile | What goes in it |
| --- | --- |
| **9B – Credit / Debit Notes (Registered)** (CDNR) | Notes issued to buyers with a GSTIN |
| **9B – Credit / Debit Notes (Unregistered)** (CDNUR) | Notes to unregistered buyers against large inter-state B2C invoices (B2CL) and exports |

The Kochi boutique’s note goes in CDNR. Corrections to earlier notes go in **9C**. If you e-invoice, credit and debit notes reported on the IRP flow into these tables on their own, as the [GSTN advisory on e-invoice auto-population](https://tutorial.gst.gov.in/downloads/news/E-invoice_to_GSTR1.pdf) explains.

Most Shopify refunds, including most of Ananya’s festive returns, are on smaller B2C orders reported under **7 – B2C Others**, not CDNUR. Ask your CA how to net those.

## Which document for which Shopify refund?

| Shopify event | GST document | Notes |
| --- | --- | --- |
| Full return and refund | Credit note for the full value | Goods returned: a listed ground under Section 34(1) |
| Partial refund (one item returned) | Credit note for that item | Refers to the original invoice |
| Partial refund without a return (goodwill, damage) | Possibly a credit note | Could fall under deficient goods or a post-sale discount; check with your CA |
| Order edit before you invoice | None; invoice the final order | Nothing to adjust yet |
| Order edit after you invoice | Credit note (lower) or debit note (higher) | Don’t overwrite the old invoice |
| Cancellation before invoicing | None | No invoice was issued |
| Exchange | Depends on the setup | Check with your CA |

**Order edits.** Shopify lets you [edit an order](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders) to change products, quantities and shipping. Whether that needs a GST document depends on whether the invoice already exists.

**Exchanges.** Shopify lets you [add exchange items to a return](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), and the customer pays or is refunded the difference. One approach is a credit note for the returned item and a new invoice for the replacement. Section 34 doesn’t spell out exchanges, so agree an approach with your CA and apply it every time.

Example: a customer buys two T-shirts from Saanjh at ₹1,000 each before GST and returns one. With an illustrative 5% rate, the credit note shows ₹1,000 taxable value and ₹50 GST, and refers to the original invoice. Use the rate that was on the original invoice.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout and handles refunds, returns and edits, but [it doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). So the refunds she processed in Shopify didn’t produce the credit notes themselves.

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for the document side:

- **Credit notes.** GST Pro prepares a credit note automatically when she refunds, partially refunds or voids an order, and lists it under **Orders → Credit Notes**. One credit note covers all refunds on an order. Cancelling without a refund creates none, and items returned without money back show on it only if **Show returned line items on invoice** is on. Its look comes from **Templates → Refund**, and it can be emailed automatically through the refund document. Refunds are reported in the month of the refund, not the sale. See GST Pro’s [credit notes guide](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443) and our guides to the [invoice template](/blog/gst-pro-customize-invoice-template) and [invoice numbering](/blog/gst-pro-invoice-numbers).
- **Reports.** Each month she pulls the **GSTR 1 Full Report and Summary**, which includes refunds, and a **Custom Report** set to a **refund report** to list credit notes for the date range. See our [GSTR-1 reports guide](/blog/gst-pro-gstr1-reports).
- **E-invoiced orders.** She doesn’t e-invoice, but if she did: to refund an e-invoiced order, generate the order’s e-invoice first, then issue the refund in Shopify and push the refund to the IRP too. The credit note must point to an invoice the IRP already has. Our [e-invoice setup guide](/blog/gst-pro-e-invoice-setup) walks through it.

GST Pro doesn’t file her return; her CA works from its reports.

If you run sales with heavy returns, issue the credit notes as the refunds happen, so the paperwork never piles up behind the sale.

## Good to know

- **Issue credit notes as refunds happen.** A refund left unrecorded past November 30 can no longer reduce your tax.
- **Old invoices from another app.** A credit note must refer to the original invoice; see our guide to [switching GST invoice apps mid-year](/blog/switch-gst-invoice-app-shopify).
- **When they’re filed.** A refund often lands in a later month than the sale; see [GST return due dates](/blog/gst-return-filing-dates).

## FAQ

### What is a revised tax invoice in GST?

An invoice re-issued for sales made between your effective date of registration and the date the certificate was issued. It must be issued within one month of the certificate under Section 31(3)(a).

### What is the time limit for a GST credit note?

Declare it by November 30 after the end of the financial year of the original sale, or by your annual return date if that’s earlier.

### Does every Shopify refund need a credit note?

A refund against an invoiced sale normally does, because the value of the supply has gone down. Refunds before any invoice was issued don’t.

### Where do credit notes go in GSTR-1?

Notes to registered buyers go in 9B CDNR. Notes on large inter-state B2C invoices and exports go in 9B CDNUR.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify).
