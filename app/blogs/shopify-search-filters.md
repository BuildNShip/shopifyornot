---
title: "Shopify Search & Discovery Filters: Setup Guide"
description: "Set up Shopify filters with Search & Discovery: standard and metafield filters, grouping and sorting values, swatches, and/or logic, theme support and filter limits."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Filters", "Metafields", "Collections", "Shopify Search"]
keywords: ["shopify filters", "shopify collection filters", "shopify search and discovery filters", "shopify metafield filters"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-search-filters.webp"
    alt: "Poster-style cover for Shopify Search & Discovery Filters: Setup Guide"
---

Shopify filters let shoppers narrow a collection page or search results by things like price, color or size. You build them in the free Shopify Search & Discovery app. This guide covers checking theme support, choosing filter sources, renaming, grouping and sorting values, swatches, and/or logic, and the limits that hide filters without warning.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search), not on paid placement.

**Steps checked against [Adding filters with Shopify Search & Discovery](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters) on December 14, 2026.** Every step below comes from that page unless another link says otherwise.

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Her “All candles” collection is one long scroll. Customers want to see only 8 oz jars, only woody scents, or only what’s in stock. Her variants already have a Size option, and she has been tagging scents inconsistently.

## Shopify filters: what you can filter by

You can have up to 25 filters in total, mixing two kinds. Each source can only be used once, so if **Price** is active it’s grayed out for new filters.

**Standard filters**, available to every store: **Availability**, **Category**, **Price**, **Product type**, **Tags** and **Vendor**.

**Custom filters**, built from your own data:

- **Product option filters** use your variant options. A “Size” option with Small, Medium and Large gives you a Size filter.
- **Product metafield filters** use product metafields assigned to all products.
- **Category metafield filters** use metafields assigned to specific product categories.
- **Variant metafield filters** use variant metafields assigned to all variants.
- **Standard product attributes** come from Shopify’s Standard Product Taxonomy. They’re created automatically as metafield definitions when you assign a category to products, and show as product or category metafields in the app.

Metafield filters need a metafield definition and one of these types: single line text, single line text (list), decimal, integer, true or false, metaobject reference, or metaobject reference (list). The [bulk editor](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-editing) is the quick way to fill metafields across many products.

## Step 1: Check that your theme shows filters

Filters work in [compatible themes](https://help.shopify.com/en/manual/online-store/themes/managing-themes/versions#features) and in custom storefronts using the filter Liquid API or Storefront API. If your theme doesn’t support them, you can still create filters, but customers won’t see them.

1. In your Shopify admin, go to **Content > Menus**.
2. Look at the **Collection and search filters** section. If your theme doesn’t support filtering, a message appears there.

## Step 2: Add a filter

1. Go to **Apps > Search & Discovery**.
2. Click **Filters**, then **Add filter**.
3. Click the **Source** field and pick the source you want customers to use.
4. Optional: rename it, change its logic, add a visual display, group values or sort values (steps below).
5. Click **Save**.

To change the order customers see, drag filters up or down in the **Filters** section.

## Step 3: Rename the label

The label is what customers read, so “Size” can become “Jar size”. Renaming doesn’t change the source, so your product option keeps its original name on product pages.

1. In **Filters**, click the filter.
2. Enter the new name in **Filter label**.
3. Click **Save**.

## Step 4: Group filter values

Grouping merges several values into one. Shopify’s example: Onyx, Ebony and Midnight become “Black”.

1. Open a new or existing filter.
2. If it’s based on a standard product attribute, click **Manage values** and choose **Automatic** or **Manual**. Automatic groups values around their taxonomy base value (Light red, Burgundy and Ruby become Red), and you can change the label and swatch but not the values.
3. In **Values**, select the values to merge. Use the search bar to find more.
4. Click **Create group**, name it, and click **Done**.
5. Click **Save**.

The **Category** filter can’t be grouped.

## Step 5: Sort the values

By default values sort ascending, alphabetically and numerically. “2 months” sorts before “2 years”, and filters named Size get a custom order so XS comes before S.

For your own order:

1. Open the filter and, under **Sort**, select **Manually**.
2. Drag values, or select several and click **Move to top** or **Move to bottom**.
3. Optional: click **Reorder for me** to let AI sort them. **Undo reorder** restores your order.
4. Click **Save**.

After a manual sort, new values go to the end of the list until you update it. **Reorder for me** sorts once; it doesn’t keep sorting new values.

## Step 6: Handle empty values

Go to **Settings** and, under **Filters > Empty values**, choose **Hide**, **Show at the end** or **Show in default order**, then **Save**. With **Hide**, a filter disappears completely if all its values are empty.

## Step 7: Add swatches (optional)

Swatches and images need a filter based on a metaobject reference, and a theme that supports the [filter value API](https://shopify.dev/docs/api/liquid/objects/filter_value).

For a standard product attribute filter, open the filter, click **Manage values**, choose the grouping, select **Include swatch**, optionally **Use images when available**, and **Save**.

For your own metaobject (say, a Scent family with an image), the metaobject needs a single **color** or **file** field and a single-value name field. The metafield definition must be for **Product** or **Variant**, typed as **Metaobject**, and both definitions need storefront access turned on. Then pick the source, set the **Label** field, check **Include visual**, and choose **Swatch** or **Image**.

Use variant metafields if you want a swatch click to show the matching variant; product metafields are fine otherwise.

## Step 8: Choose and/or logic

Values from different filters combine with **and**: Red plus size 8 shows products that are both. Values within one filter use **or** by default. For product tag, metafield list and metaobject reference list filters, you can switch to **and** in the **Logic** section of the filter.

## Tips: limits from the docs

- **Big collections hide filters.** Over 5,000 products, a collection shows no filters. Over 100,000 search results, search shows none. Split big collections into smaller ones.
- **100 values per filter on the storefront.** Extra values don’t show; grouping helps. A group holds up to 200 values, and a store can have 1,000 filter groups.
- **Search filters count the first 1,000 results only.**
- **Unique value caps.** Tags up to 5,000 unique values; product options and attributes up to 1,000.
- **Currency.** The price filter only shows in your default currency.
- **Languages.** Tags and Vendor values can’t be translated, and the tag filter only shows in your default language. Metafield filters translate better.
- **Keep option names identical.** “Color” and “Color:” become two filters.
- **Indexing lag.** If new metafield values don’t show, wait 24–48 hours, or make a small edit to the product and save it.
- **Tags doing double duty.** If you use tags for collection rules, filter on a single line text metafield instead so customers only see clean values.

Maya ends up with five filters: **Availability**, **Price**, a Size option filter renamed “Jar size”, a Scent family metafield filter with image swatches, and Burn time as an integer metafield. She retires her messy scent tags from the storefront.

Filters work best alongside good search settings, covered in [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts). For the full app picture, start with the [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app).

## FAQ

### How many filters can a Shopify store have?

Up to 25, combining standard and custom filters.

### Why don’t my filters show on a collection?

Your theme may not support filters (check **Content > Menus**), or the collection has more than 5,000 products.

### Can I filter by a metafield?

Yes, if it has a metafield definition and a supported type, such as single line text, integer, decimal, true or false, or a metaobject reference.

### Why does my price filter disappear for some shoppers?

It only shows in your store’s default currency, so shoppers using another currency don’t see it.

**Related:** [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app) · [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics) · [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
