---
title: "Track Shopify Checkout Links: Views, Orders, UTMs"
description: "Track Shopify checkout links in Direct: what views, orders and conversion count, which UTM parameters pass to checkout, how to restart counts and disable vs delete."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "Analytics", "UTM", "Checkout Links"]
keywords: ["track shopify checkout links", "shopify checkout link utm", "direct link views and orders", "shopify link conversion rate"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-checkout-link-tracking.webp"
    alt: "Poster-style cover: “Which link sold?” beside separate newsletter and Instagram links with their own orders, conversion as orders over views, utm_source added and the old link disabled"
---

To track Shopify checkout links, you need two things: a count of how often each link is opened and how many orders it brings in, and a tag that tells you where that traffic came from. This guide covers both in Direct: what **Views**, **Orders** and **Conversion** count, how UTM parameters work, how to start a fresh count and what to do with a link once a campaign ends.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** This is one of our [Direct guides](/blog/direct-checkout-links-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ran a weekend offer on Ridgeline Roasters’ new espresso blend. She put the same direct link in her newsletter and in an Instagram post.

By Monday the link had plenty of views and a decent number of orders, but she couldn’t tell which channel had done the work. She also wanted to reuse the link for next month’s offer without mixing the two months’ numbers.

## When to use it

- **You want to know which links bring in orders.**
- **You share one link in several places** and want to split the results by channel.
- **A campaign is over** and you’re deciding whether to disable or delete its link.
- **Your numbers don’t match Shopify’s orders:** see the FAQ below.

## Where to find the numbers

**Home** shows **Views** and **Conversion** for every link. Open a link with **View Details** to see **Views**, **Orders** and **Sent to checkout** under **Analytics**.

| Number | What it counts |
| --- | --- |
| **Views** | For a direct link, every time it’s opened. For a landing page, once per browser. |
| **Orders** | Orders placed through the link. A refunded or voided order is taken off. |
| **Conversion** | **Orders** divided by **Views**, as a rounded percentage. |
| **Sent to checkout** | Shown once it’s above zero. For a direct link it matches **Views**, because every open goes to checkout. |

Numbers are counted on every plan, including Free.

## A worked example

This one is from Direct’s docs. A direct link in an email is opened 400 times, and 30 of those shoppers place an order. **Home** shows 400 views and a **Conversion** of 8% (30 ÷ 400 is 7.5%, rounded).

If one of those orders is refunded later, **Orders** drops to 29.

Two things to keep in mind when you read these numbers:

- **Direct links count every open.** If the same shopper opens the link three times, that’s three views. Landing pages count once per browser, so their views and conversion aren’t directly comparable with a direct link’s.
- **Only orders placed through the link count.** An order with the same products that came another way isn’t added.

## Tag where traffic comes from with UTM parameters

Views and orders tell you how a link did overall. To see where its traffic came from, add UTM parameters to the address. On the Pro and Advanced plans, Direct passes them on to Shopify’s checkout.

1. Copy the link from **Home** (three dots, then **Copy link**).
2. Add the parameters to the end of the address. Start with `?` if the address has none, or `&` if it already has a `?`.
3. Use the new address in your ad, post or email.

Direct links already end in `?type=link`, so you’ll usually add `&`. The docs’ example for an Instagram ad:

```
https://your-store.com/a/direct/summer-sale?type=link&utm_source=instagram&utm_medium=paid&utm_campaign=summer
```

### Which UTM parameters pass

| Passed to checkout | Dropped |
| --- | --- |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | Any other parameter |

### Limits to know

- **Free plan:** direct links don’t pass UTM parameters to checkout. You still get views and orders in Direct.
- **QR codes:** the QR codes Direct creates don’t include UTM parameters. If you need print and online split apart, use a separate link for each. Our [QR code guide](/blog/shopify-qr-code-checkout) covers that.
- **Direct’s own numbers:** UTM parameters don’t change **Views** or **Orders** in Direct. The source breakdown happens in your other reporting, not in Direct’s table.

## Start a fresh count: duplicate the link

You can’t reset a link’s numbers. To start a new count, duplicate it:

1. On **Home**, click the three dots on the link’s row.
2. Click **Duplicate Link**.

The copy is named “Copy of” plus the original name, gets a new URL slug and starts with no views or orders.

Before you share it:

- **Set the quantities again.** A duplicate starts with every product at a quantity of 1.
- **Share the new address.** The slug is new, so the old address still points to the old link.
- **On the Free plan,** a duplicate uses one of your 3 links, and deleting one later doesn’t give it back.

## Disable or delete when a campaign ends

| | Disable | Delete |
| --- | --- | --- |
| **Can you undo it?** | Yes, **Enable Link** | No |
| **What shoppers see** | Your chosen page, or checkout if you haven’t chosen one | **Campaign not found** |

To disable, click the three dots on the link’s row, then **Disable Link**. To delete, open **View Details**, click **More actions**, then **Delete Link** and confirm.

The docs suggest disabling a link you might use again rather than deleting it.

### Choose where disabled links go

Until you set this, a disabled link keeps working like an enabled one and still opens checkout. That catches people out after a sale ends.

1. Click **Settings** in Direct.
2. Under **Disabled and archived links**, choose **Your home page** or **The following URL:** and paste an address, such as a collection page.
3. Click **Save**.

The setting applies to every disabled link and landing page, and to their QR codes.

If an old sale code is on a link you’re retiring, also check the discount itself in Shopify. Our [discount code leaks guide](/blog/shopify-discount-code-leaks) covers ending codes cleanly.

## How Dana uses it now

Dana duplicated the espresso link twice and named the copies “Newsletter” and “Instagram”. She reset the quantities to two bags each and added `utm_source` and `utm_campaign` to both addresses. Because each channel now has its own link, **Orders** in Direct shows the split even without opening another report.

She disabled the original link and set **Disabled and archived links** to send shoppers to her coffee collection.

## FAQ

### Why don’t my link’s orders match my orders in Shopify?

Direct counts only orders placed through the link and takes off refunded and voided orders. Orders with the same products that came another way aren’t counted.

### Can I reset the views on a link?

No. Duplicate the link to start a new count, then share the new address. The duplicate starts at quantity 1 for each product, so set those again.

### Why aren’t my UTM tags showing up?

Check your plan first. On Free, direct links don’t pass UTM parameters to checkout. Only `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content` pass. Others are dropped.

### Can I add UTM parameters to a QR code?

Not to the QR codes Direct creates. Use a separate link for print if you want those orders counted on their own.

### Should I disable or delete an old checkout link?

Disable it if you might use it again. Deleting can’t be undone, and the old address shows **Campaign not found**. Set **Disabled and archived links** in **Settings** first, or the link keeps opening checkout.

**Next:** [Shopify Checkout Link Not Working? Fixes](/blog/shopify-checkout-link-not-working).
