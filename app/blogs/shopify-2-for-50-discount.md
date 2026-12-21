---
title: "2 for $50 on Shopify: How to Set a Multi-Buy Price"
description: "Shopify has no fixed-price multi-buy, but a Shopify 2 for $50 discount works on same-price items with Buy X get Y. See totals for 1–4 items and mixed prices."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Multi-Buy", "Buy X Get Y", "Hype Bundles", "Pricing"]
keywords: ["shopify 2 for 50 discount", "shopify multi buy discount", "shopify 2 for price", "shopify any 2 for fixed price"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-2-for-50-discount.webp"
    alt: "Poster reading “2 for $50 on Shopify” beside a checklist: 1 item – $30; 2 items – $50; 3 items – $80; 4 items – $100"
---

Shopify has no discount type for “any 2 for a set price”. If every item in the offer costs the same, you can still run a Shopify 2 for $50 discount with **Buy X get Y**: at $30 each, the shopper buys 1 and gets $10 off the next one, so each pair costs $50.

If the items have different prices, no native discount will land on $50 every time. You need a bundle with a set price, which means an app.

**Steps checked against Shopify’s Help Center and the Hype docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells tees at Ridgeline Roasters for $30 each and wanted a “2 for $50” sign to work online too. She created a discount of $10 off with a minimum of 2 items.

Two tees came to $50. Then a customer ordered four and paid $110 instead of the $100 they expected. The sign said one thing and the cart did another.

## What Shopify can and can’t do

Shopify’s [discount types](https://help.shopify.com/en/manual/discounts/discount-types) are amount off, Buy X get Y and free shipping. Each takes something *off* a price. None sets the total for a group of items.

So you work backwards. Take the full price of two items, subtract the price you want, and that’s the discount per pair:

**2 × $30 − $50 = $10 off per pair**

It works only while every item in the offer costs $30.

## Set up a Shopify 2 for $50 discount

First, put the $30 items in one collection. Then:

1. Go to **Discounts** and click **Create discount**.
2. Click **Buy X get Y**.
3. Under **Method**, choose **Automatic discount** and enter a title such as “2 for $50 tees”.
4. Under **Customer buys**, choose **Minimum quantity of items** and enter 1.
5. Under **Any items from**, choose **Specific collections** and add the collection.
6. Under **Customer gets**, enter a quantity of 1 and add the same collection.
7. Under **At a discounted value**, choose **Amount off each** and enter 10.
8. Leave **Set the maximum number of uses per order** unticked, so the deal repeats for each pair.
9. Set **Eligibility**, **Combinations** and **Active dates**, then click **Save**.
10. Build carts with 1, 2, 3 and 4 items and compare them with the table below.

Shopify’s [Buy X get Y page](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) has the same steps for codes and mobile. Shoppers must add both items themselves, so say “add any 2” on the banner.

## What 1, 2, 3 and 4 items cost

Every item is $30. Four set-ups all give $50 for two, then drift apart:

| Items | Full price | Buy X get Y, $10 off each, no use limit | $10 off once, minimum 2 | $5 off each item, minimum 2 |
| --- | --- | --- | --- | --- |
| 1 | $30 | $30 | $30 | $30 |
| 2 | $60 | **$50** | **$50** | **$50** |
| 3 | $90 | $80 | $80 | $75 |
| 4 | $120 | **$100** | $110 | **$100** |

- **Buy X get Y** matches the sign: pairs at $50, and a leftover item at full price.
- **$10 off once** is Dana’s first try. It’s an amount off discount with **Only apply discount once per order** left on. It suits “one deal per order”, if you say so.
- **$5 off each item** is the same discount type with that box unticked. The third item is $25, not $30, so it reads as “$25 each when you buy 2 or more”.

The last one costs you $5 more on three items, but no shopper will complain about it. Choose on purpose, then write the sign to match.

Avoid a percentage here. $10 off $60 is 16.67%, which can round to an odd total.

## Mixed prices break it

Add a $36 tee and a $25 one to the collection, with the same $10 off per pair:

| Pair | Full price | After $10 off |
| --- | --- | --- |
| $30 + $30 | $60 | $50 |
| $36 + $30 | $66 | $56 |
| $25 + $30 | $55 | $45 |

One pair costs more than the sign says, and the other gives away more than you planned. You have three ways out:

1. **Keep the offer to one price.** A collection with the condition that price is equal to 30 helps. Use a [**Variants** source](https://help.shopify.com/en/manual/products/collections/create-collection), because a **Products** source brings in every variant of a product, whatever each one costs.
2. **Run one offer per price group.** The $36 tees could be “2 for $60”, which is $12 off per pair.
3. **Use a bundle with a set price.** See below.

## Can an app set a true fixed price?

Some can. We’re a Shopify agency, and we don’t build Hype Discounts or Hype Bundles. This section is an independent summary of [Hype Discounts’](https://discount-docs.usehype.com/) and [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/). They’re two separate apps.

| Hype app and offer | Fixed price? | Good for |
| --- | --- | --- |
| Hype Discounts, **Volume Discount** | No. Tiers take a percentage or an amount off | Same-price items, with a tier table on the product page |
| Hype Bundles, **Volume discount** with **Set price** | Yes, for packs of one product | Two of the *same* tee, in any size |
| Hype Bundles, **Mix & match** with **Set price** | Yes, for a set the shopper builds | Any 2 *different* tees, even at different prices |

**Volume discount with Set price.** You enter the total for a quantity. [The docs](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) say it repeats for complete packs, and leftovers keep their regular price. Each product counts separately, so one blue tee and one red tee count as a pair only if they’re variants of one product.

**Mix & match with Set price.** Make one category with **Min picks** and **Max picks** both at 2. Under **Bundle pricing**, choose [**Set price**](https://bundle-docs.usehype.com/docs/pricing-a-bundle-4c87357d-45d0-43ea-b84d-28d81b20e9c3) and enter 50. A $36 and a $30 tee then cost $50 together, and two sets cost $100. To allow two of the same tee, tick **Allow multiple units of the same product**.

By default, only sets built with the block’s own button get that price. Tees added from elsewhere stay at full price. If the picks add up to $50 or less, there’s no saving. Our [mix and match guide](/blog/shopify-mix-and-match-bundle) has the full steps.

Hype Discounts’ docs list “2 for $50” among the things that app [can’t do](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437). For same-price items you can match the Buy X get Y column in the table above with two tiers on **Buy any mix of selected products**: $10 off once at 2 items, $20 off once at 4. Add a tier for each further pair.

## Check these before launch

- **Other discounts.** On every plan except Plus, items in a Buy X get Y discount can’t take another product discount. Shopify gives the shopper the better overall deal.
- **Order codes.** If the offer combines with order discounts, a 10% code takes two tees from $50 to $45.
- **In person.** Automatic discounts and Buy X get Y need POS Pro at a retail location.

## How Dana handles it now

Dana replaced the $10 discount with Buy X get Y and no use limit. One, two, three and four tees now cost $30, $50, $80 and $100, which is what the sign implies.

Her new $36 long-sleeve stays out of the collection. She labels the offer “Any 2 classic tees for $50” and tests four quantities, not just two, before the sign goes up.

For three-packs that repeat, see [a discount for every 3 items](/blog/shopify-discount-every-3-items).

For single items, see [keeping .99 prices after a percentage discount](/blog/shopify-prices-ending-99-after-discount).

## FAQ

### Can I do 2 for $50 on Shopify without an app?

Yes, if all the items cost the same. Use Buy X get Y with an amount off the second item. For mixed prices, you need an app that supports a set price.

### How do I make the deal repeat for 4 or 6 items?

Use Buy X get Y and leave **Set the maximum number of uses per order** unticked. At $30 each, four items cost $100 and six cost $150.

### Why does my 2 for $50 discount charge $110 for four?

The $10 is coming off once per order. Switch to Buy X get Y, or untick **Only apply discount once per order** and take $5 off each item.

### How do I set up 3 for $75?

Same math: 3 × $30 is $90, so you need $15 off per set. Use Buy X get Y with 2 bought and 1 discounted by $15. Six items then cost $150.

**Related:** [Buy One, Get One 50% Off on Shopify: Setup](/blog/shopify-buy-one-get-one-half-off) · [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts) · [Set Up a Mix and Match Bundle on Shopify](/blog/shopify-mix-and-match-bundle) · [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing)
