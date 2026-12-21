---
title: "Refund or Cancel an Accepted Shopify Upsell"
description: "How to refund, cancel or restock an accepted Hype Upsell offer on a Shopify order, handle unpaid thank-you items, and what a refund means for your Hype bill."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Refunds", "Orders"]
keywords: ["refund shopify upsell", "cancel post purchase upsell shopify", "shopify refund one item", "Hype Upsell refund"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-refund-cancel-upsell.webp"
    alt: "Poster-style cover: refunding an accepted upsell on the Shopify order"
---

A customer accepts your upsell, then changes their mind. Or the upsold item is out of stock, or arrives broken. Either way you need to undo part of an order, not all of it. With Hype Upsell, that work happens in Shopify, not in the app.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 11, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters and offers a discounted mug on her post-purchase page. A customer accepted it, then emailed: they already own the mug and only want their coffee. Dana went looking for a refund button in Hype Upsell and didn’t find one.

## When to use it

- **A customer wants to return or cancel only the upsold item.**
- **A thank-you upsell left an unpaid item on the order.**
- **You’re setting up offers and want to know the clean-up first:** see our guides to the [post-purchase page](/blog/shopify-post-purchase-upsell) and the [thank-you page](/blog/shopify-thank-you-page-upsell).

## Where an accepted upsell lives

The [Upsell FAQ](https://upsell-docs.usehype.com/docs/upsell-faq-4853698f-3df3-4aa7-867b-07f1f425c7e9) is short on this: an accepted upsell is a regular line on the Shopify order. Refund, cancel or restock it from the order in your Shopify admin, as you would any other item. Hype doesn’t handle refunds.

How the line got there depends on the surface:

| Surface | When the customer accepts | Payment |
| --- | --- | --- |
| **Post-purchase page** | One click adds the product to the order and charges the card they used | Same order, no second checkout |
| **Thank-you page** | The product is added to the order, then Shopify’s page opens to pay the difference | A second, separate payment |
| **Checkout** | The product joins the cart with its discount | One payment at the end of checkout |

In every case it ends up on the same order as the rest of the purchase. The line is labeled with its discount, such as **15% off**, or with your **Discount title** if you set one. That label is how you spot it. An upsell with **No discount** has no label, so you’ll need to recognise the product.

## Refund only the upsold item

If the customer keeps the rest of the order, refund just the upsell line. These are Shopify’s steps from [Refunding orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders):

1. In your Shopify admin, go to **Orders** and open the order.
2. Click **Refund**.
3. Enter the quantity to refund for the upsold item. Leave the other items at `0`, so they aren’t refunded.
4. Keep **Restock items** selected if the item goes back on the shelf. It only appears for items with inventory tracking.
5. Enter a **Reason for refund** if you like. Only you and your staff see it.
6. In **Summary**, choose a **Refund method** and check the **Refund amount**.
7. Keep or clear **Send a notification to the customer**.
8. Click **Refund**.

A few Shopify points worth knowing before you click:

- **A refund can’t be cancelled or reversed.** If you refund by mistake, Shopify suggests creating a new draft order to collect payment again.
- **Refunding an unfulfilled item removes it from the order,** so it can’t be fulfilled. That’s what you want for an upsell the customer no longer wants.
- **Card fees aren’t returned** on Shopify Payments refunds.
- **To record a return reason, create the return first.** You can’t create a return after refunding.

## Cancel the whole order

If the customer wants nothing at all, cancel the order instead. From [Canceling orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders):

1. Open the order and click **More actions**, then **Cancel order**.
2. Under **Refund payment**, choose **Original payment method**, **Store credit** or **Later**.
3. Pick a **Reason for cancellation**.
4. Leave **Restock inventory** and **Send a notification to the customer** selected, or clear them.
5. Click **Cancel order**.

Cancelling covers the whole order, upsell included. Partially fulfilled orders can’t be cancelled directly: cancel the fulfillment first, or use refunds and returns. To cancel only the upsell, refund that line as above.

## The unpaid thank-you item

This one catches stores out. A thank-you offer adds the item to the order first, then opens Shopify’s page to pay the difference. If the customer closes that page, the item stays on the order unpaid. The docs’ advice is simple: check the order’s payment status before you fulfill it.

What you do next is up to you. Shopify’s order editing lets you remove unfulfilled items, and if the customer still owes a balance you can send an invoice to collect it. Shopify’s [editing considerations](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations) list the limits: orders in pending payment may not allow item edits, removed items are no longer fulfillable, and fulfillment apps may not reflect the change. We’d suggest asking the customer first, since they may have simply closed the tab.

Post-purchase and checkout upsells are paid in one step, so they don’t have this problem.

## Turning the upsell off doesn’t touch past orders

Disabling or deleting an upsell stops new offers. It doesn’t change orders already placed, so any refund still happens on the order.

## What refunds mean for your Hype bill

For Hype Upsell, nothing. The app is [free, with no limit on orders](https://upsell-docs.usehype.com/docs/is-hype-upsell-free-c6ebe53e-55aa-47ba-aad9-0ce425504681), so refunding or cancelling an order doesn’t change what you pay for it.

Hype Discounts is different, if you use it too. It bills every 30 days on [the paid orders your store takes in that cycle](https://discount-docs.usehype.com/docs/how-pricing-works-90dd54cb-4e94-4248-b399-3fe3bdd478df):

| Counted | Not counted |
| --- | --- |
| Paid and partially refunded orders | Pending, authorized, voided and fully refunded orders |
| Orders that didn’t use a campaign | Canceled orders and test orders |

So refunding just the upsell leaves the order counted there, as a partially refunded order. And a cycle’s tier only goes up: cancelling orders doesn’t lower it, and its charge isn’t refunded. Our [Hype Discounts review](/blog/hype-discounts-review) covers the tiers.

## How Dana uses it now

Dana opened the order in Shopify, clicked **Refund**, entered `1` for the mug and `0` for the coffee, kept **Restock items** on and refunded to the original card. She now gives each upsell its own **Discount title**, so the line is easy to find next time.

To take cancellation requests from customers, see [letting customers cancel an order](/blog/shopify-customer-cancel-order).

## FAQ

### How do I refund a post-purchase upsell on Shopify?

Open the order in your Shopify admin, click **Refund**, enter a quantity only for the upsold item and click **Refund**. Hype Upsell doesn’t handle refunds itself.

### Can I cancel just the upsell and keep the rest of the order?

Not with **Cancel order**, which cancels the whole order. Refund the upsold item on its own instead.

### Why does my order have an unpaid upsell item?

It came from a thank-you offer. The item is added before payment, and the customer left Shopify’s payment page. Check payment status before you fulfill.

### Does deleting an upsell refund past orders?

No. Disabling or deleting an upsell doesn’t change orders already placed.

### Does refunding an upsell change what I pay for Hype Upsell?

No. Hype Upsell is free, with no limit on orders. Hype Discounts, a separate app, does bill by paid orders, and a partially refunded order still counts there.

**Next:** [Shopify Upsell Not Showing? How to Fix It](/blog/shopify-upsell-not-showing).
