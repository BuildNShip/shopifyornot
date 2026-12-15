---
title: "Sell on eBay From Shopify With Marketplace Connect"
description: "Set up a Shopify eBay integration with Marketplace Connect: seller account, eBay defaults, auto-listing, conditions, linking old listings and syncing orders."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Marketplace Guides"
tags: ["eBay", "Marketplace Connect", "Marketplaces", "Order Sync"]
keywords: ["shopify ebay integration", "list shopify products on ebay", "ebay listings marketplace connect", "sync ebay orders shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-ebay-integration.webp"
    alt: "Poster-style cover for Sell on eBay From Shopify With Marketplace Connect"
---

If you want your Shopify catalog on eBay without managing two inventories, Shopify’s Marketplace Connect app is the built-in route for a Shopify eBay integration. eBay gets its own settings that Amazon doesn’t: shipping services, return policies, item conditions, auto categorization and auto-listing. This guide covers those eBay-specific parts in order, then how eBay orders reach your Shopify admin.

Shopify Marketplace Connect is an app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect), not on paid placement. Per the [App Store listing](https://apps.shopify.com/marketplace-connect), it’s free to install, with your first 50 marketplace-synced orders a month free, then a 1% fee per additional synced order, capped at $99 a month.

**Steps checked against the Shopify Help Center on December 15, 2026.** Several steps (product identifiers, attribute mapping, inventory location, order import) work the same way for every marketplace; we cover them in more depth in [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Every season she retires a few scents and is left with a box of jars. She already has an eBay account with a handful of old, hand-made listings, and she wants those tied to her Shopify stock instead of starting over.

## What you need for a Shopify eBay integration

- **A verified eBay seller account.** The [requirements page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/requirements) points to eBay’s guide on registering as a seller.
- **A live Shopify store.** It needs an online store that isn’t in private mode, a valid payment provider, and shipping rates for each country you sell to, with a currency supported there.
- **eBay-side basics.** Your store policies must be visible on eBay, you need a payment method and bank account set up to receive eBay payouts, and your shipping must be set up per eBay’s shipping guidance for sellers ([before you connect](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#before-connecting)).
- **Unique product identifiers.** eBay is one of the marketplaces that require a GTIN, UPC, MPN or EAN per product, or an exemption for items without one ([product requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/requirements)).
- **No second connector.** Only one marketplace connector app should be connected. If you’re moving from another one, disconnect and uninstall it first.

eBay sets its own selling fees and policies. Check the marketplace’s own seller terms before you list.

## Steps to list Shopify products on eBay

### 1. Connect your eBay account

1. Install [Shopify Marketplace Connect](https://apps.shopify.com/marketplace-connect).
2. In your Shopify admin, open **Apps** > **Marketplace Connect**.
3. Click **Connect account** next to eBay (or, if another marketplace is already connected, click **Connect marketplace** and then **Connect** or **Add**).
4. Sign in through eBay’s prompts.

These steps come from the [setup page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup#account). The Shopify mobile app has the same flow under **Apps** > **Marketplace Connect**.

### 2. Configure eBay new-listing defaults

eBay defaults live under **New listings** and apply only to listings you create later ([eBay defaults](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/ebay#ebay-defaults)):

1. Click **Settings**, then select your eBay account under **Accounts**.
2. In **New listings**, click **Manage**.
3. Under **New listings configurations**, adjust what you need:
   - **Automations** > **Auto categorization**: let the app place listings in the most relevant eBay categories, or set them yourself.
   - **Automations** > **Auto-list products**: send products to eBay automatically with your chosen defaults.
   - **Adjustments** (price): click **Edit** and set a constant value or a percentage or dollar change from your Shopify price, with optional rounding.
   - **Adjustments** (inventory): click **Edit** and set a fixed quantity, a buffer, or a maximum. A maximum of 5 always shows 5 unless your real stock drops below that.
   - **Shipping**: choose the shipping services offered on eBay.
   - **Return policy**: whether you accept returns, the return window, the refund type and who pays return shipping.
4. Click **Save**.

Think before you turn on **Auto-list products**. With it on, products go to eBay with these defaults without you reviewing each one.

### 3. Choose a condition for each item

eBay requires a condition definition on every listing ([condition definitions](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/ebay#condition-definitions)). The Help Center links to eBay’s list of item condition IDs and names.

### 4. Create or edit eBay listings

In **Listings**, choose eBay from the marketplaces drop-down. Then work one product at a time (open it, set **Listing enabled** to **Enabled**, fill in the sections, **Save**) or click **Bulk edit** to enable many products at once and fill in columns ([list and edit products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/list-and-edit-products)). **Filters** for **Status**, **Tag** or **SKU** help you group, say, a “retired scents” tag.

Titles follow your Shopify product name by default. To change that, enter a formula in the **Title** field, such as `NEW {name}` ([customize titles](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/customize#customize-titles-for-your-marketplace-listings)).

### 5. Link your existing eBay listings

If you already have eBay listings, link them instead of relisting. Under **Listings**, click **Link listings** and work through the **Ready to list**, **Close match** and **No match** groups, then **Review matches** and **Link listings** ([link existing listings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/link-existing)).

eBay adds one extra step. You’re asked to pick listing rules for:

- Shipping rules
- Return policy
- eBay title
- Description
- Price and taxes

For each rule, choose **Use eBay settings** to keep what’s on eBay, or **Marketplace Connect settings** to override it. Overriding is one-way: the original eBay settings can’t be restored afterward. If you keep eBay’s title, description or price now, you can switch them to sync from Shopify later in the bulk editor ([eBay listing rules](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/link-existing#select-ebay-listing-rules)).

### 6. Decide whether images should sync

By default, images come from Shopify. To manage images on eBay instead, go to **Listings** > eBay > **Bulk edit**, click **Columns**, add **Other** > **Catalog image sync**, select all products, set the column to **Off**, click **Update**, and **Save** ([turn off image sync](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/products/manage/ebay#ebay-image-sync)).

## Sync eBay orders to Shopify

Under **Settings**, open your eBay account and set the **Order import** and **Taxes** sections ([import settings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/import)). The main choices:

- Which orders: all, only those with linked products, or none (manual import still works).
- When: **Pending** (as soon as placed) or **Complete** (once paid in full).
- Tax: **Withhold tax**, the default, keeps eBay-collected tax out of your Shopify reports; **Send tax** includes it. The Help Center points you to eBay’s tax policy for your region.

Imported orders appear in **Orders** with eBay in the **Channel** field. Ship them as usual, and tracking syncs back to eBay. For which service the buyer picked, the [fulfillment page](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/fulfillment) points to eBay’s ShippingServiceCodeType reference.

## Mistakes to avoid

- **Overriding eBay settings by accident.** Choosing **Marketplace Connect settings** while linking can’t be undone for that listing’s original eBay settings.
- **Auto-listing before your defaults are right.** Set price, inventory, shipping and returns first, then turn on **Auto-list products**.
- **Double-syncing through a fulfillment app.** If a third-party fulfillment app is also connected to eBay, disconnect it there and connect it to Shopify instead, or you risk duplicate orders.
- **Expecting cancellations to restock.** Canceled and returned eBay orders don’t restock in Shopify. Adjust inventory manually.
- **Planning per-variant locations.** Inventory location can be set per product, in bulk, or per region, but not per variant.

Maya linked her old eBay listings with **Use eBay settings** for titles and descriptions, set a buffer of 1 for retired scents, and left **Auto-list products** off so only tagged items went to eBay.

## FAQ

### Does Marketplace Connect work with existing eBay listings?

Yes. **Link listings** matches them to Shopify products by SKU, UPC or title, then asks you to pick eBay listing rules.

### Can Marketplace Connect pick eBay categories for me?

Yes. Turn on **Auto categorization** in the eBay **New listings** settings.

### Can I keep different photos on eBay?

Yes. Set **Catalog image sync** to **Off** in the bulk editor and manage images on eBay.

### Do eBay orders count toward the 50 free synced orders?

The fees section counts automatically synced marketplace orders without separating marketplaces, so we read it as yes. Manual imports are free and unlimited.

**Related:** [Shopify Marketplace Connect Review: Amazon, eBay, Walmart](/blog/shopify-marketplace-connect) · [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration) · [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
