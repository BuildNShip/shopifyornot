---
title: "Shopify Store Speed: What to Fix and What to Ignore"
description: "Shopify already handles hosting, CDN, and compression. Here is how we would read the web performance reports and which speed fixes are actually yours to make."
date: "2026-11-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Store Speed", "Core Web Vitals", "Shopify Themes", "Shopify Apps"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-store-speed-what-to-fix.webp"
    alt: "Poster-style cover: store speed items sorted into fix, ignore and maybe"
---

Most speed advice on the internet was written for people who run their own servers. On Shopify, a large part of it does not apply. Shopify’s own [guide to improving web performance](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance) says the platform already handles hosting, the CDN, browser caching, compression, image optimisation, and minifying CSS and JavaScript.

So the useful question is not “how do I make my store fast?” It is “which of the slow things are mine?” We build Shopify apps, so we know one of the answers from the inside: the things a merchant installs.

**Documentation checked December 5, 2026.**

## Start with Shopify’s own numbers, not a lab score

Shopify measures three metrics from real visitors and shows them in admin. According to its [web performance reports documentation](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports), you will find a summary on the **Online Store → Themes** page, and full reports under **Analytics → Reports** in the Behavior category.

| Metric | What it measures | Good | Moderate | Poor |
| --- | --- | --- | --- | --- |
| LCP | How long the main content takes to appear | 2,500 ms or less | 2,500–4,000 ms | Over 4,000 ms |
| INP | How quickly the page responds to a tap or click | 200 ms or less | 200–500 ms | Over 500 ms |
| CLS | How much the layout jumps while loading | 0.1 or less | 0.1–0.25 | 0.25 or more |

These match the Core Web Vitals thresholds that [web.dev publishes](https://web.dev/articles/defining-core-web-vitals-thresholds).

Three details in Shopify’s documentation change how you should read the numbers:

- **They are real-user data at the 75th percentile.** A “good” ranking means three out of four visits met the threshold.
- **Desktop and mobile are tracked separately.** Look at mobile first if that is where your traffic is.
- **The data can lag by up to 36 hours.** Do not judge a change the same afternoon you make it.

New, low-traffic, and password-protected stores show no metrics at all.

## Why your PageSpeed score disagrees with Shopify

The two numbers measure different things. Shopify’s [performance overview](https://help.shopify.com/en/manual/online-store/web-performance/overview) explains that its data comes from Chromium-based browsers and Firefox, while PageSpeed Insights draws on a different set of Chrome users. Your visitors’ devices, connections, and browsers all affect the result.

Our view: a single lab score is a poor target. It measures one simulated visit. Shopify’s reports measure the people who actually came to your store. When the two disagree, we would trust the report built from your real visitors, and use lab tools only when the store has too little traffic to produce data.

## What Shopify says slows a store down

Shopify’s documentation lists these causes:

- **Theme features:** animations, page transitions, and many sections on one template.
- **Apps:** including code left behind in the theme after an app is uninstalled.
- **Manually added code** and tags loaded through a tag manager.
- **Images:** too many, or too large.
- **Large collections** without pagination.
- **Excess JavaScript,** which Shopify names as the most likely cause of poor INP.

Every item on that list is something a person added. That is the encouraging part: these are your decisions, so you can reverse them.

## The fixes we would make first

### 1. Find the slow page type before changing anything

The reports break each metric down by page URL and by page type. A store is rarely slow everywhere. Open the LCP report by page type and see whether the problem is the homepage, collection pages, or product pages. Fix the template that is both slow and close to the sale. We would usually look at product pages before the homepage.

### 2. Audit apps, including the ones you removed

As app developers, this is the one we feel most strongly about. Every app that adds something to the storefront adds code that every visitor downloads. Shopify notes that uninstalling an app can leave code behind in the theme.

Go through your installed apps and ask of each one: does this still earn its place on the storefront? Then check the theme for leftovers from apps you removed. If you are not comfortable reading theme code, ask the app’s developer what their uninstall leaves behind. A good app team will know the answer.

### 3. Cut sections and effects on the slow template

If the product template has many sections, remove the ones that do not help someone decide. Turn off animations and page transitions and compare. This costs nothing and is easy to undo.

### 4. Look at what the main image actually is

LCP is usually about the largest thing on screen, which on a store is often a hero image or the main product image. Shopify optimises image formats for you, but it cannot make a huge image small, and it cannot stop a carousel from loading five of them. One strong image is faster than a slider.

### 5. Paginate large collections

A collection page that loads hundreds of products is slow for a reason no setting will fix. Use pagination.

## What you can safely ignore

Because Shopify runs the infrastructure, generic advice about server configuration, adding a CDN, or enabling compression typically does not apply. Shopify’s documentation says so directly. If an audit tool or an agency report leads with those items, it was not written with Shopify in mind.

## Does speed improve conversion?

We will not quote a “one second equals X% more sales” figure, because none of them were measured on your store. What we would do instead is treat it as a testable question. Note the date of each speed change, wait for the report to catch up, and compare conversion on the affected page type before and after, keeping other changes out of that window. Our guide to [tests worth running before a redesign](/blog/shopify-tests-before-redesign) covers how to keep a comparison clean.

If the product page is where the problem is, pair this with the [30-minute product page audit](/blog/shopify-product-page-audit).

For scripts from apps you’ve removed, see [finding leftover app code](/blog/uninstall-shopify-app-leftover-code).

## FAQs

### What is a good LCP for a Shopify store?

2,500 milliseconds or less, measured at the 75th percentile of real visits. Shopify ranks 2,500–4,000 ms as moderate and anything over 4,000 ms as poor.

### Do I need to add a CDN to my Shopify store?

No. Shopify already provides a CDN, along with caching, compression, and image optimisation.

### Do apps slow down a Shopify store?

They can. Shopify lists apps among the causes of slow performance and notes that uninstalling an app can leave code in the theme.

### Why does Shopify show no performance data for my store?

Shopify shows no metrics for new, low-traffic, or password-protected stores. Use a lab tool until the store has enough real visits.

### Which metric should I fix first?

The one ranked poor on the page type closest to purchase. If INP is the problem, look at JavaScript first, since Shopify names excess JavaScript as its most likely cause.
