---
title: "How to Check If a Website Uses Shopify in 2026"
description: "Check a storefront for Shopify with five practical methods. Learn how to read store domains, page-source signals, and cart responses, including on headless sites."
date: "2025-11-30"
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Storefronts", "Shopify Apps"]
readingTime: "4 min read"
cover:
    url: "/blog/storefront-detection.webp"
    alt: "A magnifying glass over a storefront displayed on a laptop, beside a shopping bag."
---

Paste the storefront URL into a [Shopify detector](/) and review the evidence. A `myshopify.com` domain paired with Shopify storefront code is stronger evidence than a single image or script hosted on Shopify’s CDN. If the first check is unclear, try one of the independent checks below.

## 1. Run a Shopify detector

Enter the public storefront URL. Check the final URL after redirects, then review the score and individual signals. A redirect can land on a different shop or a localized storefront, so record the exact domain you checked.

In our December 2026 spot check, Allbirds returned several Shopify markers and the shop domain `weareallbirds.myshopify.com`. Gymshark returned only a Shopify CDN marker, even though [Shopify documents its move to Shopify Plus](https://www.shopify.com/dk/case-studies/gymshark). See the [2026 detector comparison](/blog/9-best-shopify-stores) for the inputs and results.

## 2. Check for a myshopify.com domain

Shopify assigns stores a `myshopify.com` address. If you find a store-specific address in the page source or a detector response, compare it with the shop you actually visited. An existing store address can redirect to the custom primary domain, as described in [Shopify’s domain documentation](https://help.shopify.com/en/manual/domains/domain-type/change-primary-domain).

Guessing the address from the brand name is unreliable. The store may have registered a different name.

## 3. Look for Shopify code in the page source

Open a product page and choose **View Page Source** in your browser. Search for `myshopify.com`, `window.Shopify`, `Shopify.theme`, or `cdn.shopify.com`. Several signals connected to the current shop carry more weight than a lone CDN asset.

Some Shopify theme assets are served from paths such as `/cdn/shop/` on the storefront’s own domain. [Shopify’s platform documentation](https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform) describes this behavior.

## 4. Check the storefront’s public cart response

Shopify-hosted themes can expose a read-only `cart.js` response. A localized storefront that starts at `example.com/en-ca` may serve it at `/en-ca/cart.js`. You can inspect the response without adding products to the cart or entering payment details.

[Shopify’s Ajax API documentation](https://shopify.dev/docs/api/ajax) explains locale handling and says the API is unavailable on custom storefronts. A missing cart response leaves the platform uncertain.

## 5. Compare with a technology profile

Look up the domain in a technology profiler or check whether the merchant or a platform partner documents the implementation. Pay attention to the date and whether the source describes a current observation or a historical migration.

This is especially useful for headless storefronts, where a custom frontend may expose fewer Shopify signals. If you still have only weak evidence, mark the website **unknown** and review it manually.

## Use the result to qualify a lead

Record the domain, check date, and strongest signal. Send timeouts and ambiguous responses to a review queue before you rule out the lead. If you qualify demo requests at scale, see the [Shopify lead routing playbook](/blog/how-to-filter-out-non-shopify-demos).

## Record what supports your conclusion

For a store that redirects, record the original URL and the final storefront. Add one line for each independent signal and mark whether it points to the final storefront or merely to a third-party asset. If your only evidence is a CDN reference, record the result as inconclusive.

## FAQs

### Does one Shopify CDN link prove the store uses Shopify?

Use it as a clue and look for independent evidence tied to the same storefront.

### Can a headless Shopify site hide common signals?

A custom frontend can expose fewer familiar signals. Review the merchant’s documentation or a second source.

### What should I record when the check is unclear?

Record the URL, check date, strongest signal, and what you still need to verify.

### Does detecting Shopify tell me which plan a store uses?

A storefront signal can identify the platform. Confirm a specific plan using merchant or Shopify documentation, and record the date of the confirmation.
