---
title: "Shopify Product Recommendations: Related and Complementary"
description: "Set up Shopify product recommendations with Search & Discovery: related vs complementary products, manual picks, auto recommendations, limits and theme blocks."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Product Recommendations", "Cross-Sell", "Shopify Apps"]
keywords: ["shopify product recommendations", "shopify related products", "shopify complementary products", "shopify search and discovery recommendations"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-product-recommendations.webp"
    alt: "Poster-style cover for Shopify Product Recommendations: Related and Complementary"
---

Shopify product recommendations are the “You may also like” and “Pairs well with” rows on your product pages. Shopify fills some of them in automatically, and the free Shopify Search & Discovery app lets you choose your own. This guide covers the difference between related and complementary products, how to set them by hand, how the automatic ones work, the limits, and the theme setup they need.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search#search-and-discovery), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Her product pages show recommendations, but she didn’t pick them. A shopper looking at her cedar candle might see a gift card or a candle that’s already in their cart. She wants a wick trimmer and a snuffer shown next to every large candle, and other woodsy scents shown as alternatives.

## Related vs complementary Shopify product recommendations

Shopify splits product recommendations into two kinds ([recommendations help page](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations)):

- **Complementary products** are “products often bought in addition to a selected product.” Think add-ons: the wick trimmer for the candle.
- **Related products** are “products that are similar to a selected product.” Think substitutes: another candle in a similar scent.

Shopify’s best practices for complementary picks: choose items customers will find useful, that make a good add-on, and that cost the same or less than the original product. For related picks, it suggests letting the automatic recommendations show alongside your own, so the row still fills when your picks sell out or are unpublished.

## Before you start

- **Install the app.** Search & Discovery is free on the [Shopify App Store](https://apps.shopify.com/search-and-discovery). Shopify notes it needs **Shopify Network Intelligence** turned on in your privacy settings ([storefront search](https://help.shopify.com/en/manual/online-store/storefront-search#search-and-discovery)).
- **Check staff permissions.** Staff need the **Products** permission to edit product recommendations.
- **Check your theme.** Recommendations only show if your theme has a product recommendations section and a complementary products block, and you’ve added them to your product pages. The complementary block is only in [compatible themes](https://help.shopify.com/en/manual/online-store/themes/managing-themes/versions#features).

## Which products can be recommended

A product only shows as a recommendation if it meets all of these rules ([requirements](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations#product-recommendation-requirements)):

- It’s set to **Active**, isn’t **Unlisted**, and is published to the Online Store sales channel.
- Its price is above $0.00, and it isn’t a gift card.
- It isn’t already in the visitor’s cart.
- It isn’t sold out. Related products can still show at 0 stock if **continue selling when out of stock** is on. Complementary products must have stock above 0.

That last rule matters for Maya: if her wick trimmers sell out, they quietly drop out of the complementary row.

## How automatic recommendations work

Shopify generates related product recommendations for every product. It uses three strategies, each with its own requirement:

- **Purchase history:** the product needs past sales.
- **Product description:** only for stores with an English storefront.
- **Related collections:** used when the other two aren’t available.

You can’t edit the generated list, but you can add your own picks. Shopify also notes the generated recommendations change often, so the preview in the app will often differ from what shoppers see.

## How to set Shopify related products and complementary products

From [Create product recommendations](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations#create-product-recommendations):

1. From your Shopify admin, go to **Apps** > **Search & Discovery**.
2. Click **Product recommendations**, then click **Add recommendations**.
3. Select the product you want to customize.
4. Select up to 10 **Complementary products**.
5. Select up to 10 **Related products**. Choose whether to show only your custom picks, or your picks plus the automatically generated ones.
6. Click **Save**.

You can also hide auto-generated recommendations for a single product. That setting has to be set product by product.

### Edit many products at once

For a big catalog, use the bulk editor ([bulk edit with metafields](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations#edit-product-recommendations-in-bulk-with-metafields)):

1. Go to **Apps** > **Search & Discovery**.
2. Select several products on the Recommendations page.
3. Click **Bulk edit**.
4. Choose recommendations for each product and click **Save**.

Behind the scenes, your picks live in Shopify standard metafields: **Related products**, **Related products settings** (`only manual` or `ahead` of the automatic ones) and **Complementary products**. Changes sync with the app, and you can edit them from other apps such as Shopify Flow.

## Add the complementary products block to your theme

From [Customizing the appearance of complementary products](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations#customizing-the-appearance-of-complementary-products):

1. From your Shopify admin, go to **Online Store**.
2. Find your theme and click **Edit theme**.
3. Click **Products**, then select **Default product** or the template you want.
4. Click **Complementary products** if the block is already there. If not, click **+ Add block** and select **Complementary products**.
5. Click **Save**.

You can have only one complementary products block per product page. Its settings include:

- **Heading**, plus **Show as collapsible row** and an **Icon** for that row.
- **Maximum products to show** (1 to 10) and **Number of products per page** (1 to 4).
- **Pagination style** (**Dots**, **Counter** or **Numbers**) and **Image ratio** (**Portrait** or **Square**).
- **Enable quick add button**, which lets shoppers add the item from the card. For products with variants, the button reads **Choose options**.

Related products appear through your theme’s separate [product recommendations section](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-product-recommendations). Shopify reminds you to check that your theme settings show as many recommendations as you want.

## Mistakes to avoid

These come from the Help Center’s own notes and limits:

- **Recommending low-stock add-ons.** Complementary products need stock above 0, and **continue selling when out of stock** doesn’t help them. Keep add-ons stocked or pick backups.
- **Trusting the in-app preview.** Generated recommendations change often, so the storefront may show something different.
- **Switching off automatic picks everywhere.** Shopify suggests keeping them alongside your own so the row isn’t empty when your picks sell out.
- **Using Unlisted for products you want recommended.** Unlisted products don’t show in recommendations ([managing searchability](https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability#unlisted)).
- **Forgetting combined listings.** If you use combined listings, the app’s **Settings** > **Products** section controls whether automatic recommendations show child products, parent products or both. Child products only is the default.
- **Ignoring B2B catalogs.** Logged-in B2B customers only see recommendations from the catalogs for their company location.

## What Maya set up

Maya added the wick trimmer, snuffer and a matching candle lid as complementary products on each large candle, using **Bulk edit** for the whole line. For related products she picked three woodsy scents and kept the automatic recommendations on behind them. Then she added the **Complementary products** block under the buy button with **Enable quick add button** turned on.

To decide which add-ons are worth the space, see [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook) and [Cart Add-Ons That Close the Free-Shipping Gap](/blog/shopify-cart-add-ons-free-shipping-gap). For where the rows sit on the page, see [Where to Put Upsells in Your Shopify Store](/blog/shopify-upsell-placement-strategy). To see whether the rows get clicks, read [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics).

To decide what goes in each row, see [upsell vs cross-sell](/blog/shopify-upsell-vs-cross-sell).

## FAQ

### What’s the difference between related and complementary products on Shopify?

Related products are similar items, like substitutes. Complementary products are items often bought in addition to the product, like add-ons.

### How many product recommendations can I add manually?

Up to 10 complementary products and up to 10 related products per product.

### Why isn’t a recommended product showing?

Check that it’s **Active**, not **Unlisted**, published to the Online Store, priced above $0.00, not a gift card, not already in the cart, and in stock. Complementary products need stock above 0.

### Does my theme need anything for recommendations to show?

Yes. It needs a product recommendations section and, for complementary products, the **Complementary products** block, which only works in compatible themes.

**Related:** [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app) · [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics) · [Shopify Search & Discovery Filters: Setup Guide](/blog/shopify-search-filters)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
