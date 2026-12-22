---
title: "Chat Button Covering Add to Cart on Mobile? Fix It"
description: "Chat button covering add to cart on your Shopify store’s mobile view? Find what overlaps, then fix it with Inbox position settings, the cookie banner or CSS."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Live Chat Guides"
tags: ["Shopify Inbox", "Live Chat", "Mobile", "Theme Editor", "Troubleshooting"]
keywords: ["chat button covering add to cart", "shopify chat button position mobile", "shopify inbox button overlapping", "move chat icon shopify mobile"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-chat-button-covering-add-to-cart.webp"
    alt: "Poster reading “Chat button in the way?” beside a checklist: chat button – move it up; sticky bar – full width; cookie banner – move it; CSS – phones only"
---

A chat button covering add to cart on mobile is almost always two floating elements fighting for the same corner of a small screen: the chat launcher and something fixed to the bottom of the page. Find which second element it is, then move one of them, starting with the chat button’s own position setting.

This guide covers Shopify Inbox’s settings first, then the other usual suspects, then a small CSS fix if settings aren’t enough.

**Steps checked against Shopify’s Help Center on December 22, 2026.**

*Marisol is a fictional composite, not a real client: we made her up to show a problem many Shopify stores run into.*

Marisol sells swimwear from Austin, and most of her visitors shop on their phones. After she added a sticky add-to-cart bar for the summer drop, the round chat button sat right on top of the **Add to cart** button on product pages. Shoppers tapping to buy opened a chat instead.

## Find out what’s overlapping

Open a product page on your phone, not just a narrow desktop window, and scroll. Note what stays fixed at the bottom of the screen.

| What sits at the bottom | Where it comes from | Where to change it |
| --- | --- | --- |
| Round chat button or message bar | Shopify Inbox **Online store chat** app embed | Theme editor, **App embeds** |
| Chat or WhatsApp button from another app | That app’s embed or script | The app’s own settings |
| Sticky add-to-cart bar | Your theme, or an app | Theme settings or the app |
| Cookie banner | Shopify’s **Customer privacy** settings, or a cookie app | **Settings > Customer privacy > Cookie banner**, or the app |
| Promo popup, newsletter tab, back-to-top arrow | Theme or an app | Theme settings or the app |

If two chat-style buttons show, you have two chat tools. Turn one off before you move anything.

In the theme editor, use the mobile preview button in the top bar to check layouts quickly. Then confirm on a real phone, because browser bars change what’s visible.

## Fix 1: Move the Shopify Inbox chat button

Shopify Inbox puts its chat on your store through an app embed. Its [chat settings](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/settings) include the button’s position:

1. In your Shopify admin, go to **Online Store**.
2. Click **Edit theme** next to your theme.
3. Select **App embeds**, then expand **Online store chat**.
4. Under **Widget**, check **Style**. With **Button**, change **Horizontal Position** and **Vertical Position**.
5. Click **Save** and test on your phone.

Two things to know:

- **The message bar sits at the bottom centre.** If **Style** is set to **Message bar**, Shopify says the bar and panel are centred at the bottom of the screen, and the position settings are hidden. That’s exactly where full-width sticky bars go. Switch to **Button** if they collide.
- **There’s no mobile-only setting.** Shopify’s settings page doesn’t list a way to hide the chat on mobile or on certain pages. A position you pick applies on every screen size. To hide it only on phones, you need CSS (Fix 4).

If you don’t use chat much, the simplest fix is turning **Online store chat** off in the same app embed and saving. The chat widget doesn’t show while that embed is off. For everything else Inbox can do, see our [Shopify Inbox setup guide](/blog/shopify-inbox-setup).

## Fix 2: Move or shrink the other floating element

**Sticky add-to-cart bar.** Look in your theme’s product page settings or the app that adds it. See whether it lets you change the bar’s position or hide it on mobile. Moving the bar is often better than moving the chat, because the bar is what earns the sale.

**Cookie banner.** If you use Shopify’s own banner, go to **Settings > Customer privacy > Cookie banner**. Shopify’s [privacy settings page](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings) has a **Position** section where you choose the banner position, with a **View** link to preview it. If a cookie app runs your banner, change it there; our [cookie banner design guide](/blog/shopify-cookie-banner-design) covers CookieYes’s position options.

**Popups and tabs.** Newsletter tabs and spin-to-win buttons often sit in a bottom corner. Move them to the opposite corner from the chat, or show them only after a delay.

A quick rule that solves most cases:

| Element | Put it |
| --- | --- |
| Sticky add-to-cart bar | Full width at the bottom |
| Chat button | Above the bar, or on the opposite side from anything else floating |
| Cookie banner | Wherever your banner settings allow, away from the buy button |
| Popups and tabs | The corner nothing else uses |

## Fix 3: Check the overlap on every page type

An overlap you fixed on product pages can come back elsewhere. Check:

1. A product page with a long title and several variants.
2. A collection page, scrolled to the bottom (filters and “load more” buttons).
3. The cart page or cart drawer, where the checkout button lives.
4. A page with the cookie banner still showing, in a private window.

Marisol found the chat also covered the checkout button in her cart drawer. Moving the chat up fixed both.

## Fix 4: Lift the chat button on phones with CSS

If settings can’t separate them, a few lines of CSS can raise the chat button only on small screens. Shopify’s [Custom CSS setting](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/add-css) is in **Online Store > Edit theme > Theme settings > Custom CSS**. Shopify limits theme-wide rules to 1,500 characters and blocks `@import`.

You need the selector of the chat launcher on your store. Theme and app markup varies and can change, so find it yourself:

1. Open your store in Chrome on a computer and switch the developer tools to a phone-size view.
2. Right-click the chat button and choose **Inspect**.
3. Find the outermost element that wraps the button and note its `id` or class.

Then paste this, replacing the placeholder:

```css
/* Lift the chat launcher on phones only.
   Replace #chat-launcher-wrapper with the id or class you found. */
@media (max-width: 749px) {
  #chat-launcher-wrapper {
    /* Raise it above an add-to-cart bar about 70px tall */
    bottom: 90px !important;
  }
}
```

Adjust `90px` to your sticky bar’s height plus a gap, and `749px` to where your theme switches to its mobile layout. To hide the chat on phones instead, replace the `bottom` line with `display: none !important;`.

We haven’t tested this against your theme. Try it on one phone first, then on a second phone of a different size, before you leave it live. If the button doesn’t move, the launcher may sit inside a frame your CSS can’t reach; use the position settings, or ask the chat app’s support for a mobile offset.

Keep a note of what you added. Theme updates can change markup, and Shopify says custom CSS overrides theme settings, so it can hide later changes you make in the editor.

## A two-minute check after any app install

New apps often add a floating element. After installing one, open a product page on your phone, scroll to the buy button and tap it. If you open anything other than the cart, something is in the way.

## FAQ

### Can I hide the Shopify Inbox chat only on mobile?

Shopify’s settings don’t include a mobile-only switch. You can turn chat off everywhere in the app embed, or use custom CSS with a mobile media query, tested on your own store first.

### Why does the chat button cover my checkout button in the cart drawer?

The launcher floats above every page, including open drawers. Raise it with **Vertical Position** or CSS, or move it to the other side.

### Will moving the chat button affect conversations?

Position is a display setting in the app embed, so it changes where the launcher sits, not your chat settings in Inbox.

**Related:** [Shopify Inbox Setup: Chat Button, Hours and Replies](/blog/shopify-inbox-setup) · [Shopify Inbox Review: Free Live Chat With an AI Agent](/blog/shopify-inbox-app) · [Customize Your Shopify Cookie Banner and Languages](/blog/shopify-cookie-banner-design)
