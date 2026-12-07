---
title: "How to Check If a Website Uses Shopify in 2026"
description: "Five ways to check whether a store runs on Shopify, from the team that built a Shopify detector: store domains, page source, cart responses, and headless sites."
date: "2025-11-30"
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Storefronts", "Shopify Apps"]
readingTime: "5 min read"
cover:
    url: "/blog/how-to-check-if-website-is-shopify.webp"
    alt: "Poster-style cover: Shopify signals found on a storefront, with the verdict Shopify"
---

The fastest way to check is to paste the storefront URL into a [Shopify detector](/) and read the evidence it returns. We built that detector, and the main thing building it taught us is that signals are not equal. A `myshopify.com` domain paired with Shopify storefront code is strong evidence. A single image or script served from Shopify’s CDN is weak.

Below are the five checks we use, in the order we use them. If the first is unclear, each of the others is an independent second opinion.

## 1. Run a Shopify detector

Enter the public storefront URL. Check the final URL after redirects, then read the score and the individual signals. A redirect can land on a different shop or a localized storefront, so write down the exact domain that was checked.

Two real results show the range. In our December 2026 spot check, Allbirds returned several Shopify markers and the shop domain `weareallbirds.myshopify.com`. Gymshark returned only a Shopify CDN marker, even though [Shopify documents its move to Shopify Plus](https://www.shopify.com/case-studies/gymshark). Both are Shopify stores; only one makes it obvious. The inputs and results are in our [2026 detector comparison](/blog/shopify-detector-tools-compared).

## 2. Check for a myshopify.com domain

Shopify assigns every store a `myshopify.com` address. If one appears in the page source or in a detector response, compare it with the shop you actually visited. According to [Shopify’s domain documentation](https://help.shopify.com/en/manual/domains/domain-type/change-primary-domain), an existing store address can redirect to the custom primary domain.

Do not guess the address from the brand name. Allbirds is a good example: its store address is `weareallbirds`, not `allbirds`. The store may simply have registered a different name.

## 3. Look for Shopify code in the page source

Open a product page and choose **View Page Source** in your browser. Search for these strings:

- `myshopify.com`
- `window.Shopify`
- `Shopify.theme`
- `cdn.shopify.com`

Several signals tied to the current shop carry more weight than one CDN asset.

Some theme assets are served from paths such as `/cdn/shop/` on the storefront’s own domain, which [Shopify’s platform documentation](https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform) describes. So a store with no `cdn.shopify.com` reference can still be on Shopify.

## 4. Check the storefront’s public cart response

Shopify-hosted themes can expose a read-only `cart.js` response. Add `/cart.js` to the storefront address. A localized storefront that starts at `example.com/en-ca` may serve it at `/en-ca/cart.js`. You are only reading a response, so nothing is added to a cart and no payment details are involved.

A missing response does not rule Shopify out. [Shopify’s Ajax API documentation](https://shopify.dev/docs/api/ajax) explains locale handling and says the API is unavailable on custom storefronts. Treat a missing `cart.js` as “still uncertain”.

## 5. Compare with a technology profile

Look up the domain in a technology profiler, or check whether the merchant or a platform partner has documented the build. Read the date, and note whether the source describes what the site runs today or a migration from years ago.

This is the check we lean on for headless storefronts, where a custom frontend exposes fewer Shopify signals. If the evidence is still weak after all five checks, we mark the site **unknown** and have a person review it. For us, a wrong “not Shopify” costs more than an honest “unknown”.

## What counts as proof and what does not

| Evidence | How we treat it |
| --- | --- |
| Store-specific `myshopify.com` address plus storefront code | Strong. We call it Shopify. |
| `window.Shopify` or `Shopify.theme` on the page | Strong when it belongs to the storefront you visited. |
| A working `cart.js` response | Supporting evidence. |
| One `cdn.shopify.com` asset and nothing else | Weak. Inconclusive on its own. |
| No signals at all | Not proof of another platform. It could be headless or a blocked request. |

## How we record a result for a lead

We build Shopify apps, so for us this check usually decides whether a lead is worth a demo. We record the domain, the check date, and the strongest signal. For a store that redirects, we record both the original URL and the final storefront, and we note whether each signal points to that final storefront or only to a third-party asset.

Timeouts and ambiguous responses go to a review queue before anyone rules the lead out. If you qualify demo requests at volume, the [Shopify lead routing playbook](/blog/how-to-filter-out-non-shopify-demos) shows how we would automate that.

## FAQs

### Does one Shopify CDN link prove the store uses Shopify?

No. Treat it as a clue and look for independent evidence tied to the same storefront.

### Can a headless Shopify site hide the common signals?

Yes. A custom frontend can expose far fewer of them. Check the merchant’s own documentation or a second source.

### Does detecting Shopify tell me which plan a store uses?

No. A storefront signal identifies the platform, not the plan. Confirm a plan from merchant or Shopify documentation, and record the date you confirmed it.

### What should I record when the check is unclear?

Record the URL, the check date, the strongest signal, and what you still need to verify.
