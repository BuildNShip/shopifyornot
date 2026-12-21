---
title: "Add Frequently Bought Together on Shopify"
description: "Add Shopify frequently bought together offers with Hype Bundles: Bought together vs Add-ons, discounting the extras, the minimum, placement and the cart line."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Frequently Bought Together", "Tutorial"]
keywords: ["shopify frequently bought together", "shopify bought together app", "shopify product add-ons", "Hype Bundles frequently bought together"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-frequently-bought-together.webp"
    alt: "Poster-style cover: “Goes well with this” beside a bought-together list with a house blend, a discounted dripper and unticked paper filters"
---

Shopify frequently bought together offers put the obvious extras right next to the product, so a shopper buying a coffee bag sees the dripper and filters that go with it. In Hype Bundles you choose the suggestions yourself, and the extras get a discount when they’re bought with the main product.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield noticed a pattern in Ridgeline Roasters’ support inbox: people order a bag of her Ethiopia roast, then write back asking which dripper to use. A few order paper filters a week later, paying shipping twice.

She wants the dripper and filters suggested right under the add-to-cart button on her single-origin bags, with a small discount on those extras. The bag itself should stay at its normal $19.

She decided on frequently bought together, using the **Add-ons** style so only the extras are discounted.

## When to use it

- **You want to suggest extras beside one product:** use frequently bought together.
- **You always sell the same products as one set:** see [fixed bundles](/blog/shopify-fixed-bundle-hype-bundles).
- **Shoppers should pick from a range:** see [mix and match bundles](/blog/shopify-mix-and-match-bundle).
- **You want a discount for buying more of one product:** see [quantity breaks](/blog/shopify-quantity-breaks-hype-bundles).

## Bought together vs Add-ons

Frequently bought together comes in two forms, and the difference matters most in the cart.

|  | Bought together | Add-ons |
| --- | --- | --- |
| **Shoppers see** | Extras already ticked, with one combined total | Unticked extras below add to cart |
| **Discount applies to** | The main product and the extras | Only the extras |
| **Main product in the cart** | Part of the bundle line | Its own line at full price |

On **Add-ons**, the extras keep their discount only while the main product stays in the cart.

![Frequently bought together block from the Hype Bundles listing](/blog/hype-bundles/listing-bought-together.webp)

*Image: Hype Bundles App Store listing.*

## How to add frequently bought together on Shopify

1. Click **Create offer** on the **Offers** page.
2. Click **Choose** on **Bought together** or **Add-ons**.
3. Choose the product pages under **Show on**.
4. Click **Add products** under **Suggested products** and pick at least one.
5. Enter a **Bundle name**.
6. Set the discount and **Discount name** under **Bundle pricing**.
7. Click **Save**. The offer is saved as a **Draft** and you move to **Blocks**.
8. Set the **Placement**, click **Save** if you changed it, then **Finish** and **Activate now**.

The block needs the **Hype: Bundles** app embed on in the theme your customers see. Nothing shows until the embed is on and the offer is **Active**.

## Choose the main product with Show on

For frequently bought together, **Show on** does two jobs: it picks the pages the block appears on, and it decides which products count as the main product and can earn the discount.

| Option | Where the block shows |
| --- | --- |
| **Specific products** | The product pages you pick |
| **Specific collections** | Every product page in those collections, including products added later |
| **All products** | Every product page in your store (the default) |

To discount the extras only with one product, choose **Specific products** and pick it. With **All products**, any product counts.

## Discounting the extras

Pricing uses the same **Bundle pricing** options as every Hype bundle:

| Discount type | What the shopper pays |
| --- | --- |
| **Percentage discount** | The products’ total, less that percentage |
| **Fixed discount** | The products’ total, less that amount |
| **Set price** | That price |
| **No discount** | The products’ total, as one bundle line |

One discount covers the group: you can’t set a different discount per suggested product. A **Fixed discount** can’t take a bundle below zero, and a **Set price** at or above the products’ total gives no saving.

## Require more than one extra

To require more than one extra before the discount applies, set **Minimum products for the discount**. It appears once you have two suggested products.

It counts different products, so two of one product, or two of its variants, count once. Below the minimum, the button is disabled and shows **Pick 1 more to get the bundle discount**, while **Just this item** still adds the main product. If fewer extras are in stock than the minimum, the block is hidden.

## Where the block shows on the page

On the **Blocks** step, **Placement** chooses the spot:

| Position | What it does |
| --- | --- |
| **Automatically, near Add to cart** | Puts the block by your theme’s add-to-cart form, above or below it |
| **At a placement anchor** | Puts the block where you added a **Hype: Placement anchor** block |
| **Don’t show on the storefront** | Shows no block |

The **Add to cart button** setting decides whether the block’s button, the theme’s button or both work on the page. Offers in the same spot stack. The **Preview** panel shows the block on one product; **Not shown on this product** means **Show on** leaves that product out.

## How it shows in the cart

With **Bought together**, the main product and the extras merge into one line named after the **Bundle name**, with the saving shown as a crossed-out price labeled with your **Discount name**. Changing the line’s quantity changes every product in it, and removing it removes them all.

With **Add-ons**, the main product stays on its own line at full price, and the extras take the discount. Products that don’t match the bundle’s rules aren’t merged and get no discount.

## Good to know

- **Hype Bundles is its own app, separate from Hype Discounts,** with its own install, plan and app embed. Before you approve a plan, the docs suggest comparing it with **Hype Suite**, one subscription for all four Hype apps ([docs](https://bundle-docs.usehype.com/docs/the-hype-apps-f591e016-385f-4a98-ae77-e01a5d7c6a93)).
- **One discount for the group.** No per-product discounts on suggestions.
- **Sold-out extras can’t be ticked.** An extra is sold out when none of the variants the bundle allows is in stock.
- **Storefront style** changes the style, and **Variant selection** sets how shoppers pick variants: **Inline picker** (default) or **Popup on add to cart**.
- **Sidekick can’t build it.** Shopify Sidekick can create volume discounts, but not frequently bought together offers.
- **Online store only.** Blocks don’t show on POS.

## How Dana uses it now

Dana’s “Brew it right” offer uses **Add-ons**, shows on her single-origin bags through **Specific collections**, and suggests a dripper and a pack of filters at 10% off. The bag stays at $19 on its own line, and the extras keep their discount as long as the bag stays in the cart.

To discount only when both items are in the cart, see [two products bought together](/blog/shopify-discount-two-products-together).

## FAQ

### How do I add frequently bought together to Shopify?

With Hype Bundles, click **Create offer**, choose **Bought together** or **Add-ons**, pick the pages under **Show on**, add **Suggested products**, set **Bundle pricing**, then save and activate.

### What’s the difference between Bought together and Add-ons?

**Bought together** discounts the main product and extras as one bundle line. **Add-ons** discounts only the extras, and the main product stays on its own line at full price.

### Can I discount only the add-on products on Shopify?

Yes. Choose **Add-ons**: only the extras are discounted, and only while the main product stays in the cart.

### Can I set a different discount for each suggested product?

No. One discount covers the group.

### Why is my frequently bought together block hidden?

If fewer extras are in stock than **Minimum products for the discount**, the block is hidden. See our [troubleshooting guide](/blog/shopify-bundle-not-showing) for other causes.

**Next:** [Shopify Quantity Breaks With Hype Bundles](/blog/shopify-quantity-breaks-hype-bundles).
