---
title: "Discount Code Box in Your Shopify Cart: Add It or Not?"
description: "Should you show a Shopify discount code box in the cart? See which themes have one, how to turn it on or off, and when a link or automatic discount is better."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discount Codes", "Cart Drawer", "Hype Cart Drawer", "Horizon Theme", "Checkout"]
keywords: ["shopify discount code box in cart", "add discount code field to cart shopify", "shopify horizon discount code cart", "remove discount code box shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-code-box-cart.webp"
    alt: "Poster reading “Code box in your cart?” beside a checklist: most use codes – show it; some do – send a link; few do – hide it; checkout – still takes codes"
---

Add a Shopify discount code box in the cart if many of your shoppers arrive with a code they already know. Leave it out if most don’t, because an empty box tells them a discount exists that they aren’t getting. Checkout can still take codes either way.

Shopify’s Horizon theme has the box built in. This guide shows where to switch it, how it works in a cart drawer app, and what to use instead.

For the app example we use Hype Cart Drawer. We’re a Shopify agency, and we don’t build Hype Cart Drawer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and theme code, and the Hype Cart Drawer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield moved Ridgeline Roasters to a new theme, and a discount field appeared in her cart. She hadn’t asked for it.

Her only live code was `TOWNBOOK`, printed in a local coupon book. Those shoppers liked the box. Everyone else started asking her whether there was a code going.

## Does your theme have a code box in the cart?

It depends on the theme:

| Cart | Code box? |
| --- | --- |
| Horizon | Yes, with a setting. It’s [on by default](https://raw.githubusercontent.com/Shopify/horizon/main/config/settings_schema.json) in the current version |
| Dawn | No. The [cart page code](https://raw.githubusercontent.com/Shopify/dawn/main/sections/main-cart-footer.liquid) shows discounts already applied, but has no field to type one |
| Another theme | Look in the cart settings, or ask the theme’s developer |
| Hype Cart Drawer | Yes, on in every new cart |

Shopify announced code entry in the cart for Horizon in its [Summer ’25 Edition](https://www.shopify.com/editions/summer2025). Older or edited copies of a theme may differ, so go by what you see in your own editor.

### Turn it on or off in Horizon

1. In your Shopify admin, go to **Online Store → Themes** and click **Customize**.
2. Open **Theme settings**, then **Cart**.
3. Tick or untick **Allow discounts in cart**.
4. Click **Save** and check the cart in a private window.

Horizon tells the shopper when a code can’t be used: “Discount code cannot be applied to your cart.” For a free shipping code, it explains that shipping discounts show at checkout, after an address is added.

### If your theme has no box

You don’t have to change themes. A developer can add a field using Shopify’s [Cart API](https://shopify.dev/docs/api/ajax/reference/cart), which accepts a discount code on a cart update. Ask them to show a clear message when a code fails, and test on a copy of your theme first.

## Should you add a discount code box to your cart?

We haven’t seen a figure we’d trust for every store, so here’s how to reason about yours.

**For it:**

- Shoppers with a code see the lower total before checkout, so there’s less doubt.
- A code that fails does so early, while they can still change the cart.
- It suits stores that hand out codes everywhere: podcasts, creators, print, email.

**Against it:**

- A shopper without a code may leave to look for one, and some won’t return.
- What they find may be a creator’s code or an old one you forgot. See [stopping codes from leaking](/blog/shopify-discount-code-leaks).
- It takes space beside the button you want pressed.

A quick test: in **Analytics**, open Shopify’s [Sales by discount codes report](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report#sales-by-discount) and add up last month’s orders that used a typed code. Divide by all orders.

| Your store | Our suggestion |
| --- | --- |
| Most orders use a code | Show the box |
| Some do, from email or ads | Hide it, and send links that apply the code |
| Few do | Hide it |
| Every offer is automatic | Hide it |
| You run no codes at all | Hide it. A box with nothing to put in it only raises a question |

Those are judgement calls, not benchmarks. If you’re unsure, change it, leave it for a few weeks, and compare the share of carts that reach checkout.

## Better ways to deliver a discount

### Send a link that applies the code

Shopify can do this without an app:

1. Go to **Discounts** and open the discount code.
2. Click **Promote**, then **Get a shareable link**.
3. Choose the page it should open, then copy the link or download the QR code.

The discount is [saved to the shopper’s cart and browser](https://help.shopify.com/en/manual/discounts/managing-discounts), so it stays until it’s removed. Each link carries one discount. Shopify’s links don’t cover codes made by a third-party app, so use the app’s own link for those.

### Make public offers automatic

If everyone gets it, there’s nothing to type. An automatic discount applies in the cart as soon as it qualifies. The choice is covered in [automatic discount vs code vs link](/blog/shopify-automatic-discount-vs-code).

### Leave codes to checkout

This is what happens when you hide the box. Checkout has its own field, as long as you have [at least one active discount code](https://help.shopify.com/en/manual/discounts/discounts-faq).

On phones the field sits inside the collapsed order summary, so shoppers can miss it. To show it at all times:

1. Go to **Settings → Checkout** and click **Edit** next to your configuration.
2. Open **Sections** and click **Order summary**.
3. Turn on [**Always show discount code field**](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-style) and click **Save**.

Leave it off if you hid the cart box to stop people hunting for codes. Otherwise you’ve only moved the question to a later page.

## The code box in Hype Cart Drawer

The drawer is free, and its [Discount code module](https://cart-docs.usehype.com/docs/discount-code-9549de25-815d-44bf-9bff-597bf7d9a89e) is on in every new cart. While the drawer is live it replaces your theme’s cart, so this is the setting that counts.

1. In the cart editor, open **Discount code** in the module list.
2. Turn its switch on or off.
3. If it’s on, change **Input label** and **Button label** if you like. The defaults are “Discount code” and “Apply”.
4. Click **Save**.

What to expect:

- Applied codes appear as chips under the field, each with a button to remove it.
- A code that fails stays as a crossed-out chip. The drawer shows **no error message**.
- Automatic discounts don’t use the field. They appear in the summary.
- The module hides while the cart is empty.

A softer label helps shoppers who don’t have a code. Try “Have a code from our newsletter?” or “Code from a card or flyer”. It says who the box is for, so nobody else feels left out.

## A code shows crossed out: what to check

Because the drawer doesn’t say why, work through this:

| Check | What to look for |
| --- | --- |
| Spelling and dates | Is the discount active, and spelled the same as in print? |
| Products | Is anything in the cart covered by **Applies to**? |
| Minimum | Does the cart reach it after other discounts? |
| Combinations | Is another code or automatic discount already on the cart? |
| Customer | Is the code limited to a segment, a market or one use? |

Then enter the same code at checkout, where Shopify shows a message. Our guide to [codes that take nothing off](/blog/shopify-discount-code-accepted-no-discount) explains each one.

To save the shopper the trouble, add a line in the drawer with **Custom text**: “Code crossed out? It may not cover these items. Remove it and try another, or ask us.”

## How Dana handles it now

Dana checked a month of orders and found only a handful had used `TOWNBOOK`. She hid the box in her theme and left codes to checkout.

The coupon book is reprinted each spring. She sent the publisher a QR code from **Get a shareable link**, with the code in small print beneath it for anyone who’d rather type.

Now each time she prints a code, she asks how the shopper will use it. If the answer is a phone, it gets a QR code.

## FAQ

### How do I add a discount code box to my Shopify cart page?

In Horizon, tick **Allow discounts in cart** under **Theme settings → Cart**. In a theme without the setting, use a cart drawer app that has a code field or ask a developer to add one.

### How do I remove the discount code box from my Shopify cart?

Untick **Allow discounts in cart** in Horizon, or switch off the **Discount code** module in Hype Cart Drawer. Codes still work at checkout.

### Can I remove the discount box from checkout too?

Shopify says the field needs at least one active discount code. If all your offers are automatic, deactivate old codes and check whether it’s gone.

### Why does a free shipping code not show in the cart?

Shipping isn’t known until the shopper enters an address. The code can be right and still change nothing until checkout.

### Do automatic discounts need the code box?

No. They apply on their own when the cart qualifies.

**Related:** [Shopify Accepts the Discount Code but Takes Nothing Off](/blog/shopify-discount-code-accepted-no-discount) · [Shopify Cart Drawer Sections, Explained One by One](/blog/shopify-cart-drawer-sections) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code)
