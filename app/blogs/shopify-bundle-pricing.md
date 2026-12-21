---
title: "How to Price a Product Bundle on Shopify"
description: "Shopify bundle pricing starts from your margin floor, not a standard discount. Work out the bundle price, the saving to show and what to check when costs change."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Bundles", "Pricing", "Store Economics"]
keywords: ["shopify bundle pricing", "how to price a bundle", "bundle discount percentage", "bundle margin"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-bundle-pricing.webp"
    alt: "Poster-style cover: “Price the bundle right” beside a bundle of three: $92 bought separately, $30 cost of parts, $78.20 at 15% off"
---

Shopify bundle pricing usually starts with the wrong question: “what discount is normal for a bundle?” There’s no standard answer, and a number borrowed from someone else’s store ignores your costs. The better starting point is your margin floor: the lowest price at which the bundle still earns what you need it to earn.

This guide works from that floor up. It covers how to find it, how to pick a discount below the ceiling it sets, whether to use a fixed amount or a percentage, how to show the saving, and what to watch when a component’s price changes. It doesn’t cover which products belong together; our guide to [which products to bundle](/blog/shopify-what-products-to-bundle) does that.

**Shopify documentation checked December 10, 2026.** Shopify facts below come from the [Shopify Bundles documentation](https://help.shopify.com/en/manual/products/bundles/shopify-bundles), [bundle eligibility and considerations](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations) and [sale pricing with compare-at prices](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing).

## What sets the most you can take off a bundle?

The combined cost of the parts. If the products in a bundle cost you $30 and sell for $92 separately, the bundle can never go below $30 without losing money on the product alone. Everything between $30 and $92 is room you can give away, and the discount eats into it from the top.

In practice you need a floor well above the cost:

- **Per-order costs.** Packing, the shipping you pay, and payment fees come out of the bundle’s profit too.
- **A profit target.** Decide what one bundle order has to earn to be worth selling.
- **Cannibalization.** Some bundle buyers would have bought the same items at full price. You lose the discount on those orders and gain nothing.

So the useful rule is: **bundle price floor = cost of the parts + the profit you need per bundle.** The largest discount you can offer is the gap between that floor and the parts’ full price.

## A worked example: pricing a three-item kit

This example is illustrative.

You sell a skincare routine as three separate products and want to bundle them.

| Product | Price | Cost per item | Gross profit |
| --- | --- | --- | --- |
| Cleanser | $24.00 | $8.00 | $16.00 |
| Serum | $38.00 | $12.00 | $26.00 |
| Moisturizer | $30.00 | $10.00 | $20.00 |
| **Sum of parts** | **$92.00** | **$30.00** | **$62.00** |

Bought separately at full price, the three items earn $62.00. That’s a 67% gross margin, so in theory you could take up to 67% off before the products themselves lose money. That ceiling is not a target.

Now say each bundle order must keep at least $40 of gross profit once you account for packing and shipping. The floor is $30 + $40 = **$70**, which is about 24% off the sum of parts. Anything under that fails your own test.

Here’s what common discount levels do:

| Bundle discount | Bundle price | Shopper saves | Gross profit per bundle | Margin |
| --- | --- | --- | --- | --- |
| None (parts bought separately) | $92.00 | $0.00 | $62.00 | 67% |
| 10% off | $82.80 | $9.20 | $52.80 | 64% |
| 15% off | $78.20 | $13.80 | $48.20 | 62% |
| 20% off | $73.60 | $18.40 | $43.60 | 59% |

All three discounts clear the $70 floor. The question then is what each bundle replaces:

- If the shopper would have bought only the serum, you earned $26.00 before. A 15% bundle earning $48.20 is a gain.
- If the shopper would have bought all three anyway, the same bundle costs you $13.80 against the $62.00 you’d have made.

Your [Items bought together report](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/order-reports) shows how often these products already sell together. The more often they do, the smaller the discount needs to be. For how much extra volume a price cut needs to pay for itself, see our [discount break-even math](/blog/shopify-discount-break-even-math).

## Should a bundle discount be a percentage or a fixed amount?

Both work, but they behave differently when prices move.

| | Percentage off | Fixed amount off or set price |
| --- | --- | --- |
| How it reads | “Save 15%” | “Save $15” or “Kit $78” |
| When a component price changes | The saving moves with the total, if your tool recalculates it | The saving stays the same in dollars, or the price stays put |
| Best for | Higher-priced kits, where a percentage sounds small but the dollars add up | Low-priced kits, where a round dollar saving reads better |

In the example, $15 off the $92 total gives a $77 bundle, which is 16.3% off. That’s almost the same as 15% off, but “Save $15” may be easier to read at a glance. Pick whichever reads more clearly at your price point.

## Round the price, then recheck the margin

A computed price like $78.20 looks odd. Round it, and check what the rounding did:

| Rounded price | Actual discount | Shopper saves | Gross profit |
| --- | --- | --- | --- |
| $77.00 | 16.3% | $15.00 | $47.00 |
| $78.00 | 15.2% | $14.00 | $48.00 |
| $79.00 | 14.1% | $13.00 | $49.00 |

A dollar either way barely moves the margin here. Choose the round number on purpose.

## How to show the bundle saving on Shopify

If your bundle is its own product, you can show the saving with a compare-at price. Shopify’s [sale pricing documentation](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing) says the sale price displays when the Compare-at price is higher than the Price. Your theme decides how it looks, and checkout shows only the sale price.

For the kit priced at $78, you’d set:

- **Price:** $78.00
- **Compare-at price:** $92.00, the sum of the parts at their current prices

A word of caution: a compare-at price is a claim to shoppers about what the items normally cost. Rules on reference prices and “was” prices vary by country and region, so check what applies where you sell. This is not legal advice. The safe habit: keep the compare-at price equal to the real current total of the parts.

## What happens when a component’s price changes?

With the Shopify Bundles app, nothing happens automatically. The [Shopify Bundles documentation](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) says that when a bundled product’s price is updated, manually or by import, the bundle price doesn’t update, and you need to change it yourself in your Shopify admin.

That has two effects, shown with the $78 kit:

| Change | New sum of parts | Bundle at $78 now saves | Risk |
| --- | --- | --- | --- |
| Serum goes up to $42 | $96.00 | 18.75% | You’re giving more away than you planned |
| Serum drops to $34 | $88.00 | 11.4% | A $92 compare-at price now overstates the saving |

The bundle’s profit stays at $48 in both cases, because the cost hasn’t moved. What changes is the promise you’re making. So add every bundle to your price-change checklist: when you reprice a product, reprice the bundles that contain it and correct their compare-at prices.

The same documentation lists other ways to discount a Shopify Bundles bundle: a discount code for the bundle, editing the bundle price, or Cart Transform for customized bundles. It also notes that the bundle discount won’t apply if a shopper picks only the component products, so separately added items stay at full price.

## How to price mix-and-match bundles by count

Mix-and-match lets shoppers choose their own items, so you can’t price an exact set of products. Price by count instead. This example is illustrative, with tees that sell for $25 and cost $9:

| Offer | Shopper pays | Full price | Discount | Gross profit | Profit per tee |
| --- | --- | --- | --- | --- | --- |
| One tee | $25 | $25 | 0% | $16 | $16.00 |
| Any 3 for $65 | $65 | $75 | 13.3% | $38 | $12.67 |
| Any 5 for $100 | $100 | $125 | 20% | $55 | $11.00 |

Mix-and-match works best when the items in the pool have similar costs. If one tee costs far more, shoppers will pick it, and your profit per bundle drops.

Shopify’s documentation is clear that [Shopify Bundles doesn’t support mix-and-match bundles](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations). It points to third-party apps, or the Bundles APIs on Shopify Plus. Hype’s apps are third-party; we don’t build them or have any tie to their developer. Hype Bundles’ docs describe percentage, fixed amount and set price options, with one discount covering a whole mix-and-match set. Our [mix and match guide](/blog/shopify-mix-and-match-bundle) covers it as one option.

## Mistakes to avoid

- **Starting from a “standard” discount.** Start from your cost and profit floor.
- **Forgetting per-order costs.** Packing and shipping come out of the bundle’s profit.
- **Leaving stale compare-at prices.** Update them whenever a part’s price changes.
- **Ignoring stacking.** A bundle price plus a sitewide code can go below your floor. Run the [worst-case basket check](/blog/shopify-discount-stacking).
- **Mixing very different costs in one pool.** Shoppers will pick the most valuable items.

For a worked example with shipping and fees, see [pricing a starter kit](/blog/shopify-starter-kit-bundle).

## FAQ

### What discount should a Shopify bundle have?

The smallest one that makes the bundle appealing while staying above your price floor: cost of the parts plus the profit you need per order.

### How do I show the bundle saving?

Give the bundle product a compare-at price equal to the current sum of its parts. Shopify shows the sale price when the compare-at price is higher than the price.

### Does a Shopify bundle price update when a product price changes?

Not with the Shopify Bundles app. You need to update the bundle price manually.

### Can Shopify Bundles do mix-and-match?

No. Shopify points to third-party apps, or the Bundles APIs on Shopify Plus.

### Is a bundle better than a percentage off one product?

It can be, if it adds items the shopper wouldn’t have bought. Compare it with other multi-buy offers in our guide to [bundles, quantity breaks and BOGO](/blog/shopify-bundle-vs-quantity-break-vs-bogo).

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
