---
title: "How to Choose a Free-Shipping Threshold for Shopify"
description: "A free-shipping threshold only works if the extra item pays for the shipping. Here is the margin calculation we would run, with a worked $52 basket example."
date: "2026-11-04"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shipping", "Checkout", "Store Economics"]
readingTime: "4 min read"
cover:
    url: "/blog/shopify-free-shipping-threshold.webp"
    alt: "Poster-style cover: a free-shipping progress bar with average order and shipping cost checks"
---

A good free-shipping threshold is one that customers can reach by adding a useful extra item, and that your contribution margin can afford. A common rule of thumb is to set it a bit above your average order value. As people who run a store and pay the carrier invoices, we think that skips the part that matters: whether the extra item pays for the shipping you are giving away.

Here is the calculation we would run before testing a threshold.

## Step 1: Pull the numbers from recent orders

Take a recent set of domestic orders and note three things for each:

- the item subtotal,
- the product cost,
- what shipping cost you.

Keep it to one market. Carrier rates and typical baskets differ between markets, and mixing them hides the answer.

## Step 2: Work through one realistic basket

This example is illustrative, not from a real store.

| | Amount |
| --- | --- |
| Typical basket | $52 |
| Proposed threshold | $65 |
| Extra merchandise needed | $13 |
| Gross profit on that $13 at a 60% margin | $7.80 |
| New cost of free shipping to the store | $7.00 |
| **Incremental contribution** | **$0.80** |

So the customer spends $13 more, average order value goes up, and the store is 80 cents better off before any other variable costs. That is the trap: the order value looks better while the profit barely moves. With a lower margin or a higher shipping cost, the same threshold loses money on every order it “wins”.

## Step 3: Count the orders that already qualify

This is the cost people forget. Every order that was already above $65 used to pay for shipping and now will not. Go back to your recent orders, count the baskets that already clear the proposed threshold, and estimate the shipping revenue you would give up on them.

If a large share of your orders already sit above the threshold, you are mostly paying for behaviour you already had. In that case we would test a higher threshold.

## Step 4: Set it up and test it in Shopify

Shopify lets you set a minimum order amount for free shipping on an existing shipping option, as described in [Shopify’s shipping rate setup](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates). If that option has price or weight tiers, confirm the order still fits an active tier.

Then test around the threshold in the market you are changing:

- a basket just below the threshold,
- a basket at or above it,
- a mixed cart, if you use more than one shipping profile,
- a basket near the threshold with your actual promotion applied.

The last one catches a common surprise. A discount can change the subtotal, so check what shipping options appear at checkout once the promotion is applied.

If the offer doesn’t show at checkout, see [free shipping discount not applying](/blog/shopify-free-shipping-discount-not-working).

## Step 5: Measure profit, not just order value

After launch, track contribution per order and checkout completion. Average order value is worth watching, but it is not the test. A threshold can raise order value and lower profit at the same time, as the example above shows.

If you sell bundles, test discounted bundles and mixed carts against the same threshold with the [bundle launch checklist](/blog/test-shopify-bundle-before-launch).

Not sure free shipping is the right offer? [Compare it with 10% off](/blog/shopify-free-shipping-vs-discount).

To add rewards above it, see [choosing spend-and-save tiers](/blog/shopify-spend-tier-amounts).

## FAQs

### Should I use the same free-shipping threshold in every market?

Not automatically. Run the calculation separately wherever carrier rates, product margins, or typical baskets differ.

### Should I measure average order value or profit?

Both, but decide on profit. Use contribution after variable costs to judge whether the offer pays for itself.

### How do I check that the free-shipping rate behaves correctly?

Test a basket below the threshold, one at or above it, and a mixed-profile cart, using a representative shipping address.

### What happens when a discount changes the subtotal?

Test it. Apply the actual promotion to a basket near the threshold and check the shipping options at checkout. Repeat with a representative address and with products from each shipping profile you use.
