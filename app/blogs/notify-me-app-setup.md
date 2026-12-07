---
title: "Install Notify Me! and Turn On the App Embed"
description: "Part 2 of our back in stock and pre-order series: install the Notify Me app on Shopify, turn on the app embed and check when the restock button shows."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "App Embed", "Tutorial"]
keywords: ["notify me app shopify", "shopify app embed", "back in stock app setup", "Notify Me app embed"]
readingTime: "6 min read"
cover:
    url: "/blog/notify-me-app-setup.webp"
    alt: "Poster-style cover: the Notify Me! app embed shown as switched on in a Shopify theme"
---

Setting up the Notify Me app on Shopify starts with one step that’s easy to miss: switching on its app embed in your theme. Until you do, none of its widgets appear on your storefront. This part covers installing the app, turning on the embed, reading the dashboard and checking which products will actually show the button.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 2 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 1](/blog/shopify-back-in-stock-preorder-guide), Kira chose Notify Me! to give shoppers a way to wait for sold-out glazes, starting on the free Lite plan.

Her theme is a recent Online Store 2.0 theme, but she’d never touched app embeds before. She also wasn’t sure which of her products would show a button: her mugs sell out, but her dinner sets are made to order and set to keep selling at zero.

She decided to install the app, switch on the embed, and check her product settings before changing anything else.

## Why it matters

The help center calls the app embed the bridge between the app and your storefront. Skip it, and everything you configure inside the app stays invisible to shoppers.

## When to use it

- **You’ve just installed Notify Me!:** follow this part first.
- **You’ve switched to a new theme:** the embed is per theme, so turn it on again.
- **The button isn’t showing on a sold-out product:** check the embed and product settings here, then the fuller checklist in [part 3](/blog/shopify-back-in-stock-alerts-setup).
- **You want pre-orders instead of a waitlist:** set up the embed here, then go to [part 8](/blog/shopify-preorder-setup).

## How to install Notify Me! on Shopify

1. Find Notify Me! on the [Shopify App Store](https://apps.shopify.com/preorder-back-in-stock) and install it.
2. Open the app from **Apps** in your Shopify admin.
3. On the **Dashboard**, check the status badge for each module. If **Back in Stock** reads **Inactive**, click **Activate**.

The FAQ says the back-in-stock button is activated automatically once you install the app. You still need the app embed for it to appear.

The help center’s welcome article lays out a 15-minute checklist across all four modules. The app embed comes first.

## How to turn on the Notify Me! app embed

1. In Shopify admin, go to **Online Store › Themes**.
2. Click **Customize** on your live theme.
3. In the theme editor’s left sidebar, click the **App embeds** icon.
4. Find **Notify Me!** in the list and toggle it on.
5. Click **Save** in the top right.

You only need to do this once per theme. The help center says you can also turn it on in a draft theme first, test against a sample product, and enable it on your live theme when you’re ready.

### Check the embed from your dashboard

You don’t need to reopen the theme editor to see whether the embed is on. In the **App status** section of the Notify Me! dashboard, the **App embed** badge shows:

| Badge | Meaning |
| --- | --- |
| **Enabled** (green) | The embed is on and your widgets can appear. Each feature card shows **Active** with a **See reports** link. |
| **Disabled** | The embed is off. A warning banner appears at the top of the dashboard with an **Activate app embed** button that opens the theme editor. |

Some features also need a theme app block on a specific page. The dashboard shows an **App block** hint on those feature cards: **Added**, **Not added** (with an **Add app block** button) or **Can’t verify**. The help center says it currently tracks the Pre-order offer selector block, the Back in Stock for POS tile and the Wishlist customer account extension.

## When does the Notify Me button show?

The help center says a widget needs three things: the app embed on, the module **Active** in the app, and a product that meets the widget’s conditions. For Back in Stock, the product needs:

| Shopify setting | Needs to be |
| --- | --- |
| Inventory tracking | On |
| Quantity | 0 or less |
| **Continue selling when out of stock** | Off |

If “Continue selling when out of stock” is on, the product can still be bought, so the button doesn’t show. That’s the setting pre-orders use instead ([part 8](/blog/shopify-preorder-setup)). [Part 3](/blog/shopify-back-in-stock-alerts-setup) covers a setting that shows the Notify me widget on pre-order pages too.

## What the dashboard’s Overall performance summary shows

The first card on the dashboard sums up results across Back in Stock, Pre-order and Wishlist. It shows up to four metrics, each with its change from the previous period and a small trend line:

- **Attributed revenue:** revenue from orders placed after a Notify Me! alert, pre-order or wishlist reminder.
- **Restock opportunity:** the value of out-of-stock products your shoppers requested.
- **Pre-orders:** revenue from pre-orders in the period, with the order count.
- **Wishlist value:** revenue from wishlist activity, with the count.

Use the date-range control in the top right (for example **Last 90 days**) to change the period. Click a metric to open its trend chart. On **Attributed revenue**, the pills **All**, **Back in stock**, **Pre-order** and **Wishlist** split the chart by source. A metric is hidden when it has no value in the range or its feature is off, so a brand-new store may see an empty card at first.

## Good to know

These come from the Notify Me! FAQs and the app embed articles:

- **No Notify Me! in the App embeds list?** Check that the app is installed under **Apps and sales channels**, that your theme is Online Store 2.0, and refresh the theme editor. On a vintage theme, contact support.
- **Embed on, but no widget?** Check that the module is **Active** and that the product meets the three conditions above.
- **Widget looks broken?** Heavily customized theme CSS can conflict with the default styles.
- **Only Online Store inventory is tracked.** Other channels’ inventory is ignored.
- **To turn the button off,** go to **Back in stock › Settings** and click **Deactivate** in the top right.
- **Set the app’s contact email** under **Settings › Notifications**, and the sender for customer emails under **Settings › General settings**.
- **The usage bar** on the dashboard home page shows how many notifications you’ve sent this month and how many are left.
- **Uninstalling** stops the embed loading automatically.

## How Kira uses it now

Kira turned the embed on in her live theme and saw the green **Enabled** badge on her dashboard. Her mugs and planters were already tracked with “Continue selling” off, so they qualified. She left her made-to-order dinner sets alone for now, since they’ll be her first pre-orders. Next, she set up the alerts themselves in part 3.

## FAQ

### Do I need to turn on the app embed for each module?

No. The help center says one activation covers Back in Stock, Preorders, Wishlist and Low Stock.

### Will the app embed slow down my store?

The help center says the embed loads without blocking page render and that Notify Me! meets Shopify’s Built for Shopify performance standards.

### Why doesn’t the Notify me button show when “Continue selling when out of stock” is on?

Because the product can still be bought. The button only shows when quantity is 0 or less and that setting is off.

### What happens to requests when I hit my plan limit?

The FAQ says requests stay in the app whether you reach the subscription limit or the sent-notification limit.

### Do I need to redo the embed if I change themes?

Yes. The embed is theme-specific, so turn it on again in the new theme.

**Next:** [Set Up Back-in-Stock Alerts on Shopify](/blog/shopify-back-in-stock-alerts-setup).
