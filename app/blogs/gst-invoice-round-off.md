---
title: "GST Invoice Round Off: Rupees, Paise and One-Paisa Gaps"
description: "GST invoice round off explained: what section 170 covers, why CGST and SGST can differ by a paisa, and how to round a total without changing the tax on it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GST Invoice", "Rounding", "Tally", "Shopify India"]
keywords: ["gst invoice round off", "section 170 cgst act", "cgst sgst one paisa difference", "round off in gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-round-off.webp"
    alt: "Poster reading “Round off the paise” beside a checklist: 50 paise + – round up; under 50 – round down; CGST + SGST – equal halves; total – check it"
---

For a GST invoice round off, keep the taxable value and tax to two decimals and round only the final amount, on its own line. A gap of a paisa or two between CGST and SGST, or between the lines and the total, usually comes from rounding and not from a wrong rate.

This guide covers what the law says, where the paise come from, and how to get whole-rupee totals on a Shopify store.

**Rules checked against [section 170 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section170_v1.00.html), the [GST portal’s GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru store selling kurtas, T-shirts and bed linen. A boutique in Kochi paid ₹12,962 against a bed linen invoice for ₹12,962.25, and her bookkeeper couldn’t close it over 25 paise. The same week, a ₹999 kurta order had a tax breakup that came to ₹999.01 when he added it by hand. Should she round every invoice to the rupee?

## What section 170 covers

[Section 170](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section170_v1.00.html) says the tax, interest, penalty, fine or other sum **payable**, and any refund **due**, under the Act is rounded to the nearest rupee:

- 50 paise or more goes up to the next rupee;
- less than 50 paise is ignored.

It’s written about sums payable and refunds due under the Act. It doesn’t set out how to round each line of an invoice. And [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), which lists what an invoice must show, has no round-off field.

For returns, the portal wants paise. Its [GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) says invoice value, taxable value and tax amounts are declared up to two decimal digits. If you round the tax on each invoice to a rupee, your invoices and your GSTR-1 have to agree on that, for every order. Two decimals throughout is simpler. If your CA wants rounded tax on invoices, get that in writing and apply it everywhere.

## Why CGST and SGST are a paisa out

CGST and SGST are each half of the rate, and half of an odd number of paise can’t be split evenly.

Take a ₹999 kurta with GST included, at an illustrative 5%:

| | Exact | Rounded |
| --- | --- | --- |
| Taxable value | 951.4286 | ₹951.43 |
| Tax at 5% | 47.5714 | ₹47.57 |
| CGST at 2.5% | 23.7857 | ₹23.79 |
| SGST at 2.5% | 23.7857 | ₹23.79 |

The two halves come to ₹47.58, one paisa more than the tax. Software deals with it in one of two ways:

- **Both halves rounded the same.** ₹23.79 + ₹23.79, and the parts add up to ₹999.01.
- **The tax rounded first, then split.** ₹23.79 + ₹23.78, and the parts add up to ₹999.

So a 0.01 difference between CGST and SGST is arithmetic. If they differ by more than that, look at the rate or the place of supply. An IGST invoice for the same kurta has one tax amount, ₹47.57, and nothing to split.

## Rounding per line or per invoice

The second source of stray paise is when the rounding happens. Three T-shirt lines at ₹799 each, GST included at 5%:

- **Per line:** each line’s tax is ₹38.05, so three lines make ₹114.15.
- **On the total:** tax on ₹2,397 is ₹114.14.

Neither is a mistake. They’re two orders of doing the same sum. The trouble starts when one system uses the first and another uses the second, such as Shopify and your accounting software. A paisa per order grows into a few rupees over a month, and a small difference in the monthly total is normal.

A difference of whole rupees on one order isn’t rounding. Work through [why a GST invoice doesn’t match the Shopify order](/blog/gst-invoice-not-matching-shopify-order) instead.

## How to do a GST invoice round off

If you want a whole-rupee payable amount, use this order:

1. Work out the taxable value and tax to two decimals.
2. Add them to get the exact total.
3. Add a separate line called **Round off**, positive or negative.
4. Show the rounded figure as the amount payable.

| | Rounds down | Rounds up |
| --- | --- | --- |
| Taxable value | ₹12,345.00 | ₹12,352.00 |
| IGST at 5% | ₹617.25 | ₹617.60 |
| Exact total | ₹12,962.25 | ₹12,969.60 |
| Round off | −₹0.25 | +₹0.40 |
| **Payable** | **₹12,962.00** | **₹12,970.00** |

The taxable value and tax don’t move, so GSTR-1 stays right.

### In Tally

[TallyPrime’s help](https://help.tallysolutions.com/round-off-invoice-and-ledger-values/) describes a round-off ledger for this:

1. Create a ledger under **Indirect Expenses**.
2. Set **Type of Ledger** to **Invoice Rounding**.
3. Choose **Normal Rounding** and a **Rounding limit** of 1.
4. Add that ledger in the sales voucher. The difference posts to it.

This is also where a 25-paise short payment can go, if your CA agrees.

### On an e-invoice

The e-invoice format has its own [round-off field](https://einv-apisandbox.nic.in/version1.03/generate-irn.html), which can be anything from −99.99 to +99.99. The same page describes a tolerance: a total passes if it’s within roughly a rupee of the portal’s own sum. For a calculated ₹10,241.61, anything from ₹10,240 to ₹10,243 is accepted. So a paisa won’t get a B2B invoice rejected.

## Get whole-rupee totals on Shopify

The easiest fix is before the invoice. Your customer pays what Shopify’s checkout charges, so set prices that come out whole.

- **Price with GST included.** A ₹999 kurta is charged at ₹999. In **Settings → Taxes and duties**, Shopify can [include tax in your prices](https://help.shopify.com/en/manual/taxes/include-exclude-taxes) and work the tax out of them. Add tax on top of ₹999 instead and 5% makes it ₹1,048.95.
- **Prefer fixed-amount discounts.** 15% off ₹799 is ₹679.15. ₹120 off is ₹679.
- **Quote wholesale orders in whole rupees**, tax included, when you can.

## What GST Pro does with paise

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build. We’re a Shopify agency and use it across the Indian stores we run.

Its [currency format setting](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0), under **Settings → Invoice number & formatting**, controls the symbol and how it’s written, and the examples show two decimals (₹ 1,180.00). The docs don’t describe a setting that adds a round-off line.

If you edit the template’s code, the [Liquid reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb) has a `money_format` filter that sets the number of decimals. Use it with care. It changes how a number looks, not the number. A template that hides paise can print ₹951 + ₹48 = ₹999 on one order, then lines that don’t add up on the next. We’d keep two decimals on the tax lines.

## How Ananya handles it now

She kept the paise on her invoices. The ₹999.01 was both halves of the tax being rounded up, so there was nothing to correct.

For the Kochi boutique, her bookkeeper set up the rounding ledger in Tally, posted the 25 paise there with the CA’s approval, and closed the bill. She now quotes wholesale orders at whole-rupee, tax-inclusive prices, and runs sales as rupees off. When the month’s totals differ by a rupee or two, he notes it as rounding. Anything bigger, he checks order by order.

If you print the total in words, [check that it still matches](/blog/amount-in-words-gst-invoice).

## FAQ

### Is rounding off compulsory on a GST invoice?

Rule 46 doesn’t list it. Section 170 rounds tax payable and refunds due under the Act to the nearest rupee.

### Why is my CGST different from SGST by 0.01?

The total tax has an odd number of paise, so one half gets the extra paisa. The rates are still equal.

### Should I round off GST or the invoice total?

Round the total, on a separate line. Leave the taxable value and tax at two decimals so they match GSTR-1.

### Do I enter paise in GSTR-1?

Yes. The portal takes invoice value, taxable value and tax up to two decimal places.

### Can I round ₹12,962.50 up?

Section 170 sends 50 paise or more up to the next rupee, and Tally’s Normal Rounding works the same way, so it becomes ₹12,963.

**Related:** [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order) · [Tally Not Matching Shopify Sales? Check These First](/blog/tally-not-matching-shopify-sales) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format)
