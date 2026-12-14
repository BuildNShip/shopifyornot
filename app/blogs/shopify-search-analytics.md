---
title: "Shopify Search Analytics in Search & Discovery"
description: "Shopify search analytics in Search & Discovery: click rate, purchase rate, top searches, no-result and no-click searches, recommendation reports, and what to fix."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Search Analytics", "Shopify Reports", "Site Search"]
keywords: ["shopify search analytics", "shopify search reports", "search and discovery analytics", "shopify search terms report"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-search-analytics.webp"
    alt: "Poster-style cover for Shopify Search Analytics in Search & Discovery"
---

Shopify search analytics tell you what shoppers type into your store’s search bar, which searches come up empty, and whether people click or buy what they find. The free Shopify Search & Discovery app puts these reports next to the tools you use to fix search, along with a second set for product recommendations. This guide explains each report, what it leaves out, and how to act on it.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search#search-and-discovery), not on paid placement.

**Checked against the Shopify Help Center on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She knows shoppers use her search bar, but not what they type. She suspects some searches return nothing, and she added product recommendations last month without any way to tell if anyone clicks them.

## Before you start

- **Install Search & Discovery.** It’s free on the [Shopify App Store](https://apps.shopify.com/search-and-discovery) and needs **Shopify Network Intelligence** turned on in your privacy settings ([storefront search](https://help.shopify.com/en/manual/online-store/storefront-search#search-and-discovery)).
- **Give staff the Reports permission.** Shopify lists **Reports** as the permission needed to view analytics in the app. Editing boosts, filters and recommendations needs **Products**, and editing filters also needs **Online Store Search and Navigation**.

## What Shopify search analytics cover

The [Search & Discovery reports page](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-analytics) has two groups: search performance and recommendation performance. Both show the last 30 days. For other date ranges, open the full reports from **Analytics** > **Reports** in your Shopify admin.

## Search performance reports

These reports cover activity on your store’s search results page.

| Report | What it tells you |
| --- | --- |
| **Click rate** | How many customers click on search results |
| **Purchase rate** | How many customers buy a product they found through a search result |
| **Searches by search query** | Which search terms customers use most |
| **Searches with no results** | Which searches return nothing |
| **Searches with no clicks** | Which search terms return results that nobody clicks |

### What isn’t counted

To keep the numbers about real storefront use, two kinds of activity are left out:

- Shoppers using [predictive search](https://help.shopify.com/en/manual/online-store/storefront-search/predictive-search), the suggestions that appear as they type.
- Searches you run on the **Search preview** page in the app.

That first point is easy to miss. If a shopper types “lavender”, taps a product in the dropdown and never presses Enter, that visit doesn’t appear in these reports. The reports show only what happens on the full results page.

## Recommendation performance reports

These reports show how your [product recommendations](/blog/shopify-product-recommendations) perform.

| Report | What it tells you |
| --- | --- |
| **Click rate** | How many customers click on any product recommendation |
| **Purchase rate** | How many customers buy a product they found in recommendations |
| **Product recommendations with low engagement** | How customers engage with recommendations on your top-selling products |

## How to act on Shopify search reports

Each report points to a different fix in the app. Here’s how the docs connect them.

### 1. Start with Searches by search query

This is your shopper vocabulary list. Compare the top terms with the words in your product titles, descriptions, product types and tags. Shopify says you can influence ranking through your product data, and that semantic understanding reads the title, description, product type, product category and tags ([search behavior](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior#search-ranking-and-relevance)). If shoppers say “soy candle” and your titles never mention soy, add it where it’s true.

The **Search preview** page also has a **Top searches** list with up to 50 of your most searched terms from the last 30 days ([previewing search results](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#search-preview)).

### 2. Fix Searches with no results

A no-result search means shoppers wanted something your search couldn’t match. Check, in order:

- **Is the product hidden?** Unlisted products, products with the `seo.hidden` metafield set to `1`, and out-of-stock products hidden under **Search & Discovery** > **Settings** > **Out of stock products** all drop out of search ([managing searchability](https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability#troubleshooting-search-visibility-issues)).
- **Is the word missing from your product data?** Add it to the title, description, type or tags if it fits.
- **Is it a search for something you don’t sell?** That’s a product idea, not a search problem.

The Search & Discovery App Store listing names synonym groups as a feature. The Help Center pages this guide is based on don’t document how to set them up, so see [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts) for the current settings.

### 3. Fix Searches with no clicks

Here, search found products, but shoppers didn’t like what they saw first. Shopify suggests [boosting more relevant products](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#product-boosts):

1. From your Shopify admin, go to **Apps** > **Search & Discovery**.
2. Click **Product boosts**, then **Create product boost**.
3. Select the products to promote.
4. Type each search term and click **Add**. A boost can have up to 10 search terms.
5. Click **Save**.

Then open **Search preview**, enter the term, and check the order. Boost changes reach search results on the same day.

### 4. Use filters for broad searches

If top searches are broad, like “candles”, a filter can help shoppers narrow results by scent family, size or price. Filters show on search results pages as well as collections. See [Shopify Search & Discovery Filters: Setup Guide](/blog/shopify-search-filters).

### 5. Tune recommendations with low engagement

If **Product recommendations with low engagement** flags a best seller, open **Product recommendations** in the app and pick better related or complementary products for it.

## Tips from the docs

- **Compare like with like.** The in-app numbers always cover 30 days. Use **Analytics** > **Reports** for other ranges.
- **Don’t test on the storefront.** Use **Search preview** instead. Preview searches aren’t counted in reports.
- **Don’t boost misspellings or plurals.** Shopify already handles typos and singular and plural forms.
- **Boost a few products, not many.** Shopify warns that boosting many products can push other relevant ones lower.
- **Boosts don’t apply to every search.** They’re skipped when a query uses search syntax such as quotes or `title:`.
- **Third-party search apps change the picture.** If one powers your search, Shopify says its search behavior notes don’t describe what your customers get.

## What Maya found

Maya’s **Searches by search query** list showed shoppers typing scent names she’d only put in tags. **Searches with no results** included “wax melts”, which she doesn’t sell, so she noted it as a product idea. For “gift set” searches with no clicks, she boosted her two gift boxes and checked them in **Search preview**. A month later she’ll compare the click rate again.

## FAQ

### Where are search analytics in Shopify Search & Discovery?

Open **Apps** > **Search & Discovery**. The app shows search and recommendation reports for the last 30 days. Full reports are in **Analytics** > **Reports**.

### Does Shopify search analytics include predictive search?

No. Interactions with predictive search are left out, as are searches you run on the **Search preview** page.

### What does “Searches with no clicks” mean?

These are search terms that returned results, but customers didn’t click any of them.

### Who can see the Search & Discovery reports?

Staff members with the **Reports** permission.

**Related:** [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app) · [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts) · [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
