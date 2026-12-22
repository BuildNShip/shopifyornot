---
title: "Shopify Discount Stacking: Rules, Limits, and Margin"
description: "Which Shopify discounts combine, in what order they are calculated, and the limits that apply. Plus the worst-case basket check we would run before a sale."
date: "2026-11-26"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Checkout", "Store Economics", "Shopify Plus"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-stacking.webp"
    alt: "Poster-style cover: product, order and shipping discounts listed with a margin check"
---

On Shopify, discounts do not stack unless you tell them to. Every discount has a Combinations setting, and two discounts only apply together when each one is set to allow the other’s type. That default protects you. The risk starts when you switch combinations on for one promotion and forget which older discounts are still active.

We run a store, and the question we ask before any sale is not “what is the discount?” but “what is the cheapest a customer could legitimately get this basket for?” This guide covers the rules, then that check.

**Shopify documentation checked December 5, 2026.** The rules below come from [Shopify’s discount combinations documentation](https://help.shopify.com/en/manual/discounts/discount-combinations).

## The three discount classes

Every Shopify discount belongs to a class:

- **Product discounts** reduce the price of specific items.
- **Order discounts** reduce the order subtotal.
- **Shipping discounts** reduce or remove the shipping charge.

## Which Shopify discounts can combine?

| Combination | Allowed? |
| --- | --- |
| Product + order | Yes |
| Product + shipping | Yes |
| Order + shipping | Yes |
| Order + order | Yes |
| Product + product on different items | Yes |
| Product + product on the same item | Shopify Plus only, according to the Help Center |
| Shipping + shipping | No. Only one shipping discount applies per order. |

One exception catches people out. On non-Plus plans, products included in a Buy X get Y discount are not eligible for any further product discount.

### A note on the Plus requirement

Shopify’s Help Center says more than once that combining multiple product discounts on the same item requires Shopify Plus. A [July 15, 2026 changelog post](https://changelog.shopify.com/posts/multiple-product-discounts-on-the-same-item) announces the feature without mentioning a plan. We could not confirm from those two sources whether it has opened to other plans, so we are treating it as Plus only. Check the Combinations section of a product discount in your own admin to see what your plan offers.

## How to set discount combinations

1. In Shopify admin, go to **Discounts** and open the discount.
2. Find the **Combinations** section.
3. Tick the classes this discount may combine with.
4. Save.
5. Open the other discount and allow this one’s class too. Both sides have to agree.

The Discounts list has a **Combines with** filter. Use it to see everything that is currently set to combine. For same-item product discounts, the setup uses tags: you tag the discounts, choose “Multiple per product” under Combinations, and pick the tags. The pairings must be set on both discounts.

## The limits

- **25 active automatic discounts** at most, including discounts created by apps.
- **5 product or order discount codes plus 1 shipping code** at most per order.
- Combinations work on the Online Store, the Storefront API, and POS. They do not work on external checkouts such as Facebook, Instagram, and Google.

## What order are discounts calculated in?

This is the part that decides your margin.

1. **Product discounts** apply first.
2. **Order discounts** apply next, on the subtotal after product discounts.
3. **Shipping discounts** apply last.

Two further rules: when several percentage order discounts apply, each is calculated on the original subtotal, and percentage discounts apply before fixed-amount ones.

An automatic discount and a code can both apply to the same cart, as long as each allows the other’s class.

## What happens when discounts cannot combine?

Shopify applies the best single discount, or the best combination that is allowed. If a customer enters a code that cannot combine with what is already applied, they see a message that it could not be used with their existing discounts.

In other words, the customer always gets the best legal outcome. You should assume they will.

## The worst-case basket check

Before a promotion goes live, we would work out the worst case on paper. This example is illustrative.

| Step | Amount |
| --- | --- |
| Product price | $100.00 |
| Automatic product discount, 20% | −$20.00 |
| Subtotal after product discounts | $80.00 |
| Order discount code, 10% of $80 | −$8.00 |
| Customer pays for the item | $72.00 |
| Free shipping code, your cost | −$7.00 |
| **What you keep before product cost** | **$65.00** |

Three ordinary-looking offers, each reasonable alone, add up to 35% off the item once shipping is included. If your product margin is 40%, that order leaves you five points to cover everything else.

Now do it for your own store:

1. **List every active discount.** Automatic ones, codes, and anything an app created. Use the Combines with filter.
2. **Mark each one’s class and what it combines with.**
3. **Build the cheapest legal basket.** Apply every discount that can combine, in Shopify’s calculation order.
4. **Compare the result with your contribution margin.** If the worst case loses money, change a combination setting, not the headline offer.
5. **Place a test order.** Confirm that checkout does what your paper version predicts.

## Discounts and free shipping thresholds

Shopify’s documentation gives one example here: an automatic free-shipping discount for orders over $100 is evaluated after product discounts have reduced the cart. So a customer who reaches your threshold on list prices may fall below it once a product discount applies. Beyond that example, the documentation does not set out a general rule, so test your own threshold with a discounted basket. Our [free-shipping threshold guide](/blog/shopify-free-shipping-threshold) covers the margin side.

## Housekeeping before every sale

- Deactivate discounts from past campaigns that no longer need to be live.
- Check old influencer and welcome codes. They are the ones that get forgotten.
- If you sell bundles, test the bundle with the sale code using the [bundle launch rehearsal](/blog/test-shopify-bundle-before-launch).
- If the sale runs on a schedule, remember that a discount keeps its own active dates. Our [Rollouts guide](/blog/shopify-rollouts) explains how that interacts with a scheduled event.

For one product with two offers, see [two discounts on the same item](/blog/shopify-two-discounts-same-item).

To see if stacked codes cost you money, see [finding orders sold at a loss](/blog/shopify-orders-sold-at-a-loss).

If shoppers see “Discount couldn’t be used with your existing discounts”, see [what it means and how to fix it](/blog/shopify-discount-couldnt-be-used-existing-discounts).

## FAQs

### Do Shopify discounts stack automatically?

No. Nothing combines unless each discount is set to allow the other’s class.

### How many discount codes can a customer use on one order?

Up to five product or order discount codes plus one shipping code.

### Can two product discounts apply to the same item?

According to Shopify’s Help Center, only on Shopify Plus. Two product discounts on different items in the same cart can combine on any plan.

### Can two free shipping discounts combine?

No. Only one shipping discount applies per order.

### Which discount does Shopify apply when two cannot combine?

The best single discount, or the best allowed combination, for the customer.
