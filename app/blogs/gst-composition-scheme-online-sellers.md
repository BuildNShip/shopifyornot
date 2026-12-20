---
title: "GST Composition Scheme for Online Sellers"
description: "GST composition scheme for online sellers: the ₹1.5 crore limit, the 1% rate, the inter-State ban, e-commerce rules, bills of supply, CMP-08 and GSTR-4."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Composition Scheme", "GST Pro"]
keywords: ["composition scheme gst", "composition scheme limit", "cmp-08", "composition scheme for e-commerce"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-composition-scheme-online-sellers.webp"
    alt: "Poster-style cover: “Flat rate, local only” in amber beside a list: other States not allowed, no input credit."
---

A friend starting a candle brand asked Ananya a simple question: should she take the GST composition scheme and pay a flat 1% instead of the full rate? Ananya had asked her CA the same thing when she registered Saanjh Cotton Co. The short answer she got: for a Shopify store that ships across India, usually not.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her friend is launching a small candle brand from Bengaluru, with a Shopify store and plans to sell on a marketplace too. She had heard that small businesses can pay 1% GST and skip the monthly returns.

Ananya remembered what her CA had walked her through. The 1% is real, but it comes with conditions, and one of them rules out most online stores. Here is what she told her friend.

## What is the composition scheme?

[Section 10 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section10_v1.00.html) lets a small registered business pay tax at a low flat rate on its turnover, instead of charging GST on each sale.

**The turnover limit.** [Notification 14/2019–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-14-central-tax-english-2019.pdf) sets it at aggregate turnover of **₹1.5 crore** in the preceding financial year. It’s ₹75 lakh for businesses registered in the States the notification lists: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura and Uttarakhand. The same notification bars manufacturers of ice cream, pan masala and tobacco products.

**The rates.** [Rule 7 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter2/rule7_v1.00.html) sets the central tax share, and State tax is charged on top at the same rate:

| Category | CGST (Rule 7) | Total with SGST |
| --- | --- | --- |
| Manufacturers | 0.5% of turnover in the State | 1% |
| Traders and other eligible suppliers of goods | 0.5% of turnover of taxable supplies in the State | 1% |
| Restaurants (supplies under paragraph 6(b) of Schedule II) | 2.5% | 5% |
| Service providers under Section 10(2A) | 3% | 6% |

The service providers’ route in Section 10(2A) has a lower limit, ₹50 lakh in the preceding year, and its own conditions. A candle brand sells goods, so the 1% row is the one that matters.

## Can an online store use it?

This is where most Shopify stores drop out. Section 10(2) lists who can opt in, and two clauses matter for D2C.

### No inter-State sales of goods

Section 10(2)(c) bars anyone making **inter-State outward supplies** of goods or services. If you ship even some orders from Karnataka to Kerala or Maharashtra, you’re making inter-State supplies (see [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained)), and you can’t use the scheme.

That’s why Ananya never could. Most of her orders leave Karnataka, and her wholesale buyers are in Kochi and Pune. The bar is on outward supplies only. Buying wax or jars from a supplier in another State doesn’t affect eligibility.

### Marketplaces: allowed for goods since October 2023, within the State

Section 10(2)(d) used to bar anyone supplying goods or services through an e-commerce operator that collects tax at source (TCS) under Section 52. Section 137 of the [Finance Act, 2023](https://www.gstcouncil.gov.in/sites/default/files/2024-04/finance_act_of_2023.pdf) deleted the words “goods or” from that clause, from October 1, 2023. Now the bar covers only **services** supplied through such an operator.

[Notification 36/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/gst-ct-36-2023.pdf) sets the matching procedure for marketplaces, from the same date. The e-commerce operator must not allow inter-State supplies of goods by a composition seller, must collect TCS on that seller’s supplies, and must report them in GSTR-8.

So her friend could sell candles on a marketplace while on composition, but only to buyers in Karnataka. See [TCS and TDS under GST](/blog/tcs-tds-under-gst-sellers) for how marketplace TCS works.

Her own Shopify store, where customers pay her directly, isn’t a marketplace collecting TCS. The inter-State bar in Section 10(2)(c) still applies to it, though. A local-only Shopify store, delivering only within Karnataka, could qualify. One that ships nationwide can’t.

## What changes on a composition seller’s bills?

Three rules change how she sells:

- **No tax collected.** [Section 10(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section10_v1.00.html) says a composition seller can’t collect tax from buyers and can’t claim input tax credit. The 1% comes out of her own margin.
- **A bill of supply, not a tax invoice.** [Section 31(3)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires one. [Rule 5(1)(f)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter2/rule5_v1.00.html) requires the words “composition taxable person, not eligible to collect tax on supplies” at the top.
- **A signboard.** Rule 5(1)(g) requires “composition taxable person” on a notice or signboard at each place of business.

No input tax credit has a knock-on effect for B2B. A business buying from a composition seller gets no tax invoice and can’t claim credit. That matters little for candles sold to consumers, but a lot for a seller like Ananya, whose boutiques want their credit.

Example: her friend sells ₹10 lakh of candles within Karnataka in a quarter. She pays 0.5% CGST (₹5,000) and 0.5% SGST (₹5,000), so ₹10,000, with her CMP-08. She can’t recover the GST she paid on wax, jars or packaging.

Under the regular scheme, she would charge GST at the candle’s rate on each sale, claim credit on those purchases, and pay the difference. Which works out cheaper depends on her margins and her rate, so that comparison is one for her CA. Look up the rate with the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

## Which returns does a composition seller file?

[Rule 62](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule62_v1.00.html) replaces monthly GSTR-1 and GSTR-3B with:

| Return | What it is | Due |
| --- | --- | --- |
| **CMP-08** | Quarterly statement and payment of self-assessed tax | 18th of the month after the quarter |
| **GSTR-4** | Annual return | June 30 after the financial year, from FY 2024-25 onwards |

Tax is paid from the electronic cash ledger. See [what is a GST return?](/blog/what-is-gst-return) for how these compare with a regular seller’s returns.

## How do you opt in or out?

- **New registration:** choose the option in Part B of the registration application, which counts as the intimation under [Rule 3(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter2/rule3_v1.00.html). See [GST registration for online sellers](/blog/gst-registration-online-sellers).
- **Already registered:** file **CMP-02** before the financial year starts (Rule 3(3)). Under [Section 18(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section18_v1.00.html), credit already taken on stock and capital goods has to be paid back, reported in **ITC-03** within 60 days of the year starting.
- **Every registration on the PAN:** the option applies to all of them, or none (proviso to Section 10(2)).
- **Opting out:** the option lapses the day turnover crosses the limit (Section 10(3)). Under [Rule 6](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter2/rule6_v1.00.html), you start issuing tax invoices from the day you stop meeting a condition and file **CMP-04** within seven days.

For her friend, that last point matters most. The first order from a customer in Chennai would end eligibility.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout from your tax settings. Its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says the default rates are a starting point you’re expected to update, and that Shopify doesn’t create GST-compliant bills or file returns. A composition seller can’t collect tax from buyers, so her friend would need settings that don’t add GST at checkout. She should confirm that setup with her CA before launch.

Ananya is on the regular scheme. She uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for a GST tax invoice on every order, with CGST+SGST or IGST split by place of supply. Her Kochi and Pune boutiques get invoices with their GSTIN, so they can claim credit. GST Pro is built for regular-scheme tax invoices. It has no ready-made composition bill of supply, so her friend would have to adapt an invoice template and get her CA’s approval. Our guide to a [bill of supply on Shopify](/blog/bill-of-supply-shopify) shows how.

If the friend starts shipping out of State, she’ll move to the regular scheme anyway. Then the setup is the same as Ananya’s: [HSN codes and rates per product](/blog/gst-pro-hsn-codes-gst-rates), invoices on every order, and [GSTR-1 reports](/blog/gst-pro-gstr1-reports) for her CA.

The rule of thumb Ananya passed on: if your Shopify store ships across State lines, composition is off the table. If it truly sells only within your State, it may work, and your CA can run the numbers.

## Good to know

- **Reverse charge still applies.** Rule 5(1)(d) requires composition sellers to pay tax on inward supplies under reverse charge. See [reverse charge under GST](/blog/reverse-charge-gst-shopify-sellers).
- **No GSTR-9.** Rule 80 points composition sellers to a separate annual return; GSTR-4 is the one they file. See [the GSTR-9 annual return](/blog/gstr-9-annual-return-shopify) for regular sellers.
- **Exports count as inter-State.** A supply to a place outside India is treated as inter-State under the IGST Act, so shipping abroad also rules out composition.
- **Wrongly opting in is costly.** Section 10(5) allows a penalty plus the tax due if an ineligible seller pays under the scheme.
- **Invoice basics:** see [what a GST invoice must show](/blog/gst-invoice-format) for the regular-scheme format.

## FAQ

### What is the composition scheme limit?

Aggregate turnover of ₹1.5 crore in the preceding financial year, or ₹75 lakh in the eight States listed in Notification 14/2019–Central Tax.

### Can an online seller shipping across India use the composition scheme?

No. Section 10(2)(c) bars anyone making inter-State outward supplies of goods.

### Can a composition seller sell on a marketplace?

Goods, yes, since October 1, 2023, but only within their own State. The marketplace collects TCS and must not allow inter-State sales.

### When is CMP-08 due?

By the 18th of the month after each quarter, under Rule 62.

### Can a composition seller charge GST on the invoice?

No. They issue a bill of supply marked “composition taxable person, not eligible to collect tax on supplies” and can’t claim input tax credit.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Registration for Online Sellers: Documents and Fees](/blog/gst-registration-online-sellers) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers).
