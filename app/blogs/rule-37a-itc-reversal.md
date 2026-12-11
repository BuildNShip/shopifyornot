---
title: "Rule 37A: Reversing ITC When a Supplier Doesn’t Pay"
description: "Rule 37A GST explained: when to reverse ITC because a supplier didn’t file GSTR-3B, the November 30 deadline, Table 4(B)(2), interest and how to reclaim it."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["rule 37a gst", "itc reversal supplier not filed gstr-3b", "reclaim itc rule 37a", "section 16(2)(c)"]
readingTime: "8 min read"
cover:
    url: "/blog/rule-37a-itc-reversal.webp"
    alt: "Poster-style cover: “Supplier didn’t pay” beside steps: supplier skips GSTR-3B, September 30 passes, reverse the credit by November 30"
---

Ananya’s trims supplier reported its invoices, so the credit showed in her GSTR-2B and she claimed it, but the supplier never filed the GSTR-3B that pays the tax. Rule 37A of the CGST Rules covers this: if the supplier still hasn’t filed by September 30 after the year ends, the buyer reverses the credit by November 30, and can take it back once the supplier files.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Between January and March 2026, a trims supplier sent her buttons, tassels and labels. Its invoices appeared in her GSTR-2B, so her CA claimed the credit in those months’ GSTR-3B returns. In October, while preparing her return, the CA checked the supplier on the GST portal: GSTR-1 filed for all three months, GSTR-3B for none of them.

Her CA mentioned Rule 37A and November 30. Ananya wanted to know why a supplier’s missing return was her problem, how much to reverse, and whether the credit was gone for good.

## Why does the supplier’s GSTR-3B matter to her credit?

[Section 16(2) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) lists the conditions for input tax credit (ITC). Two of them depend on the supplier:

- **Clause (aa):** the supplier has reported the invoice in its statement of outward supplies (GSTR-1), and it has been communicated to the buyer. This is why the credit shows in GSTR-2B.
- **Clause (c):** the tax charged on the supply has actually been paid to the Government, in cash or through the supplier’s own credit.

GSTR-1 only reports the sale. The supplier pays its tax through GSTR-3B. So a supplier that files GSTR-1 but not GSTR-3B can put the credit in Ananya’s GSTR-2B without the tax reaching the Government, and clause (c) isn’t met. Rule 37A sets a yearly check, with fixed dates, for that situation.

## What does Rule 37A require?

[Rule 37A of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule37a_v1.00.html) applies when all of these are true:

1. The buyer claimed ITC in GSTR-3B on an invoice or debit note.
2. The supplier reported that document in GSTR-1 (as amended in GSTR-1A, if any) or through the invoice furnishing facility (IFF).
3. The supplier hasn’t filed GSTR-3B for the matching tax period by **September 30** following the end of the financial year in which the buyer claimed the credit.

If so, the buyer reverses that credit in a GSTR-3B filed on or before **November 30** following the end of that financial year. Her credit was claimed in FY 2025-26, so the dates are:

| Step | Date for credit claimed in FY 2025-26 |
| --- | --- |
| Supplier’s last chance to file GSTR-3B before the reversal applies | September 30, 2026 |
| Reverse the credit in a GSTR-3B filed by | November 30, 2026 |
| Missed November 30 | Amount becomes payable with interest |
| Supplier files GSTR-3B later | Credit can be re-availed in a later GSTR-3B |

We checked [Notification 5/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications), which substituted several rules from November 1, 2026: it doesn’t touch Rule 37A.

## How much does Ananya reverse?

Example: the trims supplier, in another State, billed Saanjh once a month, and each invoice carried ₹4,000 of IGST.

| Month (FY 2025-26) | IGST claimed by Ananya | Supplier’s GSTR-3B by September 30, 2026 |
| --- | --- | --- |
| January 2026 | ₹4,000 | Not filed |
| February 2026 | ₹4,000 | Not filed |
| March 2026 | ₹4,000 | Not filed |
| **Total to reverse** | **₹12,000** | |

Her CA reversed the ₹12,000 in her October 2026 GSTR-3B, due November 20, inside the window. Had the supplier filed February’s GSTR-3B before September 30, only ₹8,000 would have been reversed: the test runs period by period.

## Where does the reversal go in GSTR-3B?

In **Table 4(B)(2)**, the row for reversals that can be reclaimed later. GSTN’s [advisory on Rule 37A](https://www.gst.gov.in/newsandupdates/read/476) asks taxpayers to reverse the amount in Table 4(B)(2), and [CBIC Circular 170/02/2022-GST](https://www.gstcouncil.gov.in/sites/default/files/2024-06/cir-170-02-2022-cgst.pdf) keeps Table 4(B)(1) for permanent reversals.

The amount then sits in the **Electronic Credit Reversal and Re-claimed Statement**, which the portal shows under **Services > Ledger > Electronic Credit Reversal and Re-claimed**, per GSTN’s [advisory and FAQs on the statement](https://www.gst.gov.in/newsandupdates/read/643). It tracks credit reversed in 4(B)(2) and reclaimed later. Our guide to [GST cash, credit and liability ledgers](/blog/gst-electronic-cash-credit-ledger) explains the other ledgers around it.

## What if she misses November 30?

The first proviso to Rule 37A says the amount then becomes **payable** with interest under [Section 50](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html). For credit wrongly availed and utilised, [Rule 88B(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule88b_v1.00.html) runs the interest from the date the credit was used until it’s reversed or paid. It treats credit as used once the balance in the electronic credit ledger falls below the amount wrongly availed. How much interest applies, and from when, depends on her ledger balances month by month, so her CA works it out.

## Can she take the credit back?

Yes. The second proviso to Rule 37A says that if the supplier later files GSTR-3B for that period, the buyer may re-avail the credit in a GSTR-3B for a later tax period.

GSTN’s [December 2025 advisory](https://www.gst.gov.in/newsandupdates/read/643) explains the reporting: the reclaimed credit goes in **Table 4(A)(5)** and is also shown in **Table 4(D)(1)**. The same advisory said the portal would stop GSTR-3B filing where credit reclaimed in 4(D)(1) is more than the statement’s closing balance plus anything reversed in 4(B)(2) in that return. So the reclaim has to match what was reversed.

Example: the supplier files its January to March 2026 GSTR-3B returns in December 2026. Ananya’s CA re-avails ₹12,000 in a later GSTR-3B, in Tables 4(A)(5) and 4(D)(1), and the reclaim statement drops back to zero.

Rule 37A doesn’t set its own deadline for re-availing. Ask your CA whether any other time limit affects your case. Note that [Section 39(11)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) bars any return being filed more than three years after its due date. A supplier who waits that long can’t file at all, so the credit can’t come back.

## Will the GST portal tell her?

Don’t count on it. For FY 2022-23, GSTN [computed the Rule 37A amount](https://www.gst.gov.in/newsandupdates/read/476) for each buyer and emailed it. We couldn’t find an official notice saying this happens every year, and the duty to reverse sits with the buyer either way.

## How Ananya handles it on Shopify

Rule 37A is about purchases, and her Shopify store records sales. Shopify calculates tax at checkout but [doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). Her bookkeeper keeps the purchase register, and her CA files the returns.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) works on the sales side of the same GSTR-3B:

- **Sales figures.** Each month she downloads the **GSTR 3B Supply Summary** and the **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions) and sends them to her CA. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).
- **Her side of the same rule.** Her boutiques in Kochi and Pune claim credit on her invoices, so her own GSTR-3B matters to them. The **GSTR 1 B2B** report lists those invoices with each buyer’s GSTIN for her CA. See [collecting buyer GSTINs](/blog/gst-pro-collect-gstin-b2b) and [what a GST invoice must show](/blog/gst-invoice-format).

GST Pro’s [Purchases section](/blog/gst-pro-purchases-input-tax-credit) can record a reversal once her CA decides on one: a bill marked **Ineligible now, reclaimable later** shows in 4(B)(2) of its ITC summary. But it doesn’t reconcile GSTR-2B or track supplier filings, so the Rule 37A check stays with her and her CA. Their routine now:

- **Check filing status.** On the GST portal, **Search Taxpayer** shows any GSTIN’s filing table for a financial year, per the [Search Taxpayer manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm). See [how to verify a GSTIN](/blog/verify-gstin-online).
- **Watch IMS.** Her CA reviews supplier records in the [Invoice Management System](/blog/gst-invoice-management-system-ims) each month before GSTR-3B.
- **Payment terms.** For a supplier with a patchy record, she could agree to release the GST part of a payment once that month’s GSTR-3B shows as filed. That’s a commercial choice, not a GST rule.

If you buy from small suppliers, checking their filing table before each payment shows a non-filing supplier months before September.

## Good to know

- **Different from the 180-day rule.** If you don’t pay your supplier within 180 days, the second proviso to Section 16(2) makes you pay back the credit. That’s about your payment; Rule 37A is about the supplier’s return. See [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers).
- **Blocked credit is another matter.** An officer blocking credit in your ledger is Rule 86A, covered in [ITC blocked under Rule 86A](/blog/blocked-itc-rule-86a-shopify).
- **Notices.** Credit can still be questioned under Section 16(2)(c) through a notice. See [replying to a GST notice](/blog/gst-notice-reply-online-sellers).

## FAQ

### What is Rule 37A in GST?

It requires a buyer to reverse ITC when the supplier reported the invoice in GSTR-1 but hasn’t filed GSTR-3B for that period by September 30 after the year ends. The reversal is due in a GSTR-3B filed by November 30.

### Where is the Rule 37A reversal shown in GSTR-3B?

In Table 4(B)(2), per GSTN’s advisory. It then appears in the Electronic Credit Reversal and Re-claimed Statement.

### Can I reclaim ITC reversed under Rule 37A?

Yes, once the supplier files GSTR-3B for that period. Re-avail it in a later GSTR-3B in Tables 4(A)(5) and 4(D)(1).

### What happens if I don’t reverse by November 30?

The amount becomes payable with interest under Section 50. Your CA calculates the interest from your ledger balances.

**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Invoice Management System (IMS) Explained](/blog/gst-invoice-management-system-ims) · [GST Cash Ledger, Credit Ledger and Liability Ledger](/blog/gst-electronic-cash-credit-ledger) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
