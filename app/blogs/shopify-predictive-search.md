---
title: "Shopify Predictive Search and How Store Search Works"
description: "How Shopify predictive search and store search work: result types, fields searched, typo tolerance, ranking, SKU searches, limits and hiding products from search."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Predictive Search", "Site Search", "Shopify Themes"]
keywords: ["shopify predictive search", "how shopify search works", "shopify search behavior", "shopify search results"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-predictive-search.webp"
    alt: "Poster-style cover for Shopify Predictive Search and How Store Search Works"
---

Shopify predictive search is the dropdown that suggests products and search terms as a shopper types, before they press Enter. It sits on top of Shopify’s built-in store search, which handles typos, plurals and related words with no setup. This guide explains how both work, which product fields they read, what you can and can’t change, and how to keep a product out of search.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search#search-and-discovery), not on paid placement.

**Checked against the Shopify Help Center on December 14, 2026.** Store search and predictive search work without the app. You only need Search & Discovery to change their settings.

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Shoppers type “lavendar” and “3 wick” into her search bar. She wants to know whether those searches find anything, why the dropdown shows different items than the full results page, and how to keep a retired holiday candle out of search without deleting it.

## Two kinds of store search

Shopify’s [search behavior page](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior) says your online store has two kinds of search:

- **Regular search:** the search results page shoppers see after they type a term and press Enter.
- **Predictive search:** autocomplete that suggests results as shoppers type, before they press Enter.

Each one requests its own result types. That’s the usual reason the dropdown and the results page show different things.

## How Shopify predictive search works

From the [predictive search page](https://help.shopify.com/en/manual/online-store/storefront-search/predictive-search):

- **Query results** are suggested search terms, based on words from your product catalog and past customer searches. Picking one opens the full results page for that term.
- **Product suggestions** are based on the shopper’s words and the top suggested term. If a shopper enters a SKU or barcode, suggestions use that code exactly as entered.
- **Result limit:** predictive search returns up to 10 results in total across the requested result types, so the full results page usually has more.
- **Theme:** it only shows if your published theme supports it. It’s available in compatible themes and can be added to custom storefronts with the Predictive Search API.
- **Languages:** product suggestions work in your primary language and on translated versions of your store. Predictive search isn’t available in every language.

If a shopper uses search syntax, such as quotes or `title:`, predictive search returns no query suggestions.

### Fields that product suggestions search

Product suggestions always search the **title**, **description**, **product type**, **tags**, **vendor**, **variant title**, **variant SKU** and **variant barcode**. Developers can change the result limit through the API, but not which properties are searched.

## How to change predictive search result types

New stores request query, product and collection results in predictive search by default, and only product results on the search results page. Existing stores keep their current types. To change them ([adjusting search result types](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#search-result-types)):

1. Install [Shopify Search & Discovery](https://apps.shopify.com/search-and-discovery) from the Shopify App Store.
2. From your Shopify admin, go to **Apps** > **Search & Discovery**.
3. Open **Settings**.
4. Under **Predictive search results**, choose from product, page, blog post, collection and query results.
5. Under **Search results**, choose from product, page and blog post results.
6. Under **Out of stock products**, choose to display, hide or place unavailable products last. This applies to both kinds of search. Placing them last is the default.

One catch: these settings only apply if your theme doesn’t send its own `type` parameter in search requests. If it does, the theme wins. Shopify says to contact your theme’s developer if your changes don’t show.

## How Shopify search results are matched

Store search has several built-in behaviors ([search term matching](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior#search-term-matching)):

- **Singular and plural:** searching `puppies` matches “puppy” or “puppies”.
- **Typo tolerance:** it fixes words that are one letter off or have two letters swapped, so `cofee` finds coffee. For products, this works on the title, body, product type, tags, variant title and vendor.
- **Semantic understanding:** search uses related words and concepts from your title, description, product type, product category and tags, but not images ([semantic understanding](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search#semantics)). It’s always on and also applies to predictive search.
- **Partial words:** a search for `espres` can return espresso products, though full words give the most reliable results.
- **Search syntax:** shoppers can use `OR`, a minus sign to exclude a word, quotes for an exact phrase, and field names such as `title:` or `tag:`. Syntax turns off typo tolerance, query suggestions and semantic understanding.

Search supports 33 languages, including English, Spanish, French, German, Hindi and Japanese.

### SKU and barcode searches

Shoppers can find a product by its full SKU or barcode, or by the start of it: the first 3 to 15 characters of a SKU, or 3 to 10 of a barcode. Characters from the middle or end don’t match unless they’re a full segment split by hyphens, slashes or spaces.

## How Shopify ranks search results

There’s no setup, no setting for how broadly search matches, and no way to change how results are ordered. Shopify tests ranking changes regularly, so during a test some shoppers may see slightly different orders. You can still influence results by improving your product data and by using [product boosts](/blog/shopify-search-boosts) in Search & Discovery. Products where every variant is out of stock go to the end of results by default.

If a third-party search app powers your search, Shopify says most of this doesn’t apply. That app controls your results.

## Managing searchability

From [managing searchability](https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability):

- **Publish it.** Products must be published to the Online Store channel, pages published, and blog posts visible.
- **Unlisted status** keeps a product reachable by direct URL but hides it from store search (including predictive search), collections, recommendations, internet search and your sitemap.
- **The `seo.hidden` metafield** set to `1` hides a product, page or blog post from store search, search engines and sitemaps. Unlike Unlisted, a product with it can still show in collections and recommendations. For many products, use the bulk editor on the **SEO Hidden** field.

## Mistakes to avoid

- **Burying keywords.** Only the first 10,000 characters of a product description, including HTML, are searchable. Put the words shoppers use near the top.
- **Expecting lots of blog results.** Search shows up to 2 pages or articles, on the first page of results only.
- **Stopword-only searches.** A search made only of words like “the” returns all products.
- **Expecting instant updates after bulk edits.** Bulk changes can take several hours to reach search. Single product edits usually take seconds.
- **Ignoring old pages.** Old pages can show up in unrelated searches because of hidden author data. You can stop requesting page results in the app’s **Settings**.

## What Maya changed

Maya typed “lavendar” and “3 wick” on the **Search preview** page in Search & Discovery. Typo tolerance caught the first. For the second, she added “3-wick” near the top of each matching description. She set her retired holiday candle to **Unlisted** so past buyers’ links still work. She also turned on collection results in predictive search so “gift” suggests her gift collection.

To see what shoppers search after these changes, read [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics).

If search shows the full price during a sale, see [sale prices in search results](/blog/shopify-sale-price-search-results).

## FAQ

### What is predictive search on Shopify?

It’s autocomplete in your store’s search box. It suggests search terms, products and other result types as shoppers type, up to 10 results in total.

### Why does predictive search show different results from the search page?

They’re separate search types, and each requests its own result types. Check both in **Search & Discovery** > **Settings**.

### Can I change how Shopify orders search results?

No. You can influence results through your product data and product boosts, but there’s no setting for result order.

### How do I hide a product from Shopify search but keep its page live?

Set the product to **Unlisted**. It stays reachable by direct URL but doesn’t appear in store search, predictive search, collections or recommendations.

**Related:** [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app) · [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts) · [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
