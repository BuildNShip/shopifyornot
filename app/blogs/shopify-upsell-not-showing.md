---
title: "Shopify Upsell Not Showing? How to Fix It"
description: "Shopify upsell not showing? Fix Hype Upsell offers on the post-purchase page, thank-you page and checkout, plus wrong offers, Sold out, old prices and app errors."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Troubleshooting", "Tutorial"]
keywords: ["shopify upsell not showing", "post purchase upsell not working shopify", "shopify thank you page upsell not showing", "Hype Upsell troubleshooting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-upsell-not-showing.webp"
    alt: "Poster-style cover: “Where did my upsell go?” beside a faded upsell offer and checks for upsell on, a matching trigger and the surface set up"
---

A Shopify upsell not showing after a test order usually comes down to one of a few settings: the surface isn’t set up, the upsell is a draft, or the order doesn’t match its trigger. This guide goes through each problem with the checks from the Hype Upsell docs.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 10, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield set up a post-purchase upsell at Ridgeline Roasters offering $8 paper filters to anyone who buys a $32 dripper. She placed a test order, paid with Apple Pay, and went straight to the order confirmation. No offer.

Before changing settings, she decided to work through the docs’ checks, starting with how she paid.

## When to use it

- **Your offer doesn’t appear on a test order,** on any surface.
- **The wrong offer, an old price or Sold out shows,** or the app won’t open.
- **You haven’t set up a surface yet:** start with the [post-purchase](/blog/shopify-post-purchase-upsell), [thank-you page](/blog/shopify-thank-you-page-upsell) or [checkout](/blog/shopify-checkout-upsell) guide.

## Shopify post-purchase upsell not showing

The docs’ first suspect: Hype isn’t selected as your post-purchase app, and only one app can use that page.

1. Go to **Settings → Checkout** in Shopify.
2. Select **Hype Upsell** under **Post-purchase page**.
3. Click **Save**.
4. Place a test order in your online store with a credit card.

Selecting Hype Upsell replaces any other post-purchase app. Even then, Shopify skips the page for some orders:

- Payments by wallet or installment service (such as Apple Pay, Google Pay or Klarna), gift card, or anything other than a credit card.
- Payment providers that need the card’s security code kept, such as Braintree or Eway.
- Orders in a currency other than your store’s default, or with duties ([Shopify’s developer docs](https://shopify.dev/docs/apps/build/checkout/product-offers)).
- Orders for local delivery, under $0.50, or from a sales channel other than the Online Store.
- Times of extreme load, such as a flash sale.

To reach those customers, run a thank-you upsell as well.

## Shopify thank-you page or checkout upsell not showing

Here the usual cause is that the **hype-upsell** block isn’t on that page of the checkout editor.

1. Click the count on the **Checkout surfaces** card on **Home**.
2. Click **Set up** next to **Thank you page** or **Checkout**.
3. Add the **hype-upsell** block and click **Save**.
4. Place a real test order, because the editor shows only a placeholder.

Each page needs its own block. **Checkout** also needs Shopify Plus. If the **Checkout surfaces** status says placement can’t be verified, check for the block in the checkout editor.

## Upsell surface is set up but the offer still doesn’t show

Here the docs’ suspects: the upsell is a **Draft**, or the order doesn’t match its **Trigger**.

1. Click **Enable** in the upsell’s row menu on **Home** if it shows **Draft**.
2. Open the upsell and compare its **Trigger** with the products in your test order.
3. Set **Trigger** to **All orders** to test, click **Save** and place another order.

Change the trigger back afterward. Triggers only look at products, not order value, customer, quantity or country.

## A different upsell shows than the one you expected

Each surface shows one upsell per order: the most recently created **Active** upsell whose **Trigger** matches. Editing an upsell doesn’t change its place.

- Click the three dots on the upsell you don’t want on **Home**, then **Disable**.
- Or narrow its **Trigger** so it skips that order.

**Home** lists the most recent first. See our [targeting guide](/blog/shopify-upsell-targeting-discounts).

## Upsell offer says Sold out

Hype doesn’t skip a sold-out offer or show another upsell instead.

1. Restock the product, or click **Disable** in the upsell’s row until you can.
2. Or change the offer with **Edit products (N)** in the upsell, then click **Save**.

Products with one variant on offer keep their normal button, so check their stock yourself.

## Upsell shows an old price or product name

Hype saves a product’s name when you pick it, and its price too if only one variant is on offer. Clicking **Save** on its own doesn’t update them.

1. Open the upsell.
2. Click **Edit products (N)** under **Offer**.
3. Confirm the picker without changing your selection.
4. Click **Save**.

If **Save** doesn’t appear, the product is already up to date. Shoppers pay the current price either way.

## Upsell set price ignored or wrong in another currency

**Set product price** never raises a price: at or above the current price, the shopper pays the normal price. **Amount off** and **Set product price** aren’t converted between currencies, so use **Percentage off** if you sell in several. The card price on the thank-you page and in checkout isn’t converted either. See [upsells in multiple currencies](/blog/shopify-upsell-multi-currency) for the full picture.

## Thank-you upsell left an unpaid item on the order

Accepting a thank-you offer adds the item first, then opens Shopify’s page to pay the difference. If the shopper closes that page, the item stays unpaid, so check the payment status before you fulfill.

## Collection limit error or no Language dropdown

Your **Active** upsells on **Checkout** can use 100 different collections between them. Remove collections from their **Trigger**, or disable one, then click **Save**.

The **Language** dropdown shows only when your store has more than one published language. Publish another under **Settings → Languages** in Shopify.

## Hype Upsell app won’t open

If the app says your session expired, asks you to reinstall or shows a blank page, open it once from your Shopify admin: click **Apps**, then **Hype Upsell**, and wait for it to load. Don’t uninstall first: uninstalling deletes your Hype Upsell setup, and reinstalling doesn’t bring it back.

| What you see | What the docs say to do |
| --- | --- |
| **Connection lost** | Your internet dropped. It reloads when you’re back online, or click **Try again** |
| Blank page or endless loading | Reload, try a private window or another browser, then turn off ad blockers or privacy extensions if it opens there |
| A Shopify permissions screen | Review and approve it. Shopify asks again whenever an app’s permissions change |
| Not in your **Apps** list | It was uninstalled. Reinstall from the listing; you start with an empty setup |

If nothing works, message Hype’s team with your store’s URL.

## Good to know

- **Hype Upsell is its own app, separate from Hype Discounts, Hype Bundles and Hype Cart Drawer.** Its offers don’t show in the Hype Cart Drawer.
- **A customer can accept up to three post-purchase offers per checkout.**
- **Disabling or deleting an upsell doesn’t change orders already placed.** To refund an accepted upsell, use the order in your Shopify admin. Our guide to [refunding or cancelling an accepted upsell](/blog/shopify-refund-cancel-upsell) has the steps.

## How Dana uses it now

Nothing was broken: Shopify skips the post-purchase page for Apple Pay. Her credit card test order showed the filters offer, and she added a thank-you upsell for wallet payers.

## FAQ

### Why is my Shopify post-purchase upsell not working with Apple Pay?

Shopify skips the post-purchase page for wallet payments such as Apple Pay and Google Pay. Test with a credit card, and add a thank-you upsell to reach those customers.

### Why does my thank-you page upsell show only a placeholder?

The **hype-upsell** block is a placeholder in the checkout editor. Place a real test order to see the offer.

### Why does my upsell offer show Sold out?

Hype doesn’t skip a sold-out offer. Restock the product, disable the upsell, or change its products with **Edit products (N)**.

### Will reinstalling Hype Upsell fix it?

Try opening it from **Apps** in your Shopify admin first. Uninstalling deletes your setup, and reinstalling doesn’t bring it back.

**More Hype Upsell guides:** [Hype Upsell review](/blog/hype-upsell-review).
