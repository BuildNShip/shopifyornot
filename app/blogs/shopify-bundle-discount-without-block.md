---
title: "Shopify Bundle Discount Without a Bundle Block"
description: "Apply a Shopify bundle discount in the cart with no block on your store: Hype Bundles’ products added anywhere setting, the No block setup and how carts merge."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Cart", "Tutorial"]
keywords: ["shopify bundle discount in cart", "shopify automatic bundle discount", "Hype Bundles no block", "shopify bundle without widget"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bundle-discount-without-block.webp"
    alt: "Poster-style cover: a bundle discount applied in the cart with no block on the product page"
---

Sometimes you want the bundle discount without the bundle block. Maybe your product pages are already busy, or shoppers tend to build the set themselves from collection pages. Hype Bundles can merge matching products into a discounted bundle in the cart, wherever they were added, and you can hide the block entirely.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells a pour-over dripper and paper filters at Ridgeline Roasters, and she wanted a small discount when both land in the same order. Her product page already shows a quantity-break block for coffee, and she didn’t want a second block competing with it.

Most of her shoppers add the filters from a collection page anyway. So she decided to let the discount apply quietly in the cart, with nothing extra on the page.

## When to use it

- **Shoppers add bundle items from many places:** collection pages, the cart, other apps.
- **You want a quiet discount** with no block on the product page.
- **You’ve run a block before** and want matching products added elsewhere to count too.
- **You want a quantity discount instead:** this setting isn’t for volume discounts. See our [quantity breaks guide](/blog/shopify-quantity-breaks-hype-bundles).

The setting works for fixed bundles, mix & match and frequently bought together ([docs](https://bundle-docs.usehype.com/docs/bundle-products-added-anywhere-in-your-store-ceda4d3f-eb8b-4a86-a034-3a76b4dd785f)).

## Step 1: bundle products added anywhere

By default, only products added with the bundle block’s button are bundled. This setting also bundles matching products added from product pages, collection pages, the cart or other apps.

1. Open the bundle and expand **Advanced** on the **Bundle** step.
2. Tick **Also bundle products added outside the bundle block** under **Bundling in the cart**.
3. Click **Save**.

Once the cart meets the bundle’s rules, those products merge into one bundle line with the discount. You can stop here and keep the block on your store, so shoppers can use either route.

## Step 2: hide the block (optional)

To apply the bundle in the cart with no block on your store:

1. Turn on the setting above and click **Save**.
2. Go to the **Blocks** step.
3. Set **Position** to **Don’t show on the storefront**.
4. Click **Save**.

The bundle now shows a **No block** badge on **Offers**. **Don’t show on the storefront** is for bundles only; volume discounts can’t use it.

Two follow-on effects from the docs:

- **Show on stops mattering,** because there’s no block to show. The exceptions are frequently bought together and bundles that use a current product.
- **To turn the setting off later,** choose another **Position** first.

## How carts merge: the docs’ example

A fixed bundle needs one shirt and one cap, and the setting is on:

| Cart | Result |
| --- | --- |
| 1 shirt, 1 cap | One bundle with the discount |
| 2 shirts, 2 caps | Two bundles with the discount |
| 2 shirts, 1 cap | One bundle. The second shirt stays at full price |
| 1 shirt | No bundle |

The bundle repeats for each complete set, and leftovers stay at full price. How the bundle line then looks in the cart and at checkout is covered in Hype’s [bundles in the cart doc](https://bundle-docs.usehype.com/docs/bundles-in-the-cart-and-at-checkout-93d408d4-dcba-477e-8719-17e11228aa36).

## Rules that still apply

- **The bundle’s own rules still count.** A mix & match category’s minimum must be met, and units above its maximum stay at full price.
- **A product joins only one bundle.** Products added with a bundle’s button stay in that bundle.
- **A bundle needs at least two cart lines.** Three units of one variant are one line, so they don’t merge into a bundle.
- **Frequently bought together depends on the mode.** With **Bought together**, the main product joins the bundle with the discount. With **Add-ons**, the main product must be in the cart but stays at full price. Our [frequently bought together guide](/blog/shopify-frequently-bought-together) explains the two modes.

## Markets and hidden bundles

**Target markets** controls who sees a bundle’s block. With products added anywhere on, matching products still merge and get the discount in every market. If you need a bundle discount limited to some markets, this setup won’t do that on its own ([docs](https://bundle-docs.usehype.com/docs/sell-in-specific-markets-e244eec4-4e78-4cae-a546-ea6de6cd60f6)). Our [bundle pricing by market guide](/blog/shopify-bundle-pricing-by-market) covers per-market amounts.

A/B testing an offer’s look also needs a block: **Set up A/B test** doesn’t show on a bundle set to **Don’t show on the storefront**.

## Tell shoppers somehow

A hidden bundle is easy to miss. With no block, shoppers learn about the discount only when the cart merges the products. You might mention the offer in a product description, a banner or an email, so it nudges a purchase rather than just rewarding one that was going to happen anyway.

## Good to know

- **The offer must be Active** for the discount to apply, block or not.
- **Hidden bundles show a No block badge** on **Offers**, so you can spot them.
- **Not for volume discounts.** **Don’t show on the storefront** is for bundles only.
- **If the discount doesn’t appear,** check the cart meets the bundle’s rules and has at least two lines. Our [bundle not showing guide](/blog/shopify-bundle-not-showing) has more checks.

## How Dana uses it now

Dana made a fixed bundle of one dripper and one pack of filters, ticked **Also bundle products added outside the bundle block** and set **Position** to **Don’t show on the storefront**. A shopper who adds both from anywhere gets the bundle discount in the cart, and her product page still shows only the coffee quantity breaks. She mentions the pairing in the dripper’s product description.

## FAQ

### Can a Shopify bundle discount apply without a bundle widget?

With Hype Bundles, yes. Tick **Also bundle products added outside the bundle block**, then set **Position** to **Don’t show on the storefront**.

### Do products added from collection pages get the bundle discount?

They do once the setting is on and the cart meets the bundle’s rules. Without it, only products added with the block’s button are bundled.

### Why didn’t three of the same item form a bundle?

A bundle needs at least two cart lines. Three units of one variant are one line, so they don’t merge.

### Does a hidden bundle respect Target markets?

No. With products added anywhere on, matching products merge and get the discount in every market. **Target markets** only controls who sees the block.

### What does the No block badge mean?

The bundle is set to **Don’t show on the storefront**, so it applies only in the cart.

**Next:** [Customize the Hype Bundles Quantity Break Block](/blog/hype-bundles-volume-block-customize).
