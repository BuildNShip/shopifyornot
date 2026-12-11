---
title: "Run a Different Shopify Cart Drawer per Market"
description: "Show a different Shopify cart drawer in each market or during a holiday window with Hype Cart Drawer: schedules, which cart wins and the conflicting carts dialog."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Shopify Markets", "Scheduling"]
keywords: ["shopify cart drawer by market", "schedule shopify cart drawer", "holiday cart drawer shopify", "Hype Cart Drawer markets"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-drawer-schedule-markets.webp"
    alt: "Poster-style cover: a main cart, a UK cart and a scheduled holiday cart drawer"
---

One cart drawer rarely fits every shopper all year. You might want a holiday banner for three weeks in December, or payment logos that match what your UK customers can actually use. Hype Cart Drawer handles this with separate carts, each with its own markets and schedule, and a set of rules for which one a shopper sees.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 11, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters and ships to the US, Canada and the UK. Her one cart drawer is live for **All markets** and **Always active**. For December she wants a gift-season version with a countdown banner, and she’d like her UK shoppers to see only the payment logos she accepts there. She doesn’t want to edit her main cart every time, or forget to switch things back on December 26.

## When to use it

- **You’re setting up your first drawer:** start with [how to add a slide-out cart drawer](/blog/shopify-slide-cart-drawer), which covers the **Activation** panel in passing.
- **You want to compare two looks on the same shoppers:** that’s an A/B test inside one cart, covered in [A/B test your cart drawer](/blog/shopify-cart-ab-test-analytics).
- **You want different content by country or date:** keep reading. Separate carts are the tool for that.

## Build the second cart from a copy

The quickest start is a copy of the cart you already run.

1. On **Home**, open the **Cart actions** menu (the three dots) on your cart’s row.
2. Click **Duplicate**. You get “Copy of” plus the original name, with its modules, text, translations, design, settings and A/B test.
3. Click **Rename** in the copy’s menu and give it a name you’ll recognise, such as “UK cart” or “Holiday 2026”. Up to 120 characters. Shoppers never see it.
4. Open the copy and change what should be different.

The copy is a **Draft**, set to **All markets** and **Always active**. Set its markets and schedule before you activate it, or it can clash with your main cart.

## Set markets and a schedule

1. In the cart editor, open **Activation**.
2. Under **Markets**, keep **All markets**, or choose **Specific markets** and tick each one.
3. Under **Schedule**, keep **Always active**, or choose **Scheduled** and set a **Start date** and **Start time**.
4. Tick **Set an end time** to set an **End date** and **End time**.
5. Click **Save**.

A few details from the [activation docs](https://cart-docs.usehype.com/docs/activate-and-schedule-a-cart-113f484c-8d01-43b5-8d50-4aa3ed93a73b):

- Times use your store’s time zone, in half-hour steps.
- Unticking every market sets **Markets** back to **All markets**.
- You can’t activate a cart whose schedule has already ended. Update its dates first.

Saved changes, including a schedule’s start and end, can take a few minutes to reach your store, and occasionally longer ([docs](https://cart-docs.usehype.com/docs/changes-aren-t-showing-yet-8c9fbf56-3166-4982-920a-c381858cb037)). If a launch time matters, we’d suggest starting the window a little early rather than on the minute.

## Which cart a shopper sees

Several carts can be active at once, but each shopper sees only one. The docs give two rules:

1. **A Scheduled cart during its window, otherwise an Always active cart.**
2. **Either way, a cart for the shopper’s market comes before an All markets cart.**

If no active cart covers a shopper, they see your theme’s cart.

For Dana, that means:

| Cart | Markets | Schedule |
| --- | --- | --- |
| Main cart | **All markets** | **Always active** |
| UK cart | United Kingdom | **Always active** |
| Holiday 2026 | **All markets** | **Scheduled**, Dec 1 to Dec 26 |

Outside December, UK shoppers get the UK cart and everyone else gets the main cart. As we read Hype’s rules, during the window the holiday cart is the scheduled one, so by the first rule it’s shown ahead of the always-active carts. If you want UK shoppers to keep their own logos during the holidays too, the cleaner set-up is a scheduled UK holiday cart for the same dates, which the second rule puts ahead of the **All markets** holiday cart.

Before you activate, pick a market under **Preview settings → Market** in the cart editor. The preview warns you if the cart doesn’t target that market.

## The Deactivate conflicting carts? dialog

Two carts conflict when both of these are true:

- They’re both **All markets**, or they share a market.
- They’re both **Always active**, or their scheduled windows overlap.

When you activate a cart that conflicts with an active one, Hype opens **Deactivate conflicting carts?**. Clicking **Deactivate and continue** turns the others off. Some examples:

| Cart you’re activating | Cart already active | Conflict? |
| --- | --- | --- |
| All markets, Always active | All markets, Always active | Yes |
| All markets, Scheduled Dec 1 to 26 | All markets, Always active | No: only one is Always active |
| UK, Always active | UK and Canada, Always active | Yes: they share the UK |
| UK, Always active | Canada, Always active | No: no shared market |
| All markets, Scheduled Dec 1 to 26 | All markets, Scheduled Dec 20 to 31 | Yes: the windows overlap |

Stop and think before you click. If your main cart is one of the conflicting carts, deactivating it means shoppers outside the new cart’s markets or dates fall back to your theme’s cart. Usually the fix is to narrow the new cart’s markets or dates instead.

## Activate the cart

1. Open the cart in the editor.
2. Turn on the status switch next to the cart name.
3. Click **Save**. The badge changes to **Active**.

You can also use **Activate** or **Deactivate** in a cart’s **Cart actions** menu on **Home**. The app embed has to be on for any cart to show.

## After the season

A scheduled cart with an end time stops showing on its own. Leave it inactive rather than deleting it: deleting can’t be undone, and the cart’s numbers go with it ([docs](https://cart-docs.usehype.com/docs/manage-your-carts-4f21155f-c8f2-4442-b091-d1ca1a41460e)). Next year, update its dates and activate it again.

Each cart keeps its own all-time numbers, so you can compare the holiday cart with your main cart afterwards.

## Good to know

- **Per-market logos need their own cart.** The payment logos docs say to make a cart for that market.
- **If the drawer disappears in one market,** check that an active cart targets it. Our [cart drawer not showing guide](/blog/shopify-cart-drawer-not-showing) walks through the other causes.

## How Dana uses it now

Dana duplicated her main cart twice. “UK cart” targets the United Kingdom, with only the payment logos she accepts there. “Holiday 2026” runs from December 1 to December 26 with a gift-season announcement bar. She previewed each market before activating, and the dialog never opened because no two carts overlapped.

## FAQ

### Can I show a different cart drawer in each country?

Yes. Create a cart per market and choose **Specific markets** in **Activation**. A cart for the shopper’s market comes before an **All markets** cart.

### How do I schedule a holiday cart drawer on Shopify?

Duplicate your cart, then in **Activation** choose **Scheduled**, set a start and an end time, and activate it. It shows during its window and stops on its own.

### Why did activating a cart turn off my other cart?

You clicked **Deactivate and continue** in **Deactivate conflicting carts?**. The carts shared a market, or were both **All markets**, and their schedules overlapped.

### Why can’t I activate my old holiday cart?

Its schedule has already ended. Update the dates first, then activate it.

**Next:** [A/B Test Your Shopify Cart Drawer and Track Results](/blog/shopify-cart-ab-test-analytics).
