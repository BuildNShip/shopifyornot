---
title: "Require Both 3 Items and a $100 Spend for a Discount"
description: "A Shopify discount takes a minimum quantity or a minimum amount, not both. See how to get the same result with one collection, plus test carts and app options."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Minimum Purchase", "Collections", "Hype Discounts", "Shopify Functions"]
keywords: ["shopify discount minimum quantity and amount", "shopify discount two conditions", "shopify minimum quantity and minimum purchase", "shopify discount minimum items and spend"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-discount-minimum-quantity-and-spend.webp"
    alt: "Poster reading “3 items and $100” beside a checklist: quantity – 3 or more; spend – $100 or more; Shopify – picks one; so – test the cart"
---

You can’t set both on one Shopify discount. A Shopify discount with a minimum quantity and amount together isn’t a native option: you pick **Minimum purchase amount** or **Minimum quantity of items**. But if you control which products are in the offer, one of the two rules can enforce the other.

For “3 items and $100”, put only items priced under $50 in the offer and set a $100 minimum. Two items can’t reach $100, so every cart that qualifies has at least three.

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wanted a gift-season offer at Ridgeline Roasters: 10% off when a shopper buys at least 3 items *and* spends at least $100. She wanted people to fill a box, not buy one expensive grinder.

In Shopify, she could tick only one minimum. With 3 items, someone got 10% off three $20 mugs. With $100, someone got it on a single $150 grinder.

## Why one minimum isn’t enough

Shopify’s [amount off guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) lists the two minimums as alternatives. Buy X get Y has [the same choice](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) under **Customer buys**.

Here’s what each minimum does with five test carts:

| Cart | Total | Should it qualify? | Minimum 3 items | Minimum $100 |
| --- | --- | --- | --- | --- |
| 3 mugs at $20 | $60 | No | Yes, wrong | No |
| 5 bags at $18 | $90 | No | Yes, wrong | No |
| 2 kettles at $60 | $120 | No | No | Yes, wrong |
| 1 grinder at $150 | $150 | No | No | Yes, wrong |
| 3 carafes at $36 | $108 | Yes | Yes | Yes |

Each rule alone lets through two carts it shouldn’t.

Two discounts don’t fix it either. If you make one discount with the item minimum and another with the spend minimum, each checks only its own rule. A cart that meets one still gets that one.

## Option 1: A spend minimum on items under $50

This is the better fix for most stores. The price limit comes from a small sum:

**Highest item price must be below: spend ÷ (items − 1)**

For 3 items and $100, that’s $100 ÷ 2 = $50. Two items under $50 come to less than $100, so a qualifying cart needs a third.

1. Go to **Products** > **Collections** and click **Add collection**.
2. Change the source’s drop-down menu from **Products** to **Variants**.
3. Click **Add condition**, choose the price, and set it to less than 50.
4. Leave the collection unpublished if you need it only for the discount, and click **Save**.
5. Go to **Discounts** > **Create discount** > **Amount off products**.
6. Choose **Discount code** or **Automatic discount**, and enter 10 as the percentage.
7. Under **Applies to**, choose **Specific collections** and add your collection.
8. Choose **Minimum purchase amount** and enter 100.
9. Set **Combinations** and **Active dates**, click **Save**, then run the test carts below.

**Why Variants and not Products?** Shopify says a condition in a **Products** source is true [if any variant matches](https://help.shopify.com/en/manual/products/collections/conditions), and the product comes in with all its variants. A coffee with an $18 bag and a $90 sack would bring in the sack too. A **Variants** source adds only the sizes under $50.

**Why Amount off products?** Its minimum counts [only the products the discount applies to](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount). An **Amount off orders** discount counts the whole cart, so the grinder would qualify on its own again.

### Test it

| Cart | Counts toward $100 | 10% off? |
| --- | --- | --- |
| 2 items at $49 | $98 | No |
| 3 mugs at $20 | $60 | No |
| 5 bags at $18 | $90 | No |
| 1 grinder at $150 | $0, not in the collection | No |
| 3 carafes at $36 | $108 | Yes: $10.80 off |
| 6 bags at $18 | $108 | Yes: $10.80 off |
| 3 carafes at $36 and 1 grinder | $108 | Yes, on the carafes only: $10.80 off |

The trade-off is the last row. Items of $50 or more neither count nor get the discount, so say it in the offer: “10% off when you spend $100 on items under $50.”

## Option 2: An item minimum on pricier items

Turn it round when your range is more expensive. If every item costs at least a third of $100, any three of them reach it:

**Lowest item price must be at least: spend ÷ items**

$100 ÷ 3 is $33.34, rounded up. So make a collection of variants priced above $33.33, and set **Minimum quantity of items** to 3.

| Cart | Total | 10% off? |
| --- | --- | --- |
| 3 at $34 | $102 | Yes: $10.20 off |
| 2 kettles at $60 | $120 | No, only 2 items |
| 1 grinder and 2 mugs at $20 | $190 | No, the mugs aren’t in the collection |

The weak spot is another discount. Suppose the three $34 items already have 20% off from a sale that combines with this one. They now come to $81.60, but there are still three, so they qualify.

Option 1 holds up better, because a lower price never lets fewer items reach $100. For how earlier discounts change a minimum, see [minimum spend before or after discounts](/blog/shopify-minimum-spend-before-after-discount).

## Option 3: Reward each rule separately

If “both” is a preference, not a rule, split the reward. Give 5% off products for 3 items, and 5% off the order for $100, and let the two combine. A shopper who does both gets nearly 10%; a shopper who does one gets half.

With three $36 carafes, $108 drops to $102.60 after the first 5%. That’s still over $100, so the second 5% applies and the shopper pays $97.47.

Watch the edge: an order minimum has to be met both before and after product discounts. A $102 cart falls to $96.90 and misses the second reward.

## Can an app check both?

It depends on the app, so ask before you install.

**Hype Discounts can’t, as documented.** We’re a Shopify agency, and we don’t build Hype Discounts. This is an independent reading of [Hype’s public documentation](https://discount-docs.usehype.com/). An [Order Discount](https://discount-docs.usehype.com/docs/order-discount-26dd9cc4-ed4e-415b-b591-f489685c2555) takes a minimum amount or a minimum quantity. Each tier of a [Volume Discount](https://discount-docs.usehype.com/docs/volume-discount-135c26ec-9dd8-4749-bb32-97cd87724ecf) takes one or the other too. Putting [several discounts in one campaign](https://discount-docs.usehype.com/docs/several-discounts-in-one-campaign-aa203b67-ab26-49fd-89b4-2a395513ff6b) doesn’t join their minimums; each has its own.

**A custom rule can.** Shopify’s [discount types page](https://help.shopify.com/en/manual/discounts/discount-types) points stores that need multi-step logic to discount apps, to Checkout Blocks on Plus, or to a custom app. Behind most of these are Shopify Functions, code that runs when Shopify works out the discount. A [discount Function](https://shopify.dev/docs/api/functions/latest/discount) can read each cart line’s quantity and cost, so a developer can require both.

Who can use one [depends on your plan](https://shopify.dev/docs/apps/build/functions):

| Type of app | Plans |
| --- | --- |
| Public app from the App Store with Functions | Any plan |
| Custom app with Functions | Shopify Plus only |

A question to send an app’s developer: “Can one discount require at least 3 items and at least $100, counted on the same products?”

## Tell shoppers one rule

“Spend $100 on items under $50 and get 10% off” is one clear rule. “Buy 3 and spend $100” is two to work out at the cart.

A minimum on a discount never blocks an order, either. To refuse small orders, you need [an order minimum](/blog/shopify-order-minimums-purchase-limits).

## How Dana handles it now

Dana chose Option 1. Her “Gift box picks” collection holds every variant under $50, and the discount asks for $100 from that collection. The banner says “Spend $100 on gift box picks, get 10% off”, with no mention of three items, because the prices take care of that.

When she changes the numbers, she redoes the sum first. For $120 and 4 items, the limit becomes $120 ÷ 3 = $40. Then she runs the same test carts before the offer goes out.

A minimum quantity counts any two items. For a specific pair, see [two products bought together](/blog/shopify-discount-two-products-together).

## FAQ

### Can a Shopify discount have a minimum quantity and a minimum amount?

No. Shopify’s own discounts take one or the other. You can get the same result by limiting which prices are in the offer, or with an app or custom rule that checks both.

### Does the minimum count the whole cart?

For amount off products, only the products in the offer count. For amount off orders, the whole cart counts.

### Do I need Shopify Plus for a two-condition discount?

Not for a public app from the App Store. A custom app built with Shopify Functions needs Plus.

### What if prices change after I set this up?

A collection built on a price condition picks products by their current price. If you picked items by hand, check them after every price change.

**Related:** [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount) · [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits) · [Shopify Tiered Discounts: Spend More, Save More](/blog/shopify-tiered-discount-spend-more-save-more)
