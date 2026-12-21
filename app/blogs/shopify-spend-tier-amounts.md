---
title: "How to Choose Spend-and-Save Tiers That Pay Off"
description: "Choose spend and save tiers from your own orders: where to put the first tier, how much to give at each step, and a spreadsheet check to run before you launch."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Tiered Discounts", "Discounts", "Average Order Value", "Hype Discounts"]
keywords: ["spend and save tiers", "spend more save more discount amounts", "tiered discount strategy shopify", "spend and save promotion"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-spend-tier-amounts.webp"
    alt: "Poster reading “Tiers that pay off” beside a checklist: count – your orders; $50 tier – too low; $75 tier – start here; steps – make them wide"
---

Good spend and save tiers start just above where most of your orders already sit, and each step gives back less than you earn on the extra spending. So if most carts are $25 to $75, try a first tier at $75, not at $50 where you’d pay people for what they already do.

This guide is about choosing the numbers. For the clicks, see [how to set up a tiered discount](/blog/shopify-tiered-discount-spend-more-save-more).

We mention Hype Discounts once. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Rules checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s average order at Ridgeline Roasters is about $55. She planned “Spend $50, save $5. Spend $60, save $10. Spend $70, save $15”, because $50 felt close to normal and the steps looked easy.

Then she listed last month’s orders and counted. Ninety-two of the 200 were already $50 or more. She’d be paying nearly half her customers to do nothing new.

## Step 1: Count your orders in bands

An average hides the shape. A $55 average can mean every order is near $55, or many $30 orders and a few big ones.

1. Export last month’s orders from the **Orders** page.
2. Keep one row per order. Orders with several products take several rows, and [**Subtotal** is blank on the extra ones](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).
3. Put the subtotals in column B of a sheet.
4. Count each band:

```
=COUNTIFS(B:B,">=50",B:B,"<75")
```

Leave out sale weeks, wholesale orders and refunds. Here’s Dana’s month (illustrative):

| Subtotal | Orders | Average in the band |
| --- | --- | --- |
| Under $25 | 30 | $17 |
| $25 to $49.99 | 78 | $38 |
| $50 to $74.99 | 52 | $61 |
| $75 to $99.99 | 22 | $86 |
| $100 to $149.99 | 13 | $120 |
| $150 and up | 5 | $190 |

The busy part is $25 to $75: 130 of 200 orders. The first tier belongs at the top of it.

## Step 2: Check what the first tier must earn

Every order already above the line gets the reward for nothing. The orders you move up have to pay for that.

- **Cost of orders already there** = orders at or above the tier × reward
- **Gain per moved order** = added spending × margin − reward
- **Orders you must move** = cost ÷ gain

With a 55% margin, and moved carts landing $3 above the tier:

| First tier | Already there | Cost | Gain per moved order | Must move | Orders in the band just below |
| --- | --- | --- | --- | --- | --- |
| $50, save $5 | 92 | $460 | $3.25 | 142 | 78 |
| $75, save $10 | 40 | $400 | −$0.65 | Never pays | 52 |
| $75, save $5 | 40 | $200 | $4.35 | 46 | 52 |
| $75, save $4 | 40 | $160 | $5.35 | 30 | 52 |
| $75, gift that costs $3 | 40 | $120 | $6.35 | 19 | 52 |

For the $75 rows, the moved cart goes from $61 to $78: $17 more, worth $9.35 at 55%.

Read the last two columns together. The $50 tier needs 142 orders to move, and there are only 78. That can’t work. Saving $5 at $75 needs almost everyone. Saving $4 needs a bit over half, and the small gift about a third.

Nobody can tell you how many will move, but you can rule out versions that need more people than you have. For the gift version, see [free gift with purchase](/blog/shopify-free-gift-with-purchase).

## Step 3: Space the next tiers

Now look only at what changes between one tier and the next.

**Share given back = extra reward ÷ extra spending**

Keep it well below your margin. Compare two ladders, both at a 55% margin:

| Step | Extra spending | Extra reward | Given back | You keep |
| --- | --- | --- | --- | --- |
| **Dana’s first plan** | | | | |
| $50 to $60 | $10 | $5 | 50% | $0.50 |
| $60 to $70 | $10 | $5 | 50% | $0.50 |
| **Wider steps** | | | | |
| $75 to $110 | $35 | $6 | 17% | $13.25 |
| $110 to $150 | $40 | $8 | 20% | $14.00 |

In the first ladder, a shopper adds $10 and Dana keeps 50 cents.

For spacing, make each gap at least the price of one more thing people would add. Dana’s bags are $24 and her mugs $18, so a $35 gap is about two items.

## How many tiers?

Fewer than you’d think. Each new tier also rewards big orders that were coming anyway. Split Dana’s 40 larger orders over the wider ladder:

| Tier | Orders already there | Reward | Cost |
| --- | --- | --- | --- |
| $75 | 25 | $4 | $100 |
| $110 | 10 | $10 | $100 |
| $150 | 5 | $18 | $90 |
| **Total** | 40 | | **$290** |

One tier at $75 costs $160 before anyone moves. Three cost $290. Start with one or two, and add another when you see orders gather just above the last one.

## Avoid the traps at the edges

### Free shipping

Say you offer free shipping from $75, and “spend $75, save $5”. If the $5 brings the counted total to $70, the shopper may lose free shipping and pay more than before.

A free shipping discount counts products [at their discounted price](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) when the two discounts can combine. The safe rule:

**Free shipping minimum ≤ first tier − its reward**

With $75 and $4 off, that’s $71 or less. Then test it: carts at $74, $75 and $80, with both offers on.

### Rewards that add up

If you build tiers as separate Shopify discounts, leave **Order discounts** unticked under **Combinations** on each one. Otherwise a $150 cart could collect every tier. Shopify picks [the best one](https://help.shopify.com/en/manual/discounts/discount-combinations) when they can’t combine.

In Hype, a [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) campaign holds all the tiers. Two **Amount off cart** goals never add up there: the largest applies.

### Percentages on the top tier

“Spend $150, save 15%” is $22.50 at $150 and $90 at $600. A dollar amount can’t grow like that. See [how to cap a discount](/blog/shopify-maximum-discount-amount-cap).

## Step 4: Test the tiers on last month

Before launch, run your ladder over real orders. With subtotals in column B, put this in C2 and copy it down:

```
=IF(B2>=150,18,IF(B2>=110,10,IF(B2>=75,4,0)))
```

Now add up column C. That’s what you’d have given away last month if nobody had changed what they bought. If the total worries you, raise the first tier or lower the reward, and run it again.

### Checklist

- The first tier sits above your busiest bands.
- “Must move” is well under the number of orders just below the tier.
- Each step gives back less than your margin.
- Free shipping still works after the reward.
- Low-margin products, such as grinders, are left out.
- You’ve tested a cart just below, on and above each tier.
- There’s an end date, and a note of last month’s order bands to compare with.

## After the launch

Run the same band count for the sale period. You want fewer orders just below the tier and more just above it.

Compare profit too, not only order value.

## How Dana handles it now

Dana dropped the $50, $60 and $70 plan. She started with one tier, spend $75 and save $4, with free shipping at $70 and grinders left out.

She’ll count the bands again after two weeks. If orders gather between $75 and $90, she’ll add $110. If they don’t, she’ll swap the $4 for a small gift and try again.

## FAQ

### What is a good spend and save amount?

One that gives back less than the margin on the extra spending. If moving up a tier adds $17 at a 55% margin, that’s $9.35, so $4 leaves you something and $10 doesn’t.

### Should the first tier be above my average order value?

Usually, but use the bands, not the average. Put it above the range where most orders fall.

### Is it better to use dollars or percentages for tiers?

Dollars are easier to compare and can’t grow on big carts. Our guide to [percent off or dollars off](/blog/shopify-percentage-vs-dollar-off) goes further.

### Can Shopify do tiers without an app?

Yes, with one automatic discount per tier that can’t combine with the others. The [cap guide](/blog/shopify-maximum-discount-amount-cap) has the steps. An app adds a progress bar and keeps the tiers in one place.

**Related:** [Shopify Tiered Discounts: Spend More, Save More](/blog/shopify-tiered-discount-spend-more-save-more) · [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold) · [20% Off, Up to $50: Cap a Discount on Shopify](/blog/shopify-maximum-discount-amount-cap) · [Percent Off or Dollars Off? Choose the Right Shopify Discount](/blog/shopify-percentage-vs-dollar-off)
