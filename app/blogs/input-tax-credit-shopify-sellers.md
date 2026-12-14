---
title: "Input Tax Credit for Shopify Sellers: What to Claim"
description: "Input tax credit for Shopify sellers: which purchases qualify, why GSTR-2B decides your ITC claim, blocked credits, the 180-day rule and set-off order."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["input tax credit", "itc in gst", "itc claim gstr-2b", "blocked credit gst"]
readingTime: "8 min read"
cover:
    url: "/blog/input-tax-credit-shopify-sellers.webp"
    alt: "Poster-style cover: “What can you claim?” in blue beside a list of purchases marked claim or blocked."
---

Every GST invoice a Shopify seller pays on fabric, packaging or courier bills carries tax that can come back as input tax credit. But input tax credit isn’t automatic: the law sets conditions, blocks some purchases outright, and ties your claim to what your suppliers report. This guide walks through what a typical D2C store can claim, what it can’t, and where the portal decides for you.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co. from Bengaluru, selling cotton kurtas, T-shirts and bed linen on Shopify, plus a weekend pop-up counter. Her part-time bookkeeper has handed her a list of the month’s purchase bills: fabric from a Tiruppur mill, mailer boxes, courier bills, payment gateway fees, a new laptop, Diwali gift boxes for her four staff and a team dinner.

Her question for her CA is simple: “Which of these can I take credit for, and why does my portal show less than my bills add up to?”

## What makes a purchase eligible for ITC?

[Section 16 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) allows credit on goods and services used, or intended to be used, in the course of business. Under section 16(2), Ananya can claim credit only when all of these hold:

| Condition | What it means for Ananya |
| --- | --- |
| She holds a tax invoice or debit note | A proper GST invoice with her GSTIN, not a payment receipt |
| The supplier reported it in GSTR-1 and it reached her GSTR-2B | The mill’s invoice must appear in her GSTR-2B |
| She received the goods or services | For goods arriving in lots, credit comes with the last lot |
| The supplier actually paid the tax | She can’t see this directly, which is why GSTR-2B matters |
| She filed her own return | Credit is claimed through her GSTR-3B |

Example: the Tiruppur mill bills ₹1,00,000 of fabric with ₹5,000 IGST. Because the mill is in Tamil Nadu and Ananya is in Karnataka, the tax is IGST, and once the invoice shows in her GSTR-2B the full ₹5,000 is creditable.

## Why does GSTR-2B show less than my bills?

[Rule 36(4) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule36_v1.00.html) says no credit is available unless the supplier has furnished the invoice in GSTR-1 (or IFF) and the credit has been communicated to her in [GSTR-2B](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr2b.htm). If a packaging vendor files late, that invoice simply isn’t in this month’s GSTR-2B, and Ananya waits for it.

The Invoice Management System (IMS) on the GST portal lets her accept, reject or keep invoices pending before GSTR-2B is finalized. Per the [GSTN advisory on IMS](https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf), records she doesn’t act on are deemed accepted and flow into GSTR-2B, while rejected records don’t count toward her credit. Using IMS is optional, but it’s the easiest place to catch an invoice that isn’t hers.

## Which of her purchases are blocked?

[Section 17(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) lists credits that are blocked even when the invoice is perfect. Here’s how her bookkeeper’s list sorts out:

| Purchase | Credit? | Why |
| --- | --- | --- |
| Fabric from Tiruppur | Yes | Input for goods she sells |
| Mailer boxes and tags | Yes | Used in her business |
| Courier bills | Yes, if GST is charged to her GSTIN | Business service |
| Payment gateway fees | Yes, if billed with GST to her GSTIN | See [GST on payment gateway charges](/blog/gst-on-payment-gateway-charges-shopify) |
| Laptop | Yes, as capital goods | But not if she claims depreciation on the GST portion (section 16(3)) |
| Diwali gift boxes for staff | No | Section 17(5)(h) blocks goods given as gifts |
| Team dinner | No | Section 17(5)(b) blocks food and beverages |

Other common blocks include cars for carrying people (up to 13 seats including the driver), their insurance and repairs, club memberships, and anything for personal use. If a purchase is used partly for personal purposes, section 17(1) limits credit to the business share. For the laptop, see [GST on mobile phones and laptops for business](/blog/gst-on-mobile-phones-laptops-business). Gift vouchers or services given to staff are less clear-cut, so check with your CA.

## How long does she have to claim?

Section 16(4) sets a deadline: credit for an invoice must be claimed by 30 November after the end of the financial year, or the date she files her annual return, whichever comes first.

Example: an invoice dated January 2027 falls in FY 2026–27, so the last chance to claim it is 30 November 2027, or earlier if she files her annual return before then.

## What happens if she doesn’t pay a supplier?

The second proviso to section 16(2) says that if she doesn’t pay a supplier the invoice value plus tax within 180 days of the invoice date, she must reverse the credit with interest. [Rule 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule37_v1.00.html) puts that reversal in the GSTR-3B for the period right after the 180 days end.

Example: a ₹50,000 packaging invoice carries ₹9,000 GST. If it’s still unpaid after 180 days, Ananya reverses ₹9,000 plus interest. When she finally pays, she can claim the ₹9,000 again, and the November deadline doesn’t apply to that re-claim.

## In what order is credit used?

Credit sits in her electronic credit ledger and can pay only output tax ([section 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html)). [Rule 88A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule88a_v1.00.html) sets the order: IGST credit first pays IGST, and any balance can pay CGST and SGST in any order. CGST and SGST credit come into play only after IGST credit is used up, and CGST credit can never pay SGST, or the reverse.

Example: Ananya owes ₹30,000 IGST on sales to Kochi and Pune, plus ₹20,000 CGST and ₹20,000 SGST on Karnataka sales. She has ₹40,000 IGST credit and ₹5,000 each of CGST and SGST credit. IGST credit clears the ₹30,000 IGST, and the remaining ₹10,000 can go toward CGST or SGST, with the rest paid from CGST and SGST credit and then cash. [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained) covers which tax applies to which order.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it [doesn’t issue GST invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). And input tax credit lives entirely on the purchase side: Ananya’s credit comes from her suppliers’ invoices, which never pass through her Shopify admin.

Where Shopify matters for ITC is the other direction. Her boutiques in Kochi and Pune claim credit on *her* invoices, so those invoices have to meet the [GST invoice format](/blog/gst-invoice-format) rules and reach the boutiques’ GSTR-2B. Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) to issue an invoice for every order with the right CGST and SGST or IGST split. It collects the buyer’s GSTIN and company name at checkout for B2B orders, so the boutique’s details are on the invoice from the start. HSN codes and rates are set per product (or per HSN code, on stores whose menu shows **Products & HSN**), and invoice numbers follow her own series for each financial year, so a boutique’s accountant can match her invoice line by line against what appears in their GSTR-2B.

At month end, her CA pulls the **GSTR 1 B2B** report from GST Pro’s **Reports & Filing** page (**Reports** on older versions), along with **GSTR 1 Full Report and Summary**, to file GSTR-1 on time. If a boutique returns stock, she refunds the order, GST Pro creates the credit note automatically, her CA reports it in GSTR-1, and the boutique’s credit drops to match. [Reconciling Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) shows how her CA checks the totals.

GST Pro’s [Purchases section](/blog/gst-pro-purchases-input-tax-credit) records vendor bills, works out the claimable credit with blocked and reversed credit flagged, and gives a month-wise GSTR-3B Table 4 summary and purchase register. It doesn’t reconcile GSTR-2B for you, compute gateway fees, do accounting or file returns, so her CA still matches the summary against GSTR-2B before filing GSTR-3B. [GST journal entries for Shopify sellers](/blog/gst-journal-entries-shopify) shows how those credits are booked.

Credit you claim depends on your suppliers’ filing, and credit your buyers claim depends on yours, so clean invoices and on-time returns help both sides.

## Good to know

- Credit goes in Table 4 of GSTR-3B: eligible credit in 4(A), reversals such as blocked items or the 180-day rule in 4(B).
- Under section 16(2)(c), credit can be questioned later if the supplier never actually paid the tax, so keep an eye on vendors who file late.
- Import of goods credit comes from the bill of entry, not a supplier’s GSTR-1.
- Credit is only for registered businesses using their GSTIN on the purchase invoice; bills in a personal name won’t show in GSTR-2B.
- For how credit fits with registration, invoices and returns, see our [complete guide to Shopify GST](/blog/gst-for-shopify-sellers-guide).

## FAQ

### Can I claim ITC on an invoice that isn’t in my GSTR-2B?

No. Rule 36(4) allows credit only on invoices communicated in GSTR-2B, so ask the supplier to file it and claim it in a later month.

### Is GST on staff gifts claimable?

Not when the gift is goods. Section 17(5)(h) blocks credit on goods given away as gifts or free samples.

### Can I use CGST credit to pay SGST?

No. CGST credit pays CGST and then IGST, and SGST credit pays SGST and then IGST, but never each other.

### Does GST Pro claim input tax credit for me?

No. GST Pro issues sales invoices and GSTR-1 reports, and its [Purchases section](/blog/gst-pro-purchases-input-tax-credit) records vendor bills and shows the claimable credit in a GSTR-3B Table 4 summary. GSTR-2B matching, the claim itself and GSTR-3B filing stay with your bookkeeper and CA.

### What if I pay a supplier after 180 days?

Reverse the credit with interest once 180 days pass, then claim it again when you pay; the 30 November time limit doesn’t apply to that re-claim.

**Related:** [GST on Payment Gateway Fees for Shopify Stores](/blog/gst-on-payment-gateway-charges-shopify) · [Reverse Charge Under GST for Shopify Sellers](/blog/reverse-charge-gst-shopify-sellers) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify).
