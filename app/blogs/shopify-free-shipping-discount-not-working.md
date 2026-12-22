---
title: "Free Shipping Discount Not Applying? Check These"
description: "Shopify free shipping discount not working? Check the minimum after other discounts, combinations, countries, the shipping rate limit and customer eligibility."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Free Shipping", "Shipping Rates", "Troubleshooting"]
keywords: ["shopify free shipping discount not working", "shopify free shipping code not working", "free shipping not showing at checkout shopify", "shopify free shipping minimum purchase"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-free-shipping-discount-not-working.webp"
    alt: "Poster reading “Free shipping not applied?” beside a checklist: country – included?; minimum – reached?; rate – over the cap?; combines – allowed?"
---

When a Shopify free shipping discount is not working, the usual reasons are a cart that has dropped below the minimum, another discount it can’t combine with, or a country or shipping rate the discount leaves out. Open the discount in **Discounts** and check those three settings before you touch your shipping rates.

If none of them is the cause, find out whether your offer is a discount at all. Shopify has two ways to give free shipping, and each breaks in its own way.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana’s homepage says “Free US shipping over $75”. She runs it as an automatic free shipping discount. Then she emails a 10% code to her list, and a customer writes in: the cart was $80, the code worked, and shipping still cost $8.

Dana tests an $80 cart without the code and shipping is free. She tries it again with the code and gets the $8 rate. Nothing is broken. Two of her settings meet in a way she hadn’t planned.

## Discount or rate: which one do you have?

| | Free shipping **discount** | Free shipping **rate** |
| --- | --- | --- |
| Where it lives | **Discounts** | Your shipping settings |
| What the customer sees | A rate with the discount taken off | An option that already costs $0 |
| Can need a code | Yes | No |
| Can be limited to certain customers | Yes, under **Eligibility** | No. Shopify suggests a free shipping code for that |
| Uses the **Combinations** setting | Yes | No |

Look in **Discounts** first. If there’s no active free shipping discount there, your offer is a rate, so skip to the section on rates.

Having both is legal but confusing. Pick one for each offer, so you only have one minimum to maintain.

## Shopify free shipping discount not working: seven checks

These settings come from Shopify’s guide to [free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping).

### 1. Is it active?

Check the start date, start time and end date. If it’s a code, also check **Usage limits**. **Limit to one per customer** tracks the shopper’s email or phone number, so someone who has used the code before can’t use it again.

### 2. Does the cart still meet the minimum?

The minimum counts product prices only, never tax. Products count at their **discounted** price if the other discount can combine with your free shipping. So an $80 cart with a 10% discount counts as $72, and a $75 minimum isn’t met.

Paying with a gift card or store credit doesn’t lower the figure, because those apply after discounts are worked out.

### 3. Can it combine with the other discount?

Combining is off until you turn it on, and both discounts have to allow it. Without that, Shopify says [product and order discounts take priority](https://help.shopify.com/en/manual/discounts/discount-combinations) over shipping discounts. The shopper may see a message such as “You already have a better combination”.

To allow both:

1. In **Discounts**, open the product or order discount.
2. Under **Combinations**, tick shipping discounts and save.
3. Open the free shipping discount.
4. Under **Combinations**, tick product discounts, order discounts or both, and save.

An order takes only one shipping discount, so two free shipping offers never stack.

### 4. Is the country included?

Under **Countries**, the discount covers all countries or only the ones you selected. Compare that list with the address on the failed order, not with where you think the customer is.

### 5. Is the rate too expensive?

**Exclude shipping rates over a certain amount** keeps costly options out of the offer. The figure is the shipping price, not the order value. If you typed 75 there, thinking of your $75 minimum, you’ve excluded only rates above $75. If you typed 5, an $8 standard rate gets no discount.

This matters most with live carrier rates, because the price changes with weight and distance. The same order can fall under your limit for one address and over it for another.

### 6. Is this customer eligible?

**Eligibility** can limit the offer to specific customers, customer segments or markets. If you test with an address or account outside that group, it won’t apply to you.

### 7. Is it a subscription?

For a code on a store with subscriptions, **Purchase type** decides whether it covers one-time purchases, subscriptions or both.

## When it’s a free shipping rate

A free rate that doesn’t show up is a shipping problem, and Shopify covers it in [troubleshooting shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting).

- **A discount moved the cart to another tier.** Price-based rates use the cart value after discounts and before taxes. A code can push an $80 cart into your paid tier.
- **The cart holds products from two shipping profiles.** Shopify adds the rates together. If one profile ships free and the other charges $8, the customer pays $8.
- **The address is in a zone without the free rate.** Check the zone for that country or region.
- **You’re retesting an old checkout.** Abandoned checkouts keep the rates they were created with. Start a new cart each time.

## Local delivery and pickup

Shopify’s free shipping page doesn’t say whether the discount covers local delivery, so don’t promise it in your banner. Set the delivery price itself instead. In your [local delivery](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery) settings, enter 0 as the price, or add a price rule that makes delivery free above an order value.

## If the offer comes from an app

Free shipping made in a discount app won’t have Shopify’s usual settings page. Hype Discounts is one example. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

In Hype, only [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) gives free shipping. Three differences are worth checking:

- Only products under **Customer buys from** count toward the goal.
- With **Grant reward for the latest completed goal**, a shopper who reaches a higher tier gets that tier’s reward and loses free shipping. Choose **Grant reward for all completed goals** to give both.
- To combine with a Shopify discount, that discount needs [all three boxes ticked](https://discount-docs.usehype.com/docs/combining-hype-with-other-discounts-cc694205-8d87-4925-b4a6-7ada1191eb74) under **Combinations**.

Our guide to the [free shipping progress bar](/blog/shopify-free-shipping-progress-bar) covers that set-up.

## Test it in four carts

Use a private window and a real address in the right country.

1. A cart just under the minimum. Shipping should cost money.
2. A cart just over it. Shipping should be free.
3. The same cart with your current promo code.
4. A cart with products from each of your shipping profiles.

You can stop at the shipping step and check the totals without paying.

## How Dana handles it now

Her two discounts were set to combine, so the 10% code took the $80 cart to $72 before the $75 minimum was checked.

She had two honest choices: lower the minimum to $65 while the code runs, or say how it works. She changed the banner to “Free US shipping on $75 or more after discounts” and put the same line in the email. Now cart three is part of her routine before any code goes out.

If you’re also wondering whether $75 is the right number, work that out separately with our [threshold guide](/blog/shopify-free-shipping-threshold).

If gift cards are pushing small orders over your threshold, see [keeping gift cards out of free shipping](/blog/shopify-gift-cards-free-shipping-threshold).

## FAQ

### Why does my free shipping code say it can’t be used with other discounts?

One or both discounts don’t allow the combination. Open each one in **Discounts** and tick the other’s type under **Combinations**.

### Does the Shopify free shipping minimum count before or after a discount code?

After, when the two discounts can combine. The products count at their lowered price. Tax is never counted.

### Why is express shipping still charged?

Its price is probably above the amount in **Exclude shipping rates over a certain amount**. That’s a useful way to keep express out of the offer on purpose.

### Can I give free shipping to only some customers?

Yes. Use a free shipping discount and choose specific customers, customer segments or markets under **Eligibility**. A free shipping rate can’t do that.

### Can a customer use a discount code and a free shipping code together?

Yes, if both allow it. Shopify accepts up to five product or order codes and one shipping code on an order.

**Related:** [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold) · [Shopify Free Shipping Bar That Matches the Real Rule](/blog/shopify-free-shipping-progress-bar) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount) · [Shopify Discount Not Working? A BFCM Fix List](/blog/shopify-discount-not-working)
