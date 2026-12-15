---
title: "Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping"
description: "How to set up a Recurpay bot for tiered subscription discounts, free gifts, free shipping and frequency changes, then confirm it will apply to the next renewal."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Retention", "Discounts", "Shopify Apps"]
keywords: ["recurpay bot", "subscription tiered discount", "free gift subscription shopify", "subscription loyalty rewards"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-bots.webp"
    alt: "Poster-style cover for Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping"
---

A subscriber who stays six months is worth rewarding, but nobody wants to track order counts in a spreadsheet. A Recurpay bot does it for you with “If → Then” rules: if a subscription meets a condition, then Recurpay applies a discount, a free product, a shipping override or a new delivery frequency. This guide covers each condition and action, the order-number settings, how to confirm a bot will apply, and what to check when it doesn’t.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** Bots are listed on the Grow plan ($19 per month) and above on Recurpay’s [pricing page](https://www.recurpay.com/pricing). The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and her coffee subscriptions are three months old. She’s noticed that people tend to drop off after their second or third bag. She wants a simple loyalty ladder: a small discount on the second order, a bigger one on the third, free shipping later on, and a free sample to say thanks. She also plans a price rise in the spring and wants her earliest subscribers to keep their old rate.

## How a Recurpay bot works

Open **Settings > Recurpay Bots** in your dashboard ([what Recurpay Bot is](https://help.recurpay.com/en/articles/12679709-what-is-recurpay-bot-and-how-it-can-be-used)). You’ll see existing bots and an option to create one. Each bot pairs one or more conditions with one or more actions.

| “If” condition | Use it to target |
|---|---|
| **Subscription Amount** | Subscriptions above a value |
| **Subscribed Product** | Subscriptions containing certain products |
| **Delivery Frequency** | Weekly, monthly and other schedules |
| **Subscription Created Date** | Subscriptions created before, after or between dates |
| **Subscription Tags** | Tagged groups, such as “VIP” |

| “Then” action | What it does |
|---|---|
| **Give discount to customer** | A percentage off on or after a given order |
| **Override defined shipping rate** | $0.00 or a discounted flat rate |
| **Change delivery frequency** | Moves the subscriber to a new interval |
| **Add a free product** | Adds a chosen product to qualifying orders |

Two rules apply to every bot. Bots run on regular (ongoing) subscriptions only, and prepaid subscriptions aren’t affected ([repeat-order discounts](https://help.recurpay.com/en/articles/12679880-how-to-offer-discounts-on-repeat-orders-using-recurpay-bot)). Perks also typically start from the second order (the first renewal), not the first checkout ([confirming a bot](https://help.recurpay.com/en/articles/13752419-how-to-confirm-if-the-recurpay-bot-will-apply-to-the-next-order)).

## How to create a Recurpay bot

### 1. Create and name the bot

Go to **Settings > Recurpay Bots** and click **Create a bot**. Give it a name under **What do you want to call the bot?** so you can tell it apart from others ([tiered discounting](https://help.recurpay.com/en/articles/6649461-offer-tiered-discounting-using-recurpay-bot)).

### 2. Set the “If” condition

Pick a condition. To combine two, such as a product and a minimum amount, click **Add more condition**.

To reach every subscriber, Recurpay’s own examples use **Subscription Amount** set to greater than 0 ([amount conditions](https://help.recurpay.com/en/articles/13399581-how-to-set-conditions-based-on-subscription-amount-in-recurpay-bots)).

### 3. Set the “Then” action and the order

Choose the action and the order it applies to. **On** applies it to that order only. **After** applies it to every order from then on ([milestone discounts](https://help.recurpay.com/en/articles/13375912-how-to-create-a-bot-that-gives-discounts-automatically-to-subscribers-on-a-particular-order)). Use **Add more actions** to stack steps in one bot.

![A Recurpay bot with an “if” condition of Subscription Amount greater than $199 and a “then” action giving a 20% discount on the 3rd order](/blog/recurpay/recurpay-bots-1.webp)

*Image: Recurpay help center.*

### 4. Apply and switch it on

Click **Apply** and make sure the bot is toggled **Active** ([shipping overrides](https://help.recurpay.com/en/articles/13375949-how-to-create-a-bot-that-overrides-shipping-charges-for-subscription-orders)). Some older articles call the final button **Save**.

## Tiered discounts

Choose **Give discount to customer**, set a percentage and an order number, then add more actions for each step. Recurpay’s own example gives 5% on the 2nd order, 10% on the 3rd and 15% on all orders after that ([repeat-order discounts](https://help.recurpay.com/en/articles/12679880-how-to-offer-discounts-on-repeat-orders-using-recurpay-bot)). Use **On** for the one-off steps and **After** for the last one.

**For Dana:** 5% **On** order 2, 10% **On** order 3, then 12% **After** order 3, so the discount never drops back to zero.

## Free gifts

Choose **Add a free product** and pick the product ([free product](https://help.recurpay.com/en/articles/12679945-how-to-add-a-free-product-for-loyal-subscribers-using-recurpay-bot)). You can set it to apply on, or from, a particular order ([free gift bot](https://help.recurpay.com/en/articles/13390838-how-to-create-a-bot-that-adds-a-free-product-to-subscription-orders)). Recurpay suggests lightweight or sample-size products, which add excitement without high fulfillment costs.

**For Dana:** a 2 oz sample of a new roast **On** order 4, for every subscription over $0.

## Free shipping and shipping overrides

Choose **Override defined shipping rate** and enter **$0.00** or a discounted flat rate ([shipping overrides](https://help.recurpay.com/en/articles/13375949-how-to-create-a-bot-that-overrides-shipping-charges-for-subscription-orders)). This affects only renewals Recurpay handles, not your Shopify shipping profiles. Recurpay’s examples include free shipping above a recurring total, or for subscribers past a given order ([free shipping bot](https://help.recurpay.com/en/articles/8596693-setting-up-an-automated-bot-for-free-shipping)).

## Automatic frequency changes

Choose **Change delivery frequency** and pick the new interval, for example every 7 days to every 15 days ([frequency bot](https://help.recurpay.com/en/articles/12679937-how-to-change-subscription-delivery-frequency-automatically-using-recurpay-bot)). Recurpay suggests it for customers who are overstocking. Its conditions article lists **Subscription Amount**, **Subscribed Product** and **Subscription Tag** for this case.

## Created-date triggers

With **Subscription Created Date**, you can target subscriptions created before a date, after a date, or within a range ([created-date bots](https://help.recurpay.com/en/articles/13375883-how-to-trigger-actions-based-on-subscription-created-date-on-the-recurpay-bot)). Recurpay’s examples are:

- **A “legacy” discount:** keeps pre-price-rise subscribers on their old rate.
- **A seasonal bonus:** a bonus item for Black Friday sign-ups on a later renewal.
- **Migration:** separates subscribers you migrated from another platform.

## How to confirm a bot will apply

Open **Subscriptions**, select the **Subscription ID**, and look at the very top of the detail screen ([confirming a bot](https://help.recurpay.com/en/articles/13752419-how-to-confirm-if-the-recurpay-bot-will-apply-to-the-next-order)). If a reward is queued, a banner names it, for example “10% Tiered Discount and Free Shipping will apply to the next order.”

No banner? Check two things:

- **The bot is on.** In the **Bots** section, the toggle should be **ON**.
- **The customer has reached the milestone.** Their order history should meet the order count or criteria in your rule.

## Mistakes to avoid

- **Expecting perks on prepaid plans.** Bots only affect regular subscriptions.
- **Expecting a perk at first checkout.** Rewards typically start from the first renewal.
- **Using On when you mean After.** **On** applies to that order only; **After** keeps going.
- **Saving but not activating.** A bot only runs when it’s toggled on.
- **Leaving the amount at 0.** Recurpay’s guides say to set **Subscription Amount** to greater than 0.
- **Not checking the banner.** It’s the quickest way to see whether a subscriber will get the perk.

## How Dana set it up

Dana built three bots, each named so she can tell them apart:

1. **“Loyalty ladder”:** **Subscription Amount** greater than 0, then **Give discount to customer**: 5% **On** order 2, 10% **On** order 3, 12% **After** order 3. A second action, **Override defined shipping rate** at $0.00 **After** order 5, gives long-term subscribers free shipping.
2. **“Fourth bag thank-you”:** the same condition, then **Add a free product**, a 2 oz sample **On** order 4.
3. **“Founding subscribers”:** **Subscription Created Date** before her spring price rise, then a discount to keep their old rate. She’ll set the percentage once she knows the new price.

Afterward, she opens a subscriber who’s about to hit order 3 and checks that the top banner shows the 10% discount. She also opens a prepaid subscriber to confirm no banner appears there. For one-off price changes outside the bots, she uses the dashboard steps in [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions).

## FAQ

### Where do I find Recurpay bots?

In your Recurpay dashboard, under **Settings > Recurpay Bots**.

### Can one bot give different discounts on different orders?

Yes. Use **Add more actions** to set a different percentage for each order, with **On** for one order or **After** for every order from then on.

### Do bots work on prepaid subscriptions?

No. Recurpay says bots apply only to regular subscriptions, and prepaid subscriptions remain unaffected.

### How do I know if a subscriber will get the reward?

Open their subscription. A banner at the top names any reward queued for the next order.

**Related:** [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn) · [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions) · [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
