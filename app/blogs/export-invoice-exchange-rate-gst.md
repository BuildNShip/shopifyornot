---
title: "Export Invoice in Dollars: Which Exchange Rate for GST?"
description: "Export invoice exchange rate for GST: Rule 34 uses the CBIC customs-notified rate for the invoice date, not Shopify’s or your bank’s rate. See a worked example."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Exports", "Exchange Rate", "Shopify India", "GST Invoice"]
keywords: ["export invoice exchange rate gst", "rule 34 cgst rules exchange rate", "customs exchange rate for gst", "usd invoice gst value"]
readingTime: "7 min read"
cover:
    url: "/blog/export-invoice-exchange-rate-gst.webp"
    alt: "Poster reading “Dollar invoice, which rate?” beside a checklist: $120 order – 3 rates; customs rate – GST value; Shopify rate – reports only; bank rate – your books"
---

For goods, GST works out the rupee value of a dollar invoice using the exchange rate CBIC notifies for customs, for the date of the time of supply. That’s [Rule 34 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule34_v1.00.html), and it isn’t Shopify’s conversion rate or the rate your bank gives you when the money arrives.

So one dollar order can have three different rupee figures, and only one is the GST value.

**Rules checked against the CGST Act and Rules on CBIC’s tax information portal, and Shopify’s help on currency conversion, on December 22, 2026.**

## One $120 order, three rupee figures

*Meera is a fictional composite, not a real client: we made her up to show a question many Indian stores selling abroad run into.*

Meera packs whole spices and masala blends in Kochi and sells them on Shopify to shoppers in the US, with prices shown in dollars. She exports under an LUT, so her export invoices carry no IGST. Then her CA asked which rate she had used for the rupee value of a $120 order. She had three to choose from:

- the rupee amount Shopify showed in her admin;
- the amount that reached her bank a few days later;
- a rate a friend told her to take from RBI.

None of the three is what the rule names.

## What Rule 34 says about the exchange rate

Rule 34 has two parts:

| Supply | Rate to use | For which date |
| --- | --- | --- |
| **Goods** (Rule 34(1)) | The rate notified by the Board (CBIC) under section 14 of the Customs Act, 1962 | The date of time of supply under section 12 of the CGST Act |
| **Services** (Rule 34(2)) | The rate worked out under generally accepted accounting principles | The date of time of supply under section 13 |

Meera sells goods, so the first row applies.

The RBI rate your friend mentioned is old advice. Until July 27, 2017, Rule 34 used the RBI reference rate. [Notification No. 17/2017-Central Tax](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule34_v1.00.html) replaced that text with the customs-notified rate for goods.

### Where to find the customs rate

CBIC’s home page links to an **Exchange Rate** service on ICEGATE, the customs portal: [View Exchange Rate](https://foservices.icegate.gov.in/#/services/viewExchangeRate). You enter the currency code and the date, and it shows the notified rate. The page asks you to fill in a captcha, so you can’t pull the rate into a spreadsheet automatically.

Save a copy of the rate for each date you use. If the page shows more than one rate, ask your CA which applies to exports.

## Which date: the invoice date, usually

Rule 34 points to the time of supply under [Section 12 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html). For goods, that’s the earlier of:

1. the date the invoice is issued, or the last date by which it should have been issued; or
2. the date the payment is received, which Explanation 2 defines as the date it’s entered in your books or credited to your bank account, whichever is earlier.

On a Shopify order, the invoice usually goes out the day the order is placed, before the payout reaches your bank. So in most cases, the rate is the notified rate for the invoice date. If you invoice days after the order, check with your CA whether the payment date comes first.

## The worked numbers

Here’s Meera’s $120 order with the three rates side by side. These rates are made up for the arithmetic. They aren’t real rates for any date.

| Where the rupee figure comes from | Made-up rate | Rupee value of $120 | Which job it does |
| --- | --- | --- | --- |
| Customs-notified rate for the invoice date | ₹88.00 | ₹10,560.00 | **GST value** under Rule 34 |
| Shopify’s conversion at checkout | ₹88.70 | ₹10,644.00 | Your Shopify sales reports |
| Rate on the day the bank credits the money | ₹87.40 | ₹10,488.00 | What you actually received |

For GST, the taxable value of this export is ₹10,560.00, with IGST of ₹0 under her LUT. Her GSTR-1 and any refund claim work in rupees, so this figure matters even when no tax is charged.

Shopify’s number is ₹84 higher, and the bank’s is ₹72 lower. Neither difference changes the GST value.

### Why Shopify’s figure is different

Shopify’s help on [currency conversion](https://help.shopify.com/en/manual/international/pricing/exchange-rates) says prices change “automatically with market exchange rates”. It also says the rate used “is always the rate at the time of the transaction”, and that the converted values in your admin are estimates until payment is captured. That’s a market rate chosen by Shopify, not the CBIC rate. Don’t copy the rupee total from your Shopify order onto the GST invoice without checking it.

## When the money arrives at a different rate

The bank credits Meera ₹10,488, not ₹10,560. Rule 34 fixes the rate by the date of the time of supply. It doesn’t say anything about changing the value later because the bank’s rate moved. The difference of ₹72 belongs in her books, not in a revised invoice.

How to record it is a question for your CA. What the GST rules do care about is that the money arrives at all: under an LUT, export proceeds have to be realized within the time FEMA allows. See [LUT and export invoices](/blog/export-invoice-lut-shopify) for what happens if they aren’t.

## What to show on a dollar invoice

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what a tax invoice must contain, including the total value and the taxable value. It doesn’t say what currency the invoice has to be in. Your returns and refund claims need rupee values, so a common approach is to show both.

A line like this, below the totals, does the job:

> Invoice value: USD 120.00. Value in INR: ₹10,560.00 at ₹88.00 per USD, the CBIC-notified rate for [invoice date] (Rule 34, CGST Rules).

Keep the export endorsement, the recipient’s address and the destination country as well. Our [export invoice format guide](/blog/export-invoice-format-iec-lut-ad-code) covers those.

If you use [GST Pro](https://apps.shopify.com/gst-invoice-pro), add the line through the template’s notes. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Its [currency format setting](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0) only changes how amounts are written; the docs say it doesn’t convert between currencies. Place one test export order and check which currency the invoice prints before you rely on it. The zero-GST setting for export orders is in [our setup guide](/blog/zero-gst-export-orders-shopify).

## Courier exports and the shipping bill

Most Shopify exports go by courier, and the shipping bill or courier declaration carries its own rupee value. Ask your courier which value they declare, and your CA whether it should match the invoice. The shipping bill number and date also go into Table 6A of GSTR-1.

## Checklist for each export invoice

1. Note the invoice date. That’s usually the time of supply.
2. Look up the CBIC-notified rate for that date and currency on ICEGATE, and save a copy.
3. Work out the rupee taxable value: foreign currency amount × notified rate.
4. Print both values and the rate on the invoice.
5. Use the same rupee value in GSTR-1 Table 6A.
6. Record the bank credit at the rate actually received, and let your CA book the difference.

## FAQ

### Can I use the RBI reference rate for GST on exports?

Not for goods under the current rule. Rule 34(1) has used the CBIC customs-notified rate since July 27, 2017. Before that date, it used the RBI reference rate.

### I sell a service, not goods. Which rate applies?

Rule 34(2): the rate under generally accepted accounting principles, for the date of the time of supply under Section 13.

### What should I ask my CA?

Ask which column of the notified rates to use for exports, how they want the rupee value shown on your invoices, and how to book the difference between the GST value and the bank credit. Also ask them to check one month’s Table 6A against your invoices.

**Related:** [Shipping Abroad From Shopify: LUT and Export Invoices](/blog/export-invoice-lut-shopify) · [Export Invoice Format: IEC, LUT and AD Code on Shopify](/blog/export-invoice-format-iec-lut-ad-code) · [Zero GST on Shopify Export Orders: A Setup Guide](/blog/zero-gst-export-orders-shopify) · [Commercial Invoice for Shopify International Orders](/blog/shopify-commercial-invoice-customs)
