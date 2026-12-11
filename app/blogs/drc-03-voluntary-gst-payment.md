---
title: "Paying a GST Shortfall Voluntarily With DRC-03"
description: "DRC-03 voluntary payment explained: paying short-paid GST before a notice under Section 74A, interest, cash vs credit ledger, DRC-04 and DRC-03A on the portal."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Payments", "GST Pro"]
keywords: ["drc-03 voluntary payment", "how to pay short paid gst", "drc-03 gst portal", "section 73(5) voluntary payment"]
readingTime: "8 min read"
cover:
    url: "/blog/drc-03-voluntary-gst-payment.webp"
    alt: "Poster-style cover: “Pay before they ask” beside rows for a shortfall found before any notice, tax plus interest paid in DRC-03, and a voluntary cause"
---

While preparing Ananya’s annual return, her CA found that shipping charges on some orders had been left out of taxable value for three months of last year. A DRC-03 voluntary payment is how a business pays that kind of shortfall itself, with interest, before the department sends a notice. Done early, it usually closes the matter without a penalty.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. For three months in FY 2025-26, a settings change meant the shipping fee customers paid wasn’t taxed at checkout, and her invoices showed it without GST. Her returns were built from those invoices, so the tax on shipping was never paid.

She wanted to pay it now, before anyone asked. Which section lets her, does she owe a penalty, and how does the payment work on the portal?

## Can she still fix it in her monthly returns?

No longer. [Section 39(9) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) lets you correct an omission in a later GSTR-3B, with interest, but not after November 30 following the end of the financial year, or the date you file the annual return if that’s earlier. [Section 37(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) sets the same cut-off for GSTR-1. For FY 2025-26 that date was November 30, 2026, so the route through regular returns had closed by the time her CA spotted the gap.

That leaves a payment through FORM GST DRC-03. (Had she caught it in October, her CA could have added it to a later month’s returns instead. See [fixing GSTR-1 after filing](/blog/amend-gstr-1-gstr-1a).)

## Which section covers a voluntary payment?

It depends on the year the tax belongs to:

| Period | Section | Voluntary payment before notice |
| --- | --- | --- |
| Up to FY 2023-24 | [Section 73(5) and (6)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter15/section73_v1.00.html) (non-fraud cases) | Pay tax plus interest, inform the officer; no notice for that tax or any penalty |
| FY 2024-25 onward | [Section 74A(8)(i)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter15/Section74A_v1.00.html) (non-fraud cases) | Same: pay tax plus interest, inform the officer; no notice for that tax or any penalty |

Ananya’s shortfall is from FY 2025-26, so Section 74A applies. Under 74A(8)(i), she pays the tax and interest under Section 50 on her own ascertainment, informs the proper officer in writing, and the officer doesn’t serve a notice for the tax paid or any penalty.

Two parts of Section 74A to read with her CA:

- **74A(10):** if the officer thinks the amount paid falls short, a notice can follow for the balance. Getting the calculation right matters.
- **74A(11):** the penalty of 10% of the tax or ₹10,000, whichever is higher, still applies where *self-assessed* tax, or an amount *collected as tax*, wasn’t paid within 30 days of its due date. Ananya never charged GST on that shipping and never declared it, so her CA doesn’t expect this to apply. That’s a judgment on the facts, not a given.

Fraud or wilful misstatement cases follow Section 74A(9), with a 15% penalty even when paid before notice. That isn’t Ananya’s situation.

## How much does she pay?

Tax plus interest. [Section 50(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html) charges interest on tax paid late, from the day after it was due, and [Notification 13/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-04/notfctn-13-central-tax-english.pdf) fixes the rate at 18% a year. Each month’s tax runs from its own GSTR-3B due date.

Example: her CA works out the tax missed on shipping across the three months at ₹30,000. Shipping on out-of-state orders carries IGST and on Karnataka orders CGST and SGST, so it splits as IGST ₹18,000, CGST ₹6,000 and SGST ₹6,000. He then adds interest on each month’s share for the days it was late. The rate that applies to shipping follows the products in the order; see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

Whether the shipping fee customers paid is treated as already including tax, or tax is added on top, changes the figure. That’s her CA’s call.

## How does DRC-03 work on the GST portal?

The portal’s [DRC-03 manual](https://tutorial.gst.gov.in/userguide/demandsandrecovery/Manual_GST_FORM_DRC-03.htm) sets out the steps:

1. Log in and go to **Services > User Services > My Applications**.
2. Choose **Intimation of Voluntary Payment - DRC - 03** as the application type and click **NEW APPLICATION**.
3. Pick the **Cause of Payment**. The list includes **Before issuance of SCN/Statement (Voluntary)**, **Annual return**, **Mismatch between FORM GSTR-1 and FORM GSTR-3B**, **Others** and more. Her CA chooses the one that fits.
4. Select the section. From April 2025, 74A(8) and 74A(9) appear for periods from April 1, 2024.
5. Enter the financial year, tax period and the tax and interest under each head, then click **PROCEED TO PAY**.
6. Pay from the ledgers shown. The manual says interest and penalty can be paid only from the cash ledger. If the cash balance is short, create a challan from the same screen.
7. Add reasons and any documents, verify, and file with DSC or EVC. An ARN is generated.

A draft can be saved for up to 15 days, after which it’s deleted. Under [Rule 142(2) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter18/rule142_v1.00.html), filing DRC-03 is how she informs the officer, and an acknowledgment in FORM GST DRC-04 is made available on the portal.

For how the cash and credit ledgers differ, see [GST cash, credit and liability ledgers](/blog/gst-electronic-cash-credit-ledger).

## What is DRC-03A?

A fix for a later mismatch. If a demand is raised for an amount she has already paid through DRC-03, the payment may not sit against that demand in her liability register. [Rule 142(2B)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter18/rule142_v1.00.html) lets her file FORM GST DRC-03A to link the two, as if the payment was made toward the demand on the DRC-03 date. It can’t be used once a DRC-05 order has concluded the proceedings for that payment.

## How Ananya handles it on Shopify

First the root cause. Shopify’s [shipping tax guide](https://help.shopify.com/en/manual/taxes/shipping-tax) puts the switch under **Settings > Taxes and duties**, where **Charge tax on shipping rates** sits in **Global settings**. Shopify says the setting affects countries and regions where tax isn’t calculated automatically, and India isn’t among those it lists as taxing shipping regardless, so the box matters. Shopify calculates tax at checkout, but it [doesn’t create a GST-compliant bill or file returns](https://help.shopify.com/en/manual/taxes/india-gst).

On the invoice side, [GST Pro](https://apps.shopify.com/gst-invoice-pro) has its own **Shipping GST** setting under **Settings → Taxes**. **Automatic Shipping GST** applies the highest GST rate among the products in the order to shipping; **Manual Shipping GST** uses one rate she enters. She checked it, then placed a test order with shipping to confirm both checkout and invoice showed tax on the fee.

To help her CA size the gap, she ran GST Pro’s **GSTR 1 Full Report and Summary** for the three months from **Reports & Filing** (**Reports** on older versions), and a **Custom Report** (an order report with the fields he asked for) over the same dates. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports). GST Pro doesn’t file returns or make the DRC-03 payment; her CA does that on the portal.

If you find a past error after the November cut-off, fix the setting first, then let your CA work out tax and interest before the department does.

## Good to know

- **Annual return:** her CA will also reflect the payment in GSTR-9 for FY 2025-26. How it’s reported there is his call; see [GSTR-9 for Shopify sellers](/blog/gstr-9-annual-return-shopify).
- **After a notice:** under Section 74A(8)(ii), paying tax and interest within 60 days of a show cause notice means no penalty and the proceedings close. DRC-03 is used there too. See [replying to a GST notice](/blog/gst-notice-reply-online-sellers).
- **Small amounts:** Section 74A(1) says no notice is issued where the tax involved in a financial year is under ₹1,000. Interest is still owed on late tax.
- **Time limit for officers:** under Section 74A(2), a notice can be issued within 42 months of the annual return’s due date for that year.
- **Interest and late fees in general:** see [GST late fees and interest](/blog/gst-filing-charges-late-fees).

## FAQ

### What is DRC-03 used for?

It’s the form for telling the officer about a payment you’ve made, whether voluntary, after a notice, or on audit or annual-return findings. Rule 142(2) of the CGST Rules provides for it.

### Is there a penalty if I pay before a notice?

For non-fraud cases under Section 73(5) or 74A(8)(i), no notice is issued for the tax paid or any penalty. Section 74A(11) can still apply where self-assessed or collected tax wasn’t paid within 30 days, so check with your CA.

### Can I pay DRC-03 from my credit ledger?

The portal’s payment screen shows both ledgers, but interest and penalty can be paid only from the cash ledger. Ask your CA before using credit for the tax.

### Do I get an acknowledgment?

Yes. Rule 142(2) says an acknowledgment in FORM GST DRC-04 is made available on the portal, and an ARN is generated when you file.

### What if I find the error before November 30?

You can usually correct it in a later GSTR-1 and GSTR-3B with interest, under Sections 37(3) and 39(9), instead of using DRC-03.

**Related:** [Got a GST Notice? What Online Sellers Should Do](/blog/gst-notice-reply-online-sellers) · [GST on Shipping Charges for Shopify Stores in India](/blog/gst-on-shipping-charges-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
