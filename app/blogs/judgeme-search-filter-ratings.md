---
title: "Filter and Sort Shopify Products by Star Rating"
description: "How to filter products by rating on Shopify with Judge.me: Boost Commerce, Searchanise, Flash Search, Sparq, Prefixbox, Kimonix and Sort’d, plus collection stars."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Search & Filter Guides"
tags: ["Judge.me", "Search and Filter", "Collections", "Product Reviews", "Shopify Apps"]
keywords: ["filter products by rating shopify", "sort products by rating shopify", "judge.me boost commerce", "judge.me searchanise"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-search-filter-ratings.webp"
    alt: "Poster-style cover for Filter and Sort Shopify Products by Star Rating"
---

Star ratings help most when shoppers can use them to narrow a list. If you want shoppers to filter products by rating in Shopify, or to sort a collection so your best-reviewed products come first, Judge.me doesn’t do it alone. It passes ratings to search, filter and merchandising apps that do. This guide covers the seven integrations in Judge.me’s help center, what each one does with your ratings, and which Judge.me plan each article lists.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store with about 40 coffees across several collections. Her star ratings already show on collection pages, but shoppers can’t narrow the list to “4 stars and up”. She also wants her best-reviewed blends to sit at the top of her “Espresso” collection without dragging them there by hand every week.

## Start with stars on collection pages

Filtering by rating is a separate job from showing stars on product cards. The [collection page article](https://judge.me/help/en/articles/8263435-adding-the-star-rating-badge-to-your-collection-page) (Free) gives three ways to add the Star Rating Badge:

- **Horizon themes** (theme-block themes such as Horizon, Fabric and Dwell): add the **Star Ratings** app block to the product card in the theme editor.
- **Other supported themes**: click **Install** under **Add the Star Rating Badge on collection pages (optional)** in **Settings > Widgets > Star Rating Badge**.
- **Anything else**: paste Judge.me’s Liquid snippet into your product card file.

Every method needs the Judge.me app embed turned on. If your theme shows its own black stars too, turn off **Show product rating** in the theme’s product card settings to avoid duplicates. Our [Judge.me setup guide](/blog/judgeme-setup-shopify) walks through the full install.

## Apps that filter products by rating on Shopify

Each of these is a separate app with its own pricing. The plan column shows only what the Judge.me article says, so check each app’s listing too.

| App | What it does with Judge.me ratings | Judge.me plan in the article |
| --- | --- | --- |
| [Boost Commerce](https://judge.me/help/en/articles/8266435-showing-product-reviews-in-smart-search-with-boost-commerce) | A filter option based on ratings and reviews in its search and filters | Awesome |
| [Searchanise](https://judge.me/help/en/articles/8266404-showing-product-reviews-with-searchanise) | Rating and review count, stars in Smart Navigation, filter by rating, search across review text | Awesome |
| [Flash Search](https://judge.me/help/en/articles/8266664-adding-star-ratings-as-a-filter-in-flash-search) | Stars on its collection and search pages, plus a **Review rating** filter | Awesome |
| [Sparq](https://judge.me/help/en/articles/8266629-showing-product-reviews-in-smart-search-with-sparq) | Reviews in smart search and filters, with rating display settings | Not stated |
| [Prefixbox](https://judge.me/help/en/articles/16001322-integrating-with-prefixbox-ai-search-to-display-reviews-on-search-and-collection-pages) | Stars on product tiles in autocomplete, search results and collections | Free |
| [Kimonix](https://judge.me/help/en/articles/12066883-integrate-judge-me-and-kimonix) | Average rating and review count as sort or filter parameters in collections, and in recommendations | Not stated |
| [Sort’d Merchandiser](https://judge.me/help/en/articles/17297009-merchandising-collections-by-review-rating-with-sort-d-merchandiser) | Sort and select products by rating, manually or with automations | Free and Awesome |

Prefixbox shows stars but its article doesn’t describe a rating filter. Kimonix and Sort’d change product order rather than adding a shopper-facing filter.

## Set up Judge.me with Boost Commerce

Boost Commerce’s app is called Product Filter & Search.

1. In Judge.me, go to **Settings > Integrations**, search for **BoostCommerce** and click its card.
2. Select **Enable BoostCommerce** and click **Save**.
3. In Boost Commerce, go to **Tools > Integration > Product Reviews** and toggle Judge.me on.
4. Build the rating filter by following Boost Commerce’s own help article, which the Judge.me article links.

Judge.me notes that the toggle exists for installs from April 2021 onward, and that switching it on removes any existing integration data.

## Set up Judge.me with Searchanise

1. In Judge.me, go to **Settings > Integrations**, search for **Searchanise** and select **Enable Searchanise**. Click **Save**.
2. Copy your **private** API token, following Judge.me’s API article.
3. In Searchanise, open **Integrations**, toggle Judge.me on and paste the token.
4. Click **Force Re-indexation** on the Searchanise dashboard.

Judge.me says Searchanise refreshes review data every 24 hours. The article also names a paid Searchanise plan, so check that app’s listing.

![Judge.me Settings > Integrations page with the Searchanise integration card highlighted](/blog/judgeme/judgeme-search-filter-ratings-1.webp)

*Image: Judge.me help center.*

## Flash Search and Sparq

**Flash Search:** enable it in Judge.me under **Settings > Integrations** with **Enable FlashSearch**, then turn on Judge.me under **Integrations > Apps** in Flash Search. Stars appear on Flash Search pages on their own. For the filter, go to **Filters**, click **Create filter**, choose **Review rating** and click **Save**.

**Sparq:** select **Enable Sparq** in Judge.me’s integrations and toggle Judge.me on under **Integrations** in Sparq. Then go to **Settings > Theme**, choose **Dropdown**, and find the **Product Ratings** section at the bottom. That section controls Ratings, Ratings Count, Star color and Star size.

## Show ratings in search with Prefixbox

In Prefixbox, open **Integrations**, click **Enable** on the Judge.me tile, then go to **General: Sync history** and click **Force Sync**. Wait for the status to read **Live**. The Prefixbox app blocks must be on in your theme. Ratings only refresh when a catalog sync runs, and products with no reviews show no stars. That’s expected, according to the article.

![Searchanise search results on Judge.me’s demo store showing star ratings and review counts for each product](/blog/judgeme/judgeme-search-filter-ratings-2.webp)

*Image: Judge.me help center.*

## Sort products by rating in Shopify collections

This is where Kimonix and Sort’d come in.

**Kimonix:** go to **Settings > Product Reviews**, toggle on Judge.me, wait up to 20 minutes and reload. Once it reads **Connected**, you can use **Reviews Avg.** and **Reviews Number** in your merchandising strategy.

**Sort’d Merchandiser:** the article says it needs Sort’d’s Premium plan and the **Pro** merchandiser version.

1. In Sort’d, open **Settings**, scroll to **Integrations**, click **Enable** next to Judge.me and **Save**. The first sync can take up to an hour.
2. In **Merch Tools > Sort Collections**, set the version to **Pro**, pick a collection and click **Start Sorting**.
3. Under **Tools > Smart Sort Tools**, pick a rule such as Product Review Rating more than 3. Preview the result, then apply it to your live collection.
4. For hands-off sorting, use **Merch Tools > Recurring Automations** with a section at the **Top of the Collection**. Check **Show Automation Preview**, then set it to **Active**.

Dana used that automation to keep her top-rated espresso blends first.

## What about Shopify’s own Search & Discovery app?

None of the Judge.me articles we checked explains how to use ratings in Shopify’s Search & Discovery filters, so we won’t claim it works. The [metafields article](https://judge.me/help/en/articles/8394936-displaying-product-ratings-and-review-counts-with-judge-me-metafields) does say Judge.me fills Shopify’s standard review metafields, `reviews.rating` and `reviews.rating_count`. For what that app can filter on, see our [Search & Discovery guide](/blog/shopify-search-and-discovery-app).

## Mistakes to avoid

- **Enabling only one side.** Most of these need a switch in Judge.me and another in the other app.
- **Using the wrong token.** Searchanise asks for the private API token.
- **Expecting instant updates.** Searchanise refreshes every 24 hours, and Prefixbox only updates on a catalog sync.
- **Switching on Boost Commerce’s new toggle carelessly.** Judge.me says it removes existing integration data.
- **Filtering on a rating nobody has.** Sort’d’s article notes that a “more than 3” rule selects nothing if your best product is rated 2.

## FAQ

### Can Judge.me filter products by rating without another app?

The Judge.me articles we checked don’t describe a built-in rating filter. They point to the integrations above.

### Which integrations are free on Judge.me?

Prefixbox and Sort’d list the Free plan. Boost Commerce, Searchanise and Flash Search list Awesome. Sparq and Kimonix don’t say.

### Will ratings on collection pages help Google?

The collection page article says Google doesn’t accept review snippets for collection pages, home pages or Reviews Pages.

### Do products with no reviews show in rating filters?

The docs don’t say how each filter treats them. Prefixbox says products without reviews show no stars.

**Related:** [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
