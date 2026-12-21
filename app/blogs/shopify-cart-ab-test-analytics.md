---
title: "A/B Test Your Shopify Cart Drawer and Track Results"
description: "Run a Shopify cart A/B test with Hype Cart Drawer: set up variants and a traffic split, read orders, revenue and AOV, and understand the cart analytics numbers."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "A/B Testing", "Tutorial"]
keywords: ["shopify cart a/b test", "shopify cart analytics", "test cart drawer design shopify", "Hype Cart Drawer A/B test"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-ab-test-analytics.webp"
    alt: "Poster-style cover: “Two carts, one winner” beside cart A, Base, and cart B, Noir, compared on conversion and order value"
---

A Shopify cart A/B test shows different versions of your cart drawer to different visitors, so you can compare how each one sells instead of guessing. Hype Cart Drawer has a built-in A/B test card in the cart editor, plus a set of all-time numbers for every cart. This guide covers both, and where they stop.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s Ridgeline Roasters drawer is live, and she has an opinion about every word in it. Her checkout button says “Checkout - {amount}”, and she wonders whether a warmer label would do better for holiday gift buyers.

Rather than change it and hope, she decided to run a two-variant test: her current cart as A, and a B that changes only the checkout button label. She also wanted to understand what the numbers on the home page actually count before reading anything into them.

## When to use it

- **You have a live cart** and want to compare one change: if not, start with [how to add a slide-out cart drawer](/blog/shopify-slide-cart-drawer).
- **You’re deciding on design or text:** see [customize your Shopify cart drawer design](/blog/shopify-cart-drawer-design) for what you can change.
- **You’re testing modules** like upsells or trust badges: see [cart drawer sections, explained](/blog/shopify-cart-drawer-sections).

![Hype Cart Drawer App Store listing art showing an A/B test of cart drawer variants](/blog/hype-cart/listing-ab-test.webp)

*Image: Hype Cart Drawer App Store listing.*

## How to set up a cart A/B test

An A/B test splits your visitors between two to five versions of a cart, called variants. A shopper keeps the same variant when they come back.

1. Click **Set up A/B test** on the **A/B test** card in the cart editor.
2. Turn on **Test different looks**. Variants A (your original cart) and B appear.
3. Click **Variant** to add more, up to E.
4. Choose a **Traffic split**: **Even split**, or **Custom** with percentages that total 100%.
5. Click **Apply**.
6. Click a variant’s letter at the top of the card.
7. Change that variant’s design, text, layout or modules.
8. Click **Save**.

## What each variant can change

Some settings belong to each variant; others are shared by the whole cart and are edited on A.

| Each variant can change | Shared by all variants (edit on A) |
| --- | --- |
| Design: template, colors and fonts | The cart’s name and status switch |
| General: drawer width, panel style, launcher and title | Activation |
| Text, in every language | Behavior and Advanced |
| Which modules are on, their order and their settings | Adding or removing modules |

Changes you make on A also apply to the other variants, except where a variant has its own change. The docs’ advice is to change one thing per variant, so you can tell what made the difference.

## How to read A/B test results

The **Experiment results** table on the same card shows **Orders**, **Revenue** and **AOV** for each variant.

Two things to keep in mind:

- **Revenue and AOV count only products added from inside the drawer,** not the full order.
- **The table shows raw numbers and doesn’t pick a winner.** Deciding when you’ve seen enough is up to you.

## How to end a test

1. Copy the winning changes to A.
2. Turn off **Test different looks**.
3. Click **Apply**, then click **Save**.

Every shopper then sees A. Changing the **Traffic split** during a test can move returning shoppers to a different variant, so set it before you start and leave it.

## Shopify cart analytics: what each number means

Each cart has its own numbers, on the home page list and at the top of the cart editor. They’re all-time totals, with no date filter.

| Number | What it shows | Where |
| --- | --- | --- |
| **Visitors** | Browsing sessions where the drawer loaded, even if it stayed closed | Home page, editor |
| **Opens** | Times the drawer was opened | Editor |
| **CR** | Orders divided by Visitors | Home page, editor |
| **AOV** | Total revenue divided by orders | Home page, editor |
| **Add. revenue** | Value of products added from inside the drawer, such as product recommendations, free gifts and shipping protection | Home page, editor |
| **Total revenue** | Full value of the orders counted for this cart | Home page, editor |
| **Rev. / visitor** | Total revenue divided by Visitors | Home page |

An order counts for a cart when that cart’s drawer loaded while the shopper had items in their cart; they don’t have to open it. A dash means there’s no data yet. CR and Rev. / visitor wait for a visitor; AOV, Add. revenue and Total revenue wait for an order.

These numbers won’t match your Shopify reports, which count every order. And the numbers on the home page and at the top of the editor cover the whole cart, not each variant. For per-variant numbers, use the Experiment results table.

## Testing with more than one cart

A/B variants live inside one cart. Separate carts are a different tool: you might run one cart for a market or a scheduled holiday window.

- **Duplicate** a cart from its **Cart actions** menu (the three dots) on Home. The copy includes the A/B test, and it’s a **Draft** set to **All markets** and **Always active**, so set its markets and schedule before you activate it.
- **Several carts can be active at once,** but each shopper sees one: a **Scheduled** cart during its window, otherwise an **Always active** cart, with a cart for the shopper’s market ahead of an **All markets** cart.
- **Deleting a cart can’t be undone, and its numbers go with it.** To keep a cart and its numbers for later, deactivate it instead.

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles.** Its analytics count only orders where its drawer loaded, not every Shopify order.
- **No date filter:** analytics are all-time totals.
- **Variant revenue counts drawer-added products only,** not whole orders.
- **Behavior, Advanced and Activation are shared,** so you can’t test them per variant.
- **Saved changes can take a few minutes to reach your store.** If a variant edit doesn’t show yet, see [cart drawer not showing](/blog/shopify-cart-drawer-not-showing).

## How Dana uses it now

Dana’s cart runs an **Even split** between A and a B whose checkout button **Label** is the only change. She checks the **Experiment results** table now and then, remembering that its revenue counts only items added inside the drawer, and plans to copy the better label to A after the holidays.

For lines worth testing, see [what to write in your cart drawer](/blog/shopify-cart-drawer-messages).

## FAQ

### Can I A/B test my Shopify cart drawer?

Yes, with Hype Cart Drawer’s **A/B test** card in the cart editor. You can run two to five variants with an even or custom traffic split.

### Does the A/B test pick a winner automatically?

No. The **Experiment results** table shows raw Orders, Revenue and AOV per variant, and you decide.

### Why don’t my cart drawer numbers match Shopify analytics?

Hype Cart Drawer counts only orders where that cart’s drawer loaded with items in the cart. Shopify reports count every order.

### Do returning shoppers see the same cart variant?

Yes, a shopper keeps the same variant, unless you change the **Traffic split** during the test.

### Can I filter cart analytics by date?

No. The docs describe them as all-time totals with no date filter.

**Next:** [Style a Shopify Cart Drawer With CSS and JavaScript](/blog/shopify-cart-drawer-css-javascript).
