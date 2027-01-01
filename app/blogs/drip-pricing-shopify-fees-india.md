---
title: "Drip Pricing on Shopify: Show Every Fee Before Checkout"
description: "Drip pricing under India’s dark pattern rules: which Shopify fees drip, from shipping to COD and packaging charges, and how to show each one before checkout."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Dark Patterns", "Shipping Rates", "Compliance"]
keywords: ["drip pricing", "drip pricing india", "total price breakup ecommerce rules", "shopify shipping calculated at checkout"]
readingTime: "8 min read"
cover:
    url: "/blog/drip-pricing-shopify-fees-india.webp"
    alt: "Poster reading “Drip pricing” beside a checklist: shipping – show before checkout; COD fee – say it early; free shipping – state the minimum; prices – tax included"
---

Drip pricing is when parts of the price are kept back and appear late, and India’s dark pattern guidelines list it as one of 13 banned practices. On a Shopify store the usual culprits are shipping that first shows at checkout, a COD fee, a packaging or handling charge, and a “free shipping” claim whose minimum is hidden, so the fix is to name every fee, with its amount, on the product page or in the cart.

What the text doesn’t settle is exactly how early “upfront” is. For the other changes that started on January 1, 2027, see our [checklist of India’s new e-commerce rules](/blog/ecommerce-rules-2027-shopify-india).

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf), the [2026 Amendment Rules](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf) and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## A ₹1,450 suit set that cost ₹1,610 at the last step

Hetal sells unstitched dress materials from Surat on Shopify. A cotton suit set is listed at ₹1,450. At checkout, the shopper meets ₹80 shipping, a ₹30 “packaging and handling” line for a gift box, and then, on choosing cash on delivery, a ₹50 COD fee. The banner at the top of the store says “Free shipping”, but only on orders of ₹1,999 or more, and that condition appears only in the FAQ.

*Hetal is invented for this guide, a mix of many small Indian stores, not a real client.*

## What drip pricing means in the 2023 guidelines

Drip pricing is pattern 8 in Annexure 1 of the CCPA’s guidelines. It has four limbs, and any one of them is enough:

| Limb | What it covers | A physical-goods version |
| --- | --- | --- |
| (i) | Price elements “not revealed upfront” or revealed surreptitiously | Shipping, COD or packaging fees first seen at checkout |
| (ii) | Charging more than the amount disclosed at checkout | A fee added after the order is confirmed, or at the door |
| (iii) | Advertised as free without saying continued use needs in-app purchase | Mostly about apps; rarely relevant to fabric |
| (iv) | Blocking a service already paid for unless something more is bought | Paid express stitching held back until the shopper buys lining |

The illustrations are a flight priced X at checkout but charged Y, a “free” chess app that asks for payment after 7 days, and a gym membership that needs special shoes bought from the gym. An explanation says a marketplace isn’t liable for price changes made by third-party sellers or other factors beyond its control. That carve-out is for marketplaces; a store selling its own stock sets its own fees.

Annexure 1 says it gives only guidance, and the CCPA has the final word on interpretation. Since January 1, 2027, rule 4(15) of the amended e-commerce rules requires every e-commerce entity to comply with the guidelines and run a yearly self-audit. All 13 patterns are in [dark patterns banned in India, with Shopify examples](/blog/dark-patterns-india-shopify-examples).

## The older rules: one total, with a breakup

Two duties in the 2020 rules already pointed the same way, and the 2026 amendment doesn’t change either. They apply to an inventory e-commerce entity, which owns its stock and sells direct, as a D2C store like Hetal’s appears to.

- **Rule 7(1)(e):** show the “total price in single figure” of a product, with a breakup of “all the compulsory and voluntary charges”. The rule’s own examples are delivery charges, postage and handling charges, conveyance charges and applicable tax.
- **Rule 7(1)(c):** give information on payment methods, including “any fees or charges payable by users”. A COD fee, or a surcharge for paying by card or wallet, belongs here.

A packaging fee is exactly the kind of “handling” charge the rule expects in the breakup.

## Which Shopify fees tend to drip

| Charge | Where it usually first appears | Why |
| --- | --- | --- |
| Shipping | Checkout, after the address | Shopify’s [shipping rates help](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) says customers aren’t offered rates until they enter a delivery address |
| COD fee | Checkout, at the payment or delivery step | Shopify’s [COD setting](https://help.shopify.com/en/manual/payments/manual-payments) has text fields, not a fee field, so stores charge it as a rate or through an app |
| Packaging or handling | Checkout, as an extra line or product | Often added by an app or bundled into a rate |
| Payment method surcharge | Payment step | Set by a checkout or payment app, if at all |
| Tax | Checkout, if prices exclude tax | GST is added on top of the listed price |
| “Free shipping” minimum | Checkout, when shipping isn’t free | The condition sits in small print or an FAQ |

Our guide to [adding a COD fee on Shopify](/blog/add-cod-fee-shopify) covers the ways to charge one. This guide is about where the amount shows up.

## How to show every fee before checkout

1. **Show tax-inclusive prices.** Go to **Settings > Taxes and duties**, select **Include sales tax in product price and shipping rate** and click **Save** ([Shopify Help](https://help.shopify.com/en/manual/taxes/include-exclude-taxes)). GST then sits inside the price the shopper already saw. Our [Shopify tax settings guide for India](/blog/shopify-tax-settings-india) explains the rates.
2. **Put your shipping rates and threshold on the product page.** Go to **Online Store**, click **Edit theme**, switch to the product template, hover over the product information section, click **Add block** and add a text block ([Shopify Help](https://help.shopify.com/en/manual/online-store/themes/theme-structure/sections-and-blocks)). Write something like: “Shipping ₹80. Free on orders of ₹1,999 or more. COD fee ₹50.”
3. **Repeat it in the cart.** Shopify’s help doesn’t describe a built-in shipping calculator for the cart, so don’t promise one. A plain line in the cart, or a free shipping progress bar that matches your real rule, does the job. See [a free shipping bar that matches the real rule](/blog/shopify-free-shipping-progress-bar).
4. **Make rate names explain themselves.** Under **Settings > Shipping and delivery**, the **Name** of each shipping option is what shoppers see at checkout. “Standard delivery (includes ₹30 gift box)” is clearer than a separate surprise line.
5. **Fold packaging into the price, or make it a choice.** If every order gets the box, the simplest fix is to include its cost in the product price. If it’s optional, let the shopper add it, unticked and priced; a box added for them raises [basket sneaking](/blog/basket-sneaking-shopify-add-ons) as well.
6. **State payment fees where the method appears.** For COD, use **Additional details** under **Settings > Payments**, which shows next to the method at checkout. Mention the fee on the product page too.
7. **Fill in your shipping policy.** Under **Settings > Policies**, write every charge and the threshold ([Shopify Help](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos)). Shopify says a link to it is listed on product pages and the cart; check that your theme shows it.
8. **Test as a shopper.** On your phone, compare the product page price, cart total and checkout total. Any rupee you can’t explain from an earlier screen is a drip. Save dated screenshots for your [dark pattern self-audit](/blog/dark-pattern-self-audit-certificate).

## “Free shipping” with a minimum you can’t see

A banner reading “Free shipping” when it only applies above ₹1,999 sells a price element upfront that isn’t real for most baskets. Say the condition in the same place: “Free shipping on orders of ₹1,999 or more.”

Then make Shopify match: set **Offer free shipping** with a minimum order amount on the rate, or create a free shipping discount under **Discounts** > **Create discount** with a **Minimum purchase amount** ([Shopify Help](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping)). If you use **Exclude shipping rates over a certain amount** to keep COD or express out of the offer, say that in the banner or the cart line too.

Sale banners need the same honesty; the [30-day prior price rule](/blog/prior-price-rule-shopify-sale) sets the “was” figure.

## What the text leaves open

- **How early is “upfront”?** The guidelines don’t define it. A fee shown in the cart is earlier than one shown at payment, but the text doesn’t say the cart is enough. The product page is the cautious place.
- **A single figure before the address is known.** Rule 7(1)(e) asks for a total in one figure, yet shipping can depend on the PIN code or weight. The rule doesn’t say how to show a total that varies. Showing your rate table or a “from ₹” figure is a reasonable attempt, not a settled answer.
- **Fees set by a third party.** If a checkout or payment app adds a surcharge, the guidelines’ marketplace carve-out doesn’t obviously help a store selling its own stock.
- **“Necessary fees” elsewhere.** The basket sneaking pattern excuses necessary fees “disclosed at the time of purchase”. Whether that timing satisfies the drip pricing pattern isn’t addressed.

Take these to a lawyer who handles consumer protection law, with screenshots of your checkout journey.

## FAQ

### Is charging a packaging fee allowed?

The rules we read don’t ban it. Rule 7(1)(e) expects handling-type charges in the price breakup, so show the amount before checkout or include it in the product price.

### Does showing “Shipping calculated at checkout” count as disclosure?

It tells the shopper a charge exists, but not its amount. Adding your actual rates and threshold next to it is safer.

### Is a fee mentioned only in my terms of service enough?

The guidelines don’t say. A fee buried in a policy page few shoppers open is hard to call revealed upfront, so repeat it where the price is shown.

### Can I offer a cheaper price for prepaid orders instead of a COD fee?

Yes. The same test applies: the shopper should see both prices before choosing.

**Related:** [Add a COD Fee on Shopify: 3 Ways](/blog/add-cod-fee-shopify) · [Pre-Ticked Add-Ons on Shopify: Basket Sneaking Rules in India](/blog/basket-sneaking-shopify-add-ons) · [Sale Prices on Shopify: India’s 30-Day Prior Price Rule](/blog/prior-price-rule-shopify-sale) · [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples)
