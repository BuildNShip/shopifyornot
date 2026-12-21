---
title: "Discount That Repeats for Every 3 Items on Shopify"
description: "Set up a Shopify discount for every 3 items: see what the 4th item costs, how repeating packs differ from quantity tiers, and prices for 1 to 7 items."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Quantity Discounts", "Buy X Get Y", "Hype Bundles", "Pricing"]
keywords: ["shopify discount every 3 items", "shopify 3 for 30% off", "shopify repeating quantity discount", "shopify buy 3 discount 4th item full price"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-every-3-items.webp"
    alt: "Poster reading “Every 3 items discount” beside a checklist: 3 items – 1 pack; 4 items – 1 pack + 1; 6 items – 2 packs; test – the leftovers"
---

For a Shopify discount on every 3 items, where 6 items get the deal twice and a 4th item stays at full price, use **Buy X get Y** with no limit on uses per order. A normal quantity discount works differently: once the cart reaches 3, every item gets the discount, including the 4th and 5th.

**Steps checked against Shopify’s Help Center, shopify.dev and the Hype docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield advertised “3 for 30% off” on $20 coffee tins at Ridgeline Roasters. She set 30% off with a minimum of 3 items and tested three tins: $42, correct.

Then an order came in for five. All five were 30% off, for $70. Dana had meant 30% off each set of three, with extra tins at $20, which would have been $82.

## Should the 4th item get the discount?

- **Tier:** reach 3 and *everything* is 30% off. The 4th and 5th items are too.
- **Repeating pack:** each *full set* of 3 is 30% off. Leftover items cost full price until they complete the next set.

Here’s what each one charges for $20 items:

| Items | Full price | Tier: 30% off all from 3 | Repeating: 30% off every full 3 |
| --- | --- | --- | --- |
| 1 | $20 | $20 | $20 |
| 2 | $40 | $40 | $40 |
| 3 | $60 | **$42** | **$42** |
| 4 | $80 | $56 | $62 |
| 5 | $100 | $70 | $82 |
| 6 | $120 | **$84** | **$84** |
| 7 | $140 | $98 | $104 |

They match at 3 and 6, which is why a quick test misses the difference. **Always test 4 and 5.**

Which to choose:

- **Tier** is easier to explain and rewards people who buy an odd number. It costs you $12 more on five tins.
- **Repeating** protects your margin and nudges people to the next full set. In the table, the 6th tin adds only $2 to an $82 cart.

## Set up a tier in Shopify

1. Go to **Discounts**, click **Create discount** and choose **Amount off products**.
2. Under **Method**, choose **Automatic discount** and enter a title.
3. Choose **Percentage**, enter 30, and pick the products or collection.
4. Set a **Minimum quantity of items** of 3.
5. Set **Combinations** and **Active dates**, then click **Save**.

Shopify says that when the discount is for certain products or collections, [only those items count](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) toward the minimum.

Say it this way: “Buy 3 or more, get 30% off them all.”

## Set up a Shopify discount for every 3 items

Shopify has no “30% off each set of 3” option. **Buy X get Y** can produce the same total when every item costs the same. You put the whole saving on one item in the set:

**3 items × 30% = 90% off one item**

So the shopper buys 2 and gets the third at 90% off. For $20 tins, that’s $20 + $20 + $2 = $42.

1. Put the same-price items in one collection.
2. Go to **Discounts**, click **Create discount**, then **Buy X get Y**.
3. Choose **Automatic discount** and a title shoppers will understand, such as “3 for 30% off”.
4. Under **Customer buys**, set **Minimum quantity of items** to 2 and choose the collection.
5. Under **Customer gets**, set the quantity to 1 and choose the same collection.
6. Under **At a discounted value**, choose **Percentage** and enter 90.
7. Leave **Set the maximum number of uses per order** unticked. That’s what lets it repeat.
8. Click **Save**, then test carts of 3, 4, 5 and 6.

Shopify’s [Buy X get Y page](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) gives the example of one free hat for each T-shirt in an order, and treats the per-order limit as optional. To allow the deal once per order, tick the box in step 7 and enter 1.

The same math works for other deals:

| Offer | Customer buys | Customer gets |
| --- | --- | --- |
| 3 for 20% off | 2 | 1 at 60% off |
| 3 for 30% off | 2 | 1 at 90% off |
| 3 for 40% off | 1 | 2 at 60% off |
| 4 for 20% off | 3 | 1 at 80% off |

For 3 for 40% off, the saving is 120% of one item, so it has to be spread over two.

### When it doesn’t work

**Mixed prices.** When the same collection is on both sides of an automatic discount, Shopify takes the discount off the lower-priced item. A set of $30, $20 and $10 items would get $9 off (90% of $10), not the $18 that 30% of $60 comes to. Keep one price per offer, or use a tier.

**Other sales.** Except on Shopify Plus, products in a Buy X get Y discount [can’t take another product discount](https://help.shopify.com/en/manual/discounts/discount-combinations).

## Doing it with an app

We’re a Shopify agency, and we don’t build Hype Discounts or Hype Bundles. This section is an independent summary of [Hype Discounts’](https://discount-docs.usehype.com/) and [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/). They’re two separate apps.

### Hype Discounts: tiers

Its [Volume Discount](https://discount-docs.usehype.com/docs/volume-discount-135c26ec-9dd8-4749-bb32-97cd87724ecf) is the tier model. The docs say a tier is a minimum that applies from that number up. So 30% off at 3 gives 30% off the 4th and 5th as well. Our [volume discount guide](/blog/shopify-volume-quantity-discounts) has the steps.

### Hype Bundles: repeating packs

The [Volume discount](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) in Hype Bundles does either, depending on the type you pick:

- **Percentage off** discounts all eligible units once the quantity is reached. That’s a tier.
- **Set price** is a total price for a quantity. It repeats for complete packs, and leftovers keep their regular price.

So for this offer, add a quantity break of 3, choose **Set price** and enter 42. If your product price changes, change this too.

One limit matters: each product counts separately. Three tins of one coffee make a pack, in any mix of its eligible variants. One tin each of three different coffees doesn’t. For that, use Shopify’s Buy X get Y or a [mix and match bundle](/blog/shopify-mix-and-match-bundle).

## Can 5 items be a 3-pack plus a 2-pack?

Say you want 3 for 30% off, 2 for 20% off, and five items to get one of each.

Shopify’s discounts don’t have a setting for this, and Hype Discounts’ docs list “groups of 3 at 30%, then groups of 2 at 20%” among the things it [can’t do](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437).

There’s one way to get close. In Hype Bundles, give one product two **Set price** breaks. The docs say it picks the lowest total across pack combinations. For $20 tins with 2 for $32 and 3 for $42, that works out as:

| Tins | Packs used | Total |
| --- | --- | --- |
| 2 | One 2-pack | $32 |
| 3 | One 3-pack | $42 |
| 4 | One 3-pack and one regular | $62 |
| 5 | One 3-pack and one 2-pack | $74 |
| 6 | Two 3-packs | $84 |
| 7 | Two 3-packs and one regular | $104 |

Four tins come out as 3 + 1, because that’s $2 cheaper than two 2-packs. We worked these out from the documented rule, so check them in a real cart.

For the same thing across different products, or true percentages, you’re likely looking at custom work with [Shopify Functions](https://shopify.dev/docs/apps/build/functions). Shopify says only Plus stores can use custom apps that contain them. Stores on any plan can use public apps that do.

## How Dana handles it now

Dana kept the repeating version. She replaced the 30% discount with Buy X get Y: buy 2, get 1 at 90% off, no limit. Five tins now cost $82 and six cost $84.

She changed the banner to “30% off every set of 3. Extra tins at regular price.” Now she writes the 1-to-7 price table *before* she creates a multi-buy offer, then checks the cart against it.

## FAQ

### Does Shopify Buy X get Y repeat automatically?

Yes, unless you limit it. Leave **Set the maximum number of uses per order** unticked and it can apply to each full set in the cart.

### Why is the 4th item discounted too?

Your discount is a tier: a percentage off with a minimum quantity of 3. It covers every eligible item once the cart reaches 3. Use Buy X get Y if the 4th should be full price.

### Can shoppers mix products in a set of 3?

Yes with Shopify, if they’re in the same collection and cost the same. In Hype Bundles’ Volume discount, each product counts separately.

### How do I allow only one set per order?

In Buy X get Y, tick **Set the maximum number of uses per order** and enter 1. Six $20 tins would then cost $102.

### How do I do a set price, like 3 for $50?

Use **Amount off each** in Buy X get Y. Our [2 for $50 guide](/blog/shopify-2-for-50-discount) has the steps and the math.

**Related:** [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts) · [2 for $50 on Shopify: How to Set a Multi-Buy Price](/blog/shopify-2-for-50-discount) · [Buy One, Get One 50% Off on Shopify: Setup](/blog/shopify-buy-one-get-one-half-off) · [Bundle, Quantity Break or BOGO: Which Offer Fits?](/blog/shopify-bundle-vs-quantity-break-vs-bogo)
