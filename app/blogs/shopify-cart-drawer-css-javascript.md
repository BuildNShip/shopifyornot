---
title: "Style a Shopify Cart Drawer With CSS and JavaScript"
description: "Style a Shopify cart drawer with CSS variables and parts, open it with JavaScript, add custom HTML and fix theme selectors, all from Hype Cart Drawer’s own docs."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "CSS", "Tutorial"]
keywords: ["shopify cart drawer css", "open cart drawer javascript shopify", "shopify custom cart html", "Hype Cart Drawer CSS"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-drawer-css-javascript.webp"
    alt: "Poster-style cover: “Style it in code” beside a card listing Custom CSS, --hype-cd-primary, ::part(checkout) and hype:cart:open"
---

Shopify cart drawer CSS is how you change the details a design panel doesn’t cover, like a taller checkout button or uncropped product images. In Hype Cart Drawer you don’t write ordinary selectors against the drawer; you set its CSS variables and style its named parts. This guide covers that, plus opening the drawer from JavaScript, Custom HTML and theme selectors.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield likes her Ridgeline Roasters drawer, but two things bug her. Her coffee bag photos get cropped, and her header has a “Bag” text link that the drawer doesn’t notice.

She asked Theo, a freelance developer she works with, to take an afternoon on it. His rule: use what the docs offer first, and only reach for code where the design settings stop.

## When to use it

- **The Design panel can’t make the change:** first check [customize your Shopify cart drawer design](/blog/shopify-cart-drawer-design), which covers templates, colors and fonts without code.
- **You want your own button to open the drawer,** or a script or embed inside it.
- **Your theme’s cart still appears:** see the theme section below, then [cart drawer not showing](/blog/shopify-cart-drawer-not-showing).

## How to add custom CSS to the cart drawer

1. Open **Advanced** in the cart editor.
2. Add your code to **Custom CSS**. Set variables on `hype-cart-drawer`, and style parts with `hype-cart-drawer::part(name)`.
3. Click **Save**.
4. Check the result on your store. The editor preview doesn’t show Custom CSS.

Regular CSS selectors can’t reach inside the drawer, so the variables and parts below are the way in.

## CSS variables you’re likely to use

The docs list dozens of variables in groups: colors, buttons, sizes and spacing, text and background texture. Defaults are for the Bold template; the Noir and Atelier templates and the Design panel change some of them, and a variable you set overrides all three except where the docs say otherwise. Here’s a selection.

| Variable | Changes | Default |
| --- | --- | --- |
| `--hype-cd-bg` | Drawer background | #ffffff |
| `--hype-cd-text` | Main text | #161616 |
| `--hype-cd-cta-bg`, `--hype-cd-cta-color` | Background and text of the checkout button, launcher and Add buttons | The accent color, #ffffff |
| `--hype-cd-cta-radius` | Checkout button corners | 12px |
| `--hype-cd-cta-height` | Checkout button height | 54px, 50px on phones |
| `--hype-cd-width` | Drawer width on desktop. Drawer width overrides CSS, so set it there | 420px |
| `--hype-cd-thumb-fit` | How product images fit: cover crops, contain shows the whole image | cover |
| `--hype-font` | Body font. Applies only while Font is Theme font | Your store’s font |

## CSS parts: styling one element

A part styles one element directly. A selection from the docs:

| Part | What it is |
| --- | --- |
| `launcher`, `overlay` | The floating cart button and the dimmed page behind the drawer |
| `drawer`, `header`, `title`, `count`, `close` | The drawer, its header, the title, the item count and the close button |
| `item`, `item-thumb`, `item-title`, `item-variant`, `item-price`, `item-remove` | Products in cart: one product, its image, name, variant, price and remove button |
| `field`, `apply`, `chip` | Discount code: the field, Apply and one applied code |
| `checkout` | Checkout button |
| `marks`, `mark` | Payment logos: the row and one logo |
| `custom-text`, `custom-html` | Custom text and Custom HTML |

The empty cart message, **Continue shopping**, the total inside the checkout button and trust badge icons have no part. Style them with variables.

## The docs’ example

This is the example from the docs. It makes the checkout button taller and rounder, and shows whole product images:

```css
hype-cart-drawer {
  --hype-cd-cta-height: 60px;
  --hype-cd-thumb-fit: contain;
}
hype-cart-drawer::part(checkout) {
  border-radius: 999px;
}
```

Its `--hype-cd-thumb-fit: contain` line was exactly Dana’s cropping problem.

## How to open the cart drawer with JavaScript

Send the `hype:cart:open` event from your store’s JavaScript to open the drawer, for example from your own button. Add this to your theme’s JavaScript, or to **Custom JavaScript** in the cart editor’s **Advanced** panel, and replace `#my-cart-button` with your button’s selector:

```js
document.addEventListener('click', function (event) {
  if (event.target.closest('#my-cart-button')) {
    document.dispatchEvent(new CustomEvent('hype:cart:open'))
  }
})
```

What the docs say about it:

- **It only works on pages where a cart is live.**
- **Send it after the drawer is ready,** such as on a click. An event sent earlier is ignored, including one sent as soon as Custom JavaScript runs.
- **It opens the drawer and changes nothing in the cart.** If the drawer is already open, it stays open.
- **It works with Open automatically when items are added and Open on cart icon clicks turned off.**

Custom JavaScript runs once per page load, on pages where the drawer appears.

## Custom HTML inside the drawer

To add markup, click **+** on **Top bar**, **Content** or **Footer** in the module list, choose **Custom HTML**, fill in **HTML** and click **Save**. It renders HTML including `<style>` and `<script>`.

- **A block can hold 16,000 characters,** and a whole live cart up to 100KB.
- **The editor preview removes scripts, iframes and on event handlers,** so test on your store.
- **Scripts run once per page load,** not each time the cart changes.
- **Embeds that search the page for their own element,** for example with `document.getElementById`, can’t find it inside the drawer.
- **Code you paste runs on your store.** Paste only code you trust.

## Theme compatibility: when the drawer misses your cart icon

Hype Cart Drawer recognizes the cart icons and drawers of common themes, including Dawn and Horizon. If yours isn’t detected, add a selector in **Advanced**:

1. Right-click your cart icon on your store, or your theme’s drawer while it’s open, and choose **Inspect**.
2. Find an id or class on the element or its container, and write it as a selector, such as `#site-cart`.
3. Open **Advanced** in the cart editor and add it to the right field, one per line.
4. Click **Save**.

| Field | Use it when | What to list |
| --- | --- | --- |
| **Extra cart trigger selectors** | Your cart icon goes to the cart page or opens your theme’s cart | The cart icon or its link |
| **Extra native drawer selectors** | Your theme’s drawer or cart popup still appears | The drawer’s container. Never list the cart icon or item count, or your header’s cart badge disappears |

These need the matching **Behavior** switches on: **Open on cart icon clicks** for trigger selectors, **Hide the theme’s own cart drawer** for native drawer selectors. Use an id or a readable class name, since auto-generated class names can change when your theme updates.

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles.**
- **The editor preview shows neither Custom CSS nor Custom HTML scripts.** Check on your store.
- **Each cart has its own selectors,** and duplicating a cart copies them.

## How Dana uses it now

Theo added the docs’ example to **Custom CSS**, so Dana’s coffee bags now show whole. He added her “Bag” link’s id under **Extra cart trigger selectors**, and it opens the drawer on her store.

## FAQ

### How do I change the Shopify cart drawer’s CSS?

In Hype Cart Drawer, open **Advanced** and add code to **Custom CSS**, setting variables on `hype-cart-drawer` or styling `::part()` names. Regular selectors can’t reach inside the drawer.

### How do I open the cart drawer with JavaScript on Shopify?

Dispatch the `hype:cart:open` event, for example on a button click. It only works where a cart is live and after the drawer is ready.

### Why doesn’t my custom CSS show in the cart editor?

The editor preview doesn’t show Custom CSS. Check the result on your store.

### Why doesn’t my script in Custom HTML find its element?

Embeds that search the page with `document.getElementById` can’t find their element inside the drawer.

### What if my theme’s cart icon doesn’t open the drawer?

Add the icon’s selector under **Extra cart trigger selectors** in **Advanced**, with **Open on cart icon clicks** on.

**Next:** [Shopify Cart Drawer Not Showing? How to Fix It](/blog/shopify-cart-drawer-not-showing).
