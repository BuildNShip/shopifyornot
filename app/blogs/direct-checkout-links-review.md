---
title: "Direct Review: Shopify Checkout Links and QR Codes"
description: "A docs-based Direct review: checkout links, QR codes and landing pages, the Free plan’s 3-link limit, Pro and Advanced pricing, the data it reads and its limits."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "Checkout Links", "QR Codes", "Review"]
keywords: ["direct checkout links review", "shopify checkout link app", "shopify qr code checkout", "shopify direct checkout"]
readingTime: "7 min read"
cover:
    url: "/blog/direct-checkout-links-review.webp"
    alt: "Poster-style cover: “Direct, read closely” beside Direct’s plans: Free with 3 links ever, Pro at $19.90 a month, landing pages on Pro and up, no app embed, and a QR code for every link"
---

This Direct review is for Shopify merchants who want a link or QR code that drops shoppers straight into checkout with the right products already in the cart. It’s built from Direct’s help center rather than hands-on testing, and covers what the app does, what it costs and where it stops.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** Direct is on the [Shopify App Store](https://apps.shopify.com/direct-checkout-qr-links), where its full name is “Direct - Checkout Links & QR”.

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a small-batch coffee roastery in Asheville, North Carolina, selling whole-bean coffee, brewing gear and gift sets.

She has a table at a weekend pop-up market. People taste her coffee, like it, and then walk away saying they’ll “look it up later”. She wanted a sign on the table with a QR code that opens checkout with her three-bag sampler already in the cart, so a phone and a minute are all it takes.

Before installing anything, she read Direct’s pages on plans, data and limits.

## When to use it

- **You’re deciding whether to install Direct:** read this review first.
- **You want a link that opens checkout with products in the cart:** go to [create a Shopify checkout link](/blog/shopify-checkout-link).
- **You want a QR code for print:** go to [QR codes that open checkout](/blog/shopify-qr-code-checkout).
- **Your link shows a page not found:** go to [Shopify checkout link not working](/blog/shopify-checkout-link-not-working).

## What Direct does

Direct makes links that skip your product and cart pages. There are two kinds:

| Link type | What the shopper sees | Plans |
| --- | --- | --- |
| **Direct Checkout** | Shopify’s checkout, with your chosen products and quantities already in the cart | All, including Free |
| **Landing page** | A page on your store’s domain showing the products, with a **Proceed to Checkout** button | Pro and Advanced |

Every link also gets:

- **A QR code** you can download as SVG or PNG. It opens the same link as the address.
- **One discount code,** if you want it, which Shopify applies at checkout so the shopper doesn’t type it.
- **Analytics:** **Views**, **Orders** and **Conversion** for each link, counted on every plan.

## No app embed or theme change

The docs say Direct has no app embed and doesn’t edit your theme. Links open at an address on your own domain that Shopify calls the **App Proxy Url**. For most stores it looks like `https://your-store.com/a/direct`, and each link adds its own slug on the end.

The one setup step is making Direct’s copy of that address match Shopify’s:

1. In your Shopify admin, go to **Settings** > **Apps and sales channels** and open **Direct - Checkout Links & QR**.
2. Note the **App Proxy Url**.
3. In Direct’s setup page (or **Settings** later), pick the same start (`/a/`, `/apps/`, `/community/` or `/tools/`) and type the same ending.
4. Check that **URL will appear as** matches Shopify exactly, then click **Proceed**.

If the two don’t match, your links show a page not found. If you change the App Proxy Url in Shopify later, links and QR codes you already shared stop working until you update Direct and share the new ones.

## What Direct costs

| Plan | Monthly | Yearly | What it includes |
| --- | --- | --- | --- |
| Free | $0 | $0 | Up to 3 direct links in total |
| Pro | $19.90 | $199 | Unlimited direct links, landing pages |
| Advanced | $199 | $1,990 | Everything in Pro, a custom design template, priority support and Slack access |

Prices are in USD and billed through your Shopify bill. Monthly plans renew every 30 days.

**The Free plan’s 3 links are for the life of the store,** not 3 at a time. Deleted links and duplicates count toward the 3. Once you hit the limit, your links keep working, but you can’t create new ones without upgrading.

Pro and Advanced both start with a **14-day free trial**. You’re charged at the end of it, and if you cancel before then you pay nothing.

## What data Direct can access

| Permission | What Direct does with it |
| --- | --- |
| Products and inventory | Lets you pick products for a link and shows stock warnings |
| Discounts | Lists your code discounts so you can add one to a link |
| Orders | Counts the orders placed through your links |
| Files | Lists your Shopify Files and uploads images for landing pages |
| Languages | Reads your store’s languages |
| App proxy | Opens your links and landing pages on your store’s domain |
| Storefront access | Builds the cart and checkout a shopper sees on a landing page |

The docs say Direct doesn’t store your customers’ personal information, can’t change your products, discounts, orders or theme, and never sees card details. Shoppers pay in Shopify’s own checkout.

## Limits to know before you install

- **One discount code per link.** Automatic discounts aren’t listed, since they don’t need a link.
- **QR codes are fixed.** You can’t change their colors or add a logo.
- **No custom CSS.** Landing pages use one of five templates and their options, and you can’t add your own CSS or code.
- **UTM parameters on paid plans only.** On Free, direct links drop them before checkout. QR codes never include them.
- **Slug changes break shared links.** Changing a link’s slug after you share it breaks the old address and its QR code.
- **Counts can’t be reset.** Duplicate a link to start a fresh count, which uses one of your 3 links on Free.

## Cancel vs uninstall

These do very different things.

- **Cancel** (in **Plans and pricing**, click **Switch to Free**): your store moves to Free straight away. Direct links keep working, but landing pages show a **Demo Mode** banner and their checkout button stops working, and UTM parameters stop passing. Shopify credits the unused part of your billing period.
- **Uninstall** (in **Settings** > **Apps**): every link and landing page stops opening. If you install again, you start with no links.

If you might come back, cancel instead of uninstalling.

## Pros and cons from the docs

These come from the documentation, not from running the app.

**Pros**

- Direct links, QR codes and analytics on the Free plan.
- No app embed, no theme edits, and links on your own domain.
- Permissions are read-only for your catalog, discounts and orders.

**Cons**

- Free’s 3 links are lifetime, and deletes and duplicates count.
- Landing pages and UTM pass-through need a paid plan.
- QR codes and landing page styling have little room for branding.

## The guides

1. [Create a Shopify Checkout Link With Products Added](/blog/shopify-checkout-link)
2. [QR Codes That Open Checkout on Shopify](/blog/shopify-qr-code-checkout)
3. [Build a Shopify Checkout Landing Page for an Offer](/blog/shopify-checkout-landing-page)
4. [Track Shopify Checkout Links: Views, Orders, UTMs](/blog/shopify-checkout-link-tracking)
5. [Shopify Checkout Link Not Working? Fixes](/blog/shopify-checkout-link-not-working)

## How Dana uses it now

Dana matched her App Proxy Url on the setup page and stayed on the Free plan. Her first link is a **Direct Checkout** link with the sampler’s three bags, and its SVG QR code is printed on the sign at her market table.

She knows the Free plan gives her 3 links for good, so she’s saving the other two for her coffee-bag reorder code and her holiday gift set. If she wants landing pages later, she’ll start the Pro trial.

## FAQ

### Is Direct free?

There’s a Free plan with up to 3 direct links in total for the life of your store. Pro is $19.90 a month and Advanced is $199 a month, both with a 14-day free trial.

### Does deleting a link give me one back on the Free plan?

No. Deleted links and duplicates both count toward the Free plan’s 3 links.

### Does Direct change my theme?

No. The docs say it has no app embed and doesn’t edit your theme. Links open at your App Proxy Url on your store’s domain.

### Can I add a discount to a checkout link?

Yes, one discount code per link. Shopify applies it at checkout if the cart meets the discount’s rules.

### What happens to my links if I cancel?

Direct links keep working on the Free plan. Landing pages show **Demo Mode** and their checkout button stops working. Uninstalling stops every link.

**Next:** [Create a Shopify Checkout Link With Products Added](/blog/shopify-checkout-link).
