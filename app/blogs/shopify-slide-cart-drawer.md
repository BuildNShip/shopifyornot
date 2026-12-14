---
title: "How to Add a Slide-Out Cart Drawer to Shopify"
description: "Add a Shopify slide cart with Hype Cart Drawer: install it, turn on the app embed, build a cart, replace your theme’s cart, then activate and schedule it."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Setup", "Tutorial"]
keywords: ["shopify slide cart", "shopify cart drawer", "shopify side cart app", "Hype Cart Drawer setup"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-slide-cart-drawer.webp"
    alt: "Poster-style cover: “A cart that slides in” beside a slide-out cart with a house blend and a dripper, a $56.00 subtotal and a checkout button"
---

A Shopify slide cart keeps shoppers on the page they’re browsing: the cart opens from the side instead of loading a separate cart page. This guide sets one up with Hype Cart Drawer, from install to a live, scheduled cart.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 11, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s theme at Ridgeline Roasters sends every shopper to a plain cart page. Someone who adds a $24 bag of coffee and then wants an $18 mug has to click back to the shop.

She decided to replace the cart page with a slide-out drawer using Hype Cart Drawer, keep one cart live for all her markets, and check it on her store before the holiday rush.

## When to use it

- **Your theme’s cart is a page, or a drawer you can’t change much.**
- **You haven’t picked an app yet:** read our [Hype Cart Drawer review](/blog/hype-cart-drawer-review) first.
- **The drawer is live but not showing:** go to [Shopify cart drawer not showing](/blog/shopify-cart-drawer-not-showing).

## Step 1: Install Hype Cart Drawer and approve a plan

The docs say no theme code is needed.

1. Open the Hype Cart Drawer listing on the Shopify App Store and click **Install**.
2. Choose your store if Shopify asks, review the permissions and click **Install**.
3. Click **Choose Hype Cart Drawer** or **Choose Hype Suite**.
4. Click **Approve** on Shopify’s screen.

Until you approve a plan, every page except **Plan** and **Support** takes you to **Plan**. Approving doesn’t charge you the maximum Shopify’s screen shows.

![Hype Cart Drawer listing art: a list of cart sections beside a live preview of the drawer](/blog/hype-cart/listing-cart-editor.webp)

*Image: Hype Cart Drawer App Store listing.*

## Step 2: Turn on the app embed

The drawer only shows when its **Hype: Cart Drawer** app embed is on in the theme your customers see.

1. Go to **Online Store → Themes** in your Shopify admin.
2. Click **Customize** on the theme your customers see.
3. Open **App embeds** in the theme editor.
4. Turn on **Hype: Cart Drawer**.
5. Click **Save**.

The setup guide’s **Enable in theme** button opens this screen. The **App Embeds** card on the home page then shows whether it’s on, for the theme selected under **Theme** in **Settings**. An embed can take a few minutes to show.

## Step 3: Create your first cart

1. Click **Create cart** on **Home**.
2. Pick **Bold**, **Noir** or **Atelier** on **Choose a design**, and a color if you want one.
3. Click **Create cart**. The cart editor opens.

| In a new cart | Modules |
| --- | --- |
| On | **Trust badges**, **Products in cart**, **Discount code**, **Summary**, **Checkout button**, **Payment logos** |
| Off | **Announcement bar**, **Progress bar**, **Product recommendations**, **Free gifts**, **Shipping protection** |

## How to use the cart editor

The editor has your settings on the left and a live preview on the right. Modules are grouped into **Top bar**, **Content** and **Footer**, in the order shoppers see them.

1. Click **+** beside a region and pick a module to add it.
2. Drag a module’s handle (⠿) to reorder it or move it to another region.
3. Click a module’s name to open its settings, and use the switch on its row to turn it on or off.
4. Click **Save**.

Clearing a text field restores its default text; to hide a module, turn off its switch. Design options are in our [cart drawer design guide](/blog/shopify-cart-drawer-design).

## How to replace your theme’s cart

An active cart replaces your theme’s cart. Four switches in the editor’s **Behavior** panel control how, and all four start on.

| Switch | When it’s on | Turn it off if |
| --- | --- | --- |
| **Open automatically when items are added** | The drawer opens whenever the number of items in the cart goes up | Your theme shows its own confirmation that you want to keep |
| **Open on cart icon clicks** | Your cart icon and links to your cart page open the drawer | You want shoppers to go to your cart page |
| **Take over add-to-cart forms** | A product form that would reload the page adds the item without reloading | A subscription widget, product customizer or bundle builder handles the form itself |
| **Hide the theme’s own cart drawer** | Your theme’s cart drawer and cart notification are hidden | You want to see both carts while you test |

Clicks with Ctrl, Cmd, Shift or Alt held, and middle clicks, work as usual, so shoppers can still open your cart page in another tab.

## Step 4: Activate the cart and set markets and a schedule

Every new cart starts as a **Draft**, hidden from shoppers.

1. In the editor, open **Activation**.
2. Keep **All markets** under **Markets**, or choose **Specific markets** and tick each one.
3. Keep **Always active** under **Schedule**, or choose **Scheduled** and set a **Start date** and **Start time**. Tick **Set an end time** for an **End date** and **End time**.
4. Turn on the status switch next to the cart name.
5. Click **Save**. The badge changes to **Active**.

Times use your store’s time zone, in half-hour steps. Several carts can be active at once, but each shopper sees one: a **Scheduled** cart during its window, otherwise an **Always active** cart, with a cart for the shopper’s market ahead of an **All markets** cart.

Two carts conflict when both are **All markets** or share a market, and both are **Always active** or have overlapping windows. Activating one then opens **Deactivate conflicting carts?**, and **Deactivate and continue** turns the others off. On **Home**, **Activate** and **Deactivate** are also in each cart’s **Cart actions** menu ([docs](https://cart-docs.usehype.com/docs/activate-and-schedule-a-cart-113f484c-8d01-43b5-8d50-4aa3ed93a73b)).

For a holiday cart or one cart per market, see [run a different cart drawer per market](/blog/shopify-cart-drawer-schedule-markets).

## Manage your carts

Your carts are listed on **Home**, with **Duplicate**, **Rename** and **Delete** in each row’s **Cart actions** menu (the three dots). A duplicate is a **Draft**, set to **All markets** and **Always active**. Deleting can’t be undone and takes the cart’s numbers with it, so deactivate a cart you might reuse.

## If your theme isn’t detected

Hype recognizes the cart icons and drawers of common themes, including Dawn and Horizon. If yours isn’t detected, add a CSS selector in the editor’s **Advanced** panel, one per line, then click **Save**.

| Field | Use it when | What to list |
| --- | --- | --- |
| **Extra cart trigger selectors** | Your cart icon goes to the cart page or opens your theme’s cart | The cart icon or its link |
| **Extra native drawer selectors** | Your theme’s drawer or cart popup still appears | The drawer’s container. Never list the cart icon or item count |

To find one, right-click the element, choose **Inspect** and look for an id or a readable class name. See our [CSS and JavaScript guide](/blog/shopify-cart-drawer-css-javascript).

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles,** with its own install and plan.
- **You need both the app embed and an active cart.** Without both, shoppers see your theme’s cart.
- **To go back to your theme’s cart for everyone,** deactivate the cart.
- **You can’t activate a cart whose schedule has already ended.** Update its dates first.

## How Dana uses it now

Dana’s cart uses the **Bold** template, **All markets** and **Always active**, with all four **Behavior** switches on. Her theme’s cart icon was detected without extra selectors, and it now opens the drawer instead of the cart page.

## FAQ

### How do I add a slide cart to Shopify without code?

Install Hype Cart Drawer, turn on the **Hype: Cart Drawer** app embed, create a cart and activate it. The docs say no theme code is needed.

### Why is my Shopify cart drawer still a draft?

Every new cart starts as a **Draft**. Turn on the status switch next to the cart name and click **Save**.

### Can I schedule a different cart drawer for the holidays?

Yes. In **Activation**, choose **Scheduled** and set start and end dates. During its window it’s shown before an **Always active** cart.

### Can I show a different cart drawer to each market?

Yes. Choose **Specific markets** in **Activation**. A cart for the shopper’s market comes before an **All markets** cart.

### Can shoppers still reach my cart page?

Yes, if you turn off **Open on cart icon clicks**, or with a Ctrl, Cmd, Shift, Alt or middle click.

**Next:** [Customize Your Shopify Cart Drawer Design](/blog/shopify-cart-drawer-design).
