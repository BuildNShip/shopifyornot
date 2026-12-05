---
title: "How Shopify Self-Serve Returns Work by Market"
description: "Review Shopify's November 10 market-level return controls and learn what to test before enabling them."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Shopify Updates"
tags: ["Returns", "Shopify Markets", "Customer Accounts"]
cover:
    url: "/blog/shopify-self-serve-returns-by-market.webp"
    alt: "Three parcels with return-arrow tags arranged beside a world map."
---

On November 10, 2026, Shopify announced that merchants can choose where to offer self-serve returns and cancellations by market. Existing settings carried over. This matters if you can handle customer-initiated returns in one market but need a support-led process in another. [Shopify announcement](https://changelog.shopify.com/posts/configure-self-serve-returns-and-cancellations-for-each-market-you-sell-in)

## Check your plan and customer accounts

Per-market controls require Advanced or Plus and the checkout and accounts editor. Other plans use a store-wide setting. Customers submit requests using the new version of customer accounts. Managed Markets orders into the EU have separate default return and cancellation behavior, so check that workflow before changing the market’s settings. [Shopify’s current setup and eligibility](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)

## Review the default before adding exceptions

In Shopify admin, open **Settings → Customer accounts → Order actions → Manage**. In the checkout editor, select **Order status** and open the settings panel. Review the default return and cancel options, then select the market you want to configure.

Before you save, compare the market's return rules, public returns policy, and operations team's instructions. Run one eligible return and one edge case through a customer account. Shopify says customers can request a return without a time limit when the return rules were turned off at the time of purchase. [Shopify’s return setup instructions](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)

## Test the customer account in each market you change

Use a representative order to check whether the eligible customer sees the expected return and cancellation actions. Repeat with an out-of-policy request and document what support should do when a button is unavailable. Use the [native returns versus app comparison](/blog/native-shopify-returns-vs-returns-app) if an exchange or warehouse step still needs separate tooling.

## FAQs

### Do existing settings need to be restored?
Shopify says existing settings carried over automatically.

### Can I treat the return and cancellation buttons differently?
Stores with the checkout and accounts editor can turn the actions on separately. Customers request a cancellation and staff review it before the order changes.

### Should I remove my returns app?
First compare your live return and exchange workflows with the built-in experience. Keep any integration that still handles a requirement you depend on.
