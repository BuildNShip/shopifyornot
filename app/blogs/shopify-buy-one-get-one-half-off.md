---
title: "Buy One, Get One 50% Off on Shopify: Setup"
description: "How to set up buy one get one 50 off on Shopify without an app, which item gets the discount, what four items cost, and why 25% off two isn’t the same deal."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "BOGO", "Buy X Get Y", "Hype Discounts", "Tutorial"]
keywords: ["buy one get one 50 off shopify", "shopify bogo half off", "shopify buy one get one half price", "shopify second item 50% off"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-buy-one-get-one-half-off.webp"
    alt: "Poster reading “Buy one get one 50%” beside a checklist: shirt 1 – $40; shirt 2 – $20; you pay – $60; set limit – uses per order"
---

You can run a buy one, get one 50% off offer on Shopify without an app. Create a **Buy X get Y** discount, set the customer to buy 1 and get 1, and choose **Percentage** with 50. The shopper adds both items to the cart, and when both come from the same collection, an automatic discount takes half off the cheaper one.

The details that trip people up are which item gets the discount, what happens with three or four items, and whether “25% off two” would do the same job. It often wouldn’t.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wanted a January mug offer at Ridgeline Roasters: buy one, get one 50% off, across the whole mug collection. Her mugs run from $18 to $32.

A friend told her to set 25% off two or more, since “it’s the same thing”. She tried it on a cart with the $32 mug and the $18 one, and the discount came out higher than her banner promised.

## Set up buy one get one 50 off on Shopify

1. In your Shopify admin, go to **Discounts** and click **Create discount**.
2. Click **Buy X get Y**.
3. Under **Method**, choose **Automatic discount** and enter a **Title**. Shoppers see it in their cart.
4. Under **Customer buys**, choose **Minimum quantity of items** and enter 1.
5. Under **Any items from**, choose **Specific collections** and add the collection.
6. Under **Customer gets**, enter a quantity of 1 and add the same collection.
7. Under **At a discounted value**, choose **Percentage** and enter 50.
8. To limit the deal to one pair, tick **Set the maximum number of uses per order** and enter 1.
9. Set **Eligibility**, **Combinations** and **Active dates**.
10. Click **Save**.

Shopify’s [Buy X get Y page](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) covers the same steps for discount codes and the mobile app. Each side of the offer takes up to 100 products or 100 collections, so use a collection for a long list.

## Which item gets the 50% off?

For an automatic discount with the same collection on both sides, Shopify says the lower-priced item is the one discounted. So with a $32 mug and an $18 mug, the shopper pays $32 plus $9.

That works in your favor, but say it plainly: “Buy one, get one 50% off. Discount applies to the item of equal or lesser value.”

## The shopper has to add both items

Shopify never adds the second item. A shopper with one mug pays full price and may not know why. Two things help:

- Put the instruction in the banner: “Add any 2 mugs. The second is 50% off.”
- Link the banner to the collection, so the second mug is one click away.

## Why 25% off two isn’t the same

Half off one of two equal items is 25% off the pair. That’s where the shortcut comes from, and at equal prices it’s right. With different prices or an odd number of items, the two offers separate.

| Cart | Buy one, get one 50% off | 25% off when you buy 2 or more |
| --- | --- | --- |
| Two $20 mugs | $30.00 | $30.00 |
| $32 mug and $18 mug | $41.00 | $37.50 |
| Three $20 mugs | $50.00 | $45.00 |
| Four $20 mugs, no use limit | $60.00 | $60.00 |

With mixed prices, 25% off includes the expensive item, so you give away more. With three items, BOGO leaves the third at full price, while the percentage covers all three.

Neither is wrong. A quantity discount is easier to understand and shows well as a price table; our [volume discount guide](/blog/shopify-volume-quantity-discounts) sets one up. Just don’t advertise one and build the other.

## What happens with four items?

It depends on the use limit in step 8.

- **No limit:** the deal can repeat, so four $20 mugs make two pairs. The total is $60.
- **Limit of 1:** one pair gets the deal. Four $20 mugs cost $70.

With four *different* prices, Shopify’s page doesn’t say how it pairs them. For $32, $28, $20 and $18, half off the two cheapest is $19 off, and half off one item from each pair by price is $23 off. Build that cart and look before you print the terms.

## What the offer costs you

This example is illustrative: a $20 mug that costs you $8.

| Order | Customer pays | Your cost | Gross profit |
| --- | --- | --- | --- |
| One mug, full price | $20 | $8 | $12 |
| Two mugs, BOGO 50% off | $30 | $16 | $14 |
| Two mugs, full price | $40 | $16 | $24 |

You earn $2 more than on a single mug, and $10 less than from someone who would have bought two anyway. So the offer suits products people normally buy one at a time.

## Can a sale or a code stack on it?

On every plan except Shopify Plus, products in a Buy X get Y discount [can’t take another product discount](https://help.shopify.com/en/manual/discounts/discount-combinations). Shopify gives the shopper whichever overall discount is better. An order discount or free shipping can still apply on top, if both discounts allow it under **Combinations**.

A compare-at price is different. It isn’t a discount, so half off comes off the reduced price. Leave sale items out of the collection if that’s too much.

## Doing it with Hype Discounts

We’re a Shopify agency, and we don’t build Hype Discounts. This section is based on [Hype’s public documentation](https://discount-docs.usehype.com/).

Hype’s buy X get Y option lives inside Gift with Purchase. It treats the second item as **more of what the shopper bought**. That makes it a good fit for “buy one bag, get another bag of the same coffee half off”, and a poor fit for “any two mugs”.

1. On the campaign’s **Discount** step, add a Gift with Purchase discount.
2. Under **Customer buys**, set the minimum and choose the products.
3. Under **Customer gets**, tick **Gifts will be the same as selected products (BXGY)**.
4. Choose **Track by variant**, or **Track by product** so a small and a large count together.
5. Under **At a discounted value**, choose **Percentage** and enter 50.
6. Click **Save**.

Think about the minimum in step 2. With **Minimum quantity of items**, Hype [adds and removes units as the cart changes](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857). The docs describe those units as free. A half-price item still costs the shopper money, so check whether a second one lands in the cart by itself, and whether you’re happy with that. With **Minimum purchase amount**, Hype doesn’t add it; the shopper does, and checkout discounts it.

The docs don’t show a “buy 1, get 1 at 50%” example, so test carts of one, two and four.

For any two items across a collection, Shopify’s own discount in the first section is the simpler choice. For free second items, see our [buy X get Y guide](/blog/shopify-buy-x-get-y-bogo).

## How Dana handles it now

Dana deleted the 25% discount and made the automatic Buy X get Y one. The $32 and $18 cart now totals $41, which matches her banner. She set the limit to one pair per order, because she’d rather sell a few mugs to many people.

Before each multi-buy offer she fills three carts: two items at the same price, two at different prices, and four. If the totals match the banner, it goes live.

## FAQ

### How do I make the second item 50% off on Shopify?

Create a **Buy X get Y** discount with a buy quantity of 1, a get quantity of 1 and a **Percentage** of 50. Both items must be in the cart.

### Is buy one, get one 50% off the same as 25% off?

Only when the items cost the same and come in pairs. With different prices, 25% off everything gives away more than half off the cheaper item.

### Can customers mix different products?

Yes. Use the same collection under **Customer buys** and **Customer gets**. An automatic discount then applies to the lower-priced item.

### How do I limit it to one per order?

Tick **Set the maximum number of uses per order** and enter 1. For one use per customer, make it a discount code and tick the one-per-customer limit.

### Why isn’t my buy one, get one 50% off working?

Check that both items are in the cart and in the chosen collection, and that no better product discount is already on them.

**Related:** [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo) · [Bundle, Quantity Break or BOGO: Which Offer Fits?](/blog/shopify-bundle-vs-quantity-break-vs-bogo) · [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount)
