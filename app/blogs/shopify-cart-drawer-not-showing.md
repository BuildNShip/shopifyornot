---
title: "Shopify Cart Drawer Not Showing? How to Fix It"
description: "Shopify cart drawer not showing or not opening? Work through Hype Cart Drawer’s own checks: app embed, theme, cart status, markets, theme selectors and the app."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Troubleshooting", "Tutorial"]
keywords: ["shopify cart drawer not showing", "shopify cart drawer not working", "shopify side cart not opening", "Hype Cart Drawer troubleshooting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-drawer-not-showing.webp"
    alt: "Poster-style cover: “Where did my cart go?” beside a faded cart drawer and checks for the app embed, a live cart and the theme’s cart replaced"
---

A Shopify cart drawer not showing can come down to one of a few switches: an app embed that’s off, a cart that isn’t active yet, or a theme the app doesn’t recognize. Here are the checks from Hype Cart Drawer’s troubleshooting docs, one problem at a time.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield set up her Ridgeline Roasters drawer in the editor, where it looked right, then added a $24 bag of coffee on her live store. Her old cart page loaded instead.

Before messaging anyone, she decided to work down the docs’ checklist: embed first, then cart status, then theme.

## When to use it

- **The drawer never appears on your store,** or your theme’s cart opens instead.
- **You saved a change and don’t see it yet.**
- **The app itself won’t load** in your Shopify admin.
- **First-time setup:** see [how to add a slide-out cart drawer](/blog/shopify-slide-cart-drawer), and for other cart issues, [Shopify cart fixes](/blog/shopify-cart-fixes).

## Cart drawer not showing: is the app embed on?

Hype Cart Drawer only shows on your store when its **Hype: Cart Drawer** app embed is on in the theme your customers see. Until then, shoppers see your theme’s cart, while the editor preview works either way.

1. Go to **Online Store → Themes** in your Shopify admin.
2. Click **Customize** on the theme your customers see.
3. Open **App embeds** in the theme editor.
4. Turn on **Hype: Cart Drawer**.
5. Click **Save**.

The embed stays off until you click **Save** in the theme editor.

## Embed is on, but the drawer still isn’t on my store

The embed is set per theme, and it may be on a different theme from the one your customers see.

1. Open **Settings** in the app.
2. Select the theme your customers see under **Theme**.
3. Click **Save**.
4. Open the **App Embeds** card on the home page.
5. Click **Enable** if the embed is off.

Turn the embed on again for any other theme you publish.

## Cart drawer is a draft or the schedule hasn’t started

A **Draft** cart isn’t shown to shoppers, and a scheduled cart shows only during its time window.

1. Find the cart on the home page.
2. Check that **Status** says **Active**.
3. Check the dates under **Scope**. They use your store’s timezone.

With no active cart for a shopper, they see your theme’s cart.

## Cart drawer not showing in one country or market

The cart targets specific markets, and the one you’re browsing from isn’t included.

1. Open **Activation** in the cart editor.
2. Set **Markets** to **All markets**, or tick the missing market.
3. Click **Save**.

Running several carts by market or date? See [which cart drawer wins in each market](/blog/shopify-cart-drawer-schedule-markets).

## Cart drawer changes not showing yet

Saved changes can take a few minutes to show on your store, and occasionally longer. Reloading doesn’t speed it up.

1. Check the save bar in the cart editor. Click **Save** if it’s still open.
2. Wait a few minutes.
3. Open your store in a private window.
4. Check that the cart is **Active**.

## “Too much content to publish” when saving

A live cart can publish up to 100KB of content, including its A/B variants. Over that, saving or activating fails and your changes don’t reach your store. Shorten or remove some modules, starting with long Custom HTML blocks, then click **Save**.

## Why does my theme’s cart still open?

A switch in the editor’s **Behavior** panel is off, or Hype Cart Drawer doesn’t recognize your theme.

| What you see | Turn on | If it’s already on |
| --- | --- | --- |
| The cart icon goes to your cart page or opens your theme’s cart | **Open on cart icon clicks** | Add the icon under **Extra cart trigger selectors** |
| Both carts open, or your theme’s drawer shows instead | **Hide the theme’s own cart drawer** | Add the drawer under **Extra native drawer selectors** |
| The page reloads after adding to cart | **Take over add-to-cart forms** | Turn on **Debug logging** and message the Hype team |

If the launcher bubble shows, the drawer is loading and your theme needs extra setup. Hype Cart Drawer recognizes common themes, including Dawn and Horizon; for others, add a selector in the **Advanced** panel, as our [CSS and JavaScript guide](/blog/shopify-cart-drawer-css-javascript) shows. If your theme has its own setting for its cart drawer, turning that off also works.

## Part of the cart drawer is missing or crossed out

**Progress bar**, **Free gifts**, **Product recommendations** and **Discount code** hide while the cart is empty. Otherwise:

- **No Progress bar:** it has no goals, or its linked Hype Discounts campaign isn’t live.
- **No Free gifts:** the module is off, the cart isn’t linked to a Cart Goals discount with a free gift tier, or no gift is unlocked and in stock.
- **No Product recommendations:** your picks are sold out or unpublished, or Shopify has none for the products in the cart.
- **A crossed-out discount code:** Shopify can’t apply it to this cart. The shopper can remove it and try another.

## Hype Cart Drawer app won’t open

If the app says your session expired, asks you to reinstall or shows a blank page, open it once from your Shopify admin: click **Apps**, then **Hype Cart Drawer**, and wait for it to load. **Don’t uninstall first:** uninstalling deletes your Hype Cart Drawer setup, and reinstalling doesn’t bring it back.

- **Connection lost:** your internet connection dropped. The page loads again on its own when you’re back online, or click **Try again**.
- **Blank or endless loading:** reload, then try a private window or another browser. If it opens there, turn off your ad blocker or privacy extensions.

## How to check the drawer on your store

**See what the drawer is doing:** turn on **Debug logging** in the **Behavior** panel, click **Save**, reload your store and open your browser’s console. Some messages only show at the console’s Verbose level. Copy them for the Hype team, then turn it off.

**See your theme’s cart instead:** add `?hype_cart=off` to any store URL, or `&hype_cart=off` if the URL already has a `?`. It lasts for that page only, and other shoppers aren’t affected. Hype’s drawer still loads, so adding an item can still open it.

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles.** A linked Hype Discounts campaign that isn’t live hides the progress bar, and that campaign is managed in Hype Discounts.
- **If nothing from Hype shows** after these checks, the docs ask you to send the Debug logging output to their team.

## How Dana uses it now

Dana’s problem was the first check: the **Hype: Cart Drawer** embed was off on her live theme. She turned it on, clicked **Save** in the theme editor, waited a few minutes and checked in a private window, and her drawer opened.

For other faults, see [missing Shop Pay and PayPal buttons](/blog/shopify-express-checkout-cart-drawer) and [the cart adding two items](/blog/shopify-cart-adds-wrong-quantity).

## FAQ

### Why is my Shopify cart drawer not showing?

With Hype Cart Drawer, first check that the **Hype: Cart Drawer** app embed is on in your live theme and that the cart is **Active**, not a **Draft**.

### Why does my Shopify cart icon still go to the cart page?

Turn on **Open on cart icon clicks** in **Behavior**. If it’s already on, add your icon under **Extra cart trigger selectors**.

### How long do cart drawer changes take to show?

A few minutes, and occasionally longer. Reloading doesn’t speed it up.

### Should I reinstall Hype Cart Drawer if it won’t open?

No. Open it from **Apps** in your Shopify admin first. Uninstalling deletes your setup, and reinstalling doesn’t bring it back.

**More Hype Cart Drawer guides:** [Hype Cart Drawer review](/blog/hype-cart-drawer-review).
