---
title: "Shopify Marketplace Connect Review: Amazon, eBay, Walmart"
description: "An independent Shopify Marketplace Connect review: Amazon, eBay, Walmart and Target Plus, requirements, pricing, listing sync, orders, fulfillment and limits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Marketplace Guides"
tags: ["Marketplace Connect", "Amazon", "eBay", "Marketplaces", "App Review"]
keywords: ["shopify marketplace connect", "marketplace connect pricing", "sell on amazon and ebay from shopify", "codisto"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-marketplace-connect.webp"
    alt: "Poster-style cover for Shopify Marketplace Connect Review: Amazon, eBay, Walmart"
---

Shopify Marketplace Connect is Shopify’s own app for listing your catalog on Amazon, eBay, Walmart and Target Plus, and pulling those marketplace orders back into your Shopify admin. This review covers which marketplaces it supports, what your store needs before you connect, the pricing, how listings and inventory sync, how orders and fulfillment work, and the limits the docs spell out. It ends with who the app suits and a verdict.

Shopify Marketplace Connect is an app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect), not on paid placement. The app is free to install; the [App Store listing](https://apps.shopify.com/marketplace-connect) says your first 50 marketplace-synced orders each month are free, then there’s a 1% fee per additional synced order, capped at $99 a month, billed in USD.

**Checked against the Shopify Help Center and the Shopify Marketplace Connect App Store listing on December 15, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Shoppers keep asking whether her candles are “on Amazon”, and she’s curious about eBay for discontinued scents. What she fears is overselling: a jar that sells on Amazon while the last one sits in someone’s Shopify cart.

## What Shopify Marketplace Connect is

According to the [Shopify Marketplace Connect app page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect), the app (formerly Codisto) connects your product catalog to multiple marketplaces so you can manage and sync orders, listings and inventory from your Shopify admin. Changes you make to products and orders in your online store sync across your marketplaces automatically.

The App Store listing says the app launched on September 19, 2017, is available in English, German, Spanish, French and Italian, and works with Amazon, eBay, Target Plus and Walmart.

## Which marketplaces Shopify Marketplace Connect supports

The Help Center lists four:

| Marketplace | Where | Note from the docs |
| --- | --- | --- |
| Amazon | Any region Amazon runs | Seller account must be in the country you sell in |
| eBay | Any region eBay runs | Listing rules prompt when you link old listings |
| Walmart | United States only | Shipping templates are set in Walmart Seller Center |
| Target Plus | United States only | You must apply and be approved by Target Plus first |

Etsy is a special case. New connections to Etsy can’t be made right now, though sellers already on Etsy through Marketplace Connect can keep using it.

You can sell in any region and currency your chosen marketplace offers. Marketplace Connect has built-in currency conversion, so prices show in each marketplace’s local currency. For Maya, that means an Amazon.ca listing in Canadian dollars without a separate price list.

These are third-party marketplaces with their own fees and rules. Marketplace Connect pricing covers the connector only, so check the marketplace’s own seller terms for what it charges you per sale.

## Requirements before you connect

The [requirements page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/requirements) sets a clear bar. Your store needs:

- **A Shopify online store** that isn’t in private (password) mode.
- **A valid payment provider** activated in your Shopify admin.
- **Shipping rates** for each country you want to sell to, plus a payment currency supported in that country.
- **A verified seller account** on each marketplace. For Amazon, sign up on Seller Central in the right country (for example, Amazon.com or Amazon.ca). For Target Plus, complete Target Plus’s seller application and get approved.

The [setup page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#before-connecting) adds marketplace-side work: your store policies must be visible on the marketplace, you need a payment method and bank account set up there to receive payouts, and you need shipping set up on each marketplace. Some marketplaces have extra rules, so read their terms before you connect.

Products have their own requirements. Amazon, Walmart, eBay and Target Plus require a unique product identifier on each product, such as a GTIN, UPC, MPN or EAN. If you sell private label goods without one, you need to apply for an exemption from those marketplaces ([product listing requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/requirements)). That one matters for a small maker like Maya, whose hand-poured candles may not carry barcodes.

## Marketplace Connect pricing

The [setup page’s fees section](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#fees) says there’s no charge for:

- Connecting and listing your products on all supported marketplaces.
- Unlimited manual order imports from marketplaces to Shopify.
- Automatically syncing your first 50 marketplace orders a month.

Past 50 synced orders, the App Store listing gives the rate: 1% per additional synced order, capped at $99 a month. Note the split: manual imports are unlimited and free, while the 1% applies to automatically synced orders beyond the first 50.

## How listing and sync work

After you connect, you list products from the **Listings** section of the app. The [products page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products) describes three modes:

- **Single edit mode** for one product at a time, suited to small catalogs.
- **Bulk edit mode** for listing many products or a whole catalog, with **Filters** such as **Status**, **Tag** or **SKU**.
- **Attribute mapping mode** for controlling how all your products display on one marketplace.

If you already sell on a marketplace, **Link listings** matches your existing listings to Shopify products by SKU, UPC or title, so you don’t have to relist ([link existing listings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/link-existing)).

Marketplaces often want details Shopify doesn’t hold by default, such as dimensions or bullet points. You can create metafields for those and map them with **Mapping**, and listing titles can use variables such as `{vendor} {name}` ([customizing listings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/customize)).

Each marketplace has its own defaults. Amazon has a price rule, quantity rule and a choice between merchant fulfilled and FBA. eBay adds shipping, return policy, auto categorization and auto-listing. We cover these in [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration) and [Sell on eBay From Shopify With Marketplace Connect](/blog/shopify-ebay-integration).

## Inventory locations

You can pick which inventory location feeds a listing: per product, in bulk, or for every product in a regional marketplace through **Mapping** ([inventory location](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/inventory-location)). You can’t set a location for individual variants.

Quantity rules help guard against overselling. A buffer of 2 on a product with 5 in stock shows 3 on the marketplace, according to the [Amazon](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/amazon) and [eBay](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/ebay) settings pages.

## Orders and fulfillment

Marketplace orders import into your Shopify **Orders** page as if placed through your online store, with the marketplace name in the **Channel** field. Once you fulfill an order, Marketplace Connect syncs shipping status and tracking back to the marketplace ([managing orders](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders)).

The [import settings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/import) let you choose which orders sync (all, only those with linked products, or none), which fulfillment method to sync, whether to import when **Pending** or **Complete**, and whether to **Withhold tax** (the default) or **Send tax**.

On the [fulfillment page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/fulfillment), Amazon sellers can fulfill through Shopify (FBM), Fulfillment by Amazon (FBA) or Amazon Multi-Channel Fulfillment (MCF). Orders come with shipping service codes, such as `AMZSTD` for Amazon Standard, so you can match the method the customer chose.

## Mistakes to avoid

These come straight from the docs’ notes and limits:

- **Running two connector apps.** Only one marketplace connector should be connected, to avoid data conflicts. Disconnect and uninstall the old one first.
- **Signing up on the wrong Amazon site.** Your Amazon seller account must be in the country you want to sell in.
- **Skipping product identifiers.** Without a GTIN, UPC, MPN or EAN, apply for an exemption before you list.
- **Expecting cancellations to restock.** Returned or canceled marketplace orders don’t restock inventory in Shopify. Adjust quantities by hand if needed.
- **Leaving a fulfillment app linked to the marketplace.** If a third-party fulfillment app is also connected to the marketplace, you can get duplicate orders. Connect it to Shopify instead.
- **Duplicate metafield names.** Only the first metafield with a given name syncs, and types such as JSON, Rich Text, Weight and Money aren’t recognized at all.
- **Assuming defaults change old listings.** Default listing settings apply to future listings only.

## Who Shopify Marketplace Connect suits

It fits Shopify stores that want to add Amazon, eBay, or (in the US) Walmart and Target Plus without leaving the Shopify admin for orders and stock. Small stores benefit most from the pricing: listing is free and the first 50 synced orders each month cost nothing.

It’s a weaker fit if you rely on Etsy and haven’t connected yet, since new Etsy connections aren’t possible. It also isn’t for products that can’t get a unique identifier or an exemption. And if you need per-variant inventory locations, the docs say that isn’t supported.

## Shopify Marketplace Connect review verdict

Shopify Marketplace Connect does the core job a marketplace connector should: one catalog, one inventory count, and marketplace orders fulfilled from Shopify with tracking sent back. The fees are modest and capped. Most of the real work sits outside the app, in seller accounts, identifiers, shipping and policies on each marketplace. Get those right first, and the connector side is straightforward.

Maya started with Amazon.com and Amazon.ca, set a buffer of 2 on her best-selling scents, and left eBay for a second phase once orders flowed cleanly.

For more apps a new store should look at, see [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps).

## FAQ

### Is Shopify Marketplace Connect free?

It’s free to install, and listing products is free. The first 50 automatically synced marketplace orders a month are free, then it’s 1% per additional synced order, capped at $99 a month. Manual order imports are unlimited and free.

### What was Shopify Marketplace Connect called before?

The Help Center says it was formerly Codisto.

### Can I connect Walmart or Target Plus from outside the US?

No. The docs list both as United States only. Amazon and eBay can be used in any region those marketplaces run.

### Can I still connect Etsy?

New Etsy connections can’t be made at this time. If you already sell on Etsy through Marketplace Connect, you can keep using it.

**Related:** [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration) · [Sell on eBay From Shopify With Marketplace Connect](/blog/shopify-ebay-integration) · [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
