---
title: "Pre-Order Deposits and Partial Payments on Shopify"
description: "Part 9 of our back in stock and pre-order series: take Shopify partial payment pre-orders with deposits, balance due dates, auto-collection and discounts."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Partial Payments", "Tutorial"]
keywords: ["shopify partial payment preorder", "shopify preorder deposit", "shopify pay later preorder", "Notify Me partial payments"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-preorder-partial-payment.webp"
    alt: "Poster-style cover: a pre-order checkout split into a deposit now and a balance later"
---

A Shopify partial payment pre-order lets a shopper pay a deposit now and the rest later, which makes it easier to say yes to a pricier item that won’t ship for weeks. This part covers deposits and balance due dates in Notify Me!, automatic balance collection, the payment card shoppers see, pre-order discounts and pre-order terms.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 9 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 8](/blog/shopify-preorder-setup), Kira set up her first pre-order offer so shoppers could reserve pieces from the next kiln batch.

Mugs sold fine that way. Her $240 dinner sets didn’t: paying in full six weeks before a box ships is a big ask. She also wanted a small early-bird discount for a new glaze, and pre-order buttons on her collection pages.

She moved to the Standard plan, set a 25% deposit on a new “Dinner sets” offer and added a discount to a separate “New glaze” offer.

## Why it matters

A deposit lowers the amount a shopper has to commit up front, and Notify Me’s docs say it can help with higher-priced items. A clear payment card and terms checkbox help set expectations.

## When to use it

- **High-ticket items or long lead times:** partial payments, covered here.
- **Rewarding early buyers:** a pre-order discount, covered here.
- **Ship dates and carts with in-stock items too:** see [part 10](/blog/shopify-preorder-shipping-mixed-cart).
- **Styling the button and badge:** see [part 11](/blog/shopify-preorder-button-customize).

**Plan note:** According to the App Store listing (December 2026), Standard is $39.90/month and adds pre-order discounts and collection-page widgets. The help center lists partial payments for Standard and above in one article and lower paid plans in another, so check the plans page in the app.

## How to set up partial payments for pre-orders

![Notify Me! PreOrder logics showing billing and discount policy settings, a PreOrder Now button and a multi-offer table](/blog/notifyme/preorder.webp)

*Image: Notify Me! App Store listing.*

Partial payment is set per offer, so your Default Offer can stay on full payment.

1. In Notify Me!, click **Preorders**.
2. Click the name of the offer you want to change.
3. Scroll to **Payment** under **Direct-to-consumer (DTC) settings** and select **Partial payment**.
4. Set the **Deposit amount** as a percentage (for example, 20%) or a fixed amount (for example, $10).
5. Under **When the remaining balance is due**, pick one option (see the table below).
6. Optional: tick **Collect the remaining balance automatically**.
7. Click **Save**.

| Balance due option | What it means |
| --- | --- |
| **Days after checkout** | Due a set number of days after the order, such as 14 |
| **Exact date** | Due on a date you pick |
| **When the order is fulfilled** | Due when you fulfill the order; shoppers see “Due when your order ships” |

## Collecting the remaining balance automatically

Otherwise you collect the balance from the order in Shopify yourself. With this ticked, Notify Me charges the card the customer saved at checkout. The help center lists it for Standard. The first time, click **Approve** and accept a permission in Shopify.

According to the docs:

- **When:** on the due date, or once every item is fulfilled. Orders more than 2 days past due aren’t charged automatically.
- **Which orders:** only orders placed after you turn it on.
- **Failed charges:** temporary declines are retried after 1 day, then 3 more days. Expired cards and cards needing 3-D Secure aren’t retried.
- **Never automatic:** orders without a saved card, B2B orders, orders from other sales channels, and stores that capture payment on fulfillment.
- **No extra fee** for collecting the balance.

Track balances under **Recent preorders › See all**, where the **Balance** column shows Scheduled, Collected or Failed.

## Balance collection failed notifications

When a charge fails, the customer gets a **Balance collection failed** email (on by default) and, if you switch it on, an SMS. Find both under **Preorders › Customize appearance › Notifications › Balance collection failed**.

The email has its own design, and its **Message** must include **Amount**. A **Payment link button** is on by default. The SMS is charged like your other pre-order SMS. You also get a summary email on days with orders to collect yourself.

## Show the payment option with the selling plan selector

The **Offer selector** card sits above the pre-order button and shows how the shopper will pay, for example “Reserve now, pay later” with a line like “$2.70 Due now · $24.26 Due later on 2026-05-04” (the docs’ example). If the offer has a discount, it shows a “Save” badge.

1. Go to **Preorders › Customize appearance** (it opens on **Product pages**).
2. Next to **Offer selector**, click **Show**, then **Save**.

Edit its titles under **Settings › Language › PreOrder › Widget display**. [Part 11](/blog/shopify-preorder-button-customize) covers moving the card with a theme block.

## How to add a discount to pre-orders

1. Open the offer and scroll to **Discount policy**.
2. Select **Apply Discount** and choose **%** or **$**.
3. Click **Save**.

The product page shows the original price crossed out. Pre-order products aren’t included in site-wide automatic discounts, such as Buy X Get Y, so put pre-order savings in the offer.

## Ask shoppers to accept pre-order terms

On Standard and above, **Preorders › Settings › Require agreement to terms** adds a required checkbox above the pre-order button. Tick **Show a required terms checkbox in the preorder widget**, then write your **Agreement text** (up to 500 characters) and an optional **Terms page link** under **Customize appearance › Agreement**.

Each order line records which terms version was accepted, and Shopify’s **Buy it now** button is hidden on pre-order variants. Express checkout buttons such as PayPal, wishlist adds and items added by other apps skip the checkbox. The accepted line “isn’t tamper-proof proof of consent.” Check your own legal and consent obligations; this isn’t legal advice.

## Good to know

- **Supported payment methods:** the docs list Shopify Payments and PayPal Express. Refunds for cancelled pre-orders are processed manually in Shopify.
- **Prices follow your currency format:** Shopify’s **HTML without currency** format, under **Settings › General › Currency display**. With Shopify Markets, shoppers see their own currency’s format.
- **Orders from other sales channels** are paid in full. Deposits and discounts don’t apply to them.

## How Kira uses it now

Kira’s dinner sets take a 25% deposit, with the balance due when the order is fulfilled and collected automatically. Her new glaze offer has a 10% discount, and the terms checkbox links to her shipping page. Canadian shoppers see prices in their own currency’s format. Next, she needed to sort out ship dates and carts that mix mugs in stock with pre-orders.

For custom work billed by hand, see [deposit invoices](/blog/shopify-deposit-balance-due-invoice).

## FAQ

### Can Shopify pre-orders take a deposit?

Yes, with an app. In Notify Me, set **Partial payment** on an offer, with a percentage or fixed deposit and a due date for the balance.

### Does Notify Me charge the balance automatically?

It can. Tick **Collect the remaining balance automatically** and approve the Shopify permission. It charges the card saved at checkout on the due date.

### What happens if the balance charge fails?

Temporary declines are retried twice. The customer gets a **Balance collection failed** email, plus an SMS if you turn it on.

### Which payment methods work with pre-orders?

The help center lists Shopify Payments and PayPal Express as compatible.

### Do pre-order discounts stack with automatic discounts?

According to the docs, pre-order products aren’t included in site-wide automatic discounts. Use the offer’s **Discount policy** instead.

**Next:** [Pre-Order Ship Dates, Mixed Carts and Delays](/blog/shopify-preorder-shipping-mixed-cart).
