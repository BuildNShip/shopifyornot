---
title: "Pre-Orders and Restock Alerts for B2B, POS and Markets"
description: "Part 15 of our back in stock and pre-order series: run Shopify B2B pre-orders, POS restock sign-ups and market-specific offers in Notify Me!, then end them."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "B2B and POS", "Tutorial"]
keywords: ["shopify b2b preorder", "shopify pos back in stock", "shopify markets preorder", "Notify Me B2B pre-orders"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-preorder-b2b-pos-markets.webp"
    alt: "Poster-style cover: pre-orders spread across B2B, point of sale and international markets"
---

Shopify B2B pre-orders let wholesale buyers order sold-out products from their catalogs, the same way your online shoppers can. This last part covers how Notify Me! handles B2B, Shopify POS and Shopify Markets, where pre-orders and bundles clash, how to import from another app, and how to end a pre-order cleanly.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 15 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 14](/blog/shopify-back-in-stock-klaviyo-flow), Kira moved her restock emails into Klaviyo and tagged customers who bought after an alert.

Three things were still loose ends. The local cafés wanted to reserve mugs from the next kiln batch. Saturday-market shoppers asked about sold-out glazes with no way to sign up on the spot. And she wasn’t sure how pre-orders would behave for her Canadian customers.

She decided to work through each one in Notify Me, on her Standard plan.

## Why it matters

Wholesale buyers, in-person shoppers and customers abroad all meet sold-out products too, and each channel behaves a little differently.

## When to use it

- **Businesses buy from you on B2B catalogs:** B2B pre-orders, below.
- **You sell in person:** the POS tile and other-channel pre-orders, below.
- **Stock differs by country:** market targeting, below. Location rules for restock alerts are in [part 5](/blog/shopify-restock-alert-delivery-reminders).
- **You’re moving from another app:** imports, below.
- **New to pre-orders?** Start with [part 8](/blog/shopify-preorder-setup).

## How do pre-orders work for Shopify B2B customers?

According to the docs, B2B customers can pre-order eligible out-of-stock products from their assigned catalogs when **Continue selling when out of stock** is on. Their orders follow the company’s payment terms, and any charges depend on your Notify Me plan. The help center article doesn’t say which Shopify plan you need for B2B, so check Shopify’s own requirements.

Two limits matter:

- **The pre-order billing setting doesn’t apply to B2B.** It’s supported for direct-to-consumer customers only.
- **B2B orders are never charged a balance automatically.** You collect from the order in Shopify.

To keep some buyers out of pre-orders:

1. In Notify Me!, open **Preorders** and click **Settings**.
2. In the **B2B settings** card, tick **B2B preorder exclusions**.
3. Click **Edit** next to company locations or catalogs, choose what to exclude, and click **Save**.

After changing an excluded catalog in Shopify, click the refresh icon next to the excluded catalog count.

## How to use Notify Me on Shopify POS

Staff can sign shoppers up for restock alerts at the counter:

1. Open Shopify POS and tap the **Home** page.
2. Tap a tile, then **App**. If Notify Me is installed on your online store, it appears in the list (also under **Extensions**).
3. Choose a tile to add it.
4. In the tile, find the out-of-stock product. A form appears for the customer’s name and phone number. Submit it, and they’re subscribed.

**Pre-orders rung up at POS** are a separate question. Shopify shows pre-order options only on the online store, so POS, draft and other-channel orders arrive without them. To record them anyway:

1. Open **Preorders** and click **Settings**.
2. On the **Orders from other sales channels** card, tick **Treat these orders as preorders** and **Save**. It needs the Starter plan or above, per the docs.

An order line then counts when the variant is in an active offer, is out of stock in Notify Me, and the order takes its Shopify stock below zero. These customers pay in full; the deposit and discount don’t apply, but the offer’s shipping date does. A POS order without an email or phone gets no confirmation.

By default, a product goes on pre-order only when it’s out of stock at every location. Choosing which locations count is a Notify Me Plus feature.

## How to target pre-order offers by Shopify market

Offers show to every market by default. To limit one:

1. In **Preorders**, open the offer.
2. Scroll to the **Markets** settings and choose **Specific markets**.
3. Select the markets, such as United States, and click **Save**.

| Shopper’s market | What they see |
| --- | --- |
| Selected | The pre-order button and offer |
| Not selected | Your standard **Add to cart** button; the product behaves as a normal in-stock item |

Notify Me only controls the button. Shopify still sets shipping, taxes and prices. You must pick at least one market, or switch back to **All markets**. The docs suggest testing with Shopify’s market preview.

## Why pre-orders don’t work with Shopify bundles

Pre-orders rely on Shopify selling plans, and bundle products don’t support them. Shoppers may see “The bundle product ‘Product Name’ cannot be added to the cart.” The docs’ workaround is asking support to remove the pre-order selling plan from the bundle, which means losing partial payments, scheduled fulfillment and inventory reservation for it.

## How to import pre-orders and subscribers from another app

**Back-in-stock subscribers:** go to **Back in Stock**, click **Import Requests** and download the sample CSV. It needs `email`, `product_url`, `phone_number`, `subscribe_at` and a column named `1`, with phone numbers starting with +. You get emails confirming the upload and listing any row errors.

**Pre-orders (Standard plan and higher):** go to **Preorders > Orders** and click **Import**. Each row needs the Shopify order ID (not the #1001 number) and the variant ID, with optional `offer_name`, `paid_amount` and `auto_collect`. Shoppers aren’t emailed, imports don’t use your pre-order allowance, and orders are tagged `NM-preorder` and `NM-imported`. It can take up to 2 hours, and re-uploading the same file only adds what’s missing.

## How to stop pre-orders and start regular sales

The pre-order button only shows while inventory is 0 or less, **Continue selling when out of stock** is on, and **Track quantity** is on. When the batch arrives:

1. Make sure stock covers every outstanding pre-order.
2. For each variant, set inventory above 0, or uncheck **Continue selling when out of stock**.
3. Fulfill pre-orders as usual.

The button switches back to **Add to cart** on its own.

## Good to know

- **A POS sale wasn’t recorded?** Check the setting is on, the variant is in an active offer, and the sale took stock below zero. A restock within minutes of the sale isn’t caught.
- **Markets** use Shopify’s detection, so a shopper on a VPN sees the button for that market.

## How Kira uses it now

Kira let the cafés pre-order from their catalog on their usual terms, collecting balances herself. Sam added the Notify Me tile to the market iPad, and she turned on **Orders from other sales channels**. She kept pre-orders on **All markets**, since unselected markets would see a normal Add to cart button. Her café starter set is a Shopify bundle, so it stays off pre-order. After each firing, she now restocks, fulfills pre-orders first, then watches the waitlist and wishlist reports to plan the next batch. She doesn’t know yet how much any of it will move sales; that’s what the next few firings are for.

## FAQ

### Can B2B customers pre-order with Notify Me?

Yes, from their assigned catalogs when **Continue selling when out of stock** is on. Their orders follow the company’s payment terms.

### Can customers join a restock waitlist at Shopify POS?

Yes. Add the Notify Me tile to POS, find the product, and fill in the customer’s name and phone number.

### Can I show pre-orders only in some Shopify markets?

Yes. Choose **Specific markets** in the offer. Other markets see the standard Add to cart button.

### How do I end a pre-order?

Raise inventory above 0 or turn off **Continue selling when out of stock**, and the button returns to Add to cart.

**Back to the start:** [Back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).
