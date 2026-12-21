---
title: "Pre-Order Ship Dates, Mixed Carts and Delays"
description: "Part 10 of our back in stock and pre-order series: handle Shopify preorder shipping with ship dates, split mixed carts, delay notices and inventory rules."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Shipping", "Tutorial"]
keywords: ["shopify preorder shipping", "shopify mixed cart preorder", "preorder delay notification", "Notify Me delivery delay"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-preorder-shipping-mixed-cart.webp"
    alt: "Poster-style cover: a cart mixing in-stock and pre-order items with separate ship dates"
---

Shopify preorder shipping gets messy when one order holds a mug you can ship today and a dinner set that won’t exist for six weeks. This part covers how Notify Me! shows ship dates, when pre-orders become ready to fulfill, how to split mixed orders, and how to tell customers about a delay.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 10 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 9](/blog/shopify-preorder-partial-payment), Kira added deposits for dinner sets and a discount for a new glaze.

Then a shopper bought an in-stock planter and a pre-order dinner set in one order. Sam, who packs orders part time, saw a single unfulfilled order and wasn’t sure what to ship. Kira also knew a kiln firing could slip, and she didn’t want to email every customer by hand if it did.

She decided to put pre-orders on a schedule tied to the next firing, split mixed orders, and learn the delay notice before she needed it.

## Why it matters

Pre-order shoppers wait, so the date they see and the box they receive need to line up. Splitting mixed orders lets in-stock items go out now, and a clear notice in the cart means fewer surprises after checkout.

## When to use it

- **Deposits and discounts:** see [part 9](/blog/shopify-preorder-partial-payment).
- **A known release date:** schedule fulfillment, covered here.
- **Carts with in-stock and pre-order items:** split orders and the mixed cart alert, covered here.
- **A late batch:** delivery delay notifications, covered here.
- **POS, B2B and markets:** see [part 15](/blog/shopify-preorder-b2b-pos-markets).

## Choose how pre-order dates appear

Go to **Preorders › Settings › Date format** and pick one of ten formats, such as **Dec 15, 2026** or **12/15/2026**. It’s one setting for the whole store and all languages, used on product pages, in the cart, and in confirmation and delay messages.

Older installs stay on **2026-12-15** until changed. Month names are always in English, and dates Shopify shows itself keep Shopify’s format.

## How the delivery fulfillment trigger sets ship dates

Each offer has a **When orders are ready to fulfill** setting. It decides the order’s Shopify status and the shipment date in the confirmation email.

1. Go to **Preorders** and click the offer’s name.
2. Find **When orders are ready to fulfill**.
3. Choose an option, then **Save**.

| Option | Shopify status | Date in confirmation email | Mixed orders |
| --- | --- | --- | --- |
| **Ready to fulfill immediately** | Unfulfilled | “As soon as possible” | Split optional |
| **Put preorder fulfillment on hold** | On hold, until you move it | “As soon as possible” | Split automatically |
| **Schedule when orders are ready to fulfill** | Scheduled, then Unfulfilled on your date | Your chosen date | Split automatically |

## How to split mixed orders on Shopify

With **Ready to fulfill immediately**, tick **Split fulfillment for mixed orders** (the docs recommend it). Shopify then shows two fulfillment cards in one order: in-stock items, and pre-order items carrying the `_purchase_type: NM-preorder` property. The other two triggers split automatically.

A single shipping rate still applies to the whole order. Splitting lets you ship available items now and pre-order items later without editing the order.

## Set up the mixed cart alert

The mixed cart alert is a banner in the cart drawer and cart page. It appears only when the cart holds both pre-order and in-stock items.

1. Go to **Preorders › Settings**.
2. In **Mixed order alert**, tick **Show mixed cart alert in cart**.
3. Click **Save**.

Edit its text and style under **Customize appearance › Cart**. The alert doesn’t block checkout and can’t be limited to certain products. The docs suggest using it with split fulfillment.

## How to send a pre-order delay notification

The delay notice tells customers a new expected date by email, and by SMS if you turn that on. It doesn’t change the orders or the offer.

1. Go to **Preorders** and click **See all** under **Recent preorders**.
2. Tick the delayed orders.
3. Click **Notify customers of a delivery delay**.
4. Pick the new date (tomorrow or later).
5. Check the summary of who gets email and SMS, then click **Send notification**.

Each order gets at most one delay email a day, and each number one delay SMS a day (from midnight UTC). Check results under **Quick reports › Sent notifications**.

To turn on SMS, go to **Preorders › Settings › Preorder notifications**, click **Edit** next to **Delivery delay** and check **SMS**. If your pre-order emails run through Klaviyo, the docs say the app sends Klaviyo the event instead, while Notify Me still sends the SMS.

### Customize the delay email and SMS

Open **Customize appearance › Notifications › Delivery delay**. The SMS text must include `{{fulfilment_date}}`, can’t contain links and is capped at 3 segments, charged per segment at each country’s rate.

## Inventory reservation and locations

**Inventory reservation** is set per offer, under **Direct-to-consumer (DTC) settings**:

- **Reserve on sale** deducts stock when the pre-order is placed. The docs suggest it for limited or high-demand stock.
- **Reserve on fulfillment** holds off until the order is fulfilled. The docs suggest it when supply is uncertain.

By default, a product goes on pre-order when it’s out of stock at every location. Choosing specific locations under **Settings › Locations** is part of the Notify Me Plus plan, above Kira’s, so we only mention it here. Shopify’s own order routing still decides where orders ship from.

## Treat orders from other sales channels as pre-orders

Orders from POS, the Shop app or draft orders don’t carry pre-order options. Tick **Treat these orders as preorders** under **Preorders › Settings › Orders from other sales channels** to record them, as long as the variant is in an active offer and the order takes stock below zero. They’re paid in full, but the offer’s ship date and split fulfillment apply.

## Good to know

- **The delay notice doesn’t change any order or offer.** It only informs customers.
- **A cancelled order in your selection** makes the delay button unavailable until you unselect it.
- **SMS consent:** opt-out replies add a number to your store’s opt-out list. Check your own consent obligations; this isn’t legal advice.

## How Kira uses it now

Kira’s dinner set offer is **Scheduled** for two days after the next kiln opening, with **Reserve on sale**, and her mixed cart alert is on. Sam now sees two fulfillment cards and ships the planter right away. Her store uses **Dec 15, 2026** dates, and the delay email is written and waiting. Next, she wanted the pre-order button and badge to look like the rest of her shop.

For regular stock, see [estimated delivery dates on Shopify](/blog/shopify-estimated-delivery-date).

## FAQ

### How do I split pre-order and in-stock items on Shopify?

In Notify Me, use **On hold** or **Scheduled**, which split automatically, or tick **Split fulfillment for mixed orders** with **Ready to fulfill immediately**.

### Does the mixed cart alert block checkout?

No. It’s an informational banner that shows only when the cart mixes pre-order and in-stock items.

### Does a delay notification change the order’s date?

No. It only tells the selected customers the new expected date.

### Can I text customers about a pre-order delay?

Yes. Turn on SMS for **Delivery delay**. It’s included in the same plans as pre-order confirmation SMS and charged per segment.

### What does the customer see as the ship date?

The confirmation email shows “As soon as possible” for immediate and on-hold offers, and your chosen date for scheduled ones.

**Next:** [Customize the Shopify Pre-Order Button and Badge](/blog/shopify-preorder-button-customize).
