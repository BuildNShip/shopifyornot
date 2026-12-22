---
title: "GST Invoice Management System (IMS) Explained"
description: "Invoice Management System on the GST portal explained: what accept, reject and pending do to your ITC, deemed acceptance, GSTR-2B recompute and credit notes."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["invoice management system gst", "ims gst portal", "accept reject pending ims", "gstr-2b ims"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-invoice-management-system-ims.webp"
    alt: "Poster-style cover: “Accept, reject, wait” beside IMS buttons and supplier records marked accepted, rejected and deemed accepted"
---

Every month, before GSTR-3B, Ananya’s CA sends the same message: “Please check IMS.” The Invoice Management System (IMS) on the GST portal is where she accepts, rejects or parks the invoices her suppliers report, and each choice changes the input tax credit that reaches her GSTR-2B. Here’s what each action does, using three bills from her own store.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. This month her IMS dashboard showed three records that worried her: an invoice from a packaging supplier for an order she never placed, a fabric invoice from her mill for rolls that hadn’t arrived yet, and a credit note from the same mill for rolls she sent back.

She didn’t want to click the wrong button. What does accepting do? Does rejecting hurt the supplier? And what happens if she does nothing?

## What is IMS, and when did it start?

IMS is a facility on the GST portal where a buyer acts on the records her suppliers report in GSTR-1, GSTR-1A or IFF. GSTN announced it in its [advisory of September 3, 2024](https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf), and it went live on October 14, 2024. The first GSTR-2B built from IMS actions was for the October 2024 period, generated on November 14, 2024, per [GSTN’s launch notice](https://www.gst.gov.in/newsandupdates/read/532).

You’ll find it under **Services > Returns > Invoice Management System (IMS) Dashboard**, per [GSTN’s IMS FAQs](https://tutorial.gst.gov.in/downloads/news/final_faqs_on_ims_22_09_2024.pdf).

The law behind it is the ITC statement in [Section 38 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section38_v1.00.html), amended from October 1, 2025, and the GSTR-2B rules in [Rule 60](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule60_v1.00.html). GSTN calls taking action optional: you only need to step in to reject a record or keep it pending.

## Which records show up in IMS?

- **From suppliers:** invoices, debit notes, credit notes and e-commerce operator documents saved or filed in GSTR-1, GSTR-1A or IFF. A record appears as soon as the supplier saves it, but it counts in GSTR-2B only once the supplier files.
- **Imports:** from the October 2025 period, bills of entry for imported goods also appear, per [GSTN’s advisory of October 30, 2025](https://www.gst.gov.in/newsandupdates/read/634).
- **Not in IMS:** reverse charge supplies the supplier reports in Table 4B, and supplies where credit isn’t available because of the Section 16(4) time limit or the place-of-supply rule. These go straight to GSTR-2B and GSTR-3B.

## What do accept, reject and pending do?

| Action | Where it goes in GSTR-2B | Effect on her credit |
| --- | --- | --- |
| **Accept** | ITC Available | Credit auto-fills in GSTR-3B |
| **Reject** | ITC Rejected | No credit for that record |
| **Pending** | Not in this month’s GSTR-2B | Stays on the dashboard for a later month |
| **No action** | Treated as accepted | Credit auto-fills, as if accepted |

The last row is the one people miss. If Ananya does nothing, the record is **deemed accepted** when GSTR-2B is generated. So doing nothing is the same as saying yes.

Accepting doesn’t make an invoice eligible, though. [Section 16(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) still requires a valid invoice, receipt of the goods or services, and the supplier’s reporting. Our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) covers the conditions.

## How do IMS actions reach GSTR-3B?

- **The 14th:** the portal generates a draft GSTR-2B on the 14th of the following month, using the actions taken so far.
- **After the 14th:** she can still change actions until she files GSTR-3B. If she does, she must click to recompute GSTR-2B, or the change won’t reach her return.
- **After GSTR-3B:** accepted and rejected records leave the dashboard. No further action is possible for that month. Pending records stay.
- **One month at a time:** GSTR-2B for a month is generated only after GSTR-3B for the previous month is filed, per [GSTN’s advisory of November 16, 2024](https://www.gst.gov.in/newsandupdates/read/549).

GSTN’s [advisory of October 8, 2025](https://www.gst.gov.in/newsandupdates/read/628) confirms that GSTR-2B is still generated on the 14th whatever actions you take, and that ITC still auto-fills from GSTR-2B into GSTR-3B. For the monthly calendar, see [GST return due dates](/blog/gst-return-filing-dates).

## Ananya’s three records

### The invoice that isn’t hers: reject

The packaging supplier had billed her GSTIN for another buyer’s order. She **rejects** it, so the tax doesn’t enter her GSTR-2B. Since October 2025 she can add a remark when rejecting, which her supplier can see.

Rejection doesn’t fix the supplier’s return by itself. Per GSTN’s FAQs, if the supplier has already filed GSTR-1, it must amend the record in GSTR-1A or a later GSTR-1 or IFF.

If she rejects something by mistake and has already filed GSTR-3B, GSTN’s [advisory of June 19, 2025](https://www.gst.gov.in/newsandupdates/read/613) says the supplier can report the same record again, unchanged, in GSTR-1A or a later amendment table. She then accepts it and recomputes GSTR-2B.

### The fabric that hasn’t arrived: pending

Example: the mill’s invoice is ₹1,00,000 of fabric plus ₹5,000 IGST, but the rolls are still in transit at month end.

Credit needs the goods in hand, so Ananya keeps the invoice **pending**. It stays out of this month’s GSTR-2B and waits on the dashboard. When the rolls arrive next month, she accepts it, and the ₹5,000 flows into that month’s GSTR-2B. A pending invoice can wait until the Section 16(4) deadline for claiming credit, after which it drops out of IMS.

### The credit note for returned rolls: accept, and declare the reversal

Example: Ananya returned ₹20,000 of rolls, and the mill issued a credit note for ₹20,000 plus ₹1,000 IGST. She had already claimed the credit on the original invoice.

Two changes from the October 2025 period matter here, per GSTN’s [advisory of September 23, 2025](https://www.gst.gov.in/newsandupdates/read/624) and [FAQs on the new changes](https://tutorial.gst.gov.in/downloads/news/creative_faq_on_gstr9_for_24_25_dt_15_oct_25_v6_final.pdf):

- **Pending for one tax period.** Credit notes can now be kept pending, but only for one tax period. For a monthly filer, that runs to the GSTR-3B due date of the month after the GSTR-2B period in which the note first falls. After that she must accept or reject, or the note is deemed accepted.
- **Declaring the reversal.** On acceptance, the portal asks whether ITC needs to be reduced. She answers Yes, so her credit drops by ₹1,000. If she had never claimed the credit, she could answer No, or enter a smaller amount for a partial reversal, with a remark.

Why the supplier cares: from October 1, 2025, [Section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lets a supplier reduce its output tax for a credit note only if a registered buyer has reversed the matching credit. Per GSTN’s FAQs, if she rejects a credit note, the mill’s liability is added back in its next GSTR-3B.

## How Ananya handles it on Shopify

IMS is about the invoices Ananya receives. Shopify and [GST Pro](https://apps.shopify.com/gst-invoice-pro) deal with the invoices she issues: Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns ([Shopify’s India GST guide](https://help.shopify.com/en/manual/taxes/india-gst)), and GST Pro creates a GST invoice for every order. Neither touches her IMS dashboard. Her bookkeeper matches the dashboard against purchase bills, and her CA files GSTR-3B.

Her own sales do show up in IMS, though: in her wholesale buyers’ dashboards. When the Kochi or Pune boutique orders with a GSTIN, the invoice reaches their IMS once her CA reports it in GSTR-1. A wrong GSTIN sends it to someone else’s dashboard, and wrong details invite a rejection. And if a boutique rejects a credit note she issues, her own liability goes back up.

So she has GST Pro collect the buyer’s GSTIN and company name at checkout ([collecting GSTIN for B2B](/blog/gst-pro-collect-gstin-b2b)), and sends her CA the **GSTR-1 B2B** report from **Reports & Filing** each month.

If you buy from GST-registered suppliers, set a monthly slot between the 14th and your GSTR-3B date to work through IMS.

## Good to know

- **Quarterly filers** get GSTR-2B per quarter, not for the first two months.
- **Bulk actions:** since April 2026, GSTN offers an Excel-based IMS offline tool for acting on many records at once ([advisory of April 21, 2026](https://www.gst.gov.in/newsandupdates/read/658)).
- **Amended records:** act on the original and file GSTR-3B before acting on an amendment that falls in a later GSTR-2B period.
- **Suspicious invoices:** an unfamiliar supplier in IMS is an early warning. See [ITC blocked under Rule 86A](/blog/blocked-itc-rule-86a-shopify).
- **Filing steps:** see [how to file GSTR-1 and GSTR-3B](/blog/how-to-file-gst-return-online), and [what a GST invoice must show](/blog/gst-invoice-format) for checking a supplier’s bill.

## FAQ

### Is it mandatory to act on invoices in IMS?

No. Records with no action are deemed accepted when GSTR-2B is generated. You act only to reject a record or keep it pending.

### Can I change an action after the 14th?

Yes, until you file GSTR-3B for that month. Then recompute GSTR-2B so the change reaches your return.

### How long can an invoice stay pending?

An invoice or debit note can stay pending until the Section 16(4) time limit. Credit notes can stay pending for one tax period only, from the October 2025 period.

### What happens to my supplier if I reject an invoice?

The credit doesn’t reach your GSTR-2B, and the supplier sees the rejection. It then has to amend the record in GSTR-1A or a later GSTR-1 or IFF.

### Do Shopify or GST Pro work with IMS?

No. IMS covers invoices you receive, while GST Pro issues invoices for your sales. Accurate buyer GSTINs on those invoices help your B2B customers in their own IMS.

**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
