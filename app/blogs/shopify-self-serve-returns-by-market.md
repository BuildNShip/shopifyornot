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

## Review the default before adding exceptions

In Shopify admin, open **Settings → Customer accounts → Order actions → Manage**. In the checkout editor, select **Order status** and open the settings panel. Review the default return and cancel options, then select the market you want to configure.

Before you save, compare the market's return rules, public returns policy, and operations team's instructions. Run one eligible return and one edge case through a customer account. Shopify says a market with self-serve returns enabled and no configured rules can accept requests without a time limit. [Shopify announcement and setup instructions](https://changelog.shopify.com/posts/configure-self-serve-returns-and-cancellations-for-each-market-you-sell-in)

## Test the customer account in each market you change

Use a representative order to check whether the eligible customer sees the expected return and cancellation actions. Repeat with an out-of-policy request and document what support should do when a button is unavailable. Use the [native returns versus app comparison](/blog/native-shopify-returns-vs-returns-app) if an exchange or warehouse step still needs separate tooling.

## FAQs

### Do existing settings need to be restored?
Shopify says existing settings carried over automatically.

### Can I treat the return and cancellation buttons differently?
The settings panel offers separate controls for returns and cancellations.

### Should I remove my returns app?
First compare your live return and exchange workflows with the built-in experience. Keep any integration that still handles a requirement you depend on.
