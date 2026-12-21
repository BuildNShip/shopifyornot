---
title: "Shopify Buy X Get Y and BOGO Offers That Add Free Items"
description: "Part 5 of our Black Friday discounts series: set up a Shopify buy X get Y or BOGO deal that adds the free item to the cart, with variant tracking and tiers."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "BOGO", "Tutorial"]
keywords: ["shopify buy x get y", "shopify bogo discount", "shopify buy x get y auto add to cart", "shopify buy x get y not working", "Hype Discounts BXGY"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-buy-x-get-y-bogo.webp"
    alt: "Poster-style cover: “Buy two, the third’s on us” in teal beside three coffee bags, the third marked free."
---

A Shopify buy X get Y offer is easy to explain on a banner and easy to get wrong in the cart. If the free item doesn’t appear, shoppers assume the deal is broken, and they’re often right. This part covers Hype’s buy X get Y option inside Gift with Purchase, which adds and removes the free units as the cart changes.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 10, 2026.** This is part 5 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 4](/blog/shopify-sitewide-and-collection-discounts), Dana set 20% off her coffee and 10% off her brewing gear.

Her regulars buy coffee in batches before the holidays, and she wanted an offer just for them: buy 2 bags, get 1 free. The last time she tried a deal like that, customers had to add the third bag themselves, and Marcus spent the Monday after answering emails from people who hadn’t.

She decided to run it as a separate Cyber Monday campaign where the free bag goes into the cart on its own.

## Why it matters for BFCM

“Buy 2, get 1 free” only works if shoppers see the free item in their cart. When they have to add it themselves, some forget and some add the wrong one. A rule that adds the free unit automatically, and removes it when the cart no longer qualifies, avoids both.

## When to use it

- **The free item is more of what they bought:** buy X get Y, covered here.
- **The free item is something else,** like a mug with a coffee order: a regular free gift ([part 6](/blog/shopify-free-gift-with-purchase)).
- **You want a percentage off for buying more,** not a free unit: a Volume Discount ([part 9](/blog/shopify-volume-quantity-discounts)).
- **You want a fixed price for a quantity, like “2 for $50”:** Hype can’t do that. Volume tiers take a percentage or an amount off.

## Which buy X get Y offer fits?

These rows come from Hype’s “Which discount type should I use?” page:

| You want | Use | How |
| --- | --- | --- |
| Buy one, get one free | Gift with Purchase | **Gifts will be the same as selected products (BXGY)** |
| Buy 5 get 1, buy 9 get 3 | Gift with Purchase | BXGY with **Tiered gift quantities** |
| Buy 4, get 2 of the same item at 70% off | Gift with Purchase | BXGY with **Tiered gift quantities** and **Percentage** |
| Buy any 2 shirts, get a free tote | Gift with Purchase | The shirts under **Customer buys**, the tote under **Customer gets** |

The last row is a regular free gift ([part 6](/blog/shopify-free-gift-with-purchase)).

If the second item is discounted rather than free, see [buy one, get one 50% off](/blog/shopify-buy-one-get-one-half-off).

## How to set up buy X get Y on Shopify

Start with a Gift with Purchase discount on the campaign’s **Discount** step:

1. Choose your **Target markets**.
2. Set a **Minimum quantity of items** under **Customer buys**.
3. Tick **All products and collections**, or click **Add Products / Collections**.
4. Under **Customer gets**, tick **Gifts will be the same as selected products (BXGY)**.
5. Choose **Track by variant** or **Track by product**.
6. Tick **Tiered gift quantities** if you want to give more at higher quantities.
7. Choose **Free**, **Percentage** or **Amount off each** under **At a discounted value**.
8. Click **Save**.

Gift with Purchase needs the app embed: see [part 2](/blog/shopify-automatic-discount-vs-code).

### Track by variant vs track by product

| Setting | What it does | Example |
| --- | --- | --- |
| **Track by variant** (the default) | Counts each variant on its own, both to qualify and for the free unit | Quantity 2: 2 large earn 1 large free. 1 small and 1 large earn nothing |
| **Track by product** | Counts all variants of a product together | Quantity 2: 1 small and 1 large earn 1 free |

### Tiers and quantities

| Setting | What it does | Example |
| --- | --- | --- |
| **No tiers** | Each full **Quantity** earns one free unit | Quantity 2: buy 4, get 2 |
| **Tiered gift quantities** | Click **Add tier** for each Buy and get pair. The highest tier reached applies. Needs **Minimum quantity of items** | Buy 5 get 1, buy 9 get 3: buying 9 earns 3 |

### Buy one get one vs buy two get one

With no tiers, Hype’s rule is that each full **Quantity** earns one free unit, and the docs’ one example is “Quantity 2: buy 4, get 2”. That’s buy two, get one free, repeated. For a buy one, get one, the same rule suggests a quantity of 1, but the docs don’t show that case, so place a test order to check how many free units a cart of 2 or 4 gets before you launch.

For a deal at half price rather than free, choose **Percentage** with 50 under **At a discounted value** instead of **Free**.

### Minimum purchase amount works differently

If you use **Minimum purchase amount** instead of a quantity, Hype doesn’t add the free unit. The shopper adds it, and checkout discounts it. For an offer that adds the free item to the cart on its own, use **Minimum quantity of items**.

## Showing the offer

BXGY rules have no gift list, so the **Gift banner** stays hidden. To tell shoppers about the deal, use a block that works with every discount type, such as the **Announcement Bar** or **Toast (Pop-up)**. [Part 12](/blog/shopify-black-friday-announcement-bar) covers both.

## Buy X get Y not working? Check these

- **The free unit stays at full price:** another product discount is already on that line. Exclude it from the other discount.
- **Nothing was added:** check that the rule uses **Minimum quantity of items**, not **Minimum purchase amount**, and that the cart meets it on the variant or product you’re tracking.
- **It fails only at POS:** automatic campaigns run only at POS Pro locations, and gift auto-add runs only on your online store ([part 13](/blog/shopify-pos-and-international-discounts)).

## Good to know

- **Hype adds and removes free units** of what the shopper bought as the cart changes.
- **A variant of the gift you didn’t pick is charged at its regular price.**
- **Hype can’t discount a single variant on its own;** campaigns target products and collections.
- **Items in a Shopify Buy X get Y discount can’t take another product discount,** according to the docs. On Shopify Plus, the “get” items can.

## How Dana uses it now

Dana set a **Minimum quantity of items** of 2, kept **Track by variant** so two 12 oz bags of the same coffee earn a third 12 oz bag, and set the free unit to **Free**. She added an Announcement Bar that says “Buy 2 bags, get 1 free.” Next she wanted a free mug for bigger orders, which is part 6.

To turn this into a set price, see [2 for $50 on Shopify](/blog/shopify-2-for-50-discount).

To cap how often it repeats, see [one free gift per order](/blog/shopify-limit-free-gift-one-per-order).

For a saving on a pair, see [discounts when two products are bought together](/blog/shopify-discount-two-products-together).

For a surprise item as the reward, see [mystery gift promotions](/blog/shopify-mystery-gift-promotion).

For what to refund when one item comes back, see [returns on discounted orders](/blog/shopify-return-discounted-order).

## FAQ

### How do I set up a BOGO discount on Shopify?

In Hype, create a Gift with Purchase discount, tick **Gifts will be the same as selected products (BXGY)** and choose **Free**. Each full **Quantity** earns one free unit; the docs’ example is quantity 2 (buy 4, get 2). They don’t show a quantity of 1, so place a test order before launch.

### Can Shopify buy X get Y add the free item to the cart automatically?

With Hype’s BXGY option and a **Minimum quantity of items**, Hype adds and removes free units as the cart changes. With **Minimum purchase amount**, the shopper adds the free unit themselves.

### Why is my Shopify buy X get Y not working?

Common causes are another product discount already on the line, a minimum purchase amount instead of a quantity, or **Track by variant** when shoppers mix variants.

### Can I do “2 for $50” on Shopify with Hype?

No. The docs list a fixed price for a quantity as something Hype can’t do. Volume tiers take a percentage or an amount off.

**Next:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase).
