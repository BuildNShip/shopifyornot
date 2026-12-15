---
title: "Klaviyo Reviews for Shopify: Setup and Features"
description: "An independent Klaviyo Reviews guide for Shopify: pricing by orders, widgets, review request flows, Google stars, metafields and how it compares to Judge.me."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Klaviyo", "Product Reviews", "Klaviyo Reviews", "Judge.me", "Shopify Apps"]
keywords: ["klaviyo reviews", "klaviyo reviews shopify", "klaviyo reviews vs judge.me", "klaviyo product reviews"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-reviews-shopify.webp"
    alt: "Poster-style cover for Klaviyo Reviews for Shopify: Setup and Features"
---

Klaviyo Reviews is Klaviyo’s own product reviews app. It collects text, star, photo and video reviews through Klaviyo flows, shows them on your Shopify store with widgets, and sends them to Google. This guide covers how it’s priced, installing it on 2.0 and vintage themes, collecting reviews, Google stars, metafields, and how it compares with Judge.me on the points both document.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This review is based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Checked against the Klaviyo help center and pricing page on December 14, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She already sends her email from Klaviyo, gets around 150 orders a month, and wants review requests to wait until a bag of beans has actually arrived. She’s choosing between Klaviyo Reviews and Judge.me.

## What Klaviyo Reviews does

From [Getting started with Klaviyo Reviews](https://help.klaviyo.com/hc/en-us/articles/15937542819355):

- **Platforms:** Shopify and WooCommerce only.
- **Review types:** product reviews and store reviews, with text, star ratings, images and videos.
- **Collection:** a **Review Request: Klaviyo Reviews** flow template, plus a **Review Follow-up** flow to thank reviewers or deliver a reward.
- **Display:** onsite widgets you can restyle, including a product reviews widget with a **Write a Review** and an **Ask a Question** button.
- **Billing:** separate from your Klaviyo email and SMS plan.

## Klaviyo Reviews pricing

According to Klaviyo’s pricing page (December 2026), the Free and Email plans include Reviews for 50 orders a month, and the Marketing plan includes Reviews with no order limit. As an add-on, Reviews starts at $25 a month, priced by orders per month.

The [billing guide](https://help.klaviyo.com/hc/en-us/articles/115000976672) defines an “order” as a *Ready to review* event. That fires once a set number of days have passed since fulfillment or delivery and the order is eligible. Three rules follow:

- Orders you exclude with the `klaviyo_reviews_exclude` tag don’t count, but the tag isn’t retroactive.
- Requests for past orders (below) don’t count toward your plan.
- At your limit, you can upgrade or pause review requests until the cycle renews.

## Install Klaviyo Reviews on Shopify

Add the [Klaviyo Reviews app](https://apps.shopify.com/klaviyo-reviews) from the Shopify App Store while logged in to the right store and Klaviyo account, and enable the Klaviyo app embed.

### Shopify 2.0 themes

From [installing on Shopify 2.0 themes](https://help.klaviyo.com/hc/en-us/articles/16318951826331):

1. In Klaviyo, go to **Reviews**, then **Reviews settings**.
2. Select **Onsite widgets** and click a widget, such as **Product reviews**.
3. Select **Installation**, then in the **Shopify 2.0** tab click **Install now**.
4. Check the placement in the Shopify theme editor and click **Save**.
5. Repeat for the **Star rating** and featured reviews carousel widgets.

This installs on your live theme. To test first, duplicate your theme and add the **Product Reviews** section and **Star Rating** block in the copy’s editor. The SEO / All reviews widget has its own steps that create a reviews page template. Stars on collection pages need a code snippet in your product grid, which may need a developer.

![The Klaviyo Reviews product reviews widget, showing a 4.3 out of 5 average from 264 ratings, a star breakdown, customer photos and custom question results for fit and weight](/blog/klaviyo/klaviyo-reviews-shopify-1.webp)
*Image: Klaviyo help center.*

### Vintage themes and headless stores

Vintage themes need code. Per [the vintage and headless guide](https://help.klaviyo.com/hc/en-us/articles/16318891028635), you duplicate your theme, open **Edit code**, and paste each widget’s snippet into files like *product.liquid*. Headless stores add Klaviyo.js to each page, then the widget snippets with the numeric Shopify product ID.

## Collect reviews with Klaviyo flows

From [Klaviyo Reviews flows](https://help.klaviyo.com/hc/en-us/articles/16319809379611):

1. Go to **Flows** and click **Create flow**.
2. Search “Review request” and pick a **Review Request: Klaviyo Reviews** card.
3. Click **Use template** and edit the messages. If you offer an incentive, mark the reviews as incentivized.
4. Click **Review and turn on**, choose **Live**, then **Save**.

Reviews left through the flow’s link get a **Verified buyer** badge. If you offer a reward, build the **Review Follow-up: Klaviyo Reviews** flow and add a unique coupon with `{% coupon_code 'NAME_OF_YOUR_COUPON' %}`. Klaviyo says you must send the reward whatever the review says.

**Timing.** In **Reviews settings > Requests and replies** (or **Review requests**), Shopify stores can trigger on **When order is delivered**, using tracking data with a fulfillment-date fallback, or **When order is fulfilled** ([review request timing](https://help.klaviyo.com/hc/en-us/articles/16682549669403)). Neither delay can exceed 60 days, and POS orders get their own delay.

**Past orders.** In the **Request reviews from past orders** card, pick a 1–30 day lookback ([past orders](https://help.klaviyo.com/hc/en-us/articles/25930166202651)). You can do this once, within 60 days of starting, for up to 1,000 orders.

**In-email collection** lets customers write a review inside a supported inbox. It’s only available when your Reviews language is English ([in-email review collection](https://help.klaviyo.com/hc/en-us/articles/28307942477211)).

## Moderate and publish

![Klaviyo Reviews settings with the Collect reviews cards: Review requests, Custom questions, and Publishing rules and notifications highlighted](/blog/klaviyo/klaviyo-reviews-shopify-2.webp)
*Image: Klaviyo help center.*

In **Reviews settings > Publishing rules and notifications**, choose **Auto-approve reviews** with a minimum star rating, and optionally require manual approval for reviews with media or flag words ([moderating reviews](https://help.klaviyo.com/hc/en-us/articles/19351110471323)). Pending reviews wait in **All reviews**. Klaviyo strongly recommends publishing everything except reviews that are profane, contain private information, are unrelated, false or misleading, or fake. Reviewers aren’t told when a review is rejected.

## Google stars, Shopping and metafields

**Rich snippets** are off by default. Turn on **Enable Rich Snippets** in **Reviews settings > Syndication** ([rich snippets](https://help.klaviyo.com/hc/en-us/articles/24707161844507)). The product page needs the product reviews widget (the star rating widget alone doesn’t add the data) and at least 1 review.

**Google Shopping** works through a feed. Turn on **Google Shopping feed** in **Syndication**, copy the **Shopping feed link**, and add it as a product reviews data source in your own Google Merchant Center ([Google Shopping](https://help.klaviyo.com/hc/en-us/articles/16681460907035)). Google requires at least 50 reviews, star-only reviews are left out of the feed, and Klaviyo says approval can take up to a month.

**Metafields** are on by default for Shopify. They expose a product’s average rating and rating count for your theme or other apps, for example `{{ product.metafields.reviews.rating.value.rating }}` ([metafields reference](https://help.klaviyo.com/hc/en-us/articles/23730830399515)). You can turn off **Sync review metafields to Shopify** under **Reviews settings > General**.

## Klaviyo Reviews vs Judge.me

Only points documented for both apps. Klaviyo facts come from the articles above; Judge.me facts come from our [Judge.me review](/blog/judgeme-review-shopify), checked against Judge.me’s help center.

| | Klaviyo Reviews | Judge.me |
| --- | --- | --- |
| Price | 50 orders/month on Free and Email plans; no order limit on Marketing; add-on from $25/month | Free plan; Awesome at $15/month |
| Platforms | Shopify and WooCommerce | Shopify only |
| Google Search stars | Off by default; needs the product reviews widget and 1 review | On by default on all plans; needs the Review Widget and 1 published review |
| Google Shopping | Feed you add to your own Merchant Center | Awesome plan; sent to a Merchant Center Judge.me manages |
| Past orders | Up to 1,000, once, within 60 days of starting | Up to 5,000, on Free |
| Delivery-based timing | Yes, for Shopify | Delivered trigger on Awesome |
| Verified reviews | Via the flow’s request link | Via the request link |

In short, Klaviyo Reviews fits stores already running Klaviyo flows that want reviews inside the same tool, especially on the Marketing plan. Judge.me’s Free plan includes unlimited review requests. For how reviews work on Shopify whichever app you pick, see our [Shopify product reviews guide](/blog/shopify-product-reviews-guide). Moving over? Klaviyo’s [import guide](https://help.klaviyo.com/hc/en-us/articles/16318811222555) links export steps for Judge.me, Yotpo, Okendo, Stamped, Reviews.io and Loox.

For a fuller comparison, including cost at different order volumes and running both, see [Judge.me vs Klaviyo Reviews: Which Should You Use?](/blog/judgeme-vs-klaviyo-reviews).

## Mistakes to avoid

- **Missing the past-orders window.** It closes 60 days after you start and only runs once, so import old reviews first to avoid asking people twice.
- **Expecting timing changes to apply backward.** New delays only affect orders delivered or fulfilled after the change.
- **Deleting reviewed products.** Customers can’t review a deleted product from an old request.
- **Hiding incentives.** Use the incentivized link or mark flow reviews as incentivized so the review is tagged.

At 150 orders a month, Dana is past the 50-order allowance, so she moved to the Marketing plan. She installed the widgets on a theme copy, chose **When order is delivered**, ran past orders once with a 30-day lookback, and turned on rich snippets. Her review requests now sit inside her [Klaviyo post-purchase flow](/blog/klaviyo-post-purchase-flow) setup.

## FAQ

### Is Klaviyo Reviews free?

According to Klaviyo’s pricing page, the Free and Email plans include Reviews for 50 orders a month. The Marketing plan has no order limit.

### Does Klaviyo Reviews work with vintage Shopify themes?

Yes, but you paste code snippets into your theme files. 2.0 themes install without code.

### Can Klaviyo Reviews send reviews to Google Shopping?

Yes, through a reviews feed you add to Google Merchant Center. Google requires at least 50 reviews.

### Can I import reviews from Judge.me into Klaviyo Reviews?

Yes. Export a CSV from Judge.me and upload it under **All reviews > Options > Import reviews**.

### How far back can Klaviyo Reviews request reviews?

1 to 30 days before your setup date, for up to 1,000 orders, once.

**Related:** [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify) · [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow) · [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
