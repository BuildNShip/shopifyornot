---
title: "How to Set Up Pre-Orders on Shopify, Step by Step"
description: "Part 8 of our back in stock and pre-order series: set up Shopify preorder offers in Notify Me, pick products, schedule dates, set limits and test the button."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Pre-order Setup", "Tutorial"]
keywords: ["shopify preorder", "how to set up pre orders on shopify", "shopify pre order app", "Notify Me preorder offers"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-preorder-setup.webp"
    alt: "Poster-style cover: a pre-order offer card with a ship date for the next batch"
---

Shopify preorder setup comes down to two things: the right inventory settings in Shopify, and an offer that tells your pre-order app which products to sell early and on what terms. This part covers Notify Me!’s multi-offer pre-order system, from turning it on to scheduling an offer and placing a test order.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 8 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 7](/blog/shopify-back-in-stock-demand-reports), Kira used her waitlist reports to choose which glazes go into the next kiln batch.

Her moss-green $34 speckled mug and matching planter were sold out but already planned for a firing six weeks away, and waitlist shoppers kept asking to order now. She only wanted pre-orders on pieces she was sure she would make.

She decided to set up one pre-order offer for the next batch, with a clear end date.

## Why it matters

A pre-order turns a sold-out page into a sale and shows how many committed buyers you have before you restock.

## When to use it

- **You know when an item will be back:** take pre-orders, covered here.
- **You’re not sure it will come back:** keep a restock waitlist instead ([part 3](/blog/shopify-back-in-stock-alerts-setup)).
- **You want a deposit instead of full payment:** see [part 9](/blog/shopify-preorder-partial-payment).
- **You need to set ship dates and handle mixed carts:** see [part 10](/blog/shopify-preorder-shipping-mixed-cart).

**Plan note:** According to the App Store listing (December 2026), Kickstart includes 500 pre-orders with no transaction fee, then $0.20 per pre-order above the limit. The help center says discounts, per-variant sales limits and **Name shown to customers** need the Standard plan or above.

## Before you start: Shopify product settings

The Notify Me! App Embed must be on in your theme ([part 2](/blog/notify-me-app-setup)). Then, in Shopify admin, for every variant you want on pre-order:

1. Turn on **Track quantity**.
2. Turn on **Continue selling when out of stock** (some versions say “Allow out-of-stock purchases”).
3. Set inventory to 0 or less.
4. Save.

One misconfigured variant can hide the button.

## How to turn on pre-orders and the default offer

In Notify Me, go to **Dashboard** or **Preorders** and check that the status badge says **Active**. If it says **Inactive**, click **Turn on**.

Notify Me then creates a **Default Offer**. An offer is a selling plan with its own rules for products, payment, discount, fulfillment timing and inventory reservation. The default offer covers every out-of-stock product with **Continue selling when out of stock** on.

![Notify Me pre-order settings with billing and discount policy, a PreOrder Now button and an offers table](/blog/notifyme/preorder.webp)

*Image: Notify Me! App Store listing.*

## How to control which products are available for pre-order

**Most products, with a few exceptions.** Open the **Default Offer**. In **Applies to**, choose **All out-of-stock products with “Continue selling when out of stock” enabled, except:**, click **Edit**, pick the products to exclude, then **Save**.

**Only a specific list.** Open the **Default Offer** and click **Deactivate**. Then create a new offer for just the products you want.

## How to create and configure an offer

1. Go to **Preorders** and click **Add offer**.
2. Enter a unique name. It’s internal only.
3. Under **Applies to**, click **Edit** and choose products or variants. New offers start with none.
4. Set the offer logic:
   - **Payment:** full or partial payment.
   - **Discount policy:** no discount or a discount.
   - **When orders are ready to fulfill:** immediately, manually or on a set date.
   - **Inventory reservation:** reserve on sale or on fulfillment.
5. Click **Save**. The offer becomes **Active**.

A variant can be in only one active offer. If you pick one that’s already in another, a yellow warning appears, and **Move and save** moves it over.

## How to set pre-order start and end dates

In the offer, find **Active dates**.

1. Set a **Start date** and **Start time**. These use your device’s time zone. A future start sets the offer to **Scheduled**.
2. To end it automatically, tick **Set end date** and pick a date and time. At that point the offer becomes **Expired** and the button is removed.
3. Choose what happens after it expires:
   - **Keep “Continue selling when out of stock” unchanged:** the button switches to Add to Cart.
   - **Turn off “Continue selling when out of stock” when the offer expires:** the docs recommend this for limited-time pre-orders.

## Maximum sales limit and max quantity per cart

These need a higher plan (Standard or above, per the set-up guide). In the offer, go to **Maximum sales limit** and click **Add limit**:

| Column | What it does |
| --- | --- |
| **Total Limit** | Caps total pre-orders per variant, then marks it sold out |
| **Max Cart Quantity** | Caps units per order for that variant |

The **Total Limit** counts from when you first set it, and editing it doesn’t reset the count. To start a new round, turn **Continue selling when out of stock** back on. Keep the **Notify Me - Pre-order Max Quantity Validation** checkout rule on, or limits won’t apply.

## How to place a test pre-order

Open a pre-order product in an incognito tab and check that **Pre-Order** has replaced Add to Cart. For a full test, turn on **Test mode** for Shopify Payments under **Settings › Payments** and check out with Shopify’s test card details. A real order you then refund also works, but provider fees aren’t refunded.

## Managing offers

- **Edit:** click the offer name, change it, and save. Changes apply right away.
- **Deactivate:** select it and click **Deactivate**. Its pre-order buttons are removed until you click **Activate**.
- **Delete:** **More actions › Delete**. This can’t be undone, and the default offer can’t be deleted.
- **Search and filter:** on the full **Offers** page (**See all**), filter by **Product ID**, **Variant ID** or offer name.

## What it can’t do

The docs give these reasons the button might not show:

- Pre-order isn’t turned on for product pages under **Preorders › Settings › Visibility**.
- The App Embed is off. It doesn’t carry over when you change themes.
- Inventory is above 0, or **Continue selling when out of stock** is off.
- **Track quantity** is off, so Shopify treats the product as always in stock.
- The product isn’t in an **Active** offer.
- On collection or home pages, the button also needs the product page button working and an Add to Cart button present.

Pre-order products aren’t included in site-wide automatic discounts, and pre-orders don’t work with Shopify bundles.

## How Kira uses it now

Kira deactivated the default offer and created “Next kiln batch,” covering only the moss mug and planter. It starts now, with full payment and an end date two weeks out, and turns off continue selling when it expires. A test order went through in test mode. Without per-variant limits on Kickstart, she watches the count herself. Next, she wanted to offer a deposit option for her dinner sets.

## FAQ

### How do I enable pre-orders on Shopify with Notify Me?

Turn pre-orders on in Notify Me, then set **Track quantity** on, **Continue selling when out of stock** on and inventory to 0 or less for each variant.

### Can I take pre-orders for only some products?

Yes. Exclude products from the default offer, or deactivate it and create an offer for a specific list.

### Can a pre-order end automatically?

Yes. Tick **Set end date** in **Active dates**, and the offer expires at that time.

### Can I limit how many pre-orders I accept?

Yes, per variant with **Maximum sales limit**, on higher plans.

**Next:** [Pre-Order Deposits and Partial Payments on Shopify](/blog/shopify-preorder-partial-payment).
