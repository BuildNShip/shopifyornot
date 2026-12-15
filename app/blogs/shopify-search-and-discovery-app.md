---
title: "Shopify Search & Discovery App: Free Review and Setup"
description: "An independent Shopify Search & Discovery review: what the free app controls across search, filters, recommendations and analytics, its requirements and its limits."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Search & Discovery", "Shopify Search", "Filters", "App Review", "Free Apps"]
keywords: ["shopify search and discovery", "shopify search app", "shopify filters app", "shopify search and discovery review"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-search-and-discovery-app.webp"
    alt: "Poster-style cover for Shopify Search & Discovery App: Free Review and Setup"
---

Shopify Search & Discovery is the free app Shopify offers for tuning what shoppers find in your online store. This review covers what the app actually controls (search, filters, product recommendations and analytics), what it needs from your theme and admin, where the docs say it stops, and which stores get the most from it.

Shopify Search & Discovery is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/online-store/storefront-search), not on paid placement.

**Checked against the Shopify Help Center and the [App Store listing](https://apps.shopify.com/search-and-discovery) on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Shoppers type “gift” or “lavender” into her search bar and get a jumble. Her collection pages have no way to narrow by scent or size, and her product pages show whatever related items Shopify picks. She wants to know whether one free app can fix all three.

## What Shopify Search & Discovery controls

Start with what you get without it. Every Shopify store with an online store already has AI-powered search, including predictive search and typo tolerance, by default ([Storefront search](https://help.shopify.com/en/manual/online-store/storefront-search)). Search & Discovery sits on top of that. Per the same page, you can use it to:

- Preview the products that store search returns for a search term.
- Create custom filters for search and collection pages.
- Feature particular products in search results.
- Adjust result types in search and predictive search.
- Recommend related products on product pages, alongside the automatic ones.

### Search

The **Search preview** page shows which products your store search returns for a term, and in what order, without changing your live store. The **Top searches** list holds up to 50 of your most searched terms from the last 30 days ([Modifying search](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search)).

**Product boosts** let you assign up to 10 search terms to a product so it ranks higher for those terms. In **Settings**, you choose which result types search and predictive search request (products, pages, blog posts, collections, queries) and how **Out of stock products** are handled: shown, hidden or placed last. We cover this in [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts).

### Filters

Filters let shoppers narrow collection pages and search results. You get standard filters for **Availability**, **Category**, **Price**, **Product type**, **Tags** and **Vendor**, plus custom filters built from product options, metafields or metaobjects, up to 25 filters in total ([Adding filters](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters)). You can group values, sort them, add color swatches, and switch some filters to **and** logic.

### Product recommendations

Shopify generates related products for every product automatically. In the app, you can add up to 10 **Complementary products** and up to 10 **Related products** per product, and choose whether your picks replace or sit alongside the automatic ones ([Customizing product recommendations](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations)).

### Analytics

The app shows click rate, purchase rate, top search queries, searches with no results and searches with no clicks, plus recommendation click and purchase rates. All of them cover the last 30 days ([Reports and analytics](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-analytics)).

## Shopify Search & Discovery price and requirements

**Price:** free. The [App Store listing](https://apps.shopify.com/search-and-discovery) shows it as free, built by Shopify and launched July 25, 2022. None of the Help Center pages we checked tie it to a particular Shopify plan.

**Requirements**, per the docs:

- **Shopify Network Intelligence** must be on in your privacy settings ([Storefront search](https://help.shopify.com/en/manual/online-store/storefront-search)).
- **A compatible theme.** Filters only display in themes that support them. You can still create filters otherwise, but customers won’t see them. To check, go to **Content > Menus**; if your theme doesn’t support filtering, a message shows in the **Collection and search filters** section.
- **Theme sections for recommendations.** Your theme needs a complementary products section and a product recommendations section, added to your product pages.
- **Staff permissions.** **Products** to preview search and edit recommendations, boosts and filters; **Online Store Search and Navigation** to edit filters; **Reports** to see analytics.

Headless stores can use the app’s filters and boosts through the Storefront API.

## Getting set up

1. Install [Shopify Search & Discovery](https://apps.shopify.com/search-and-discovery) from the Shopify App Store.
2. Confirm Shopify Network Intelligence is on in your privacy settings ([Storefront search](https://help.shopify.com/en/manual/online-store/storefront-search)).
3. Check theme support under **Content > Menus** ([Adding filters](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters)).
4. Open **Apps > Search & Discovery** and click **Search preview**. Try your top searches before you change anything ([Modifying search](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search)).
5. Add your first filters under **Filters > Add filter**.
6. Add hand-picked recommendations under **Product recommendations > Add recommendations** ([Customizing product recommendations](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations)).

## What it can’t do, per the docs

- **You can’t change how results are ordered.** The [search behavior page](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior) says you can influence ranking through product data and the app, but there’s no ranking setting, and no setting for how broadly search matches.
- **Boosts are narrow.** They don’t apply when a search uses search syntax, they only lift products that are available for sale, and they have no effect on Google or other search engines.
- **Filter limits.** Collections with more than 5,000 products don’t show filters. A filter shows at most 100 values on your store. The price filter doesn’t show in currencies other than your default.
- **Language gaps.** **Tags** and **Vendor** filter values can’t be translated, and the tag filter only shows in your default language.
- **Automatic recommendations can’t be edited**, only added to. Description-based recommendations only work for English storefronts.
- **Analytics are a 30-day snapshot.** For other date ranges, go to **Analytics > Reports**. Predictive search clicks aren’t counted.
- **Third-party search apps take over.** Custom filters and boosts only work with Shopify’s native search ([Managing searchability](https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability)).

One more gap: the App Store listing names synonym groups and stop words among its features, but the Help Center pages we checked don’t document a synonym setting. The search behavior page says stopwords such as “the” are left out of matching automatically.

Using Judge.me for reviews? See [Filter and Sort Shopify Products by Star Rating](/blog/judgeme-search-filter-ratings) for search apps that show or filter by star rating.

## Who it suits

Search & Discovery suits stores like Maya’s that use Shopify’s own search and a current theme, and whose catalog has clear attributes (scent, size, color) worth filtering on. It also suits anyone who wants to hand-pick add-ons on product pages without a paid upsell app.

It suits you less if you already run a third-party search app, since that app controls your results. Very large collections and multi-currency stores should check the filter limits first.

## Verdict

For a free app, Search & Discovery covers a lot: filters, boosts, result settings, recommendations and basic reports in one place. Its limits come from Shopify’s search itself: you can nudge results but not reorder them. Maya installs it, adds Scent and Size filters, boosts her best-selling gift set for “gift”, and pairs each candle with wick trimmers and matches as complementary products. If you’re picking your first apps, it sits in our [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps) list for that reason.

## All our Search & Discovery guides

- [Shopify Search & Discovery Filters: Setup Guide](/blog/shopify-search-filters): filter types, grouping, sorting, swatches and limits.
- [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts): product boosts, search settings and hiding products from search.
- [Shopify Product Recommendations: Related and Complementary](/blog/shopify-product-recommendations): hand-picked and automatic recommendations.
- [Shopify Search Analytics in Search & Discovery](/blog/shopify-search-analytics): what each report shows and what to do about it.
- [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search): matching, typos, syntax and searchable fields.

## FAQ

### Is Shopify Search & Discovery free?

Yes. The App Store listing shows it as free, and it’s built by Shopify.

### Do I need the app for search to work?

No. Search, predictive search and typo tolerance work without it. The app adds filters, boosts, result settings, custom recommendations and reports.

### Why don’t my filters show on the storefront?

Your theme may not support filters. Check **Content > Menus** for a message in the **Collection and search filters** section. Collections over 5,000 products also hide filters.

### Can I change how Shopify ranks search results?

Not directly. You can improve product titles, descriptions and types, and boost specific products for specific terms.

**Related:** [Shopify Search & Discovery Filters: Setup Guide](/blog/shopify-search-filters) · [Shopify Product Recommendations: Related and Complementary](/blog/shopify-product-recommendations) · [Shopify Predictive Search and How Store Search Works](/blog/shopify-predictive-search)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
