---
title: "How to Refund to Store Credit on Shopify"
description: "Part 6 of our Shopify loyalty series: refund to store credit on Shopify with Flits, from manual and bulk adjustments to automatic credit on refunded orders."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Store Credit", "Tutorial"]
keywords: ["shopify store credit refund", "shopify store credit", "shopify store credit how to use", "Flits store credit"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-store-credit-refunds.webp"
    alt: "Poster-style cover: “Refund it, keep the sale” in maroon beside a flow from a $38 refund to store credit to the next order."
---

A Shopify store credit refund gives a customer the value of a returned or cancelled order as a balance they can spend in your store. This part covers how Flits handles store credit: what it is, how to add it by hand or in bulk, how to credit refunded orders automatically, and where customers see their balance.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 6 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 5](/blog/shopify-referral-program), Maya set up a refer-a-friend program so her regulars could bring in new candle buyers.

Then a refill pack arrived with a cracked jar, and a regular asked for credit toward her next order instead of a card refund. Maya had been fixing these with one-off discount codes that were easy to lose track of.

She decided to use Flits’ store credit for refunds and goodwill fixes. She’s on the Growth plan, so she’d add credit by hand for now and leave the automatic refund settings until later.

## Why it matters

Store credit keeps the value of a refund inside your store. Flits describes it as working like cashback: customers spend it at the store that issued it. And because it’s a balance with an activity log, everyone can see what was added and why.

## When to use it

- **You’re refunding or compensating a customer:** store credit, covered here.
- **You’re deciding between store credit and a gift card:** see [part 7](/blog/shopify-store-credit-vs-gift-card).
- **You want customers to spend loyalty points as a discount:** that’s a redeem rule ([part 3](/blog/shopify-loyalty-points-redemption)).
- **Customers want to use credit in person:** the Shopify POS tile ([part 10](/blog/shopify-pos-loyalty-program)).
- **You want customers to see their balance as they shop:** the header icon and widgets ([part 8](/blog/shopify-show-loyalty-points-product-page)).

## What store credit is in Flits

Flits calls store credit a category built for refund issues: you issue a refund for a returned or cancelled order as credit instead.

The key difference from reward credits (loyalty points): **store credit has no redeeming limits.** A customer with $100 in store credit can use the full $100, with no cart-value rules or caps. The help center’s reasoning is that a refund is the customer’s money, and you can’t add limits to it.

| | Store credit | Reward credits (points) |
| --- | --- | --- |
| Purpose | Refunds and compensation | Loyalty rewards |
| Redeeming limits | None | Set by your redeem rules |
| How it’s added | Manual, bulk or automatic on refund | Earning rules, bonus and manual adjustments |

## How to add store credit for one customer

This is the manual adjustment, useful for a single refund or a goodwill gesture.

1. In the Flits admin, go to **Customers** in the left navigation.
2. Search for the customer and click their name.
3. Of the two adjustment options, select **Store credits** (the other is **Points- Loyalty and Rewards**).
4. Choose **Debit** or **Credit**, depending on whether you’re removing or adding credit.
5. Enter the amount.
6. To make this credit expire, mark the expiry checkbox and enter a number of days. Leave it unmarked for no expiry.
7. Select a reason. It appears in the customer’s store credit activity log.
8. Click **Apply**.

The balance updates straight away.

## How to issue store credit to many customers at once

Bulk credit uses a CSV upload and, per the help center, is an Established plan feature for store credit.

1. Go to **Customers** and click **Adjust Customers** at the top right.
2. Choose **Adjust points and store credits**, then select **store credit** in the popup.
3. Click **Add a csv file** and fill in the sample template.
4. Click **Upload file**.

Identify customers by Shopify customer ID, email or phone number (with country code, as saved in Shopify). Credit values can be whole or decimal, with no commas. Flits emails the address under **Settings › Store details** when the job finishes.

## How to refund to store credit automatically

Two settings live under **Loyalty Program › Store Credit**, and the help center lists both as Established plan features.

**Store Credit Adjustment of Refunded Orders** adds the refunded amount back to the customer’s store credit balance after the refund is processed. It supports partial and full refunds.

One thing to check first: the setup steps say this currently applies only to Cash on Delivery orders and not to prepaid orders, while the same article’s FAQ says it applies to all order types. Confirm with Flits support before you rely on it for card-paid orders.

**Redeemed store credit adjustment** handles the reverse case. If a customer spent $20 of store credit on an order that’s later refunded or returned, Flits restores the $20 to their account.

For both, the Shopify refund or return status must be updated correctly, and processing can take a short time while Shopify’s webhooks sync.

## Connecting a returns app

Flits documents one returns integration: **Return Prime**, for Established plan users with the store credit module active. You generate API keys under **Settings › Integration › Return Prime** in Flits, paste them into Return Prime, then activate both sides. Each return’s **Refund** popover then offers to adjust the refund to Flits store credit.

For any other returns app, contact Flits support to check feasibility.

## Where customers see their store credit

- **New Shopify customer accounts:** add the **Store credit summary** and **Store credit activity** blocks ([part 13](/blog/shopify-customer-account-page-login)).
- **Header icon:** toggle **Show store credit balance** in the **Flits Rewards Header Icon** block.
- **Thank-you page:** the **Order reward summary** block shows points and store credit (Established).
- **Shopify POS:** staff can apply it in store ([part 10](/blog/shopify-pos-loyalty-program)).

## Good to know

- **Plans:** Flits’ pricing page (December 2026) lists store credit from the Starter plan. The help center puts bulk store credit, automatic refund adjustments and the Return Prime integration on Established.
- **Expiry:** each manual adjustment can carry its own expiry in days. The help center’s yearly expiry setting talks about reward credits and doesn’t say whether store credit is included.

## How Maya uses it now

Maya added credit for the cracked-jar order by hand, picked a reason the customer would recognize in her activity log, and left it without an expiry. Next, she wanted to be clear in her own head when store credit makes sense and when a gift card would be better, which is part 7.

## FAQ

### How do I refund to store credit on Shopify with Flits?

Open the customer under **Customers** in Flits, choose **Store credits**, select **Credit**, enter the amount and a reason, and click **Apply**. On Established, refunded orders can be credited automatically.

### Is there a limit on how much store credit a customer can spend?

No. Flits applies no redeeming limits to store credit, so a customer with $100 can use all $100 on one order.

### Can store credit expire?

Yes, if you set it. Each manual adjustment has an optional expiry in days; leave the box unmarked for no expiry.

### Does automatic refund-to-credit work for prepaid orders?

The help center contradicts itself: the setup steps say COD orders only, the FAQ says all order types. Check with Flits support.

### What happens to store credit spent on an order that’s refunded?

With **Redeemed store credit adjustment** turned on (Established), the credit used on that order is restored to the customer’s account.

**Next:** [Shopify Store Credit vs Gift Card: Which to Use](/blog/shopify-store-credit-vs-gift-card).
