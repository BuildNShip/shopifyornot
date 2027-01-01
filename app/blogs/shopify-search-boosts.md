---
title: "Shopify Search Boosts, Result Types and Searchability"
description: "Use Shopify product boosts in Search & Discovery: preview search, boost products for terms, set result types and out-of-stock rules, and hide products from search."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Shopify Search", "Product Boosts", "Search Settings"]
keywords: ["shopify product boosts", "shopify search boost products", "shopify search settings", "shopify search synonyms"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-search-boosts.webp"
    alt: "Poster-style cover for Shopify Search Boosts, Result Types and Searchability"
---

Shopify product boosts let you push a chosen product to the top when shoppers search a specific term in your store. They live in the free Shopify Search & Discovery app, next to the other search settings: result types, out-of-stock handling and combined listings. This guide walks through all of them, plus how to hide products from search entirely.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search), not on paid placement.

**Checked against the Shopify Help Center on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. When shoppers search “gift”, her new holiday gift set sits on page two. Searching “candle” also pulls up an old “About our candle makers” page. And she has a few retired wax melts she’d rather nobody found through search.

## What about synonyms?

The [App Store listing](https://apps.shopify.com/search-and-discovery) names synonym groups and stop words among the app’s features, but the Help Center pages we checked don’t document a synonym setting or how to set one up. So we won’t walk you through one here; check the app itself to see what it offers your store.

What the docs do describe is built in, with nothing to turn on ([Modifying search](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search), [Search behavior](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior)):

- **Semantic understanding** uses related words, concepts and categories from your title, description, product type, category and tags. Shopify’s example: a search for “christmas party shoes” can return red pumps. Product images aren’t used.
- **Singular and plural** forms match each other.
- **Typo tolerance** catches one wrong letter or two swapped letters.
- **Stopwords** such as “the” are dropped from matching.

None of these apply when a shopper uses search syntax, such as quotes or `title:`.

## Step 1: Preview your search results

Start here so you can compare before and after ([Previewing search results](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#search-preview)).

1. Go to **Apps > Search & Discovery**.
2. Click **Search preview**.
3. Pick a term from a **Queries** list, such as **Top searches**, or type one into **Search query**. Results show in the order your store search returns them.
4. Optional: apply filters, or pick a **Language** if your store has more than one.
5. Optional: click **View on your store** to compare with the live search.

**Top searches** holds up to 50 terms from the last 30 days. New stores with little data get an **Expected for your catalog** list instead. Preview searches don’t count in your reports, the preview doesn’t change your store, and staff need the **Products** permission to use it.

## Shopify product boosts: step by step

A boost ties search terms to a product. When a shopper searches one of those terms, the product ranks higher. If a brand pays you for that spot, India’s e-commerce rules ask for a clear label; see [sponsored listings and search results](/blog/sponsored-listings-search-ranking-shopify). Shopify’s example is boosting a new decaf coffee for “decaf coffee” ([Customizing product boosts](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#product-boosts)).

### Step 2: Create a product boost

1. Go to **Apps > Search & Discovery**.
2. Click **Product boosts**, then **Create product boost**.
3. Select the products to promote.
4. Type each search term and click **Add**. Terms can be several words, up to 10 per boost.
5. Click **Save**.

### Step 3: Edit boosts in bulk

1. On the **Product boosts** page, select several products.
2. Click **Bulk edit** to open the bulk editor.
3. Choose boosts for each product and click **Save**.

Boosts are stored in a metafield called “Search product boosts”, so apps such as [Shopify Flow](https://help.shopify.com/en/manual/shopify-flow) can edit them too. Changes reach search results the same day.

### Step 4: Check the result

Go back to **Search preview** and search the boosted term once the change has reached search.

## Step 5: Choose result types

In the app’s **Settings**, you choose what each kind of search requests ([Adjusting search result types](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#search-result-types)):

- **Search results:** products, pages and blog posts. New stores request products only by default.
- **Predictive search results:** products, pages, blog posts, collections and query suggestions. New stores request query, product and collection results by default.

Existing stores keep their current types until you change them. If your theme sends a `type` parameter in its search requests, it overrides these settings; ask your theme developer if changes don’t show.

Maya unticks pages from search results, which also clears out the old page Shopify warns about: older pages can show up in odd results because of hidden author information ([Search behavior](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior)).

## Step 6: Set out-of-stock handling

**Out of stock products**, also in **Settings**, controls both search and predictive search. You can display unavailable products, hide them, or place them last. The default is last.

## Step 7: Set combined listings display (if you have them)

This setting only appears if your store has combined listing products or the Combined Listings app ([Adjusting combined listings](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#search-combined-listings)).

1. Go to **Settings**.
2. In **Products**, choose **Only show child products** (the default), **Only show parent products** or **Show both**.
3. Click **Save**.

## Step 8: Hide products from search

The [Managing searchability](https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability) page gives two main options for products.

**Unlisted status.** An **Unlisted** product is reachable only by direct URL. It’s hidden from internet search, Shopify Catalog, your sitemap, storefront search, predictive search, collection pages and recommendations.

**The `seo.hidden` metafield.** This hides a product, page or blog post from search engines, sitemaps and store search, but the product still shows in collections and recommendations.

1. Go to **Settings > Metafields and metaobjects**.
2. Under **Metafield definitions**, choose **Products**, **Pages** or **Blog posts**, and click **Add definition**.
3. Name it (such as SEO Hidden) and set **Namespace and key** to `seo.hidden`.
4. Click **Select type**, choose **Integer**, select **One value**, and set **Maximum value** to `1` under **Validations**.
5. Click **Save**.
6. On the item to hide, set **SEO Hidden** to `1` in **Metafields** and save.

To hide many products at once, use the bulk editor link on that page and enter `1` (hide) or `0` (show) in the **SEO Hidden** column. If both are set, **Unlisted** wins.

Maya unlists her retired wax melts so they drop out of search and collections, but stay reachable from old order emails.

## Mistakes to avoid

- **Boosting too much.** Shopify advises boosting one product, or a few, per term. Boosting many can push other relevant products down.
- **Boosting typos and plurals.** Not needed; search already handles them.
- **Expecting boosts everywhere.** They don’t apply to searches using search syntax, they only lift products available for sale, and they don’t affect Google or other search engines.
- **Forgetting the combined listings setting.** It can override a boost.
- **Running a third-party search app.** Custom filters and boosts only work with Shopify’s native search.
- **Hiding out-of-stock items, then wondering where a product went.** Check **Settings > Out of stock products** first, then the product’s status and its `seo.hidden` value.

For how store search matches and ranks results, see [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search).

## FAQ

### How many search terms can a product boost have?

Up to 10, and each term can be several words.

### Do product boosts help my Google rankings?

No. They only affect searches on your online store.

### Can I set up search synonyms in Shopify?

The app listing mentions synonym groups, but the Help Center pages we checked don’t document the setting. Search already handles plurals, common typos and related concepts on its own.

### What’s the difference between Unlisted and seo.hidden?

Both hide a product from storefront search and search engines. Unlisted also hides it from collections and recommendations; `seo.hidden` doesn’t.

**Related:** [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app) · [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics) · [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
