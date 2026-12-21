---
title: "Shopify Sitewide and Collection Sales for BFCM"
description: "Part 4 of our Black Friday discounts series: set up a Shopify sitewide discount, exclude gift cards, and give each collection its own percentage off for BFCM."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Collections", "Tutorial"]
keywords: ["shopify sitewide discount", "shopify collection discount", "shopify discount exclude products", "shopify discount multiple products", "Hype Discounts Multi Products Discount"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-sitewide-and-collection-discounts.webp"
    alt: "Poster-style cover: “One sale, two prices” in red beside a large 20% off sign for coffee and 10% off gear."
---

A Shopify sitewide discount is the simplest Black Friday offer: one percentage off everything. The trouble is that “everything” includes gift cards and items with thin margins. This part covers Hype’s Order Discount for sitewide sales and its Multi Products Discount for giving each collection its own discount.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 4 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 3](/blog/shopify-schedule-black-friday-sale), Dana scheduled her Black Friday campaign and duplicated it for Cyber Monday.

Now she had to decide what it discounted. Her first idea was 20% off the whole store. But her brewing gear costs her more to stock than her coffee, and 20% off a kettle left almost nothing. Gift cards were a problem too: she didn’t want to sell $50 of credit for $40.

She decided to give beans 20% off and gear 10% off, and leave gift cards out entirely.

## Why it matters for BFCM

A flat sitewide discount treats every product as if it had the same margin. A collection-by-collection discount lets you go deeper where you can afford it. Either way, check what’s excluded, because exclusions and minimums don’t always work the way you’d guess.

## When to use it

- **One percentage or amount off the whole order:** an Order Discount.
- **A dollar amount off orders over a minimum:** an Order Discount with a minimum.
- **A different discount per collection:** a Multi Products Discount.
- **Bigger discounts as shoppers buy more:** a Volume Discount ([part 9](/blog/shopify-volume-quantity-discounts)).
- **A free item instead of a price cut:** buy X get Y ([part 5](/blog/shopify-buy-x-get-y-bogo)) or a free gift ([part 6](/blog/shopify-free-gift-with-purchase)).

## Which discount type fits?

These rows come from Hype’s “Which discount type should I use?” page:

| You want | Use | How |
| --- | --- | --- |
| 10% off the whole order | Order Discount | **Percentage** as the **Discount type** |
| $15 off orders over $100 | Order Discount | **Amount**, with a **Minimum purchase amount** |
| 20% off one collection | Multi Products Discount | One discount for that collection |
| 20% off one collection, 10% off another | Multi Products Discount | One discount per collection |

## How to set up a sitewide discount on Shopify

An Order Discount takes a percentage or an amount off the whole order. On the campaign’s **Discount** step:

1. Choose your **Target markets**.
2. Choose **No minimum requirements**, **Minimum purchase amount** or **Minimum quantity of items** under **Minimum purchase requirements**.
3. Pick **Percentage** or **Amount** as the **Discount type**.
4. Type the **Discount value**.
5. Click **Exclude products** or **Exclude collections** to leave items out.
6. Click **Save**.
7. Add a **Banner** on the **Campaign blocks** step to show the discount on product pages.

### Excluding gift cards

The docs’ example: a 20% Order Discount excludes gift cards. A cart with $80 of clothing and a $20 gift card saves $16, which is 20% of the $80.

Watch the minimum, though. **The minimum purchase counts the whole cart, including excluded products.** So in that example, a $100 minimum would be met even though only $80 is discounted.

## How to set up a collection discount on Shopify

A Multi Products Discount sets a different discount for each group of products or collections. It discounts product lines, not the order total. On the **Discount** step:

1. Choose your **Target markets**.
2. Choose an option under **Minimum purchase requirements**.
3. Click **Add discount** under **Discounts**.
4. Pick **Percentage** or **Amount** as the **Discount type**.
5. Type the **Discount value**.
6. Keep **All products and collections** under **Applies to any items from**, or untick it and click **Add Products / Collections**.
7. Click **Exclude Products / Collections** to leave items out.
8. Repeat steps 3 to 7 for each group.
9. Click **Save**.
10. Add a **Banner** on the **Campaign blocks** step.

The Banner’s message can include the discount and code, for example `Get {{discount}} off with code {{discount_code}}`.

### Once per order

**Once per order** only shows for **Amount**. The docs’ example: a discount takes $10 off a collection, and the cart holds three eligible items. With **Once per order** off (the default), each item gets $10 off, $30 in total. With it on, $10 is split across the three.

### Limit how many items get the discount

Both limits are under **Usage limits** and start off:

| Setting | What it does |
| --- | --- |
| **Set a maximum number of discountable line items per order** | Caps how many cart lines get a discount |
| **Set a usage limit for same products in an order** | Caps how many units of a line get a discount |
| **Apply discount first to** | With the first limit on, picks the lines: **Most expensive product** (the default), **Least expensive product** or **Cart order** |

## Good to know

- **Keep each product in one discount.** If one discount covers **All products and collections**, exclude the products another discount covers.
- **Exclusions belong to one discount.** Excluding a collection in Discount #1 doesn’t exclude it from Discount #2.
- **A Multi Products minimum counts every product in the cart.** Turn on **Only count the products this discount applies to** to leave the others out. You can’t set a different minimum per group.
- **Collection discounts skip gift cards.** To discount a gift card, select the product itself.
- **An Order Discount’s Amount comes off once,** not off each item. If every item in the cart is excluded, no discount applies.
- **Hype can’t discount a single variant.** Campaigns target products and collections, so a match covers every variant.
- **A long list of individual products can stop a discount** with no error. Put them in a collection and use that instead ([part 14](/blog/shopify-discount-not-working)).
- **A campaign can use up to 100 collections,** counting included and excluded ones across all its discounts. That’s a Shopify limit listed in Hype’s [discount limits](https://discount-docs.usehype.com/docs/shopify-discount-limits-a106bf9c-09f5-4b4e-a77e-c2358af9f05a).

To give each product its own percentage under a single code, see [one discount code, different percentages](/blog/shopify-one-code-different-discounts).

## How Dana uses it now

Dana built one Multi Products Discount with two groups: 20% off her Coffee collection and 10% off her Brewing Gear collection, so gift cards fall outside both. A $60 bag-and-mug order now gets the right percentage on each line. Next she wanted something for customers who stock up, which is part 5.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

For gift cards in detail, see [can a code buy a gift card?](/blog/shopify-discount-code-gift-cards)

## FAQ

### How do I make a sitewide discount on Shopify?

Create an Order Discount in Hype with **Percentage** as the **Discount type** and no minimum. Exclude anything you don’t want discounted, such as gift cards.

### How do I exclude products from a Shopify discount?

Use **Exclude products** or **Exclude collections** on an Order Discount, or **Exclude Products / Collections** on a Multi Products Discount. Exclusions belong to one discount only.

### Can I give different collections different discounts?

Yes. A Multi Products Discount lets you add one discount per group, such as 20% off one collection and 10% off another.

### Why does my order minimum count excluded products?

On an Order Discount, the minimum purchase counts the whole cart, including excluded products. On a Multi Products Discount, turn on **Only count the products this discount applies to**.

### Can I discount just one variant of a product?

No. Hype targets products and collections, so a match covers every variant. To discount one variant, make it its own product.

**Next:** [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo).
