---
title: "Set Up a Mix and Match Bundle on Shopify"
description: "Set up a Shopify mix and match bundle with Hype Bundles: categories, min and max picks, the current product, one bundle price, the cart line and the limits to know."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Mix and Match", "Tutorial"]
keywords: ["shopify mix and match bundle", "shopify build your own bundle", "mix and match discount shopify", "Hype Bundles mix & match"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-mix-and-match-bundle.webp"
    alt: "Poster-style cover: “Their picks, your rules” beside a mix and match block: choose your coffee, pick your ceramics, add 2 for $44.80"
---

A Shopify mix and match bundle lets shoppers build their own set from products you choose, like “pick any 3 tees”, right on the product page. It’s the middle ground between a fixed gift set and letting shoppers fill a cart on their own: you set the rules, they choose the pieces, and the set is priced as one bundle.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s fixed “Everyday coffee set” covers the shoppers who want her to choose. But at Ridgeline Roasters’ tasting counter, regulars always ask to swap the mug for a second mug, or for a pour-over carafe.

So she wants a second offer: one coffee, plus their choice of ceramics. A shopper picks one bag, then one or two ceramic pieces, and gets 15% off the set.

She decided on a mix & match bundle with two categories, since one discount for the whole set is all she needs.

## When to use it

- **Shoppers should choose what goes in the set** from products you pick: use mix & match.
- **The set never changes:** a [fixed bundle](/blog/shopify-fixed-bundle-hype-bundles) is simpler.
- **You want a full-page, step-by-step builder** instead of a block on the product page: see [bundle builder pages](/blog/shopify-bundle-builder-page).
- **You’re comparing bundle apps first:** read our [guide to choosing a bundle app](/blog/choose-shopify-bundle-app).

## Mix & match vs the other offer types

From the docs’ comparison of offer types:

| Offer type | Shopper chooses | In the cart |
| --- | --- | --- |
| **Fixed bundle** | Variants only | One bundle line |
| **Mix & match** | The products in each category | One bundle line |
| **Bundle builder** | Products and variants, one category at a time | One bundle line |

Mix & match shows as a block on product pages, so it needs the **Hype: Bundles** app embed turned on in your theme, like every product-page offer.

![Mix and match bundle block from the Hype Bundles listing](/blog/hype-bundles/listing-mix-match.webp)

*Image: Hype Bundles App Store listing.*

## How to set up a mix and match bundle on Shopify

1. Click **Create offer** on the **Offers** page.
2. Click **Choose** on **Mix & match**.
3. Enter a **Category name** under **Bundle categories**.
4. Set **Min picks** (0 = optional) and **Max picks**.
5. Click **Add products** and pick the products shoppers choose from.
6. Tick **Allow multiple units of the same product** to let shoppers pick one product more than once. Each unit counts as one pick.
7. Click **Add category** for another group, and repeat from step 3.
8. Enter a **Bundle name**.
9. Choose the product pages under **Show on**.
10. Set the discount and **Discount name** under **Bundle pricing**.
11. Click **Save**, then choose the block’s **Placement** on the **Blocks** step, click **Finish** and **Activate now**.

The offer is saved as a **Draft** at the first **Save** and only shows on your store once it’s **Active**.

## Category rules: min and max picks

The docs give these patterns:

| Goal | Categories |
| --- | --- |
| Pick any 3 from one group | One category: min 3, max 3 |
| Pick 2 to 4 from one group | One category: min 2, max 4 |
| One top and one bottom | Two categories: each min 1, max 1 |
| A required base and an optional extra | Two categories: min 1, max 1 and min 0, max 1 |

**Min picks** at 0 makes a category optional. With **Allow multiple units of the same product** ticked, two of the same mug count as two picks.

## Include the product being viewed

Click **Add current product** in a category to include whichever product the shopper is viewing. You can add it to one category only, and **Show on** decides which products it can be.

| Require this product | What the shopper sees |
| --- | --- |
| Ticked (default) | The product is selected and can’t be removed. It counts as one pick, and the shopper must pick at least one product in that category, even with **Min picks** at 0 |
| Unticked | The product starts selected. The shopper can remove it or choose another product in the category |

## Pricing a mix and match bundle

You set one price for the whole set under **Bundle pricing**, and the saving applies to the bundle line, not to each product.

| Discount type | What the shopper pays |
| --- | --- |
| **Percentage discount** | The products’ total, less that percentage |
| **Fixed discount** | The products’ total, less that amount |
| **Set price** | That price |
| **No discount** | The products’ total, as one bundle line |

You can’t set a discount per category: one discount covers the whole set. A **Set price** at or above the products’ total gives no saving, and a **Fixed discount** can’t take a bundle below zero. **Fixed discount** and **Set price** amounts can differ by market.

## How the set shows in the cart

The chosen products merge into one line named after the **Bundle name**, with the saving shown as a crossed-out price labeled with your **Discount name**. The line’s image is the **Bundle image**, which starts as the first product’s image.

The line behaves as one item: changing its quantity changes every product in it, and removing it removes them all. Each time a shopper adds the set from its block, it gets its own bundle line. Products that don’t match the bundle’s rules aren’t merged and get no discount.

## Good to know

- **Hype Bundles is its own app, separate from Hype Discounts,** with its own install, plan and app embed. Before you approve a plan, the docs suggest comparing it with **Hype Suite**, one subscription for all four Hype apps ([docs](https://bundle-docs.usehype.com/docs/the-hype-apps-f591e016-385f-4a98-ae77-e01a5d7c6a93)).
- **One discount per set.** No per-category pricing.
- **Variant selection** sets how shoppers pick variants: **Inline picker** (default) or **Popup on add to cart**.
- **Sold-out products can’t be picked.** A product is sold out when none of the variants the bundle allows is in stock.
- **Only the block’s button makes a bundle** by default. Products added from other pages aren’t merged unless you change that setting (Hype’s “Bundle products added anywhere in your store” article).
- **No scheduling, no codes, no POS.** The editor has no start or end dates, Hype Bundles has no discount codes, and blocks show only on the online store.

## How Dana uses it now

Dana’s “Pick your pairing” set has two categories: “Coffee” (min 1, max 1) with her whole-bean bags, and “Ceramics” (min 1, max 2) with mugs and a carafe, with **Allow multiple units of the same product** ticked. It’s priced with a 15% **Percentage discount** and shows on her coffee pages, next to the fixed set.

## FAQ

### How do I make a build your own bundle on Shopify?

With Hype Bundles, choose **Mix & match**, add one or more categories with **Min picks**, **Max picks** and products, then set the price under **Bundle pricing** and activate it.

### Can shoppers pick the same product twice in a mix and match bundle?

Yes, if you tick **Allow multiple units of the same product**. Each unit counts as one pick.

### Can I set a different discount for each category?

No. One discount covers the whole set.

### How do I make a category optional?

Set **Min picks** to 0. If the current product is added to that category with **Require this product** ticked, the shopper must still pick at least one there.

### Does a mix and match bundle show as one line in the cart?

Yes. The products merge into one bundle line named after the **Bundle name**, with the saving as a crossed-out price.

**Next:** [Add Frequently Bought Together on Shopify](/blog/shopify-frequently-bought-together).
