---
title: "Wiz AI Bar Not Showing or Won’t Send? Fixes"
description: "Wiz AI bar not showing in the Shopify theme editor, or won’t send? Fix the app embed, the live-theme message, token errors, low credits and stalled requests."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Wiz AI", "Theme Editor", "App Embeds", "Troubleshooting"]
keywords: ["wiz ai not showing", "wiz ai bar not showing theme editor", "wiz ai not enough balance", "shopify app embed not showing"]
readingTime: "6 min read"
cover:
    url: "/blog/wiz-ai-not-showing.webp"
    alt: "Poster-style cover: “No Wiz AI bar?” beside checks: open the copy from Wiz AI rather than Customize, Run Wiz AI then Save, the app embed, a theme copy and over 50 credits"
---

When the Wiz AI bar doesn’t show in the theme editor, or a request won’t send, the cause is usually one of a few things: the app embed, the theme you opened, a lost connection or your credit balance. Here are the fixes from Wiz AI’s troubleshooting docs, one problem at a time.

We’re a Shopify agency, and we don’t build Wiz AI. This guide is an independent walkthrough based on [Wiz AI’s public documentation](https://wiz.rldocs.com/).

**Steps checked against the Wiz AI docs on December 11, 2026.** This is one of our [Wiz AI guides](/blog/wiz-ai-theme-editor-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield duplicated the Ridgeline Roasters theme to try a holiday look. She opened the new copy from **Online Store → Themes** with **Customize**, ready to ask Wiz AI for a festive banner.

The bottom of the theme editor was empty. No bar, no chat. Her older copy still had it.

## When to use it

- **The bar doesn’t show** in the theme editor.
- **The bar shows a message** instead of a chat box.
- **A request fails** with “Couldn’t send that” or a balance error.
- **A request stops partway.**
- **First-time setup:** start with our [Wiz AI review](/blog/wiz-ai-theme-editor-review) or [edit your Shopify theme with AI](/blog/shopify-edit-theme-with-ai).

## Quick lookup

| What you see | Likely cause | Jump to |
| --- | --- | --- |
| No bar at all | App embed is off in this theme | The bar doesn’t show |
| “Wiz doesn’t edit live themes” | You opened your live theme | Live theme message |
| “Couldn’t send that” with a token error | The bar lost its connection | Authentication error |
| “You do not have enough balance to run an AI request” | 50 credits or fewer | Not enough balance |
| **Running low on credits.** | Under 200 credits | Credits running low |
| A message asking you to check the section | A long request hit its limit | Stopped partway |

## The Wiz AI bar doesn’t show

The **Wiz AI - AI Editor** app embed is off in this theme, or you’re not in the theme editor. The bar only shows inside the theme editor, never on your store.

The embed is set per theme. A new copy, or one you opened with **Customize**, may not have it on yet. Shopify’s [app embeds page](https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps) also notes that apps aren’t active by default in a new theme.

**Fix it from Wiz AI:**

1. Open Wiz AI in your Shopify admin.
2. Pick your theme copy in the theme list and click **Run Wiz AI**.
3. Click **Save** in the theme editor.

**Or in the theme editor:**

1. Click **Customize** on the theme copy.
2. Open **App embeds**.
3. Turn on **Wiz AI - AI Editor** and click **Save**.

Also open Wiz AI in your Shopify admin at least once before you use the bar. The docs say the bar needs it to connect to your store. See [enable the app embed](https://wiz.rldocs.com/docs/ce8a3406-eb88-480d-ad3f-2faddb8daf9d).

## The bar says “Wiz doesn’t edit live themes”

You opened your live theme in the theme editor. Wiz AI only works on copies, so on the live theme the bar shows a message instead of a chat box.

1. Go to **Online Store → Themes** and [duplicate your live theme](https://help.shopify.com/en/manual/online-store/themes/managing-themes/duplicating-themes).
2. Open the copy from Wiz AI with **Run Wiz AI**.

If you can’t duplicate, your theme library may be full. Shopify says you need to delete a theme first, and deleting is permanent. See [keep your theme library under the limit](/blog/shopify-delete-old-themes).

## “Couldn’t send that” with an authentication or token error

The bar lost its connection to your store. The docs say this happens after you reinstall Wiz AI.

1. Open Wiz AI in your Shopify admin.
2. Reload the theme editor.
3. Send your request again.

## “You do not have enough balance to run an AI request”

Your balance is 50 credits or fewer, and a request needs more than that.

1. Click the credits count at the top of the chat, or open Wiz AI in your Shopify admin.
2. Click **Recharge Credits** and buy more (steps below).

## Credits running low

Wiz AI warns you before you run out:

| Balance | What you see |
| --- | --- |
| Under 200 credits | **Running low on credits.** in the Wiz AI bar |
| Under 50 credits | **Low Credit Balance** on the home page |
| 50 or fewer | Requests stop until you buy more |

Each request uses credits based on how much work the change takes, so there’s no fixed number per request. To see what past requests used, check **Usage History** on the **AI Credits** card on the home page. Undoing a change uses none. See [how pricing and credits work](https://wiz.rldocs.com/docs/e7debf95-98d3-46da-83cf-d8f9f189dafa).

## Buy credits

1. Open Wiz AI in your Shopify admin. From the theme editor, click the credits count at the top of the chat.
2. Click **Recharge Credits** on the **AI Credits** card.
3. Pick **1,000 credits** ($20), **2,500 credits** ($50) or **Custom amount**.
4. For a custom amount, enter at least 500 credits. It costs $0.02 per credit, rounded up to the next dollar, and the price shows next to the field.
5. Click **Recharge**, then **Approve** on Shopify’s screen.

You return to the home page and the credits are added. Each purchase is a one-time charge on your Shopify bill.

A purchase shows as **Pending** in **Recharge History** until you approve it on Shopify’s screen. If your balance didn’t go up, check for a pending purchase. Credits apply to your whole store, in every theme copy, and don’t expire. See [buy credits](https://wiz.rldocs.com/docs/ef232e9e-ffe7-42bc-9e1d-0b6dc53705c4).

## Wiz AI stopped partway

A long request can reach the limit of what Wiz AI does in one go. It then asks you to check the section. Reply in the same chat with what still needs adjusting. Smaller requests, one change at a time, help avoid this.

## Still stuck

Open the chat in the Wiz AI app in your Shopify admin. The [get help page](https://wiz.rldocs.com/docs/01dc8e29-7561-4156-b3d5-83c168ab283f) suggests including your store’s URL, the theme copy’s name, the section and request you sent, what you expected and what you saw, plus a screenshot or recording.

## How Dana uses it now

Dana opened Wiz AI in her Shopify admin, picked the holiday copy and clicked **Run Wiz AI**, then **Save**. The bar appeared. Now she opens every new copy from Wiz AI rather than **Customize**, so the embed is switched on from the start.

## FAQ

### Why is Wiz AI not showing in my theme editor?

The **Wiz AI - AI Editor** app embed is off in that theme. Open the copy from Wiz AI with **Run Wiz AI** and click **Save**, or turn it on under **App embeds**.

### Why does Wiz AI say it doesn’t edit live themes?

You opened your live theme. Duplicate it, and open the copy from Wiz AI.

### Why won’t Wiz AI send my request?

Your balance may be 50 credits or fewer, or the bar lost its connection after a reinstall. Buy credits, or open Wiz AI in your admin and reload the theme editor.

### I bought credits, so why didn’t my balance go up?

The purchase stays **Pending** until you click **Approve** on Shopify’s screen. Check **Recharge History** on the **AI Credits** card.

### Do Wiz AI credits expire?

No. Credits stay on your balance until you use them.

**More Wiz AI guides:** [Wiz AI review: edit Shopify theme sections by chat](/blog/wiz-ai-theme-editor-review).
