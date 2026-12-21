---
title: "How Much More Must You Sell to Afford a Discount?"
description: "A discount break-even table for Shopify: how many more units you must sell at 40–70% margins to keep the same gross profit, plus the costs the formula misses."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Pricing", "Store Economics"]
keywords: ["discount break even calculator", "shopify discount margin", "how much to discount", "sale profit math"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-break-even-math.webp"
    alt: "Poster-style cover: “Can you afford that discount?” beside the formula d ÷ (m − d), with 20% off at 50% margin needing 67% more sales and 30% off needing 150%"
---

A discount break-even calculator answers one question: how many more units do you need to sell at the lower price to make the same gross profit as before? The answer is usually more than people expect, and it grows fast as the discount gets close to your margin.

This guide gives you the formula, a ready-made table, a worked example, and the costs the formula leaves out. It doesn’t cover which discounts combine on one order; our [discount stacking guide](/blog/shopify-discount-stacking) does that, including the worst-case basket.

**Shopify documentation checked December 10, 2026.** Report and discount details come from Shopify’s [profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports) and [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) documentation.

## The break-even formula

Write your gross margin as **m** and the discount as **d**, both as fractions of the selling price. A 60% margin is 0.60; 20% off is 0.20.

- Gross profit per unit before the sale: **m × price**
- Gross profit per unit during the sale: **(m − d) × price**

To earn the same total gross profit, you need **m ÷ (m − d)** times as many units. So the extra units you need are:

**Extra sales needed = d ÷ (m − d)**

If the discount equals or exceeds your margin (d ≥ m), every unit sells at zero gross profit or a loss. No amount of extra volume makes that back.

## How many more units do you need to sell?

Extra units needed to keep the same gross profit, rounded to the nearest whole percent.

| Gross margin | 10% off | 15% off | 20% off | 25% off | 30% off |
| --- | --- | --- | --- | --- | --- |
| 40% | +33% | +60% | +100% | +167% | +300% |
| 50% | +25% | +43% | +67% | +100% | +150% |
| 60% | +20% | +33% | +50% | +71% | +100% |
| 70% | +17% | +27% | +40% | +56% | +75% |

None of these combinations is impossible, but the 40% row shows how close it gets: at 30% off, you need four times your normal unit sales. At 40% off and a 40% margin, you’d earn nothing on any unit.

Read it this way: at a 50% margin, a 20% discount needs two-thirds more units just to stand still.

## Where to find your margin in Shopify

Use your real numbers, not a guess. Shopify’s [profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports), such as **Gross profit by product**, calculate gross margin as net sales minus cost, divided by net sales. Two cautions from that page:

- Profit only appears for items that had a cost per item recorded when they sold.
- Discounts and refunds reduce net sales, so the margin in the report can be lower than the margin on the product page.

For the table, use the margin at full price: price minus cost per item, divided by price.

## A worked example

This example is illustrative.

You sell a $50 candle that costs you $20. That’s a 60% gross margin, or $30 gross profit per candle. In a normal week you sell 100, for $3,000 gross profit.

You’re thinking about 20% off:

| | Full price | 20% off |
| --- | --- | --- |
| Price | $50.00 | $40.00 |
| Cost per item | $20.00 | $20.00 |
| Gross profit per unit | $30.00 | $20.00 |
| Units for $3,000 gross profit | 100 | 150 |

You need 150 candles, 50% more, to make the same money. That matches the table. If the sale brings in 130 orders, you’re worse off by $400 even though revenue went up from $5,000 to $5,200.

## What the formula misses

The formula only looks at product price and product cost. Real orders carry other costs, and most of them make the picture worse.

- **Shipping you pay for.** If you pay for shipping per order, that cost doesn’t fall when the price does. It eats a bigger share of a smaller profit.
- **Payment fees.** Percentage fees shrink a little with the lower price, but fixed per-transaction fees don’t.
- **Free shipping as part of the offer.** That’s a second discount on top of the price cut. Add the shipping cost to **d** in dollar terms.
- **Free gifts.** The cost is what the gift costs you, not its retail value. A Shopify Buy X get Y discount can make the “get” item free, and customers [add it to the cart themselves](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y).
- **Returns.** Sale orders can still come back. Budget for the returns you normally see.
- **Pulled-forward sales.** Customers who would have bought at full price next week may buy now at the lower price. Those units aren’t extra; they’re the same sale at less profit.

### Adding per-order costs to the example

This example is illustrative. Say each candle order also costs you $8 for packing and the shipping you cover.

- Full price: $50 − $20 − $8 = **$22** per order.
- 20% off: $40 − $20 − $8 = **$12** per order.

Now you need $22 ÷ $12 ≈ 1.83 times the orders, about **83% more**, not 50%. The same discount needs much more volume once fixed per-order costs are in.

## % off vs gift vs bundle at the same value

Not every offer that gives the customer $10 costs you $10. This example is illustrative, using the same $50 candle with a $20 cost.

| Offer | What the customer gets | Customer pays | Your cost | Gross profit per order |
| --- | --- | --- | --- | --- |
| Full price, one candle | Nothing extra | $50 | $20 | $30 |
| $10 off one candle | $10 off | $40 | $20 | $20 |
| Free $10 matches tin (costs you $4) | A $10 item | $50 | $24 | $26 |
| Two candles for $90 | $10 off the pair | $90 | $40 | $50 |

The gift costs you less than the $10 it’s worth to the customer, because you pay cost, not retail. The bundle gives the same $10 but on a bigger basket, so profit per order is higher. Per candle, though, the bundle earns $25 instead of $30; it only helps if the buyer wouldn’t have bought two anyway.

None of this says gifts or bundles always win. It says you should price the offer at your cost before you compare it with a percentage off. Our guides to [free gifts](/blog/shopify-free-gift-with-purchase) and [when to bundle](/blog/when-to-use-shopify-bundles) cover the setup side.

## Mistakes to avoid

- **Using revenue as the goal.** Revenue can rise while gross profit falls, as the candle example shows.
- **Forgetting stacking.** Your 20% off may combine with a welcome code or free shipping. Check the [worst-case basket](/blog/shopify-discount-stacking) first.
- **Using the report margin as your full-price margin.** It already includes past discounts and refunds.
- **Counting the gift at retail.** Use what it costs you.
- **Ignoring per-order costs.** They make every discount more expensive than the table shows.

To choose the offer type, see [percent off or dollars off](/blog/shopify-percentage-vs-dollar-off) and [free shipping or 10% off](/blog/shopify-free-shipping-vs-discount).

Costs going up instead? See [raising prices without losing regulars](/blog/shopify-raise-prices-without-losing-customers). To check real orders, see [finding orders sold at a loss](/blog/shopify-orders-sold-at-a-loss).

## FAQ

### What’s the formula for discount break-even?

Extra sales needed = d ÷ (m − d), where m is your gross margin and d is the discount, both as fractions of price.

### How much should I discount on Shopify?

Pick the smallest discount you think will move the customer, then check the table to see whether you can realistically sell that many more units.

### What if my discount is bigger than my margin?

Then each unit sells at a loss before any other costs, and extra volume makes the loss bigger, not smaller.

### Is a free gift cheaper than a percentage off?

Often, because you pay the gift’s cost rather than its retail value. Run the numbers with your own costs.

### Where do I find my gross margin in Shopify?

In the profit reports, such as **Gross profit by product**, once you’ve recorded a cost per item on your products.

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
