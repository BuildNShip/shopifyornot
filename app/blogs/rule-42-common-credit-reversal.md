---
title: "Rule 42: When Exempt Income Cuts Your ITC"
description: "Rule 42 ITC reversal explained for Shopify sellers: how common credit is split when you make exempt supplies, why FD interest is usually left out, and Rule 43."
date: "2026-12-09"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["rule 42 itc reversal", "common credit reversal exempt supply", "itc reversal on interest income", "rule 43 capital goods"]
readingTime: "8 min read"
cover:
    url: "/blog/rule-42-common-credit-reversal.webp"
    alt: "Poster-style cover: “Exempt income?” beside rows showing FD interest excluded, exempt sales reversing a share, and shared credit split"
---

Ananya parked some spare cash in fixed deposits, and her CA asked a fair question: does the interest force her to give back part of her input tax credit? Rule 42 ITC reversal applies when the same purchases serve both taxable and exempt supplies, and interest is usually an exempt supply. But the rules carve deposit interest out of the calculation for a business like hers, so for most D2C sellers the answer is no.

**Rules checked against CBIC and GST portal sources on December 9, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru. After the festive season she moved surplus cash into fixed deposits. Her CA spotted the interest and asked whether it changed her credit on shared costs like godown rent, software and his own fees.

She needed to know what counts as “exempt” here, whether FD interest counts, and what she’d lose if she ever made exempt sales.

## Why would exempt income cut her credit at all?

[Section 17(2) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) says that when goods or services are used partly for taxable supplies (including zero-rated ones) and partly for exempt supplies, credit is restricted to the part attributable to taxable supplies. Section 17(1) does the same for business versus non-business use.

An “exempt supply” under [Section 2(47)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) is a nil-rated or wholly exempt supply, and includes a non-taxable supply. Section 17(3) adds that the value of exempt supply includes:

- supplies on which the recipient pays tax under reverse charge;
- transactions in securities;
- sale of land; and
- sale of a building, subject to Schedule II.

Most Schedule III activities are left out, with two exceptions the Act names. If any of these show up in your books, ask your CA how they’re valued.

## How does Rule 42 split common credit?

[Rule 42 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule42_v1.00.html) works through each tax period in steps. In plain terms:

| Symbol | What it is |
| --- | --- |
| T | All input tax on inputs and input services in the period |
| T1, T2, T3 | Tax used only for non-business, used only for exempt supplies, and blocked under Section 17(5). None of this is credited |
| C1 | T minus (T1 + T2 + T3) |
| T4 | Credit used only for taxable (including zero-rated) supplies |
| C2 | Common credit: C1 minus T4 |
| D1 | Exempt share: (E ÷ F) × C2 |
| D2 | Non-business share: 5% of C2, where common items are used partly for non-business purposes |
| C3 | What she keeps: C2 minus (D1 + D2) |

E is the value of exempt supplies in the period, and F is her total turnover in the State. Both exclude the taxes themselves. Rule 42 says D1 and D2 are reversed in GSTR-3B or through [DRC-03](/blog/drc-03-voluntary-gst-payment), computed separately for CGST, SGST and IGST.

Fabric for her kurtas is T4, used only for taxable sales. Only shared costs land in C2.

## Does her FD interest count as an exempt supply?

For Ananya, no. [Rule 43 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule43_v1.00.html) has an Explanation that applies to both Rule 42 and Rule 43. For these two rules, the aggregate value of exempt supplies excludes the value of services by way of accepting deposits, extending loans or advances, so far as the consideration is interest or discount.

There is one exception. It doesn’t help banking companies and financial institutions, including NBFCs, that are in the business of accepting deposits or extending loans. Ananya sells clothes, so the exception doesn’t touch her. CBIC’s footnotes show this wording has applied since February 1, 2019.

So her FD interest stays out of E. With nothing else exempt, E is zero, D1 is zero, and she keeps her common credit. A bank deposit is generally read as falling within that wording; for other lending, such as loans to related parties, confirm with your CA.

Example: in one month, Saanjh’s common credit (C2) is ₹50,000, from godown rent, software and professional fees. Her sales are ₹19,80,000 and her FD interest is ₹20,000.

| | Interest counted (wrong) | Interest excluded (Rule 43 Explanation) |
| --- | --- | --- |
| E | ₹20,000 | ₹0 |
| F | ₹20,00,000 | — |
| D1 | ₹20,000 ÷ ₹20,00,000 × ₹50,000 = ₹500 | ₹0 |

## What would actually trigger a reversal?

Real exempt sales. Suppose Saanjh added a product line that the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac) shows as nil-rated or exempt. Check each product rather than assuming. Selling land or a building, or trading securities, would also count under Section 17(3).

Example: in another month, C2 is ₹50,000, total turnover is ₹20,00,000 and exempt sales are ₹2,00,000. Her phone plan, partly personal, is in the common pool, so D2 applies.

| Step | Working | Amount |
| --- | --- | --- |
| D1 | ₹2,00,000 ÷ ₹20,00,000 × ₹50,000 | ₹5,000 |
| D2 | 5% × ₹50,000 | ₹2,500 |
| C3 | ₹50,000 − ₹7,500 | ₹42,500 |

She reverses ₹7,500 that month and keeps ₹42,500.

## What is the annual true-up under Rule 42(2)?

Rule 42(2) makes her recalculate D1 and D2 for the whole financial year. She must do this before the due date of the GSTR-3B for September following the year end (see [GST return due dates](/blog/gst-return-filing-dates)).

- **Final figure higher:** she reverses the excess in a month no later than September, and pays interest at the [Section 50(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html) rate from April 1 of the next year until payment.
- **Final figure lower:** she claims the difference back as credit, in a return no later than September.

Example: across the year, her monthly D1 and D2 add up to ₹60,000. Recomputed on full-year figures, they come to ₹66,000. She reverses ₹6,000 more by the September return, with interest from April 1.

## Where does it go in GSTR-3B?

[CBIC Circular 170/02/2022-GST](https://cbic-gst.gov.in/pdf/Circular-170-02-2022-GST.pdf) says reversals under Rules 42 and 43 are permanent. Along with blocked credit under Section 17(5), they go in **Table 4(B)(1)**. Reclaimable reversals, such as Rule 37 reversals for unpaid invoices, go in Table 4(B)(2).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it doesn’t issue GST-compliant invoices or file returns ([Shopify Help Center](https://help.shopify.com/en/manual/taxes/india-gst)). Rule 42 happens in her books and returns.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) doesn’t work out the reversal itself. It doesn’t do accounting or run the Rule 42 formula. Its [Purchases section](/blog/gst-pro-purchases-input-tax-credit) works out claimable credit per bill, and a bill can be marked **Ineligible: permanent reversal (Rules 38/42/43, other)**, which lands in 4(B)(1) of its ITC summary. What it mainly gives her CA is clean sales data, which is the F side of the formula:

- **Reports:** each month she downloads the **GSTR 3B Supply Summary** and **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions). See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).
- **Custom Report:** for the annual true-up, an order report with a full-year date range gives her CA turnover for the year.
- **Product rates:** if she ever adds an exempt product, she sets its HSN code and rate per product, or per HSN code on stores whose menu shows **Products & HSN**. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates). She places a test order to check the invoice.

Her bookkeeper tags each purchase invoice as taxable-only, common or personal, and books FD interest to its own income account, so the CA can see it’s outside E. If you hold deposits alongside a taxable store, keep the interest separate in your books, and let your CA confirm E is zero before anyone reverses credit.

## Good to know

- **Rule 43, capital goods:** credit on common capital goods, like a laptop used for both taxable and exempt lines, is spread over a five-year useful life. Each month’s share is one-sixtieth. The exempt share (E ÷ F of that) is added to output tax every month, with applicable interest. Capital goods used only for exempt supplies get no credit at all. Your CA runs the exact computation.
- **Invoice-level split:** if she can identify at the invoice level which part of a mixed purchase was personal or exempt, that part goes straight to T1 or T2, and the rest to T4.
- **Ledgers:** reversals reduce her credit ledger. See [GST cash, credit and liability ledgers](/blog/gst-electronic-cash-credit-ledger).
- **Year-end:** the annual return reports ITC and reversals for the year. See [GSTR-9 for Shopify sellers](/blog/gstr-9-annual-return-shopify).

## FAQ

### Does interest on fixed deposits require ITC reversal?

For a business that isn’t a bank, financial institution or NBFC, usually not. The Rule 43 Explanation leaves deposit and loan interest out of exempt supplies for Rules 42 and 43.

### What is common credit under Rule 42?

It’s the credit left after removing personal, exempt-only, blocked and taxable-only credit. Only this pool, C2, is split by the exempt-turnover ratio.

### Is Rule 42 reversal calculated monthly or yearly?

Both. She reverses each tax period, then recalculates for the full year before the September return’s due date. She pays interest on any shortfall, or claims back any excess.

### Where do I report Rule 42 reversal in GSTR-3B?

In Table 4(B)(1), as a permanent reversal under Circular 170/02/2022. Rule 42 also allows reversal through DRC-03.

### Does GST Pro calculate Rule 42 reversal?

No. GST Pro handles invoices and sales reports; the reversal is worked out in your books and filed by your CA. Once your CA has the figure, a bill can be marked **Ineligible: permanent reversal (Rules 38/42/43, other)** in GST Pro’s Purchases section so its ITC summary shows it in 4(B)(1).

**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Cash Ledger, Credit Ledger and Liability Ledger](/blog/gst-electronic-cash-credit-ledger) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
