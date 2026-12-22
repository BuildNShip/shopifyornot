---
title: "Shopify App Billing: Trials, Cancelling and Refunds"
description: "How Shopify app charges work: where they show on your Shopify bill, 30-day cycles, trials, how to cancel without a surprise charge, and who handles app refunds."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Apps", "Billing", "GST Pro"]
keywords: ["shopify app charges", "cancel shopify app subscription", "shopify app refund", "app free trial shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-app-billing-trials-refunds.webp"
    alt: "Poster-style cover: “How apps bill you” beside rows for free trial, monthly or yearly plan, cancelling in the app or uninstalling, and refunds from the developer"
---

“I cancelled the app, why was I charged?” and “How do I get a refund for the plan I didn’t use?” are two of the most common billing questions on Shopify. Most of the confusion comes from one fact: app charges don’t arrive on their own invoice. They ride on your Shopify bill, on a 30-day cycle of their own, and stopping them takes a specific step.

This guide covers how Shopify bills apps, how trials and plan changes work, how to stop a charge before it lands, and who to ask for a refund. The last section applies all of it to [GST Pro](https://apps.shopify.com/gst-invoice-pro), our own GST invoicing app.

**Steps checked against [Shopify’s help page on app charges](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/app-charges) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.**

## Where app charges show up

Most app charges are billed through Shopify, not by the app developer directly:

- **Subscription and usage charges** appear on your regular Shopify bill.
- **One-time app purchases** are billed on separate invoices, not on your regular Shopify bill.
- **Apps that bill outside Shopify** don’t appear on your Shopify bill at all. You manage those with the developer.

To see what you’ve been charged, go to **Settings** > **Billing** in your Shopify admin. **View current charges** shows what’s pending; **Past bills** shows what you’ve paid. For a single app, go to **Settings** > **Apps**, open the app and check its **Billing and usage charges** section. It shows the plan, its status, the billing cycle and any free trial.

Paying from India? See [whether you can pay your Shopify bill with UPI](/blog/pay-shopify-bill-upi-india).

## How the 30-day cycle works

Your Shopify subscription is invoiced every 30 days and paid in advance. Each app with a subscription has its **own** 30-day cycle, which usually doesn’t line up with your Shopify bill.

- **Recurring plans** charge a fixed amount every 30 days.
- **Usage plans** charge for what you used over a 30-day period.
- A recurring charge isn’t collected the day you approve it. Shopify adds it to your next 30-day bill, or earlier if you cross your billing threshold.

That’s why a charge can look like it’s for a month that already ended, or why one app can appear twice on one bill: usage after your Shopify cycle closes but before the app’s cycle resets rolls on to the next bill.

## Free trials

Shopify notes that most paid apps offer a free plan or a free trial so you can try the app first. While a trial is running, the app’s **Billing and usage charges** section in **Settings** > **Apps** shows how many days are left. Trial length and rules are set by each app, so check the app’s listing or docs. Shopify’s help pages don’t describe what happens if you uninstall during a trial, so ask the developer if it matters to you.

Setting up a new store? Many of the [must have Shopify apps](/blog/must-have-shopify-apps) are free, so there’s no trial to track.

## Upgrades, downgrades and cancelling

An app can have only one active recurring charge. Changing plans cancels the old charge and replaces it with the new one. Plan changes happen inside the app or on the developer’s website, not in **Settings** > **Apps**.

- **Upgrades are prorated.** Shopify’s own example: on a $5 plan, upgrading to a $15 plan on day 15 of a 30-day cycle costs $5 + ($15 − $5) × 15/30 = $10 for that cycle.
- **Downgrades give an application credit** based on the price difference and the days left, which you can use on future app charges.

To stop paying for an app, Shopify’s advice is to **uninstall it** from **Settings** > **Apps** (click the three-dot menu, then **Uninstall**). Keep two things in mind:

1. **Cancelling inside the app or on the developer’s site doesn’t uninstall the app.** Shopify says to uninstall it as well if you want Shopify billing to stop.
2. **Uninstalling stops future cycles, not a charge already raised.** A pending charge for the current cycle can still appear on your next bill, and Shopify can’t remove it once it’s been added. Uninstall before the next app cycle starts if you want to avoid the next charge.

## Who handles app refunds

The app developer, not Shopify. Shopify’s help page says refunds for third-party app charges are managed by the developer, and Shopify can’t guarantee them.

To ask:

1. Go to **Settings** > **Apps**, open the app, then use the menu to choose **Get support**.
2. Include the charge amount and date, the uninstall date if you’ve uninstalled, and the reason.
3. If the charge hasn’t been paid yet, ask for a **credit** so it comes off your upcoming bill. If it’s already paid, ask for a **refund**.

If the developer doesn’t reply, contact Shopify Support with the date you sent your request. Shopify can follow up with the developer after 3 days.

## How GST Pro billing works

Everything above applies to GST Pro. Here’s what the [GST Pro plans and billing page](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) adds.

**Plans and limits.** Each plan includes everything in the one below it. Current prices are on the **Plans and Pricing** page inside the app.

| Plan | Orders per month |
| --- | --- |
| Free | Up to 50 |
| Startup | 300 |
| Business | 2,500 |
| Advanced | Unlimited |

The limit counts orders placed in the calendar month, not invoices printed. Past the limit, invoice printing, PDF downloads, invoice links and automatic emails pause for the orders beyond the limit until you upgrade or the next month starts. GST Pro never charges extra for going over. The Free plan’s 50-order limit [can’t be raised](https://docs.gstproindia.com/docs/can-i-increase-the-order-limit-on-the-free-plan-c9f7f282-7513-455d-8190-cdc9038000a3) without moving to a paid plan.

**Eligibility.** GST Pro checks last month’s order count. Plans with a lower limit show **Not eligible**: a store with 400 orders last month can pick Business or Advanced, not Free or Startup.

**Trial.** Paid plans start with a 7-day free trial, given once per store.

**Billing.** GST Pro is billed through Shopify, so the charge is on your Shopify bill. Monthly plans are charged every 30 days, yearly plans once a year. GST Pro AI credit packs are separate one-time purchases.

**Yearly billing.** On the **Current Plan** tab in **Plans and Pricing**, click **Pay yearly and save**. Or turn on **Yearly** on the **Change Plan** tab and select your plan again, then approve the charge on the Shopify screen.

**Cancelling.** In **Plans and Pricing**, on the **Current Plan** tab, click **Unsubscribe** and confirm with **Yes, unsubscribe**. Your store moves to the Free plan and paid features stop at once. You don’t have to uninstall to stop paying: the subscription runs until you unsubscribe or uninstall, so either one ends it.

**Unused time.** The unused part of the current billing period isn’t credited back when you unsubscribe, so the best time to do it is close to your renewal date.

**Still billed?** The subscription doesn’t stop because you stopped printing invoices. Check the active plan in **Plans and Pricing**, find the charge and its date in **Settings** > **Billing**, and unsubscribe if you don’t need the paid plan. If it still doesn’t make sense, message us on chat with the date of the charge.

For whether GST applies to these charges and how your CA should book them, see [GST on Shopify fees and app subscriptions](/blog/gst-on-shopify-fees-app-subscriptions).

If an app’s plan depends on order volume, check [what importing old orders changes](/blog/import-old-orders-shopify) first.

Next steps: [remove leftover app code](/blog/uninstall-shopify-app-leftover-code), or see [what happens to app charges when you pause your store](/blog/pause-shopify-store-app-charges).

If GST Pro invoices stopped partway through a month, see [what pauses past the order limit](/blog/gst-pro-monthly-order-limit).

## FAQ

### I cancelled the app but was still charged. Why?

Uninstalling or unsubscribing stops future billing cycles, but a charge already raised for the current cycle can still show on your next Shopify bill. Check **Settings** > **Billing** for the charge date, then ask the app developer about it through **Get support**.

### How do I get a refund for an unused app plan?

Ask the app developer, since they handle refunds, not Shopify. For GST Pro, the unused part of a billing period isn’t credited back when you unsubscribe, so unsubscribe close to your renewal date.

### How do I get the yearly plan in GST Pro?

Open **Plans and Pricing**, and on the **Current Plan** tab click **Pay yearly and save**. Approve the charge on the Shopify screen that opens.

### Can I get the GST Pro free trial again?

No. The 7-day trial on paid plans is given once per store.

### Will I be charged extra if I cross my GST Pro order limit?

No. GST Pro never charges for going over. Invoicing for the orders beyond the limit pauses until you upgrade or the next month starts.
