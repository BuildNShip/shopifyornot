---
title: "Shopify Detector Tools Compared in 2026"
description: "We ran three known storefronts through ShopifyOrNot, BuiltWith, and Wappalyzer’s public lookup. Here is what each returned and which tool fits which job."
date: "2025-11-30"
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Shopify Apps", "Storefronts"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-detector-tools-compared.webp"
    alt: "Poster-style cover: detector tools compared on accuracy, speed, bulk checks and price"
---

We build Shopify apps, and we built ShopifyOrNot because we kept needing one answer before a sales call: is this store on Shopify or not? That makes us a biased reviewer of detector tools, so this post shows the raw results, including the ones where our own detector looked weak.

Our short recommendation: for a quick platform check, use a detector that shows its evidence. For a full technology inventory, use a profiler such as BuiltWith. For a theme name or an app list, use a tool built for Shopify store research.

## How we ran the check

On December 5, 2026, we submitted three public domains to the ShopifyOrNot API. We then reviewed the public BuiltWith technology profile for each domain and opened the equivalent Wappalyzer lookup page.

Two limits matter here. BuiltWith’s profiles may reflect earlier crawls, and during our review the profile URLs returned an interstitial to an automated request, although the listings were visible in indexed copies. We also did not run the Wappalyzer browser extension or its authenticated API, only the public lookup.

We picked the domains on purpose:

- **Allbirds** is a storefront with several visible Shopify signals.
- **Gymshark** is a harder case. [Shopify’s Gymshark case study](https://www.shopify.com/case-studies/gymshark) confirms the move to Shopify Plus, yet the storefront gave our detector only one signal.
- **WooCommerce.com** is the control. [WooCommerce](https://woocommerce.com/about/) publishes its own ecommerce platform, and its BuiltWith profile lists WooCommerce checkout technology.

## What each tool returned

| Domain | ShopifyOrNot API | BuiltWith public profile | Wappalyzer public lookup |
| --- | --- | --- | --- |
| Allbirds | Shopify. Score 0.95, four signals and a store domain. | [Lists Shopify Plus](https://builtwith.com/allbirds.com) | No readable result |
| Gymshark | Shopify. Score 0.50, one Shopify CDN reference. | [Lists Shopify signals and labels Plus as inferred](https://builtwith.com/gymshark.com) | No readable result |
| WooCommerce.com | No Shopify detected. Score 0.00, no Shopify signals. | [Lists WooCommerce Checkout](https://builtwith.com/woocommerce.com) | No readable result |

## How we read these results

The Gymshark row is the one we learned from. Our detector got the right answer, but on a single CDN reference and a score of 0.50. If we saw that score on a lead we did not already know, we would not trust it without a second check. A store that Shopify itself documents as a Plus merchant can still expose very little on its storefront.

The Wappalyzer column says nothing about Wappalyzer’s accuracy. Its public lookup did not give us a readable result, and we did not test the extension. An inaccessible lookup is not a verdict on the site.

Three domains are far too few to rank these tools on accuracy, and nothing here measures speed. What the check does show is that the tools answer different questions.

## Which Shopify detector fits your job?

- **Platform checks and lead routing.** Use [ShopifyOrNot](/) when you need a platform answer plus the evidence behind it. This is the job we built it for. Send timeouts and weak or conflicting signals to a person.
- **Technology inventories.** Use [BuiltWith](https://builtwith.com/) to see the technologies listed for a domain, and check which entries are marked as inferred. [Wappalyzer’s browser extension](https://chromewebstore.google.com/detail/wappalyzer-technology-pro/gppongmhjkpfnbhagpmjfkannfbllamg) inspects a page you visit; we did not test it here.
- **Store research.** [Koala Inspector](https://koala-apps.io/learn-more/) and [PPSPY](https://www.ppspy.com/) describe theme, app, or catalog research on their product sites, and [Shopscan.io](https://shopscan.io/) describes itself as a Shopify store audit. Those are the vendors’ own descriptions. We have not tested these tools and have no results for them.

## What to do when two tools disagree

Open the final storefront after redirects, read the signals yourself, and check a second source. For a lead you plan to contact, we record four things: the domain, the check date, the strongest piece of evidence, and what still needs follow-up. Our [step-by-step Shopify detection guide](/blog/how-to-check-if-website-is-shopify) covers the manual checks.

## How we would choose a detector for sales intake

Test with leads you already know. Take a small set of prospects whose platform you have confirmed, run them through each tool, and log three things: how often you get enough evidence to decide, how often a person still has to look, and whether any known Shopify store would have been screened out. That last one is the costly mistake for an app business, because it is a real customer you never spoke to.

Once you trust the results, the [demo booking workflow](/blog/how-to-filter-out-non-shopify-demos) shows how to let them change a booking safely.

## FAQs

### Was this an accuracy benchmark?

No. It was a three-domain spot check, which is too small a sample to establish relative accuracy.

### Does an unavailable lookup mean the site is not on Shopify?

No. It only means the lookup did not expose a usable result when we checked.

### Can I use the same detector to identify a store’s theme?

Not reliably. Platform detection and theme detection are different jobs. Test a theme tool on a storefront where you already know the theme.

### Is a detection score of 0.50 good enough to act on?

Not on its own. In our check, 0.50 meant a single CDN reference. We treat a score like that as a reason to do a second check before routing or rejecting a lead.
