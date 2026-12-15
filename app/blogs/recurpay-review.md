---
title: "Recurpay Review: Shopify Subscription App Pricing and Fit"
description: "An independent Recurpay review: what the Shopify subscription app does, Launch, Grow and Scale pricing, payment gateway rules, key features, limits and who it suits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "App Review", "Shopify Apps", "Recurring Revenue"]
keywords: ["recurpay review", "recurpay pricing", "recurpay subscriptions shopify", "recurpay vs shopify subscriptions"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-review.webp"
    alt: "Poster-style cover for Recurpay Review: Shopify Subscription App Pricing and Fit"
---

This Recurpay review covers what the Shopify subscription app does, what its three plans cost, which payment gateways your store needs, the features that matter day to day, the limits the help center spells out, and who it suits. If you’re weighing it against Shopify’s free app, the last sections are for you.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Checked against the Recurpay help center, the [Recurpay pricing page](https://www.recurpay.com/pricing) and the [App Store listing](https://apps.shopify.com/recurpay-subscriptions) on December 15, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Regulars reorder the same whole-bean bags every few weeks, and she wants to turn them into subscribers. She has three questions before she installs anything: what will it cost, does her checkout qualify, and will customers be able to skip a delivery without emailing her?

## What Recurpay does

Recurpay is a subscription app that runs inside your Shopify admin. Once installed, it syncs with your products, customers and orders, and the [install guide](https://help.recurpay.com/en/articles/12648349-how-to-install-recurpay-subscriptions-on-your-shopify-store) says it creates starter plans based on the industry you pick during onboarding. The [newer install article](https://help.recurpay.com/en/articles/12332288-getting-started-with-recurpay-how-to-install-the-app) notes it works with Shopify’s native checkout.

The core pieces:

- **Plans.** Ongoing (pay each cycle) or prepaid (pay upfront for a set number of orders), with frequencies, discounts, shipping rules and auto-cancel ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)).
- **Widget.** The subscribe option on product pages, switched on through the **Recurpay Widgets** app embed ([app extension](https://help.recurpay.com/en/articles/16647103-how-to-enable-the-recurpay-widgets-app-extension-on-your-shopify-store)).
- **Customer portal.** Subscribers skip, swap, reschedule, change frequency and cancel ([portal setup](https://help.recurpay.com/en/articles/13285944-how-to-set-up-the-customer-portal-for-self-management)).
- **Retention tools.** Smart Renewals for failed payments, upsells and Recurpay Bots ([revenue boosters](https://help.recurpay.com/en/articles/12486965-what-are-revenue-boosters-in-recurpay)).
- **Analytics.** Subscription revenue, ARPU, average lifetime, cancellation reasons and a renewal forecast ([analytics](https://help.recurpay.com/en/articles/12681844-understanding-analytics-in-recurpay)).

For Dana, the coffee fit is direct: Recurpay’s help center has a [coffee brands use case](https://help.recurpay.com/en/articles/5409834-offering-subscriptions-for-coffee-brands) that walks through a plan, a subscriber discount, the portal, renewal reminders and the widget.

## Recurpay pricing

The [pricing page](https://www.recurpay.com/pricing) lists three plans in USD:

| Plan | Price | Transaction fee | What it adds |
|---|---|---|---|
| Launch | $9/month | 0% | Pay-as-you-go and prepaid plans, customizable widget, cart upsell, analytics, self-serve customer portal, dunning and automatic payment recovery |
| Grow | $19/month | 0% | Everything in Launch, plus Recurpay Bots (discounts, gifts, swaps), upsells, email campaigns, Build a box, AI-built widgets, cancellation flows, flexible subscription policies, widget code editor, advanced analytics, SSO and user permissions, full API and webhook access |
| Scale | $99/month | 0% | Everything in Grow, plus a code editor for the customer portal and Build a box, “Up to $100K in subscription revenue”, AI Chatbot, high performance infrastructure |

Every plan’s feature list opens with “BFCM Special: 0% transaction fee”, so the 0% may be a promotion rather than a permanent rate. The [App Store listing](https://apps.shopify.com/recurpay-subscriptions) says it’s free for development stores and shows a 14-day free trial.

One caution: the help center’s older [pricing article](https://help.recurpay.com/en/articles/12681587-understanding-recurpay-pricing-plans) lists different plans and transaction fees. Check the pricing page and the in-app billing screen (**Settings > Billing**) before you decide.

## Eligibility: payment gateways

This is the first thing to confirm. Shopify only lets third-party subscription apps run on certain gateways. The [requirements article](https://help.recurpay.com/en/articles/8942805-shopify-subscription-requirements) lists:

- Shopify Payments
- PayPal Express
- Authorize.net
- Adyen
- Stripe, which is only available to some merchants

If you plan to switch gateways later, the same article suggests running Shopify Payments in test mode for now. Stores in India face a different picture, which we cover in [Shopify Subscriptions in India: Recurpay, Razorpay, UPI](/blog/recurpay-india-subscriptions).

**For Dana:** Ridgeline Roasters already uses Shopify Payments, so she qualifies.

## Main features worth knowing

**Plans that match how coffee is bought.** You can offer several frequencies on one product, such as every 2 weeks and every month, and Recurpay shows them as options on the product page ([multiple frequencies](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc)). An anchor date can line up every renewal on one day of the month, which helps roasters with fixed production days ([anchor dates](https://help.recurpay.com/en/articles/6649450-creating-an-anchor-date-on-a-subscription-plan)).

**Self-service for customers.** Subscribers can skip an order, move the next order date, edit or swap products, change frequency, update their address and cancel. Pause is merchant-only: customers don’t see a **Pause** button, and you pause from the dashboard ([pauses, skips and cancellations](https://help.recurpay.com/en/articles/13603854-managing-subscription-pauses-skips-and-cancellations)).

**Failed payment recovery.** When a renewal fails, Recurpay pauses the subscription and emails the customer a link to update their payment details ([failed payments](https://help.recurpay.com/en/articles/12344446-when-payments-fail-a-merchant-s-guide-to-managing-refunds-on-recurpay)). **Smart Renewals** retries failed renewals on a schedule you set under **Settings > Revenue Boosters** ([Smart Renewals](https://help.recurpay.com/en/articles/12680012-how-smart-renewals-help-reduce-failed-payments-and-churn)).

**Automations.** Recurpay Bots run “If → Then” rules, such as a discount on the 3rd order or free shipping later on ([Recurpay Bot](https://help.recurpay.com/en/articles/12679709-what-is-recurpay-bot-and-how-it-can-be-used)). The pricing page puts bots on Grow.

**Migration help.** Recurpay offers a managed migration from apps such as Recharge, Skio, Loop and Appstle. Subscriptions arrive paused and are activated after you review them ([how to migrate](https://help.recurpay.com/en/articles/13484836-how-to-migrate-to-recurpay)).

**Integrations.** The listing names Klaviyo, Omnisend, Mailchimp, Judge.me, Yotpo, Zapier, Make, Shopify Flow, Shopify POS and customer accounts among the apps it works with.

## Limits to know

- **Refunds happen in Shopify.** Recurpay doesn’t process refunds. You refund full or partial amounts from **Orders** in your Shopify admin ([refunds](https://help.recurpay.com/en/articles/12344446-when-payments-fail-a-merchant-s-guide-to-managing-refunds-on-recurpay)).
- **Plans need active products.** You can only add active products to a plan. For a hidden product, make it active and remove it from the Online Store channel ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)).
- **Plan edits don’t touch existing subscribers.** Changing a plan’s default frequency affects new sign-ups only; current subscriptions must be edited one by one ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Price changes do flow through.** Recurpay syncs Shopify prices to active subscriptions unless you set a **Product Price Rule** ([price rules](https://help.recurpay.com/en/articles/12681771-how-to-set-up-a-product-price-rule-in-recurpay)).
- **Custom shipping needs a check.** If you set free or custom shipping in a plan, the help center asks you to contact Recurpay to confirm the setup on their end ([shipping](https://help.recurpay.com/en/articles/13752278-how-to-set-up-subscription-shipping-within-the-recurpay-plan-free-vs-custom-rate)).

## Recurpay vs Shopify Subscriptions

Shopify’s own app is free and lives inside the admin; we review it in [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app). Recurpay costs at least $9 a month, and in return adds a broader portal, bots, upsells, Smart Renewals and, on Grow, Build a box and API access. Recurpay’s own [comparison page](https://www.recurpay.com/shopify-native-subscription-app-alternative) pitches itself as the step up once a brand outgrows the native app, and says “7,500+ brands” use it. Treat that as its claim.

## Recurpay review verdict: who it suits

- **Good fit:** stores on a supported gateway that want customers to self-manage, need prepaid plans or anchor dates, or want automated rewards for long-term subscribers.
- **Probably overkill:** a store testing one simple subscribe-and-save product, where the free native app may be enough.
- **Check first:** Indian stores, and anyone relying on the 0% fee lasting beyond the BFCM promotion.

The App Store listing shows a 5.0 rating from 601 reviews as of December 2026.

## Mistakes to avoid

- **Skipping the gateway check.** Without a supported gateway, the app can’t sell subscriptions on your store.
- **Quoting the old pricing article.** Its plans and fees don’t match the pricing page.
- **Expecting customers to pause.** Only you can pause; customers skip or cancel.
- **Raising prices without a price rule.** Existing subscribers get the new price automatically.
- **Going live without a test order.** The [go-live checklist](https://help.recurpay.com/en/articles/12649619-recurpay-go-live-checklist) asks for a live test order and a check under **Subscriptions**.

## How Dana set it up

Dana started on Launch, because her must-haves (prepaid plans, the widget, the portal and failed-payment recovery) are all on that plan. She built one ongoing plan with every 2 weeks and every month options, added a subscriber discount, and turned on the **Before Subscription Renewal** email so nobody is surprised by a charge. She placed a live test order and confirmed it under **Subscriptions**.

Afterward, she checks **Analytics** each month for cancellation reasons and the renewal forecast. If skips pile up, she’ll look at Grow for bots and cancellation flows.

## FAQ

### How much does Recurpay cost?

The pricing page lists Launch at $9, Grow at $19 and Scale at $99 a month, each with a 0% transaction fee labeled as a BFCM special. An older help article lists different plans, so check the billing screen.

### Does Recurpay work with Shopify Payments?

Yes. Shopify Payments, PayPal Express, Authorize.net, Adyen and Stripe (for some merchants) are the gateways Shopify allows for third-party subscription apps.

### Can customers pause a Recurpay subscription?

No. Pause is merchant-only from the dashboard. Customers can skip an order, change the next order date or cancel.

### Is Recurpay better than Shopify Subscriptions?

It does more (bots, upsells, Smart Renewals, Build a box), but it isn’t free. For one simple plan, the native app may be enough.

## All our Recurpay guides

- [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup)
- [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal)
- [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions)
- [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box)
- [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots)
- [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn)
- [Migrate to Recurpay From Recharge, Skio, Loop or Appstle](/blog/recurpay-migration)
- [Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier](/blog/recurpay-integrations)
- [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget)
- [Shopify Subscriptions in India: Recurpay, Razorpay, UPI](/blog/recurpay-india-subscriptions)
- [Gift Subscriptions and Memberships on Shopify With Recurpay](/blog/recurpay-gifts-memberships)
- [Recurpay for Developers: Headless, Mobile Apps and API](/blog/recurpay-headless-api)
- [Recurpay Notifications: Email Templates and Variables](/blog/recurpay-notifications)
- [Recurpay Analytics: Track MRR, Churn and Revenue](/blog/recurpay-analytics)
- [Recurpay Shipping Fees, Price Rules and Checkout Links](/blog/recurpay-shipping-price-rules)
- [Recurpay vs Recharge: Pricing and Features for Shopify](/blog/recurpay-vs-recharge)
- [Recurpay vs Shopify Subscriptions: When to Pay for an App](/blog/recurpay-vs-shopify-subscriptions)
- [Recurpay vs Appstle Subscriptions: Fees and Features](/blog/recurpay-vs-appstle)
- [Recurpay vs Loop Subscriptions: Cost at 400 Subscribers](/blog/recurpay-vs-loop)
- [Recurpay vs Skio: Do You Need a $599 Subscription App?](/blog/recurpay-vs-skio)
- [Recurpay vs Seal Subscriptions: Budget Shopify Apps](/blog/recurpay-vs-seal)
- [Best Shopify Subscription Apps Compared: 7 Options](/blog/best-shopify-subscription-apps)
- [Coffee Subscriptions on Shopify: A Recurpay Setup Playbook](/blog/coffee-subscriptions-shopify)
- [Pet Food Subscriptions on Shopify With Recurpay](/blog/pet-food-subscriptions-shopify)
- [Daily Milk Subscriptions on Shopify in India: What Works](/blog/milk-subscriptions-shopify-india)
- [Recurpay vs Bold Subscriptions: Features and Fit](/blog/recurpay-vs-bold)
- [Wine Club Subscriptions on Shopify With Recurpay](/blog/wine-club-subscriptions-shopify)
- [Period Care Subscriptions on Shopify With Recurpay](/blog/period-care-subscriptions-shopify)

**Related:** [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal) · [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
