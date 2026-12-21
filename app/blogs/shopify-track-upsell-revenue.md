---
title: "Track Shopify Upsell Revenue Without a Reports Page"
description: "Hype Upsell has no reports page. Track upsell results with Shopify Sidekick and custom discount titles on your orders, and know which numbers each surface gives."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Shopify Sidekick", "Analytics"]
keywords: ["track shopify upsell revenue", "shopify upsell analytics", "shopify sidekick upsell", "Hype Upsell reports"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-track-upsell-revenue.webp"
    alt: "Poster-style cover: counting upsell views, clicks and revenue by surface"
---

Most upsell apps have a dashboard. Hype Upsell doesn’t: there’s no reports page, and **Home** shows each upsell’s status and surfaces but no sales numbers. You get your numbers from two places instead: Shopify Sidekick, and labels on your Shopify orders. This guide shows how to set both up so you can tell your upsells apart.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 11, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs two upsells at Ridgeline Roasters: a mug on the post-purchase page and a bag of beans on the thank-you page. Both use 15% off. When she opened her orders, every accepted upsell said **15% off**, and she couldn’t tell which offer it came from.

## When to use it

- **You want to know whether an upsell is worth keeping.**
- **You run more than one upsell** and need to tell their orders apart.
- **You’re still setting up offers:** start with our guide to [targeting, discounts and offer text](/blog/shopify-upsell-targeting-discounts).

## What each surface can tell you

Sidekick, Shopify’s AI assistant in your admin, can answer questions about your upsells once Hype Upsell is installed. What it can count depends on the surface ([docs](https://upsell-docs.usehype.com/docs/see-how-your-upsells-are-doing-b09316e6-ad57-4044-9e7f-fcddeee48e9b)):

| Number | **Post-purchase page** | **Thank-you page** | **Checkout** |
| --- | --- | --- | --- |
| Times shown | Yes | Yes | Yes |
| Accept and decline clicks | Yes | Yes | Yes |
| Accepted orders, accept rate and revenue | No | No | Yes |

Revenue counts only the upsold item, not the whole order.

So on the two surfaces most stores use (post-purchase and thank-you, which work on Basic or higher), Sidekick gives you views and clicks but not revenue. Revenue for those comes from your orders.

## Step 1: Give each upsell its own discount title

An accepted upsell is an extra line on the order, labeled with its discount. Without a custom title, that label reads like **15% off**, **10 off** or **Special price**, so two upsells with the same discount look identical.

1. Open the upsell.
2. Tick **Use custom discount title** under **Offer**.
3. Enter a **Discount title**, such as `Phone case offer`.
4. Click **Save**.

The title changes the label on the order only. Shoppers still see the usual badge on the offer, such as “15% off”.

A naming pattern makes later counting easier. We’d suggest including the surface and the product, for example `PP mug offer` and `TY beans offer`. If you change an offer a lot, add a short version marker, such as `PP mug offer v2`, so old and new orders don’t blur together.

## Step 2: Find the upsells on your orders

Open an order in Shopify and look for your title on its items. That line is the upsold product, at the price the customer paid.

One catch: an upsell with **No discount** has no label on the order. If you need to track it, you’ll have to recognise the product itself. That’s easy when the upsold product is one customers rarely buy otherwise, and hard when it’s a bestseller.

## Step 3: Ask Sidekick

You can ask Sidekick in your own words ([docs](https://upsell-docs.usehype.com/docs/use-hype-with-shopify-sidekick-33b562f5-1c1b-4592-836b-b8d5dfd4a0b6)). It covers:

- Which upsells are active or in draft, where they show, what they offer and which orders get them.
- Times shown for one upsell or all of them, over the last 7 days, this month or all time.
- Accepted orders, accept rate and revenue for **Checkout** upsells.
- Why an upsell isn’t showing, and which surfaces are set up.

Questions that work well:

- “How often was the mug upsell shown this month?”
- “How many accept clicks did my thank-you upsell get in the last 7 days?”
- “Do I upsell anything to people who buy the dripper?”

If Sidekick doesn’t use Hype Upsell to answer, name the app in your question. Sidekick can’t create or change an upsell; it gives you a link to open it in Hype Upsell. We cover Sidekick with another Hype app in [creating discounts with Sidekick](/blog/shopify-sidekick-discounts).

## Reading the numbers

A few things to keep in mind when you put the two sources together:

- **Clicks aren’t sales on the thank-you page.** Accepting adds the item, then opens Shopify’s page to pay the difference. If the customer leaves, the item stays unpaid. An accept click there doesn’t always mean money.
- **Accept clicks against times shown** give you a rough interest rate for post-purchase and thank-you offers, even without revenue from Sidekick.
- **The post-purchase page is skipped for some orders,** such as wallet payments. So don’t expect times shown to match your order count.
- **Checkout upsells get the fullest numbers,** but checkout needs Shopify Plus.

## Good to know

- **Hype Upsell is its own app, separate from Hype Cart Drawer.** Its offers don’t show in the drawer.
- **These numbers don’t change what the app costs.** Hype Upsell is [free, with no order limit](https://upsell-docs.usehype.com/docs/is-hype-upsell-free-c6ebe53e-55aa-47ba-aad9-0ce425504681), however many upsells are accepted.
- **Home shows status, not sales.** Use it to check which upsells are live and which surfaces are set up.

## How Dana uses it now

Dana set `PP mug offer` and `TY beans offer` as discount titles. Each week she asks Sidekick how often each upsell was shown and accepted, then goes through her recent orders for the two titles to total the revenue. It’s manual, but it tells her the mug earns its place and the beans offer needs new wording.

## FAQ

### Does Hype Upsell have analytics?

There’s no reports page. Ask Shopify Sidekick for times shown and clicks, or look for accepted upsells as labeled lines on your Shopify orders.

### How do I see revenue from a post-purchase upsell?

Sidekick counts revenue only for checkout upsells. For post-purchase and thank-you offers, give each upsell a **Discount title** and find those lines on your orders.

### How do I tell two upsells apart on my Shopify orders?

Tick **Use custom discount title** under **Offer** and give each upsell its own **Discount title**. That title replaces the default label on the order.

### Why doesn’t my upsell show on the order at all?

An upsell with **No discount** has no label on the order. The product is still there as a line item.

**Next:** [Shopify Upsells in Multiple Currencies](/blog/shopify-upsell-multi-currency).
