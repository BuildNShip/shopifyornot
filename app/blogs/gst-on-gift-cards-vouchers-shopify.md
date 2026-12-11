---
title: "GST on Shopify Gift Cards and Vouchers"
description: "GST on gift cards and vouchers for Shopify sellers in India: why no GST is due when a gift card is sold, tax on redemption, unused balances and discount codes."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Gift Cards", "GST Pro"]
keywords: ["gst on gift cards", "gst on vouchers", "gift voucher gst", "shopify gift card india"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-on-gift-cards-vouchers-shopify.webp"
    alt: "Poster-style cover: “Taxed when it’s spent” in purple beside steps from gift card sold to GST on the goods."
---

Ananya started selling Shopify gift cards for the festive season, and her first question was simple: does GST go on the gift card when it’s sold, or on the kurta when the card is spent? Under current CBIC guidance, GST on gift cards works like this: selling the card isn’t a supply, and GST is charged on the goods the card pays for. The time-of-supply rules that once covered vouchers were removed from the Act in 2025.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Before Diwali she added ₹1,000 and ₹2,000 gift cards to her store. Within a week she had sold dozens, mostly to customers buying for family in other States.

Her bookkeeper asked whether each gift card sale needed a GST invoice, and at what rate, given that the card could be spent on a kurta, a T-shirt or bed linen. Ananya also wanted to know what happens to GST when a card is spent across two orders, or never spent at all.

## What counts as a voucher under GST?

[Section 2(118) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines a voucher as an instrument that the supplier is obliged to accept as consideration or part consideration for a supply of goods or services. The goods or services, or the identities of their potential suppliers, are indicated on the instrument or in related documentation, including its terms and conditions.

A Saanjh gift card fits that: Ananya must accept it as payment for anything in her store, and the terms say where it can be spent.

## Is GST charged when a gift card is sold?

No. [CBIC Circular 243/37/2024-GST](https://gstcouncil.gov.in/sites/default/files/2025-01/circular-no-243-2024.pdf), dated December 31, 2024, settles this. Its reasoning has two branches:

- A voucher that is a prepaid instrument recognized by the RBI falls within “money”, which is neither goods nor services.
- Any other voucher is an actionable claim, and Schedule III treats actionable claims (other than betting, gambling and similar) as neither a supply of goods nor services.

Either way, the circular says “the transactions in voucher themselves cannot be considered either as a supply of goods or as a supply of services.” It adds that the supply of the underlying goods or services, for which vouchers are used as consideration, “may be taxable under GST”.

So when a customer pays ₹2,000 for a Saanjh gift card, there’s no supply yet. GST comes in when the card is used to buy something.

## What happened to the voucher time-of-supply rules?

Sections 12(4) and 13(4) of the CGST Act used to set the time of supply for vouchers: the date of issue if the supply was identifiable then, otherwise the date of redemption.

Both are gone. CBIC’s pages for [Section 12](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html) and [Section 13](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section13_v1.00.html) show sub-section (4) omitted with effect from October 1, 2025, by the Finance Act, 2025. If an older article tells you to tax a single-purpose voucher on the day it’s issued, check it against the current text.

## How is GST charged when the card is spent?

As an ordinary sale. The kurta’s price is taxed at the kurta’s rate, and the place of supply follows the delivery address on that order, not where the card was bought. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

Example: a customer in Pune buys a ₹2,000 gift card and sends it to her sister in Mysuru. No GST is charged on the card. The sister later orders a kurta with a ₹1,500 order total, GST included, and pays with the card. That order is taxed like any other kurta order delivered within Karnataka, so it carries CGST and SGST. ₹500 stays on the card.

Example: the sister then orders a ₹900 set of bed linen, uses the remaining ₹500 and pays ₹400 by UPI. GST is on the bed linen’s full value at its own rate. How the customer paid doesn’t change the tax.

## What if a gift card is never used?

Circular 243 calls the amount kept from unredeemed vouchers “breakage”. It says there’s no supply of goods or services when a voucher isn’t redeemed, and the amount isn’t consideration for any supply. So breakage “would not be taxable” under Section 9(1).

The circular adds a condition: that holds where there’s no express or implied agreement for the redeemer to pay anything if the voucher isn’t used. Ananya’s cards don’t charge inactivity fees. If yours do, or if you’re unsure how to account for expired balances, ask your CA.

## Is a discount code a voucher?

Not in the way a gift card is. A Shopify discount code that takes ₹200 off an order is a discount on that sale. Under [Section 15(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html), a discount recorded on the invoice at the time of sale reduces the taxable value. A gift card, by contrast, is paid for in money and then used as payment, so the full price of the goods stays taxable.

| | Gift card | Discount code |
| --- | --- | --- |
| Customer pays for it | Yes | No |
| GST when issued | None (Circular 243) | Nothing to tax |
| Effect at checkout | Payment toward the order | Lowers the price |
| GST on the order | On the full value of the goods | On the discounted value |

Two grey areas go to your CA: gift cards sold below face value (a ₹2,000 card for ₹1,800), and gift cards given away free as a reward or to influencers. For free goods and offers, see [GST on discounts, free gifts and samples](/blog/gst-on-discounts-free-gifts-shopify).

## How Ananya handles it on Shopify

Shopify’s [gift card overview](https://help.shopify.com/en/manual/products/gift-card-products/overview) says that if you sell gift card products, “a gift card is created when you fulfill an order with a gift card product.” It doesn’t take a position on tax: it says regional rules vary and points you to a local tax or legal expert “such as whether to charge tax”. It also says to lower a gift card’s price with discount codes or automatic discounts, not the compare-at price.

On [redeeming gift cards](https://help.shopify.com/en/manual/products/gift-card-products/redeem-gift-card), Shopify says customers enter the card’s code at checkout, the balance “can be spent on more than one order”, and gift card balances “apply to the whole order total, including taxes and shipping.” That matches GST: the card pays for the order, and the order carries the tax.

Shopify calculates tax at checkout but, per its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst), doesn’t create a GST-compliant bill or file returns. For invoices, Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro), which creates a GST invoice for every Shopify order. GST Pro’s docs mention gift cards only as an example: with **Tax only “Taxable” products**, gift cards marked non-taxable get no GST ([GST Pro docs](https://docs.gstproindia.com/docs/difference-between-tax-all-products-and-tax-only-taxable-products-2d404c51-b470-4586-9370-731412625373)). So she ran checks:

- **Taxing options:** GST Pro’s **Taxes** settings offer **Tax all products** or **Tax only “Taxable” products**, the second following Shopify’s “Charge tax on this product” setting. She checked how her gift card product is set and which option she uses. See the [GST Pro setup guide](/blog/gst-pro-setup-guide-shopify).
- **A test gift card order:** she bought a ₹1,000 card herself, checked whether any GST was added at checkout, and looked at what document GST Pro produced for it. She showed both to her CA.
- **A test redemption:** she paid for a T-shirt with the card and checked the invoice showed the T-shirt’s full taxable value and GST.
- **Reports:** at month end, her CA gets the **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions). She asked the CA to confirm that gift card sales stay out of her outward supplies. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you sell gift cards, run the same two test orders before the festive rush and let your CA see the results.

## Good to know

- **Refunds of redeemed orders:** if a gift-card-paid order is returned, the credit note follows the original invoice. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Your books:** unspent gift card money is usually tracked as a balance owed to customers until redemption. Ask your bookkeeper or CA how to record it; see [GST journal entries for Shopify](/blog/gst-journal-entries-shopify).
- **Voucher resellers:** Circular 243 says trading vouchers on a principal-to-principal basis isn’t a supply, but commission earned by an agent distributing them is taxable as a service.
- **Invoice basics:** see [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### Is GST charged on gift cards in India?

Not when the gift card is sold. Circular 243/37/2024-GST says transactions in vouchers are neither a supply of goods nor services; GST applies to the goods bought with the card.

### Do I issue a GST invoice when I sell a gift card?

There’s no supply to tax at that point. Ask your CA what document to give the buyer, and issue the tax invoice when the card is redeemed against an order.

### Is GST payable on unused gift card balances?

Circular 243 says breakage isn’t taxable where there’s no agreement for the holder to pay anything for not redeeming. Check expiry and fee terms with your CA.

### Is a discount code treated like a gift card?

No. A discount code lowers the price, so GST is on the discounted value. A gift card is a payment, so GST is on the full value of the goods.

### Do Sections 12(4) and 13(4) still apply to vouchers?

No. CBIC’s Act pages show both omitted from October 1, 2025, by the Finance Act, 2025.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
