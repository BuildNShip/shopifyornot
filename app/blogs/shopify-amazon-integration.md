---
title: "Sell on Amazon From Shopify With Marketplace Connect"
description: "Set up a Shopify Amazon integration with Marketplace Connect: seller account, listings and offers, Amazon categories, defaults, inventory, orders, FBA and MCF."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Marketplace Guides"
tags: ["Amazon", "Marketplace Connect", "Marketplaces", "FBA"]
keywords: ["shopify amazon integration", "list shopify products on amazon", "amazon offers marketplace connect", "amazon product categories shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-amazon-integration.webp"
    alt: "Poster-style cover for Sell on Amazon From Shopify With Marketplace Connect"
---

The simplest Shopify Amazon integration is Shopify’s own Marketplace Connect app. It lists your Shopify products on Amazon, keeps stock in sync, and brings Amazon orders into your Shopify admin to fulfill. This guide walks through it step by step: what you need first, connecting your Amazon account, setting Amazon defaults, picking categories, listing products, and handling orders, FBA and Multi-Channel Fulfillment.

Shopify Marketplace Connect is an app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect), not on paid placement. The app is free to install; the [App Store listing](https://apps.shopify.com/marketplace-connect) says the first 50 marketplace-synced orders a month are free, then 1% per additional synced order, capped at $99 a month.

**Steps checked against the Shopify Help Center on December 15, 2026.** Want the full picture first? Read the [Shopify Marketplace Connect Review: Amazon, eBay, Walmart](/blog/shopify-marketplace-connect).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. She wants her 20 best-selling candles on Amazon.com and Amazon.ca, priced a little higher to cover Amazon’s cut, and she doesn’t want to type stock counts into two systems.

## How Amazon listings and offers work

Before you set anything up, it helps to know how Amazon splits a product. The [Amazon offers and listings page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/amazon) explains two parts:

- **Listing**: images, title, description and identifiers such as the UPC or EAN. This content is shared by every seller of the same product.
- **Offer**: your price, inventory quantity and fulfillment options. Offers are unique to each seller.

Every Amazon product has one listing page, but many sellers can attach different offers to it.

## Before you start

- **Amazon seller account in the right country.** You need a verified Amazon seller account, opened on Seller Central for the country you want to sell in, such as Amazon.com or Amazon.ca ([requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/requirements)).
- **Store basics.** A Shopify online store that isn’t in private mode, a valid payment provider, and shipping rates for each country you’ll sell to, with payments in a currency supported there.
- **Amazon-side setup.** Store policies visible on Amazon, a payment method and bank account for payouts, and shipping set up per the Amazon Seller Central docs for your country ([before you connect](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#before-connecting)).
- **Product identifiers.** Amazon requires a unique identifier such as a GTIN, UPC, MPN or EAN on each product. Private label goods without one need an exemption from Amazon ([product requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/requirements)).
- **One connector only.** If you use another Amazon connector app, disconnect and uninstall it first to avoid data conflicts.

Amazon has its own fees and listing rules, so check the marketplace’s own seller terms before you go live.

## How to set up the Shopify Amazon integration

### 1. Connect your Amazon account

From the [setup page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#account):

1. Install [Shopify Marketplace Connect](https://apps.shopify.com/marketplace-connect).
2. From your Shopify admin, go to **Apps** > **Marketplace Connect**.
3. Click **Connect account** for Amazon.
4. Follow Amazon’s sign-in prompts to finish the connection.

To add a second Amazon region later, go to **Connect marketplace** and click **Connect** or **Add** ([connect other accounts](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#connect)).

### 2. Set your Amazon defaults

Defaults apply to future listings only; existing listings aren’t affected ([Amazon defaults](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/amazon#amazon-defaults)).

1. In Marketplace Connect, click **Settings**.
2. In **Accounts**, select your Amazon account.
3. In **Update Amazon defaults**, set:
   - **Default Amazon price rule**: a constant value, a percentage or dollar increase or decrease from your Shopify price, with optional rounding.
   - **Default Amazon quantity rule**: a fixed value, a buffer, or a maximum quantity. A buffer of 2 with 5 in stock shows 3 on Amazon.
   - **Fulfilled by Amazon (FBA) or merchant fulfilled**: choose **Merchant fulfilled** or **FBA**.
4. Click **Save**.

### 3. Pick Amazon product categories

Marketplace Connect suggests Amazon categories for new listings using Shopify’s Standard Product Taxonomy. Adding a category makes products more discoverable on Amazon ([Amazon product categories](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/product-taxonomy-amazon)).

1. Click **Listings**, then pick your Amazon account from the marketplaces drop-down.
2. Click a product.
3. In **Category & Product type**, click **Choose an Amazon category**, choose one, and click **OK**.
4. Click **Save**.

For apparel, you also select a product type with **Choose a product type** and fill in the size details under **Listing details**.

### 4. Map the extra details Amazon asks for

Amazon may need details your Shopify products don’t hold, such as dimensions or bullet points. Create metafields for them, then click **Mapping**, choose Amazon, and pick which attributes sync ([attribute mapping](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/customize#attribute-mapping)).

You can also shape titles with variables, such as `{vendor} {name}`.

### 5. List your products on Amazon

From [listing and editing products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/list-and-edit-products):

- **One product:** in **Listings**, click the product, set **Listing enabled** to **Enabled**, complete each section, and click **Save**.
- **Many products:** click **Bulk edit**, filter by **Status**, **Tag** or **SKU** if you like, tick products, select **Enabled** in the **Enabled** column, fill the remaining columns, and click **Save**.

### 6. Link listings you already have on Amazon

Already selling on Amazon? Click **Link listings** in **Listings** ([link existing listings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/link-existing)). The app suggests matches by SKU, UPC or title:

- **Ready to list**: select and click **Approve all**.
- **Close match**: approve, or choose a different product from the Shopify SKU drop-down and click **Confirm match**.
- **No match**: pick the product yourself and click **Confirm match**.

Then click **Review matches** and **Link listings**. Orders and inventory start syncing for linked listings.

### 7. Choose the inventory location

In a product’s **Quantity** tab, use the **Inventory Location** drop-down, or set it in bulk, or for the whole Amazon region under **Mapping** with **Select Inventory Location** ([inventory location](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/inventory-location)). Variants can’t have their own location.

### 8. Set how Amazon orders import

Go to **Settings**, click your Amazon account, and make your choices in **Order import** and **Taxes** ([import orders](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/import)). You can import all orders, only orders with linked products, or none; filter by fulfillment method; import at **Pending** or **Complete**; and choose **Withhold tax** (the default) or **Send tax**. For Amazon tax rules, the docs point you to Amazon’s own tax documentation for your country.

If an order didn’t come through, click **Orders**, select **Import** on it, and click **Save**.

## Fulfilling Amazon orders: FBM, FBA or MCF

Imported Amazon orders show in your Shopify **Orders** page with Amazon in the **Channel** field. The [fulfillment page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/fulfillment#amazon) covers three options:

- **Fulfillment by Merchant (FBM):** you ship from Shopify. Inventory updates on both sides and tracking goes to Amazon automatically. Shipping service codes such as `AMZSTD` (Standard) and `AMZEXP` (Expedited) show which method the buyer chose.
- **Fulfillment by Amazon (FBA):** you send stock to Amazon’s fulfillment centers. When FBA stock runs out, the product switches to your FBM inventory.
- **Multi-Channel Fulfillment (MCF):** in **Settings**, select your Amazon account and tick **Yes, I want to add the ‘Amazon MCF by Shopify Marketplace Connect’ fulfillment service**, then **Save**.

## Mistakes to avoid

- **Opening the seller account in the wrong country.** Sign up on Seller Central for the country you’ll sell in.
- **Expecting defaults to update live listings.** They only apply to future listings.
- **Forgetting stranded inventory.** Stock at an Amazon fulfillment center without an active offer is “stranded” and can’t be sold.
- **Assuming returns restock.** Canceled or returned orders don’t restock in Shopify, to avoid overselling. Adjust quantities by hand.
- **Overwriting Amazon content you manage there.** If you edit titles, descriptions or images on Amazon directly, turn off **Send listing details** in **Bulk edit** under **Columns**.

Maya listed her 20 candles with a 15% price rule and a buffer of 2, fulfilled by merchant, and used **Bulk edit** to add the Amazon.ca region once the US side was stable.

Selling in India? See [how to avoid counting Amazon orders twice for GST](/blog/amazon-orders-shopify-gst-invoice).

## FAQ

### Does the Shopify Amazon integration cost anything?

Listing is free and the first 50 automatically synced orders a month are free. After that, the listing gives 1% per additional synced order, capped at $99 a month. Amazon’s own fees are separate.

### What’s the difference between an Amazon listing and an offer?

The listing is shared product content (images, title, identifiers). The offer is your own price, quantity and fulfillment option.

### Can I use FBA with Marketplace Connect?

Yes. Choose **FBA** as a default or per product. When FBA stock runs out, the product switches to your merchant-fulfilled inventory.

### Do my candles need barcodes to sell on Amazon?

Amazon requires a unique identifier such as a GTIN or UPC. Without one, apply to Amazon for an exemption.

**Related:** [Shopify Marketplace Connect Review: Amazon, eBay, Walmart](/blog/shopify-marketplace-connect) · [Sell on eBay From Shopify With Marketplace Connect](/blog/shopify-ebay-integration) · [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
