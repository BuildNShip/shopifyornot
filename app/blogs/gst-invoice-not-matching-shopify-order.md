---
title: "GST Invoice Total Not Matching the Shopify Order?"
description: "GST invoice not matching the Shopify order? See how tax-inclusive prices, discounts, shipping GST, extra charges and paise rounding change the numbers, and fix each."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "Discounts", "Troubleshooting"]
keywords: ["gst invoice total mismatch shopify", "tax inclusive vs exclusive shopify india", "discount before gst invoice", "shipping gst on invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-not-matching-shopify-order.webp"
    alt: "Poster-style cover: “Invoice and order don’t match” beside a Shopify order and GST invoice with different totals, and checks for tax-inclusive prices, discounts and shipping tax"
---

You open a Shopify order and its GST invoice side by side, and the numbers don’t line up. The tax is different, the taxable value is lower than the product price, or the invoice total isn’t what the order shows. Most of these come from how the invoice works the tax out of what the customer paid. This guide covers the common causes and ends with a routine to check one order end to end.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026, and [Shopify’s help page on tax-inclusive prices](https://help.shopify.com/en/manual/taxes/include-exclude-taxes).**

## Start here: what GST Pro does with the order total

[GST Pro](https://apps.shopify.com/gst-invoice-pro) treats the amount the customer paid as the final value and splits it into taxable value and GST, per its [docs on the 18% rate](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9). The rate comes from the product’s HSN and GST setting in GST Pro, not from Shopify’s checkout tax.

So there are two kinds of mismatch:

- **Same total, different tax.** The split differs from Shopify’s tax line.
- **Different total.** Something on the order is treated differently on the invoice, such as a refund or an export.

Work out which one you have before changing anything.

## Is “include tax in prices” on or off in Shopify?

Shopify has a setting called **Include sales tax in product price and shipping rate**, under **Settings > Taxes and duties**. With it on, Shopify charges the listed price and works the tax out of it. Its formula is:

Tax = (Tax rate × Price) / (1 + Tax rate)

With it off, Shopify adds tax on top of the listed price.

Example: a product listed at ₹1,000, taxed at 18%.

| Shopify setting | Customer pays | Taxable value on invoice | GST on invoice |
| --- | --- | --- | --- |
| Prices exclude tax | ₹1,180 | ₹1,000 | ₹180 |
| Prices include tax | ₹1,000 | ₹847.46 | ₹152.54 |

Both invoices are right. In the second, the taxable value is lower than the ₹1,000 price because ₹1,000 already includes GST. The invoice didn’t reduce the price; it took the tax out.

**Fix:** decide which way you price, and set Shopify to match. If you list prices with GST included, the inclusive setting is the right one.

## Same total, but the GST amount is different

Usually the rate GST Pro used isn’t the rate Shopify charged.

Example: Shopify charges 5% on top of ₹1,000, so the customer pays ₹1,050. In GST Pro, the product has no rate, so it falls back to 18%. The invoice shows ₹889.83 taxable value and ₹160.17 GST. The total is still ₹1,050; the split is wrong.

**Fix:** set the product’s rate in GST Pro. Our guide to a [wrong GST rate on the invoice](/blog/gst-invoice-wrong-gst-rate) goes through every cause.

## Discounts: should GST come after the discount?

Yes. GST Pro calculates GST on the price after discounts, not on the list price. Under [Section 15(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html), a discount given before or at the time of supply and recorded on the invoice isn’t part of the value of supply.

Example: a ₹1,180 product, GST included at 18%, with 10% off. The customer pays ₹1,062. The invoice shows ₹900 taxable value and ₹162 GST, not ₹1,000 and ₹180.

**Order-wide discount not showing?** A code that applies to the whole order is only spread across the lines when **Settings** → **Taxes** → **Split order discounts to individual line items** is on. If your invoices or GSTR-1 show values before the discount, see [order discount missing on your GST invoice](/blog/gst-pro-order-discount-not-applied).

If the GST on a discounted order looks low, that’s usually why. For order-level discounts, buy-one-get-one offers and free gifts, see [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify).

For clothing and footwear on conditional slabs, the discount can also change the rate. GST Pro compares the slab threshold with the selling price of one unit after discounts. See [clothing and footwear GST slabs](/blog/gst-pro-clothing-footwear-gst-slabs).

## Shipping GST on the invoice

Shipping has its own setting in GST Pro, under **Settings → Taxes**, per the docs on [shipping GST](https://docs.gstproindia.com/docs/how-to-add-shipping-gst-in-gst-pro-app-fd2199c9-ecd1-44b0-9612-2a89e7cc36b8):

- **Automatic Shipping GST** uses the highest GST rate among the products in the order. An order with items at 12% and 5% gets 12% on shipping.
- **Manual Shipping GST** applies the fixed rate you enter.

Example: ₹100 shipping, GST included at 18%, splits into ₹84.75 and ₹15.25.

If Shopify charged a different rate on shipping, or none, the shipping line’s split won’t match Shopify’s. The rule behind the highest-rate approach is in [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## COD fees, gift wrap and tips

Extra charges at checkout show up as their own lines, and they change the taxable value. GST Pro’s docs don’t describe a separate setting for COD fees, handling charges or tips. Place a test order with each one and check the invoice line. For how GST applies, see [GST on COD fees, gift wrap and other charges](/blog/gst-on-extra-charges-shopify) and [GST on tips and donations](/blog/gst-on-tips-donations-checkout).

If the customer is charged more than the price at checkout, for example a ₹100 partial COD advance that becomes ₹105, the cause is in the checkout, not the invoice. See [Partial COD Adding GST to the Advance? Why and How to Fix](/blog/partial-cod-gst-added-to-advance).

## The total itself is different

- **Refunded or cancelled orders.** The invoice keeps the original sale; the reversal is on a credit note. Cancelling without a refund creates no credit note until the payment is refunded or voided, per the docs on [credit notes and cancelled orders](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443). See [credit notes and refunds in GST Pro](/blog/gst-pro-credit-notes-refunds).
- **Voided orders.** On the earlier version of GST Pro, **Include voided order amounts** in **Settings → Taxes** sets whether voided orders show the original amounts or zero.
- **Export orders.** With **International / Export orders should have zero GST** on, orders shipped outside India get 0% GST, and GST isn’t included in the invoice totals.

## A paisa or two off: rounding

When tax is worked out line by line and each line is rounded to the paisa, the lines can add up to a paisa less or more than tax worked out on the whole amount.

Example: three items at ₹99 each, GST included at 18%. Each line’s tax is ₹15.10, so the lines add to ₹45.30. Tax on the ₹297 together is ₹45.31.

A ₹0.01 difference between the invoice and another report is usually this. A difference of rupees isn’t, so go back to the causes above.

For the rule itself, see [GST invoice round off](/blog/gst-invoice-round-off).

## Check one order end to end

Pick one order that doesn’t match and go through it in this order:

1. **Total.** Does the invoice total equal what the customer paid? If not, check refunds, voids and exports above.
2. **Shopify’s tax setting.** Are prices tax-inclusive or not? Work out what the taxable value should be with the formula above.
3. **Each product line.** Is the rate on the invoice the rate you set for that product in GST Pro? Is there a discount on the line?
4. **Shipping.** Which shipping GST option is on, and what’s the highest product rate in the order?
5. **Extra lines.** Any COD fee, gift wrap or tip?
6. **Paise.** Is what’s left a paisa or two?

Fix the setting you find, then open the invoice again. GST Pro builds invoices fresh each time you print, download or send them, so the change shows on that order too. A PDF you already sent won’t change; send it again.

## FAQ

### Why is the taxable value on my invoice less than the product price?

Your Shopify prices include tax, so the invoice works GST out of the price. A ₹1,000 product at 18% shows ₹847.46 taxable value and ₹152.54 GST.

### Should the discount come before GST on the invoice?

Yes. GST Pro calculates GST on the price after discounts, and a discount recorded on the invoice at the time of sale isn’t part of the taxable value.

### Why is shipping tax showing at a different rate?

With **Automatic Shipping GST**, shipping takes the highest product rate in the order. With **Manual Shipping GST**, it takes the rate you entered.

### My invoice total is different from the Shopify order. Why?

Check whether the order was refunded, voided or shipped abroad. Refunds go on a credit note, voided orders can show zero, and export orders can carry zero GST.

### The invoice is off by ₹0.01. Is that a problem?

Usually it’s rounding: tax rounded on each line can differ by a paisa from tax worked out on the whole order.
