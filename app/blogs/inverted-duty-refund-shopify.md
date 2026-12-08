---
title: "Inverted Duty Refund for Shopify Sellers"
description: "Inverted duty structure refund for Shopify sellers: when Section 54(3) lets you claim unused ITC as cash, the Rule 89(5) formula, RFD-01 and time limits."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Refund", "GST Pro"]
keywords: ["inverted duty structure refund", "inverted tax structure gst", "rfd-01 refund", "section 54(3) refund"]
readingTime: "8 min read"
cover:
    url: "/blog/inverted-duty-refund-shopify.webp"
    alt: "Poster-style cover: “Credit stuck?” beside rows showing higher tax on inputs, lower tax on sales, and the credit claimed on RFD-01"
---

Ananya’s credit ledger grows every month, even though she pays her GST on time. An inverted duty structure refund lets a seller claim that unused input tax credit back as cash when the tax on inputs is higher than the tax on sales. Here’s how the claim works and what changed in November 2026.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Most of her kurtas sell for well under ₹2,500 a piece, so they carry a low rate. But some of what she buys, such as mailer boxes, labels and trims, can carry a higher rate than the products they go into. Her bookkeeper noticed the credit ledger balance rising, because her monthly output tax is smaller than the credit coming in.

She asked her CA two things. Is her store actually “inverted”, or is the build-up for another reason? And if it is, can she get the money back instead of watching it sit in the ledger?

## What is an inverted duty structure?

A business has an inverted duty (or inverted tax) structure when the GST rate on what it buys is higher than the rate on what it sells, so credit piles up faster than output tax can use it.

For Ananya, the low rate on sales is real. Under [Notification 9/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), in force from September 22, 2025, apparel with a sale value up to ₹2,500 per piece falls in the 5% schedule (our [clothing slabs guide](/blog/gst-pro-clothing-footwear-gst-slabs) covers the detail). The rates on her packaging and trims depend on their HSN codes, so her CA checks each one in the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

The September 2025 rate changes moved many goods between slabs, so a store that was inverted before may not be now, and the other way round. See [GST 2.0 rate changes](/blog/gst-rate-changes-2025-shopify).

## When does the law allow a refund of unused credit?

[Section 54(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter11/section54_v1.00.html) lets a registered person claim a refund of unutilised input tax credit at the end of any tax period, but only in two cases:

1. Zero-rated supplies made without payment of tax, such as exports under LUT.
2. Clause (ii) of the first proviso: credit that has built up because the rate on inputs is higher than the rate on output supplies.

Clause (ii) has limits:

- **Nil-rated and fully exempt sales don’t count.** The output supplies must be taxable at a lower rate, not exempt.
- **Some goods are excluded.** The Government can notify goods that can’t get this refund. The list is in [Notification 5/2017–Central Tax (Rate)](https://gstcouncil.gov.in/node/4426), as amended. Ananya sells finished garments and bed linen, but her CA checks her HSN codes against the current list before filing.
- **No double benefit.** Refund isn’t allowed if the supplier claims drawback of central tax or a refund of IGST paid on the same supplies.

So her CA first confirms the build-up comes from a rate gap, not from stock bought ahead of a sale.

## How is the refund calculated?

[Rule 89(5) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule89_v1.00.html) sets the maximum refund. [Notification 5/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications) substituted the formula from November 1, 2026:

**Maximum refund = (turnover of inverted rated supply × Net ITC ÷ adjusted total turnover) − tax payable on that inverted rated supply**

What goes into “Net ITC” changed at the same time:

| Credit on… | Before November 1, 2026 | Under the substituted rule |
| --- | --- | --- |
| Inputs (goods such as packaging and trims) | Counted | Counted |
| Input services (ads, courier, software) | Not counted | Counted, if the credit was availed on or after November 1, 2026 |
| Capital goods | Not counted | A share is counted only for credit availed on or after April 1, 2027, under a definition that takes effect that day |

That matters for a D2C store, where services are a large part of the spend. Which version applies to a given period is a question for her CA.

Example: assume that in one month, Saanjh’s inverted rated turnover (kurtas and T-shirts at 5%) is ₹8,00,000, its adjusted total turnover is ₹10,00,000, and its Net ITC is ₹1,00,000.

| Step | Amount |
| --- | --- |
| ₹8,00,000 × ₹1,00,000 ÷ ₹10,00,000 | ₹80,000 |
| Less tax payable on inverted rated supply (5% of ₹8,00,000) | ₹40,000 |
| **Maximum refund** | **₹40,000** |

These figures are for illustration only. Her CA runs the real computation, and the refund can’t exceed her credit ledger balance.

## How does she file the claim?

On the GST portal, the claim is filed in FORM GST RFD-01 under **Services > Refunds > Application for Refund**, choosing the option for ITC accumulated due to inverted tax structure. The portal’s [refund manual](https://tutorial.gst.gov.in/userguide/refund/Refund_of_ITC_accumulated_due_to_inverted_tax_structure_(RFD-01A).htm) covers the steps:

- **One tax period per application.** She picks the period from a drop-down.
- **Returns first.** Returns due by the filing date must be filed, and so must the GSTR-3B for the refund period.
- **Statements.** Statement 1A lists invoice-level details of her inward and outward supplies. Since May 2026, Annexure-B goes through an offline Excel utility, with purchases split by HSN/SAC and by inputs, input services and capital goods, per [GSTN’s advisory of May 18, 2026](https://www.gst.gov.in/newsandupdates/read/660).
- **Ledger debit.** The claim is debited from her credit ledger: IGST first, then CGST and SGST equally, per Rule 89(3).

### What is the time limit?

[Section 54(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter11/section54_v1.00.html) allows two years from the relevant date. For inverted duty refunds, Explanation 2(e) sets the relevant date as the due date of the return under Section 39 for the period in which the claim arises.

Example: for October 2026, Ananya’s GSTR-3B is due on November 20, 2026, so the claim for that month must be filed by November 20, 2028. The portal doesn’t check this limit, so her CA tracks it.

## What happens after she applies?

- **Acknowledgement or deficiency memo.** Under [Rule 90](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule90_v1.00.html), the officer must acknowledge the claim in RFD-02 or send deficiencies in RFD-03 within ten days of filing. Otherwise the claim is deemed acknowledged. A deficiency memo means filing afresh.
- **Provisional refund of 90%.** From November 1, 2026, the Finance Act, 2026 extended Section 54(6) to inverted duty claims, so 90% of the amount claimed can be refunded on a provisional basis. Under the substituted [Rule 91](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule91_v1.00.html), the portal generates the provisional order in RFD-04 within three working days of acknowledgement, based on the system’s risk evaluation. The GST Council recommended this in September 2025 and, pending the law change, planned an administrative start for Central Tax offices from November 1, 2025, per the [Council’s press release](https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau.pdf). Applicants prosecuted for tax evasion above ₹250 lakh in the previous five years don’t get it.
- **Final order.** Section 54(7) gives the officer 60 days from a complete application to pass the final order.
- **Small claims.** Under Section 54(14), refunds below ₹1,000 aren’t paid.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it doesn’t issue GST-compliant invoices or file returns, as its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) explains. The claim is built from her returns and purchase bills, so most of the work sits with her CA and bookkeeper.

Her sales side comes from [GST Pro](https://apps.shopify.com/gst-invoice-pro), which issues a GST invoice for every Shopify order. Three things in the app feed the claim:

- **Correct rates per product.** The refund turns on the rate gap, so her HSN codes and rates must be right, including the price-based apparel slabs. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Outward turnover by rate.** Each month she generates **GSTR 1 Full Report and Summary** from **Reports**, which summarizes consumer sales by State and rate. Her CA uses it for the inverted rated turnover and the adjusted total turnover. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).
- **Credit notes.** Returns reduce turnover, so the refund report from **Custom Report** goes to her CA with the rest.

GST Pro doesn’t compute or file refunds. Her bookkeeper sorts purchase bills into inputs, input services and capital goods, as Annexure-B now asks.

If your credit ledger keeps growing, ask your CA to confirm the cause, then claim period by period within the two-year window.

## Good to know

- **Credit ledger first.** The refund comes out of the credit ledger, not the cash ledger. See [GST cash, credit and liability ledgers](/blog/gst-electronic-cash-credit-ledger).
- **Eligible credit only.** Credit that is blocked or not in GSTR-2B can’t be refunded. Our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) covers what counts.
- **Withdrawal.** Rule 90(5) lets an applicant withdraw a claim in RFD-01W before an order is issued.
- **Sales invoices matter too.** Statement 1A lists outward invoices as well. See [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### What is an inverted duty structure refund?

A refund under Section 54(3) of credit that piles up because inputs carry a higher rate than your taxable sales, claimed in FORM RFD-01 per tax period.

### Do input services count toward the refund?

From November 1, 2026, Rule 89(5) counts input services on which credit was availed on or after that date. Before that, only inputs (goods) counted.

### How long do I have to claim?

Two years from the due date of the GSTR-3B for the period in which the claim arises.

### Is the 90% provisional refund available for inverted duty claims?

Yes, from November 1, 2026, Section 54(6) covers inverted duty claims, with the provisional order generated through the portal’s risk evaluation.


**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Cash Ledger, Credit Ledger and Liability Ledger](/blog/gst-electronic-cash-credit-ledger) · [GST 2.0 Rate Changes: Updating Your Shopify Store](/blog/gst-rate-changes-2025-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
