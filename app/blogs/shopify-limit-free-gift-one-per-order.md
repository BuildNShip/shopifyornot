---
title: "Limit a Free Gift to One per Order on Shopify"
description: "Limit a free gift to one per order on Shopify: the setting that caps Buy X get Y, how gift apps count, stacked offers, and a test-cart table to check yours."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Free Gift", "Buy X Get Y", "Hype Discounts", "Troubleshooting"]
keywords: ["limit free gift one per order shopify", "shopify one free gift per order", "shopify buy x get y maximum uses per order", "customers getting multiple free gifts shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-limit-free-gift-one-per-order.webp"
    alt: "Poster reading “One free gift per order” beside a checklist: 1 item – 1 gift; 2 items – 1 gift; 3 items – 1 gift; test – the cart"
---

To limit a free gift to one per order on Shopify, open your **Buy X get Y** discount, tick **Set the maximum number of uses per order** and enter 1. Without that cap the offer can repeat, so a shopper who buys three qualifying items can claim three gifts.

If an app adds the gift, the answer is in how its rule counts.

We’re a Shopify agency, and we don’t build Hype Discounts, the app used as the example here. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield offered a free canvas tote with any bag of coffee at Ridgeline Roasters. She had 80 totes and expected them to last two weeks.

They were gone in four days. One order had six bags of coffee and six totes. The shopper hadn’t cheated: Dana’s discount said buy one, get one free, and nothing in it said “once”.

## Limit the free gift to one per order in Shopify

1. In your Shopify admin, go to **Discounts** and click the gift offer. For a new one, click **Create discount**, then **Buy X get Y**.
2. Under **Customer buys**, set the **Minimum quantity of items** or **Minimum purchase amount**, and choose the products that count.
3. Under **Customer gets**, set the quantity to 1 and choose the gift.
4. Under **At a discounted value**, choose **Free**.
5. Tick **Set the maximum number of uses per order** and enter 1.
6. Click **Save**, then run the test carts below.

Shopify’s [Buy X get Y page](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) says that number is how many times the promotion can apply to each order.

Two things it doesn’t do:

- **It doesn’t stop someone adding more totes.** It limits how many are free. Extra ones are charged at the normal price.
- **It doesn’t add the gift.** Shopify never puts the free item in the cart. Your banner should say “Add a tote to your cart. One free per order.”

### One per order isn’t one per customer

A shopper can come back tomorrow and claim another. For a **discount code**, you can also tick the limit of one use per customer, which Shopify tracks by email address or phone number. Shopify lists that limit for codes, not for automatic discounts.

## Test-cart table

The offer here is a free tote with any bag of coffee. Build each cart yourself and compare.

| Cart | No cap | Cap of 1 |
| --- | --- | --- |
| 1 coffee, 0 totes | Nothing free, no tote in the cart | The same |
| 1 coffee, 1 tote | 1 free | 1 free |
| 3 coffees, 1 tote | 1 free | 1 free |
| 3 coffees, 3 totes | 3 free | 1 free, 2 at full price |
| 0 coffees, 1 tote | Full price | Full price |

The fourth row is the one that matters. If it still gives three free totes after you set the cap, look for a second discount that covers the tote.

## If an app adds the gift: Hype Discounts

Hype has two kinds of gift rule, and they count in different ways. Its [gift with purchase page](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857) covers both.

| Rule | How many gifts |
| --- | --- |
| A separate gift, **Auto-add to cart** | One of every in-stock gift on the list |
| A separate gift, **Let the customer choose** | Up to **products max** |
| **Gifts will be the same as selected products (BXGY)**, no tiers | One free unit for each full **Quantity**, so it repeats |
| BXGY with **Tiered gift quantities** | The amount set in the highest tier reached |

### For a separate gift, such as a tote

1. On the campaign’s **Discount** step, set the minimum under **Customer buys**.
2. Under **Customer gets**, choose **Auto-add to cart** and add **one** gift. If you list three gifts, the shopper gets all three.
3. To offer a choice, use **Let the customer choose** and set **products max** to 1. Another pick then replaces the first. This option needs the **Gift banner** block.
4. Tick **Auto-remove gift when no longer eligible**. It works with auto-add only, and takes the gift out if the cart drops below the minimum.
5. Click **Save**.

The docs don’t say what happens if a shopper raises the gift’s quantity to 2 in the cart. Try it: the second one should cost full price.

### For a free unit of the same product

Without tiers, “buy 2, get 1” gives 2 free when someone buys 4. To hold it at one, tick **Tiered gift quantities** and add a single tier: buy 2, get 1. The docs say the highest tier reached applies, so buying 4 or 6 should still earn 1. Tiers need **Minimum quantity of items**.

Watch how it counts too. **Track by variant** counts each size or color on its own. The docs don’t cover a cart where two different products both qualify, so test that one.

## Why shoppers still get two gifts

If you’ve capped the offer and orders still go out with two gifts, there are probably two offers. Common pairs:

- **A Shopify discount and an app campaign for the same gift.** Each has its own limit. Turn one off.
- **Two gift rules at different spend levels.** With **Multiple rules** on, Hype auto-adds only the gifts of the first auto-add rule the cart meets. But a shopper who adds the other rule’s gift themselves gets that one discounted as well.
- **Cart Goals with every tier rewarded.** Under **Grant reward for all completed goals**, shoppers can claim lower tiers’ gifts too. Choose **Grant reward for the latest completed goal** for one reward only. That also drops free shipping from a lower tier.
- **A code and an automatic offer that combine.** On both, check **Combinations**, and leave **Product discounts** unticked. When two discounts can’t combine, Shopify [applies the best one for the cart](https://help.shopify.com/en/manual/discounts/discount-combinations).

For gifts that get better as the cart grows, follow our [tiered free gift guide](/blog/shopify-tiered-free-gift).

## Keep the gift itself under control

**Make it a separate product.** A gift-only version keeps its stock and sales apart from the tote you sell.

**Hide it from browsing.** Set the gift’s status to [**Unlisted**](https://help.shopify.com/en/manual/products/product-status). Shopify keeps unlisted products out of collections, search and recommendations, but anyone with the direct link can still buy it, so give it a real price. Hype needs the gift to be in stock and on your online store, and its docs don’t mention unlisted products. Test that the gift still gets added.

**Use stock as your safety net.** Set the gift’s stock to the number you’re willing to give away, and turn off selling when it’s out of stock. Hype adds only gifts that are in stock.

## How Dana handles it now

Dana set the maximum uses to 1 and rebuilt the six-bag cart: one tote free, five at full price. Then she checked her other discounts and found an old “free tote” code from spring still active. It would have given a second tote to anyone who had it, so she turned it off.

For the next gift she made a separate gift product, set its stock to 80 and wrote “one per order” in the banner. Before each launch, she tests with three of everything, not just one.

## FAQ

### Why are customers getting more than one free gift?

Usually the Buy X get Y discount has no limit per order, so it repeats for each qualifying item. Tick **Set the maximum number of uses per order** and enter 1. If that’s done, look for a second offer.

### Can I limit a free gift to one per customer?

With a discount code, yes: tick the limit of one use per customer. Automatic discounts in Shopify don’t have that setting. Hype’s docs also say to use a code or link campaign for it.

### Does Shopify remove the extra gifts from the cart?

No. The cap only limits the discount. Extra units stay in the cart at full price unless the shopper removes them.

### How do I give one gift for every $50 spent?

Use Buy X get Y with a minimum purchase amount of $50 and no cap. Shopify’s guide doesn’t show a spend amount repeating, so test $50, $100 and $150 carts.

### What if the free gift doesn’t show up at all?

That’s a different problem. See [free gift not added to cart](/blog/shopify-free-gift-not-added-to-cart).

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Tiered Free Gifts on Shopify: Bigger Cart, Better Gift](/blog/shopify-tiered-free-gift) · [Free Gift Not Added to Cart on Shopify? Fix It](/blog/shopify-free-gift-not-added-to-cart) · [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo)
