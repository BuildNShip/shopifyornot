---
title: "Shopify Bundles App Review: Fixed Bundles and Multipacks"
description: "An independent Shopify Bundles app review: fixed bundles vs multipacks, price, plans, limits, what it can’t do per the Help Center, who it suits and a verdict."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Shopify Bundles", "Product Bundles", "Multipacks", "App Review", "Shopify Apps"]
keywords: ["shopify bundles app", "shopify bundles review", "shopify fixed bundles", "shopify multipack"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-bundles-app.webp"
    alt: "Poster-style cover for Shopify Bundles App Review: Fixed Bundles and Multipacks"
---

The Shopify Bundles app is Shopify’s own tool for selling two or more products as one listing. This review covers the two bundle types it makes, what it costs, where bundles can sell, the limits written into the docs, and the jobs it can’t do. It ends with who the app suits and a verdict.

Shopify Bundles is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/bundles/shopify-bundles), not on paid placement.

**Checked against the Shopify Help Center and the [Shopify Bundles App Store listing](https://apps.shopify.com/shopify-bundles) on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Gift buyers keep ordering the same three candles together, and wholesale-minded regulars buy votives in threes. She wants a ready-made gift set and a votive 3-pack, without paying for a bundle app before she knows whether bundles sell.

## What the Shopify Bundles app is

The [Shopify Bundles page](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) describes it as “a free first-party bundles app” for creating and editing fixed product bundles and multipacks from your Shopify admin. The App Store listing says it launched on July 11, 2023, with the tagline “Offer fixed bundles and multipacks”, and lists fixed pricing as the pricing you can set.

A bundle, per the [product bundles overview](https://help.shopify.com/en/manual/products/bundles), is a set of two or more related products, commonly offered at a discount. Shopify notes that you need a bundles app installed to create bundles at all, and Shopify Bundles is the first-party option.

## Fixed bundles vs multipacks

The [eligibility and considerations page](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#bundle-types) defines three bundle types. Shopify Bundles makes the first two.

| Bundle type | What it is | Shopify Bundles? |
| --- | --- | --- |
| **Fixed** | A predetermined set of products and variants. If a product has several variants, the customer picks from them. | Yes |
| **Multipack** | More than one of the same product. | Yes |
| **Mix-and-match** | Interchangeable products. The customer builds the bundle by choosing products and variants. | No |

![A fixed bundle product page with three products and a variant picker for each](/blog/shopify-apps/shopify-bundles-app-1.webp)

*Image: Shopify Help Center.*

A fixed bundle still leaves room for choice inside each item. In Shopify’s example, a hair and skin bundle lets the shopper pick a size for the shampoo and conditioner and a scent for the moisturizer. For Maya, that’s a three-candle gift set where each candle comes in two scents.

![A multipack product page for a polo shirt 3-pack with a color picker for each shirt](/blog/shopify-apps/shopify-bundles-app-2.webp)

*Image: Shopify Help Center.*

A multipack is the same product more than once, and each unit can have its own variant. In the app, you make one by duplicating a product inside the bundle. Maya’s votive 3-pack fits this shape.

## Shopify Bundles price and plans

Shopify Bundles is free. The Help Center says it’s available on all Shopify plans, and the App Store listing also shows it as free.

The [eligibility requirements](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#eligibility-requirements-for-product-bundles) are short: your store must use the Online Store sales channel or be a custom storefront, and you must have a bundles app installed.

## Where bundles sell

The app page lists the Online Store, Shop and Shopify POS sales channels, plus headless storefronts. The [product bundles overview](https://help.shopify.com/en/manual/products/bundles) adds the Google & YouTube sales channel, for fixed product bundles only.

## Pricing, discounts and subscriptions

The bundle is its own product, with a price you set. Shopify’s docs list three ways to [apply a discount to a bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#product-bundles-and-discounts): a discount code, editing the bundle price manually, or Cart Transform for customized bundles.

Bundles support discount codes and automatic discounts, including supported combinations. For a product or collection discount, you must include the parent bundle product. Selecting only the component products means the discount won’t apply. The discount is calculated on the bundle first, then shared across the components by weighted price, and taxes are calculated on each component.

For subscriptions, Shopify points to the Shopify Subscriptions app. Only full bundle subscriptions are supported, where every item in the bundle is part of the recurring purchase ([bundles and purchase options](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#bundles-and-purchase-options)). Pre-orders and try-before-you-buy on bundles need a compatible third-party app.

For working out the price itself, see [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing).

## Inventory and orders

Bundle stock comes from its components. The product with the lowest inventory, divided by the quantity the bundle needs, sets how many bundles you can sell ([inventory](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#inventory)). Bundles track overall stock, not stock by location.

On orders, a bundle shows as a nested group with its title, price, and each item’s title and quantity. SKUs are listed for the individual items, not a bundle SKU, and weight comes from the items, not from the bundle product.

## Reporting

The app shows **Bundle total sales**, **Bundle orders**, **Top total sales** and **Most ordered**, and each links to a detailed view on the **Reports** page ([track your bundles performance](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#track-your-bundles-performance)).

## What Shopify Bundles can’t do, per the docs

These come from the [app considerations](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#shopify-bundles-limitations) and the [incompatibility list](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#incompatibility-considerations-for-product-bundles):

- **No mix-and-match.** The Help Center states plainly that the Shopify Bundles app doesn’t support mix-and-match bundles. For those, it points to [third-party bundle apps](https://apps.shopify.com/collections/functions-bundles), or, on Shopify Plus, building a custom bundle with Bundles APIs.
- **Size caps.** Fixed bundles take up to 30 components, with up to 2,000 units per component. Each bundle allows at most 3 options and 100 variants. (The same list also gives dynamic bundles a cap of 150 components, but the app pages describe only fixed bundles and multipacks.)
- **Prices don’t follow components.** If a component’s price changes, the bundle price stays the same until you edit it.
- **No bundles inside bundles**, and no custom products.
- **No import, export or bulk editing** of bundles.
- **No exchanges**, even for an identical bundle.
- **SKU changes.** If a component’s SKU changes, you need to delete and recreate the whole bundle.
- **Search & Discovery filters.** Bundled products don’t appear under option filters.

The full list, plus theme and email updates, is in [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations).

## Who Shopify Bundles suits

It suits stores that want a set kit or a multipack at a fixed price, sold on the Online Store, Shop or POS, without another monthly bill. It’s a good first test of whether bundles sell at all, and our decision post, [Is Shopify Bundles Enough for Your First Bundle?](/blog/when-to-use-shopify-bundles), walks through that call.

It’s a weak fit if shoppers need to build their own box, if you rely on bulk edits or CSV imports for your catalog, or if you need bundle stock tracked by location. For build-your-own kits, read [How to Choose a Shopify Bundle App for Custom Kits](/blog/choose-shopify-bundle-app) and [Set Up a Mix and Match Bundle on Shopify](/blog/shopify-mix-and-match-bundle).

## Shopify Bundles app verdict

For fixed bundles and multipacks, the Shopify Bundles app does the job for free and on every plan. It keeps the bundle as a real product, calculates stock from its components, groups bundles on orders, and has basic sales reports. The gaps are documented: no mix-and-match, no bulk tools, no exchanges, and prices you must update by hand. Start here for a set kit, and look at a third-party app only when your bundle needs shopper choice beyond variants.

Maya built a three-candle gift set and a votive 3-pack in one sitting. She now checks both bundle prices whenever she changes a candle price.

## All our Shopify Bundles guides

7. [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup): fixed bundles, multipacks, combined options, pricing, inventory and how bundles appear on orders.
8. [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations): eligibility, incompatible features, cart theme code and email template updates, with a checklist.

Selling packs of a single product? See [multipacks from one stock count](/blog/shopify-multipacks-share-inventory).

## FAQ

### Is the Shopify Bundles app free?

Yes. The Help Center calls it a free first-party app, available on all Shopify plans.

### Does Shopify Bundles support mix-and-match bundles?

No. The eligibility page says the app doesn’t support them. Shopify points to third-party bundle apps, or Bundles APIs on Shopify Plus.

### How many products can a Shopify bundle include?

A fixed bundle can have up to 30 components and up to 2,000 units per component, with at most 3 options and 100 variants per bundle.

### Can I sell a Shopify bundle as a subscription?

Yes, for fixed and multipack bundles, using Shopify Subscriptions or a compatible app. Only full bundle subscriptions are supported.

**Related:** [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup) · [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations) · [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
