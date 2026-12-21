---
title: "How Shopify Self-Serve Returns Work by Market"
description: "Since November 10, 2026, Shopify lets you offer self-serve returns and cancellations per market. Here is who can use it and what we would test first."
date: "2026-11-11"
author: "Team ShopifyOrNot"
category: "Shopify Updates"
tags: ["Returns", "Shopify Markets", "Customer Accounts"]
readingTime: "4 min read"
cover:
    url: "/blog/shopify-self-serve-returns-by-market.webp"
    alt: "Poster-style cover: return rules set separately for each market"
---

On November 10, 2026, [Shopify announced](https://changelog.shopify.com/posts/configure-self-serve-returns-and-cancellations-for-each-market-you-sell-in) that merchants can choose where to offer self-serve returns and cancellations, market by market. Existing settings carried over, so nothing changed on your store unless you change it.

We think this is a more useful update than it looks. Anyone who sells across borders knows returns are not equally easy everywhere. You may be happy for domestic customers to start their own return, while a return from another country needs a person to check the shipping cost first. Per-market settings let you treat those two cases differently.

## Who can use per-market return settings?

| Your setup | What you get |
| --- | --- |
| Advanced or Plus, using the checkout and accounts editor | Per-market control over returns and cancellations |
| Other plans | One store-wide setting |

Two more conditions come from [Shopify’s setup and eligibility documentation](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup). Customers submit requests through the new version of customer accounts. And Managed Markets orders into the EU have separate default return and cancellation behaviour, so check that workflow before you change the market’s settings.

## Where to find the setting in Shopify admin

1. In Shopify admin, open **Settings → Customer accounts → Order actions → Manage**.
2. In the checkout editor, select **Order status** and open the settings panel.
3. Review the default return and cancel options.
4. Select the market you want to configure.

Review the default before you add exceptions. Every market you do not configure follows it, so a wrong default is a wrong setting in most of your markets.

## What to check before you save

Put three things side by side for the market you are changing: its return rules in Shopify, your public returns policy, and the instructions your operations team actually follows. If those three disagree, the self-serve button will expose the gap to customers.

One documented behaviour deserves attention. Shopify says customers can request a return **without a time limit** when return rules were turned off at the time of purchase. So check when your return rules were turned on. Orders placed while they were off may be requestable for longer than your policy suggests, and support should know that before the button appears.

## Test the customer account in each market you change

We would run three checks per market, using a representative order:

- **An eligible return.** Does the customer see the return and cancellation actions you expect?
- **An out-of-policy request.** What does the customer see, and is it clear?
- **A missing button.** Write down what support should do when a customer says the option is not there.

The third check is the one teams skip. A customer who cannot find the button writes to support, and support needs an answer ready.

If an exchange or a warehouse step still needs separate tooling after this, our [native returns versus app comparison](/blog/native-shopify-returns-vs-returns-app) covers how to decide.

For orders that haven’t shipped yet, see [letting customers cancel an order](/blog/shopify-customer-cancel-order).

## FAQs

### Do I need to restore my existing return settings?

No. Shopify says existing settings carried over automatically.

### Can I set returns per market on any Shopify plan?

No. Per-market controls require Advanced or Plus and the checkout and accounts editor. Other plans use a store-wide setting.

### Can I treat the return and cancellation buttons differently?

Yes, on stores with the checkout and accounts editor, where the two actions can be turned on separately. Customers request a cancellation, and staff review it before the order changes.

### Should I remove my returns app?

Not yet. First compare your live return and exchange workflows with the built-in experience, and keep any integration that still handles a requirement you depend on.
