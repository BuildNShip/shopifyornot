---
title: "Keep .99 Prices After a Percentage Discount on Shopify"
description: "Why 15% off $19.99 can show $17.00, and three ways to make Shopify round discounted prices to .99: sale prices by formula, whole-dollar discounts and set prices."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Pricing", "Discounts", "Compare-at Price", "Spreadsheets", "Hype Bundles"]
keywords: ["shopify round discounted price", "keep .99 prices after discount", "shopify discount rounding", "shopify sale price formula csv"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-prices-ending-99-after-discount.webp"
    alt: "Poster reading “Keep the .99” beside a checklist: price – $19.99; 15% off – maybe $17.00; $3 off – $16.99; test – one cart"
---

We found no setting that makes Shopify round discounted prices to .99. A percentage discount gives whatever the arithmetic gives, so to keep the ending, set the sale prices yourself or take a whole-dollar amount off.

The quickest fix is the second one. $3 off $19.99 is $16.99, and any whole-dollar discount keeps the .99 on every price above it.

We’re a Shopify agency, and we don’t build Hype Bundles, which is one option below for packs. That part is based on [its public documentation](https://bundle-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and developer forum, and the Hype Bundles docs, on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Every price at Ridgeline Roasters ends in .99. Dana Whitfield planned 15% off for her spring sampler packs and worked out the sale prices for a banner. On her calculator, $19.99 came to $16.99, so the banner said “Samplers now $16.99”.

Her $24.99 pack came to $21.24, which looked odd. Then she placed a test order for the $19.99 pack and the cart said $17.00. One cent, but the banner was now wrong.

## Why does Shopify round a discounted price to $17.00?

15% of $19.99 is $2.9985. There’s no such thing as 0.85 of a cent, so something has to be rounded, and it matters which number it is:

- **Round the price:** $19.99 − $2.9985 = $16.9915, which rounds to **$16.99**.
- **Round the discount down:** $2.9985 becomes $2.99, and $19.99 − $2.99 = **$17.00**.

A Shopify staff member described the second method on Shopify’s [developer forum](https://community.shopify.dev/t/inconsistent-cents-rounding-on-discounts-across-different-stores/28655/10) in February 2026: percentage discounts are now worked out per unit, with the discount rounded down. Their example is a $46.99 item with 10% off. The discount is $4.69 and the price is $42.30.

That example used an app-style discount, and Shopify’s Help Center doesn’t describe the rounding for ordinary discounts. So treat the table below as what to expect, then check one real cart.

## What common discounts do to .99 prices

The first figure is the calculator answer. The second is what you get if the discount is rounded down.

| Price | 10% off | 15% off | 20% off | 25% off | 30% off |
| --- | --- | --- | --- | --- | --- |
| $14.99 | 13.49 / 13.50 | 12.74 / 12.75 | 11.99 / 12.00 | 11.24 / 11.25 | 10.49 / 10.50 |
| $19.99 | 17.99 / 18.00 | 16.99 / 17.00 | 15.99 / 16.00 | 14.99 / 15.00 | 13.99 / 14.00 |
| $24.99 | 22.49 / 22.50 | 21.24 / 21.25 | 19.99 / 20.00 | 18.74 / 18.75 | 17.49 / 17.50 |
| $29.99 | 26.99 / 27.00 | 25.49 / 25.50 | 23.99 / 24.00 | 22.49 / 22.50 | 20.99 / 21.00 |
| $49.99 | 44.99 / 45.00 | 42.49 / 42.50 | 39.99 / 40.00 | 37.49 / 37.50 | 34.99 / 35.00 |

We ran this for every .99 price up to $499.99 with discounts of 5% to 50%, in steps of 5. When the discount is rounded down, **none** of them ends in .99.

The first figure has a simple rule for discounts under 50%. Round the price up to the next dollar. If your percentage of that is a whole number, the calculator answer ends in .99. 20% of $25 is $5, so $24.99 becomes $19.99. 15% of $25 is $3.75, so it doesn’t.

If a clean $17.00 suits you, stop here. Just put $17, not $16.99, on the banner.

## Way 1: take whole dollars off

This is the easiest way to keep .99 with a discount that starts and ends by itself.

1. Go to **Discounts** and click **Create discount**, then **Amount off products**.
2. Choose **Automatic discount** or **Discount code**.
3. Under **Discount value**, pick **Fixed amount** and enter whole dollars, such as 3.
4. Choose the products or collections it applies to.
5. Turn off **Only apply discount once per order**, so [each item gets the amount off](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount).
6. Set the dates, click **Save** and test a cart.

The catch is that $3 is a different saving on each price: 15% of $19.99, but 6% of $49.99. Group products by price and give each group its own amount:

| Price | Amount off | Sale price | Real saving |
| --- | --- | --- | --- |
| $14.99 | $2 | $12.99 | 13.3% |
| $19.99 | $3 | $16.99 | 15.0% |
| $29.99 | $5 | $24.99 | 16.7% |
| $49.99 | $8 | $41.99 | 16.0% |

Not sure which kind of discount suits your prices? See [percent off or dollars off](/blog/shopify-percentage-vs-dollar-off).

## Way 2: set the sale prices with a formula

If you want a storewide sale with .99 everywhere, change the prices themselves. Put the sale price in **Price** and the old one in **Compare-at price**. You control every cent, and shoppers see it on the product page.

In a spreadsheet, put the regular price in B2 and the discount in F1 as 15%.

**Never less than the advertised discount:**

`=FLOOR(ROUND(B2*(1-$F$1)+0.01,4),1)-0.01`

**The nearest .99, which can be a smaller discount:**

`=ROUND(B2*(1-$F$1)+0.01,0)-0.01`

With 15% off, they give:

| Regular price | Exact 15% off | First formula | Real saving | Second formula | Real saving |
| --- | --- | --- | --- | --- | --- |
| $14.99 | $12.74 | $11.99 | 20.0% | $12.99 | 13.3% |
| $19.99 | $16.99 | $16.99 | 15.0% | $16.99 | 15.0% |
| $24.99 | $21.24 | $20.99 | 16.0% | $20.99 | 16.0% |
| $42.99 | $36.54 | $35.99 | 16.3% | $36.99 | 14.0% |

If your banner says “15% off”, use the first. The second leaves some products at 13% or 14%, which makes the banner untrue. On cheap items, look at the result: rounding down a $6 product can add a lot to the discount.

To load the prices:

1. Export your products and keep an untouched copy.
2. In a second copy, put the old prices in the compare-at price column.
3. Put the formula in a spare column, then paste the results into the price column **as values**, not formulas.
4. Delete the spare column and check that the prices have two decimals and no $ sign.
5. Import three products first, then the rest.

The [compare-at price guide](/blog/shopify-compare-at-price-guide) covers the import and how to undo it. Do read the warnings about blank cells. And don’t run a percentage code on the same products, or you’re back to odd cents.

## Way 3: set a total for packs

For “2 for $33.99”, a percentage will never be neat, because two $19.99 packs come to $39.98.

Hype Bundles has a [**Set price**](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) option in its volume discount: you enter the total for a quantity. It repeats for complete packs, and leftovers stay at the regular price. Fixed bundles and mix and match sets have [the same option](https://bundle-docs.usehype.com/docs/pricing-a-bundle-4c87357d-45d0-43ea-b84d-28d81b20e9c3).

It only covers packs and sets, so it’s no use for a 15% sale on single items. With same-price products, you can also do it without an app: see [2 for $50](/blog/shopify-2-for-50-discount).

## What about other currencies?

Shopify has [price rounding](https://help.shopify.com/en/manual/international/pricing/rounding) for markets, but it solves a different problem. It tidies prices after currency conversion. It needs Shopify Payments, you can’t choose your own ending, and it skips gift cards.

It won’t tidy a discount for you, as far as the docs say:

- **Percentages** come off [the local price the customer sees](https://help.shopify.com/en/manual/markets/discounts-and-gift-cards), so the same odd cents can appear.
- **Fixed amounts** are converted at checkout. Shopify’s example turns $10 into €9.20, so your whole-dollar trick doesn’t hold abroad.

For a big market, use fixed prices for that market with your own sale prices in them.

## Before you print a price

- [ ] Test one unit, then three. Three at $16.99 is $50.97, never .99.
- [ ] Test the cheapest and dearest product in the sale.
- [ ] Copy the price from the cart to the banner, not from a calculator.
- [ ] Say “from” or “15% off” when products differ.
- [ ] Check one order from another market.

## How Dana handles it now

Dana switched the samplers to dollar amounts: $3 off the $19.99 pack and $4 off the $24.99 pack. They now cost $16.99 and $20.99, the banner is right, and the sale ends on its own date.

For her yearly storewide sale, she uses the first formula and a CSV file. She writes banner copy last, with the test cart open beside it.

## FAQ

### Does Shopify round discounted prices up or down?

Shopify staff have said the per-unit discount is rounded down, which leaves the price a fraction of a cent higher. The Help Center doesn’t spell it out for every discount type, so check a cart.

### How do I make every sale price end in .99?

Set the prices yourself with the formula above, and use the compare-at price to show the old one. A percentage discount can’t be told to end in .99.

### Will 20% off keep my .99 prices?

On a calculator, yes, if the next whole dollar divides by 5: $19.99 becomes $15.99. In the cart you may see $16.00 instead.

### Why is my order total a cent different from my calculator?

Each item can be rounded on its own before the lines are added. Work out one unit first, then multiply.

### Do prices need to end in .99?

No. Whole-dollar prices with a 10%, 20% or 25% discount are easier: $20 becomes $18, $16 or $15 with no rounding at all.

**Related:** [Shopify Compare-at Price: Set It, Show It, Fix It](/blog/shopify-compare-at-price-guide) · [Percent Off or Dollars Off? Choose the Right Shopify Discount](/blog/shopify-percentage-vs-dollar-off) · [2 for $50 on Shopify: How to Set a Multi-Buy Price](/blog/shopify-2-for-50-discount) · [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing)
