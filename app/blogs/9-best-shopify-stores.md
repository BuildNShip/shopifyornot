---
title: "Shopify Detector Tools Compared in 2026"
description: "See what ShopifyOrNot and BuiltWith reported for three public domains, where Wappalyzer’s public lookup fell short, and when to use a store research tool."
date: "2025-11-30"
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Shopify Apps", "Storefronts"]
readingTime: "4 min read"
cover:
    url: "/blog/detector-comparison.webp"
    alt: "Three side-by-side storefront report cards with green checkmarks and a magnifying glass."
---

For a quick platform check, use a detector that gives you its evidence. For a broader technology inventory, open a profiler such as BuiltWith. If you need a theme name or a list of apps, use a tool built for Shopify store research.

ShopifyOrNot publishes this comparison and operates one of the tools covered here. The table includes both the results we could inspect and the lookups that did not return readable results.

## How we checked

On December 5, 2026, we submitted three public domains to the ShopifyOrNot API. We then reviewed the public BuiltWith technology profiles and opened the equivalent Wappalyzer lookup pages. BuiltWith’s profiles may reflect earlier crawls. During our source review the profile URLs returned an interstitial to an automated request, although the listings were visible in indexed copies. The table preserves the original spot-check results. We did not run the Wappalyzer browser extension or authenticated API.

- **Allbirds** provided a storefront with several visible Shopify signals.
- **Gymshark** provided a harder example. [Shopify’s Gymshark case study](https://www.shopify.com/case-studies/gymshark) confirms the migration to Shopify Plus. The storefront returned only one signal to our detector.
- **WooCommerce.com** served as the comparison domain. [WooCommerce](https://woocommerce.com/about/) publishes its own ecommerce platform, and its BuiltWith profile lists WooCommerce checkout technology.

## Results by domain

| Domain | ShopifyOrNot API | BuiltWith public profile | Wappalyzer public lookup |
| --- | --- | --- | --- |
| Allbirds | Shopify. Score 0.95, four signals and a store domain. | [Lists Shopify Plus](https://builtwith.com/allbirds.com) | No readable result |
| Gymshark | Shopify. Score 0.50, one Shopify CDN reference. | [Lists Shopify signals and labels Plus as inferred](https://builtwith.com/gymshark.com) | No readable result |
| WooCommerce.com | No Shopify detected. Score 0.00, no Shopify signals. | [Lists WooCommerce Checkout](https://builtwith.com/woocommerce.com) | No readable result |

ShopifyOrNot’s scores describe the evidence its detector found. A score of 0.50 warrants a second check. An inaccessible lookup provides no platform verdict. Three domains are too few to estimate detection accuracy, and these checks don’t establish relative speed.

## Which tool fits your workflow?

- **Platform checks and lead routing.** Use [ShopifyOrNot](/) for a platform signal and the underlying evidence. Send timeouts and weak or conflicting signals to manual review.
- **Technology inventories.** Use [BuiltWith](https://builtwith.com/) to review the technologies listed in a domain profile and check which entries are inferred. [Wappalyzer’s browser extension](https://chromewebstore.google.com/detail/wappalyzer-technology-pro/gppongmhjkpfnbhagpmjfkannfbllamg) can inspect a page you visit. Its extension was outside this test.
- **Store research.** [Koala Inspector](https://koala-apps.io/learn-more/) and [PPSPY](https://www.ppspy.com/) describe theme, app, or catalog research on their product sites. [Shopscan.io](https://shopscan.io/) describes its product as a Shopify store audit. These are vendor descriptions. We have no detection results for these tools.

## How to handle conflicting results

Open the final storefront after redirects, review the signals, and check a second source. For a lead you plan to contact, record the domain, check date, strongest evidence, and follow-up needed. Our [step-by-step Shopify detection guide](/blog/how-to-check-if-website-is-shopify) explains the manual checks.

## Put the results to work

If you’re choosing a detector for sales intake, use a small set of leads with platforms you’ve already confirmed. Log the evidence, timeouts, and cases a person still needs to review. Then use the [demo booking workflow](/blog/how-to-filter-out-non-shopify-demos) to decide which results can change a booking.

## FAQs

### Was this an accuracy benchmark?

It was a three-domain spot check. The sample is too small to establish relative accuracy.

### Does an unavailable lookup mean the site is not on Shopify?

It means the lookup did not expose a usable result in this check.

### Can I use the same detector to identify a theme?

Platform identification and theme identification are different jobs. Evaluate theme tools on a storefront where the theme is known.

### What should I compare before automating lead routing?

Track how often each tool gives enough evidence to make a decision, how often someone must review the case, and whether any known Shopify lead would be screened out.
