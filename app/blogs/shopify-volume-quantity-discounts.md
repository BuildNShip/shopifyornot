---
title: "Shopify Volume Discounts and Quantity Breaks"
description: "Part 9 of our Black Friday discounts series: set up Shopify volume discounts with quantity tiers, choose same product or any mix, and pick a selector or table."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Volume Discounts", "Tutorial"]
keywords: ["shopify volume discount", "shopify quantity discounts", "shopify bulk discount", "shopify discount based on quantity", "Hype Discounts volume discount"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-volume-quantity-discounts.webp"
    alt: "Poster-style cover: “Three bags beat one” in navy beside a price table for one, two and three bags of coffee."
---

A Shopify volume discount lowers the price as the shopper buys more: buy 3 and save 10%, buy 5 and save 20%. It suits products people buy in multiples, and it gives a shopper a reason to add one more before checkout. Hype Discounts runs these as a Volume Discount, with blocks that show the tiers on the product page.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 9 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 8](/blog/shopify-tiered-discount-spend-more-save-more), Dana built a Cyber Monday ladder: free shipping at $50, 10% off at $100 and a free dripper at $200.

Her bags were the gap. Every holiday, a handful of customers stock up: an office manager ordering five bags, a shopper buying a different roast for each relative. They paid the same per bag as someone buying one, and nothing on the product page told them otherwise.

She decided that on Cyber Monday her coffee would drop in price by the bag, across any mix of roasts: 10% off at 3 bags, 20% off at 5.

## Why it matters for BFCM

A volume discount rewards stock-up buyers, and a tier table on the product page tells them before they choose a quantity. The trade-off is plain: every unit in a tier sells for less, so set tiers your margin can carry.

## When to use it

- **A lower price for more units:** Volume Discount, this part.
- **A free extra unit instead of a percentage:** buy X get Y, in [part 5](/blog/shopify-buy-x-get-y-bogo).
- **Rewards based on cart total, not quantity:** a Cart Goals ladder, in [part 8](/blog/shopify-tiered-discount-spend-more-save-more).
- **A flat percentage on a whole collection:** Multi Products Discount, in [part 4](/blog/shopify-sitewide-and-collection-discounts).
- **A fixed price like “2 for $50”:** Hype can’t do this. Volume tiers take a percentage or an amount off.

## How to set up a volume discount on Shopify

Create a campaign with **Volume Discount** as its type. Title, code and **Active dates** are on **Common settings**. On the **Discount** step:

1. Choose your **Target markets**.
2. Keep **All products and collections** under **Applies to items from**, or untick it and click **Add Products / Collections**.
3. Click **Exclude Products / Collections** to leave items out.
4. Choose **Buy more of the same product** or **Buy any mix of selected products** under **Apply discount when**.
5. Set a **Minimum quantity of items** or **Minimum purchase amount** under **Customer Buys** in **Tier 1**.
6. Choose **Percentage** or **Amount** under **Customer Gets**.
7. Enter the **Discount Value**.
8. Click **Add Tier** for each further tier.
9. Click **Add discount** to add another group of products, and repeat from step 2.
10. Click **Save**.
11. Add a block on the **Campaign blocks** step.

The blocks need the Hype: Discounts app embed.

## Same product or any mix?

This choice changes who gets the discount. The docs use shirts; here it is with Dana’s coffee. Tiers: buy 3 get 10% off, buy 5 get 20% off. The cart holds 3 bags of an Ethiopian roast and 2 bags of a Colombian.

| Apply discount when | Result |
| --- | --- |
| **Buy more of the same product** | The Ethiopian bags get 10% off. The Colombian bags get nothing |
| **Buy any mix of selected products** | The cart counts as 5, so all five bags get 20% off |

A tier is a minimum: it applies from that number up, and the shopper gets the tier that saves the most.

## Selector or table?

Two blocks show the tiers on product pages:

| | Volume discount selector | Volume discount table |
| --- | --- | --- |
| What shoppers see | Tiers to pick from, and a button that adds the chosen tier | A read-only list of tiers |
| Settings | **Layout** (**Tiles, side by side** or **Stack, one option per row**), **Header**, **Strike off original price**, and a **Title** per tier | **Header**, and **Eligibility** and **Discount** text per tier |
| Badge | **Show badge on tier**, with **Badge text** and **Tier** | None |
| Add to cart | Has its own button. Your theme’s button stays on the page | Adds nothing to the cart |

The selector’s badge does two things: the tier you choose starts selected, and the badge only shows while it’s selected. A badge such as “Most popular” on the 3-bag tier steers shoppers there without hiding the others.

![The Hype Discounts volume discount selector and gift claim blocks on a product page.](/blog/hype/every-discount-type.webp)

*Image: Hype Discounts App Store listing.*

## Variants in the selector

The selector adds the variant chosen on the product page. When the product has more than one variant in stock, tiers of 2 or more open a picker with one row per unit, so a shopper can mix variants, for example two bag sizes. Each row starts on the variant already chosen.

## Amount off: per item or once?

With **Amount** as the discount, **Applies to each item** appears. Ticked, a $5 tier takes $5 off every unit. Unticked, the $5 comes off once. For per-bag pricing, tick it.

## What it can’t do

- **A fixed price for a quantity,** like “2 for $50”. Tiers take a percentage or an amount off.
- **Different prices for groups in one cart,** like “groups of 3 at 30%, then groups of 2 at 20%”.
- **A single variant.** Campaigns target products and collections, so a match covers every variant. To discount one variant, make it its own product.

## Good to know

- **A product in two discounts:** the blocks show the first one, so it’s simplest to keep each product in one volume discount.
- **[Hype Bundles](/blog/shopify-quantity-breaks-hype-bundles) also runs volume discounts.** If you use both apps, use one app per product so two discounts don’t target the same items.
- **Minimum purchase amount tiers** show in the selector as the fewest units of the chosen variant that reach the amount.

## How Dana uses it now

Dana’s Cyber Monday campaign gives 10% off 3 bags and 20% off 5, on **Buy any mix of selected products**, with a selector on each coffee page and a “Most popular” badge on the 3-bag tier. Now she had several offers running the same weekend, and needed to know how they’d add up, which is part 10.

For a set price such as 2 for $50, see [multi-buy prices on Shopify](/blog/shopify-2-for-50-discount).

Need the deal to repeat for each full pack? See [a discount for every 3 items](/blog/shopify-discount-every-3-items).

For shops that resell your products, see [wholesale discounts for a small store](/blog/shopify-wholesale-discount-small-store).

## FAQ

### How do I set up quantity discounts on Shopify?

With Hype Discounts, create a Volume Discount campaign, add a tier for each quantity with its discount, and add a volume discount selector or table to product pages.

### Can a Shopify volume discount count different products together?

Yes. Choose Buy any mix of selected products, and the cart’s eligible items count together toward each tier.

### Can I sell 2 for $50 on Shopify with Hype?

No. Volume tiers take a percentage or an amount off, not a fixed price for a quantity.

### Can I use Hype Discounts and Hype Bundles volume discounts together?

Yes, on different products. The docs advise one app per product so two discounts don’t target the same items.

**Next:** [Combine Several Shopify Discounts in One BFCM Sale](/blog/shopify-combine-multiple-discounts).
