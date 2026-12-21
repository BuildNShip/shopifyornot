---
title: "App Discounts on Draft Orders and Subscriptions"
description: "Do Hype Discounts campaigns apply to Shopify draft orders and subscription renewals? What Purchase type does, the draft order button to click, and shipping traps."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Draft Orders", "Subscriptions", "Discounts"]
keywords: ["shopify draft order discount", "shopify subscription discount", "apply automatic discounts draft order", "Hype Discounts purchase type"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discounts-draft-orders-subscriptions.webp"
    alt: "Poster-style cover: where app discounts apply on draft orders and subscription renewals"
---

A discount that works in your online checkout doesn’t always reach a draft order you build in the admin, or the second month of a subscription. Shopify limits what discount apps can do on those orders. This guide covers what Hype Discounts’ docs say about both, the **Purchase type** setting, and the draft order steps from Shopify’s Help Center.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells whole-bean bags at Ridgeline Roasters, both as one-off orders and as a monthly subscription. She also builds draft orders by hand for a few office customers who pay by invoice.

Her holiday campaign gave 15% off coffee, with free shipping over $50. Two things went wrong. Subscribers got no discount at all at checkout, and an office customer’s draft order showed full price. She wanted to know which part was a setting and which part was Shopify.

## When to use it

- **Subscription items aren’t discounted** in your cart or checkout.
- **You build orders in the admin** and expect a campaign to apply.
- **You’re planning a shipping offer** on products that are also sold by subscription.
- **A discount fails somewhere else,** such as POS or another market: see [POS and international discounts](/blog/shopify-pos-and-international-discounts), which has the full table of where Hype discounts work.

## The short answer

Hype discounts run wherever Shopify supports discount apps, and the docs say that isn’t every kind of order.

| Order | Works? | What the docs say |
| --- | --- | --- |
| Draft orders | Partly | Automatic campaigns don’t apply on their own. An order takes up to 5 codes. Shipping and Buy X get Y codes aren’t supported. |
| A subscription’s first order | Yes | Set **Purchase type** to **Subscription** or **Both**. |
| A subscription’s recurring orders | Partly | The discount isn’t worked out again. |

The rest of this guide is what to do about each row.

## Subscriptions: set Purchase type first

**Purchase type** is on **Common settings** and applies to every discount in the campaign.

| Option | Who gets the discount |
| --- | --- |
| **One-time purchase** (default) | Only items bought outright |
| **Subscription** | Only subscription items |
| **Both** | Either |

Because the default is **One-time purchase**, a new campaign skips subscription items until you change it. The docs list this as the cause when “subscription items aren’t discounted.”

1. Open the campaign and go to **Common settings**.
2. Under **Purchase type**, choose **Subscription** or **Both**.
3. Click **Save**.
4. Place a test order with a subscription item and check the totals before you pay.

### What happens on renewals

The docs say the discount isn’t worked out again on a subscription’s recurring orders. Hype’s campaign rules aren’t re-checked for each renewal.

The case they call out is shipping: a shipping discount on the first order becomes 100% off shipping on every recurring order. So a “free shipping over $50” offer can turn into free shipping for the life of the subscription.

The docs’ advice is direct: to avoid free shipping on every renewal, don’t discount shipping in a campaign that applies to subscriptions. If you want both, one option is a separate campaign set to **One-time purchase** for the shipping offer, while the subscription campaign discounts only the products. Place a test order with a subscription item to check what applies.

To create subscription plans with Shopify’s own app, see [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup).

## Draft orders: what Shopify lets you apply

Draft orders are built in your Shopify admin, so the steps come from Shopify’s [draft order discounts](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/discounts) page.

### Automatic campaigns

Shopify says automatic discounts won’t apply on their own to orders created as drafts. To add them:

1. In the draft order’s **Payment** section, click **Add discount**.
2. Check **Apply all eligible automatic discounts**.
3. Click **Done**.

Hype’s docs give the same step for automatic campaigns.

### Code campaigns

1. In **Payment**, click **Add discount**.
2. Type the code under **Discount codes**.
3. Click **Done**.

Limits from Shopify’s page and Hype’s docs:

- **Up to 5 discount codes** on one draft order.
- **Shipping discount codes aren’t supported.** Shopify suggests a custom shipping rate instead.
- **Buy X get Y codes aren’t supported.**

### When customers pay by invoice

Shopify says that by default, discount codes can’t be applied at checkout for orders sent as draft order invoices or links. You can allow it when you send the invoice or link, but only for that draft order, so you turn it on each time. Shopify warns the order could then be discounted more than you expect if you and the customer both add codes.

### When a draft won’t complete

If a discount on a draft becomes invalid, Shopify says it blocks you and the customer from completing the order. Click **Edit discount** in **Payment**, remove the code with the trash icon or uncheck **Apply all eligible automatic discounts**, click **Done**, then **Save**.

## Other orders that don’t get app discounts

The same docs table lists a few more gaps worth knowing while you’re here:

- **Order edits in the admin:** no. Order edits at checkout: partly, as the discount isn’t worked out again.
- **Orders from the Create Order API:** no.
- **Pre-orders and Try Before You Buy:** no.

If a discount fails and none of these explain it, work through [Shopify discount not working](/blog/shopify-discount-not-working).

## How Dana uses it now

Dana changed **Purchase type** to **Both** on her product campaign, so subscribers get 15% off their first box. She moved the free shipping offer to its own campaign set to **One-time purchase**, so renewals don’t ship free forever. For office customers, her team now clicks **Apply all eligible automatic discounts** on each draft before sending the invoice.

For a subscription code that stops after one payment, see [first-order subscription discounts](/blog/shopify-subscription-first-order-discount).

## FAQ

### Why isn’t my discount applying to subscription products on Shopify?

In Hype Discounts, **Purchase type** defaults to **One-time purchase**. Change it to **Subscription** or **Both** in **Common settings**.

### Do discounts apply to subscription renewals?

Partly. Hype’s docs say the discount isn’t worked out again on recurring orders, and a shipping discount on the first order becomes 100% off shipping on every renewal.

### Why don’t automatic discounts apply to my draft order?

Shopify doesn’t apply automatic discounts to drafts on their own. Click **Add discount**, check **Apply all eligible automatic discounts**, then click **Done**.

### How many discount codes can a Shopify draft order have?

Up to 5. Shipping and Buy X get Y discount codes aren’t supported on draft orders.

### Can customers add a discount code to a draft order invoice?

Not by default. You can allow it when you send the invoice or checkout link, and the setting applies only to that draft order.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
