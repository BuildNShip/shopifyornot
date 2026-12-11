---
title: "GST on Loyalty Points and Store Credit"
description: "GST on loyalty points and store credit for Shopify sellers: why points aren’t taxed when earned, how redemption cuts taxable value, and credit notes on returns."
date: "2026-12-09"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Loyalty Points", "GST Pro"]
keywords: ["gst on loyalty points", "gst on reward points redemption", "store credit gst", "gst on cashback"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-on-loyalty-points-store-credit.webp"
    alt: "Poster-style cover: “Points and store credit” beside rows showing no GST when points are earned, a discount when redeemed, and store credit treated like a voucher"
---

Ananya is launching a points programme and has started giving store credit instead of cash refunds on some returns, and she doesn’t know where GST fits. The question behind GST on loyalty points is timing: is tax due when a customer earns points, or when they spend them? Store credit raises a second question: what happens to the GST on the sale that came back?

**Rules checked against CBIC and GST portal sources on December 9, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. Her new programme gives 1 point for every ₹100 spent, and customers can redeem points as a discount on a later order. She has also started offering store credit, instead of a refund to the original payment method, when a customer returns a kurta that didn’t fit.

Her bookkeeper asked two things. Should GST be charged on the points when they’re issued? And when a customer returns a ₹1,000 kurta for store credit, does the GST on that kurta stay in her return?

## Is GST due when a customer earns points?

We didn’t find a CBIC circular or clarification that deals specifically with loyalty or reward points. So the answer has to be reasoned from the Act, and you should treat it as our reading, not an official ruling.

[Section 7 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section7_v1.00.html) defines a supply as a sale, transfer or similar transaction “for a consideration” in the course of business. When Ananya’s customer buys a kurta and gets 10 points, the customer pays for the kurta, not for the points. There’s no separate price for the points, so on a plain reading they aren’t a separate supply with their own consideration. The GST on that order is GST on the kurta, at its transaction value under [Section 15(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html).

That reading can change if a programme works differently, for example if customers pay a fee to join, or a partner business buys points from you to hand out. Those are facts for your CA.

## What happens when points are redeemed?

If the points are applied as a discount on the new order, and the discount shows on the invoice, [Section 15(3)(a)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) applies. It says the value of a supply doesn’t include a discount given before or at the time of the supply, if it’s duly recorded in the invoice. So GST is charged on the price after the points discount.

Example: a customer has collected 100 points, which Ananya’s programme values at ₹1 each. She orders a kurta priced at ₹1,000 (before GST) and redeems all 100 points. Assume 5% GST for illustration.

| Line | Amount |
| --- | --- |
| Kurta price | ₹1,000 |
| Points discount (shown on invoice) | −₹100 |
| Taxable value | ₹900 |
| GST at 5% (illustrative) | ₹45 |
| Customer pays | ₹945 |

The invoice has to show the discount for this to work. Our guide to [GST on discounts, free gifts and samples](/blog/gst-on-discounts-free-gifts-shopify) covers discounts given after the sale, which need a credit note instead.

## What about store credit given on a return?

Here two separate things happen, and they’re worth keeping apart.

**1. The return.** When goods come back, [Section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lets the seller issue a credit note “where the goods supplied are returned by the recipient”. The credit note reduces the original sale and its tax. Section 34(2) says it goes in the return for the month it’s issued, and no later than November 30 following the end of the financial year of the sale, or the annual return date if earlier. A proviso, substituted from October 1, 2025, says the seller’s liability isn’t reduced if the tax has been passed on to someone else in cases where the buyer isn’t registered. How that applies to a B2C return where the customer gets their money back as credit is a point to settle with your CA. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

**2. The store credit.** Once the return is recorded, the store credit is a balance the customer can spend later. GST law defines a “voucher” in [Section 2(118)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) as an instrument the supplier is obliged to accept as consideration for a future supply. [Circular 243/37/2024-GST](https://gstcouncil.gov.in/sites/default/files/2025-01/circular-no-243-2024.pdf) says transactions in vouchers aren’t themselves a supply; GST applies to the goods when the voucher is used. The circular doesn’t mention store credit, so applying it here is reasoning by analogy. It does fit the shape: no new goods move when credit is issued, and tax arises on the next sale.

When the customer spends store credit, it’s payment, not a discount. The new invoice is on the full price of what they buy.

Example: a customer in Mysuru returns a kurta bought for ₹1,000 plus ₹50 GST (5%, illustrative). Ananya issues a credit note for ₹1,000 and ₹50 GST, and gives ₹1,050 store credit. Next month the customer buys a bedsheet for ₹2,000 plus ₹100 GST, total ₹2,100. She pays ₹1,050 with store credit and ₹1,050 through Ananya’s payment gateway. The bedsheet invoice shows a taxable value of ₹2,000, not ₹950.

## Points as a discount or as a balance?

Loyalty programmes don’t all redeem the same way. If points turn into a discount on the order, Section 15(3)(a) lowers the taxable value. If they turn into a stored balance the customer pays with, it behaves more like the store credit above: full taxable value, with the balance as part payment. Which one you have depends on how your setup applies points at checkout, so look at an actual order before deciding how to report it.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant invoices or file returns.

Shopify’s help center on [store credit](https://help.shopify.com/en/manual/customers/store-credit) says you can issue store credit from a customer’s profile, or choose store credit as the refund method on full, partial, return and cancelled-order refunds. Customers apply it in the payments section of checkout, so Shopify treats it as a payment method. They need to sign in through customer accounts or use Shop Pay, because store credit isn’t available with legacy customer accounts. Expiry is optional and set each time you issue credit. Gift cards are covered in our post on [GST on gift cards and vouchers](/blog/gst-on-gift-cards-vouchers-shopify).

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for invoices. It creates a GST invoice for every Shopify order, with CGST + SGST or IGST by place of supply. GST Pro’s docs say GST is calculated on the price after discounts ([GST Pro docs](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9)), but not how discount lines appear on the invoice. So before launching points she placed a test order with a points redemption and checked that the invoice showed the discount and taxed the lower value. She did the same with a store credit payment, to confirm the taxable value stayed at full price.

For returns, GST Pro prepares a credit note automatically when an order is refunded or voided, and lists it on **Orders → Credit Notes**. Items returned on a COD order with no money going back show on the credit note when **Show returned line items on invoice** is on ([GST Pro docs](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443)). Under **Reports & Filing** (**Reports** on older versions), a **Custom Report** can be a refund report for a chosen date range, which her CA uses alongside the **GSTR 1 Full Report and Summary**. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

Whatever your loyalty setup, test one redemption and one store credit order and read the invoices before your customers do.

## Good to know

- **Price-based slabs:** for clothing, the rate depends on the sale value per piece. A points discount can push a kurta below a slab threshold, so check with your CA how discounts count. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs).
- **Cashback from payment partners:** cashback paid by a bank or wallet isn’t Ananya’s discount and doesn’t appear on her invoice. If you co-fund a partner’s offer, ask your CA how to treat your share.
- **Restocking fees:** if you keep part of the refund on a return, see [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees).
- **Expired points or credit:** Circular 243 says that for unredeemed vouchers there’s no supply. We found no official word on expired loyalty points; ask your CA.
- **Subscriptions:** store credit can be used on the first subscription order, not recurring bills, per Shopify’s help center. See [GST on subscription orders](/blog/gst-on-subscription-orders-shopify).

## FAQ

### Is GST charged when loyalty points are earned?

We found no CBIC clarification on loyalty points. On our reading of Sections 7 and 15, points given free with a purchase have no separate consideration, so the GST is on the goods sold.

### Do redeemed reward points reduce GST?

If they’re applied as a discount shown on the invoice, yes. Section 15(3)(a) excludes that discount from the taxable value.

### Is store credit taxed when it’s issued?

The return needs a credit note under Section 34. The credit itself works like a voucher, and GST applies on the goods bought with it later.

### Does paying with store credit lower the taxable value?

No. Store credit is a payment method, so the invoice is on the full price.

### Is bank cashback a discount on my invoice?

No. Cashback paid by a payment partner is between them and the customer.

**Related:** [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify) · [GST on Shopify Gift Cards and Vouchers](/blog/gst-on-gift-cards-vouchers-shopify) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
