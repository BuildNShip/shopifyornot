---
title: "Recurpay vs Loop Subscriptions: Cost at 400 Subscribers"
description: "Recurpay vs Loop for Shopify: Loop’s 1% fee against Recurpay’s flat plans, a worked cost at 400 subscribers, features by plan, switching and who suits each."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Loop Subscriptions", "Subscriptions", "App Comparison", "Shopify Apps"]
keywords: ["recurpay vs loop", "loop subscriptions pricing", "loop subscriptions alternative", "recurpay pricing"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-vs-loop.webp"
    alt: "Poster-style cover for Recurpay vs Loop Subscriptions: Cost at 400 Subscribers"
---

Recurpay vs Loop comes down to one line on each pricing page. Loop Subscriptions charges a monthly plan plus a percentage of every transaction. Recurpay currently lists flat monthly plans with a 0% transaction fee, labeled as a promotion. This comparison works out what each would cost a store with 400 subscribers, shows the arithmetic, lines up what each puts on its cheaper plans, and covers what switching involves.

We’re a Shopify agency, and we don’t build Recurpay, Loop Subscriptions or any app compared here, and we have no tie to their developers. Prices come from each app’s public pricing page on December 15, 2026, not from paid placement. We have no tie to the other apps named here either.

**Checked against the [Recurpay pricing page](https://www.recurpay.com/pricing), the [Loop pricing page](https://www.loopwork.co/pricing) and the [Recurpay help center](https://help.recurpay.com/en/) on December 15, 2026.** We compared public pages; we didn’t install and test either app.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store with about 400 subscribers and an average subscription order of $32. That’s about 400 subscription orders a month × $32 = $12,800 of monthly subscription revenue.

A roaster friend runs on Loop and likes it. Dana is on Shopify Payments and wants two things her friend mentioned: prepaid gift subscriptions for the holidays, and a cancellation flow that offers something before a subscriber leaves. Her question is simple: is Loop’s 1% worth it at her size, or does a flat-fee app cover the same ground?

## Recurpay vs Loop pricing at a glance

| | Recurpay | Loop Subscriptions |
|---|---|---|
| Free option | Free for development stores ([App Store listing](https://apps.shopify.com/recurpay-subscriptions)) | Free Forever, up to 50 active subscriptions |
| Entry plan | Launch, $9/month | Starter, $99/month |
| Mid plan | Grow, $19/month | Pro, $399/month |
| Top plan | Scale, $99/month | Enterprise, custom |
| Transaction fee | 0%, labeled “BFCM Special” | Starter 1.0%, Pro 0.75%, Enterprise negotiable |
| Other listed fees | None | “15¢ per loyalty order” on Starter, 10¢ on Pro |
| Free trial | 14 days (App Store listing) | 14 days |

Loop’s FAQ says it charges no per-order flat fee and no setup, migration or onboarding fees, and that payment processing fees go to your payment processor.

Recurpay’s 0% sits under a “BFCM Special” heading on every plan, so it may be a promotion. The help center’s older [pricing article](https://help.recurpay.com/en/articles/12681587-understanding-recurpay-pricing-plans) lists different plans and fees: Lite at $0 with 3.5%, Grow at $19 with 2%, and Scale at $349 with 1%. Check the pricing page and the in-app billing screen before you decide.

## What Dana would pay each month

Every figure uses Dana’s $12,800 of monthly subscription revenue. Her gateway’s own processing fees are left out, since she pays them on either app, and so is Loop’s loyalty-order fee, because she doesn’t plan to use Loop’s loyalty program.

**Loop Free Forever:** not an option. It covers up to 50 active subscriptions, and Dana has about 400.

**Loop Starter:** $99 + (1.0% × $12,800) = $99 + $128 = **$227 a month**.

**Loop Pro:** $399 + (0.75% × $12,800) = $399 + $96 = **$495 a month**.

**Recurpay with the current 0% fee:** Launch is $9 + (0% × $12,800) = **$9 a month**. Grow is **$19 a month**.

**Recurpay if the older fee schedule applied:**

- Lite: $0 + (3.5% × $12,800) = **$448**
- Grow: $19 + (2% × $12,800) = $19 + $256 = **$275**
- Scale: $349 + (1% × $12,800) = $349 + $128 = **$477**

| Plan | Monthly cost for Dana |
|---|---|
| Recurpay Launch (0%, BFCM Special) | $9 |
| Recurpay Grow (0%, BFCM Special) | $19 |
| Loop Starter | $227 |
| Recurpay Grow (older 2% schedule) | $275 |
| Loop Pro | $495 |

**The honest reading.** While the 0% holds, Recurpay Grow costs Dana $227 − $19 = $208 a month less than Loop Starter. Under the older schedule the order flips: Loop Starter at $227 is $48 cheaper than Recurpay Grow at $275.

The crossover is easy to find. Loop Starter costs $99 plus 1% of revenue; the older Recurpay Grow costs $19 plus 2%. The gap in plan prices is $99 − $19 = $80, and the gap in rates is 1%, so they cost the same at $80 ÷ 1% = $8,000 of monthly revenue. Above $8,000, Loop Starter would beat that older Grow schedule. So the fee Recurpay actually bills when you sign up decides this comparison.

## Features on the plans Dana would pick

This table only uses what each pricing page lists. Where Recurpay’s help center documents a feature but the pricing page doesn’t place it on a plan, we say so.

| Feature | Recurpay | Loop Starter ($99) | Loop Pro ($399) |
|---|---|---|---|
| Prepaid subscriptions | Launch | Not included | Included |
| Gift subscriptions | Documented ([guide](https://help.recurpay.com/en/articles/13717997-a-guide-to-creating-gift-subscriptions)); plan not listed | Included | Included |
| Cancellation flows | Grow | Included | Included, plus A/B testing |
| Failed payment recovery | Launch (dunning and automatic payment recovery) | Smart dunning included | Adds a backup payment method |
| Build your own box | Grow | Included | Included |
| Email campaigns | Grow | Bulk subscriber campaigns not included | Included |
| API and webhooks | Grow | Admin REST API not included | Included |
| Bulk changes | Bulk next-order-date update documented ([guide](https://help.recurpay.com/en/articles/13165407-bulk-updating-the-next-order-date-for-subscriptions)); plan not listed | Not included | Included |
| Specific billing days | Anchor dates documented ([guide](https://help.recurpay.com/en/articles/6649450-creating-an-anchor-date-on-a-subscription-plan)); plan not listed | Not included | Included |

**For Dana:** prepaid is the deciding gate. Loop’s table marks prepaid subscriptions “Not included” on Starter, so her holiday gift plan would push her to Pro at $495 a month. Recurpay lists prepaid plans on Launch.

Loop’s Starter list also includes things Recurpay’s pricing page doesn’t name, such as loyalty built into cancellation flows, quick action links and out-of-stock protection. If those matter to you, check with Recurpay before deciding. Recurpay’s own [Loop comparison page](https://www.recurpay.com/loop-subscription-alternative) pitches full API access and cancellation flows “from $19/month”, which matches the Grow plan on its pricing page.

## How to run this comparison for your own store

1. **Confirm your gateway.** Recurpay’s help center lists the gateways Shopify requires for third-party subscription apps: Shopify Payments, PayPal Express, Authorize.net, Adyen, and Stripe for some merchants ([requirements](https://help.recurpay.com/en/articles/8942805-shopify-subscription-requirements)).
2. **Pull last month’s numbers.** Count subscription orders and subscription revenue.
3. **Price Loop.** Plan price + (rate × revenue), plus the loyalty-order fee if you’d use it.
4. **Price Recurpay twice.** Once at 0%, once at the older schedule.
5. **List your must-haves** and find which plan each sits on in the tables above.
6. **Check the billing screen.** After installing Recurpay, open **Settings > Billing** and confirm the fee before you go live.

## Switching from Loop to Recurpay

The [Loop migration article](https://help.recurpay.com/en/articles/13534677-how-to-migrate-subscriptions-from-loop-to-recurpay) follows the usual pattern: fill out the migration request form, install Recurpay and finish setup, then create a Shopify staff account for help@recurpay.com with standard staff permissions. Recurpay says the migration typically takes 24–48 hours. Subscriptions arrive paused, you review them, and you uninstall Loop once it’s confirmed. The full walkthrough is in [Migrate to Recurpay From Recharge, Skio, Loop or Appstle](/blog/recurpay-migration).

## Mistakes to avoid

- **Comparing headline prices only.** $9 against $99 hides Loop’s 1%, which grows with every month of revenue.
- **Treating 0% as permanent.** It’s labeled a BFCM Special. Run the older-schedule numbers too.
- **Counting on Loop Free Forever.** It stops at 50 active subscriptions.
- **Buying Loop Starter for prepaid gifts.** Loop’s table puts prepaid on Pro.
- **Leaving the old app on after a switch.** The [Migration Go-Live Checklist](https://help.recurpay.com/en/articles/13551695-migration-go-live-checklist) warns that keeping it installed can cause duplicate charges or conflicts.

## Which one fits

- **Testing with fewer than 50 subscribers:** Loop Free Forever costs nothing; Recurpay Launch is $9.
- **Cost-sensitive stores that need prepaid:** Recurpay, while the 0% fee holds.
- **Stores that want Loop’s loyalty, streaks and a dedicated CSM:** Loop Pro, which lists the dedicated CSM, if the 0.75% fits your margins.
- **Stores above $8,000 a month if Recurpay’s older fees return:** Loop Starter beats Recurpay Grow on cost, so recheck.

## How Dana set it up

Dana put the numbers side by side: Loop Starter at $227 without prepaid, Loop Pro at $495 with it, against Recurpay Grow at $19 with the 0% fee or $275 under the older schedule. She installed Recurpay on the 14-day trial and checked **Settings > Billing** first.

She picked Grow for cancellation flows and Build a box, then followed the [gift subscriptions guide](https://help.recurpay.com/en/articles/13717997-a-guide-to-creating-gift-subscriptions) to build a prepaid gift plan for the holidays. Before launch she placed a live test order, as the [go-live checklist](https://help.recurpay.com/en/articles/12649619-recurpay-go-live-checklist) asks.

**What she checks afterward:** each month she opens the billing screen. If the fee changes, she reruns the Loop Starter math, because above $8,000 a month Loop Starter would cost less than an older-style Grow plan.

## FAQ

### Is Loop more expensive than Recurpay?

For Dana, yes while Recurpay’s 0% lasts: $227 on Loop Starter against $19 on Recurpay Grow. Under Recurpay’s older 2% schedule, Loop Starter would be $48 cheaper.

### Does Loop charge a per-order fee?

Loop’s FAQ says there’s no per-order flat fee, only the percentage: 1.0% on Starter and 0.75% on Pro. The plan cards do list a fee per loyalty order.

### Does Loop have a free plan?

Yes. Free Forever covers up to 50 active subscriptions.

### How long does moving from Loop to Recurpay take?

Recurpay’s Loop migration article says its team completes the migration within 24–48 hours, with subscriptions imported paused until you confirm.

**Related:** [Recurpay vs Recharge: Pricing and Features for Shopify](/blog/recurpay-vs-recharge) · [Best Shopify Subscription Apps Compared: 7 Options](/blog/best-shopify-subscription-apps) · [Migrate to Recurpay From Recharge, Skio, Loop or Appstle](/blog/recurpay-migration)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
