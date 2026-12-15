---
title: "Recurpay Analytics: Track MRR, Churn and Revenue"
description: "A guide to Recurpay analytics: what subscription revenue, ARPU, lifetime, churn stats and forecasts mean, how to read a month, and a monthly review routine."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Analytics", "Shopify Apps"]
keywords: ["recurpay analytics", "subscription revenue tracking shopify", "subscription churn metrics", "average revenue per user subscription"]
readingTime: "7 min read"
cover:
    url: "/blog/recurpay-analytics.webp"
    alt: "Poster-style cover for Recurpay Analytics: Track MRR, Churn and Revenue"
---

A subscription business can look healthy on the Shopify sales report while quietly losing subscribers. Recurpay analytics puts the subscription side in one place: revenue, average revenue per subscriber, how long people stay, who cancelled and why, and what’s due to renew next. This guide defines each number the way Recurpay’s help center does, shows how to read a single month, and ends with the review routine our composite store owner runs on the first of every month.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Definitions checked against the Recurpay help center on December 15, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and her coffee subscriptions have been running on Recurpay for a few months. Her accountant wants a monthly subscription revenue figure. Her roaster wants to know how many bags to roast next week. And Dana wants to know whether people cancel because of price or because they have too much coffee. She’d been answering all three by scrolling through orders. She wants one routine that answers them in 20 minutes.

## Where Recurpay analytics lives

Click **Analytics** in the Recurpay dashboard sidebar ([understanding analytics](https://help.recurpay.com/en/articles/12681844-understanding-analytics-in-recurpay)). The page has seven sections, from a subscription overview at the top to an AI summary at the bottom. A date selector in the top right changes the period for the whole dashboard.

On plans, Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists “analytics” on Launch ($9 per month) and “advanced analytics” on Grow ($19 per month). The help center doesn’t say which sections count as advanced, so check in the app before you rely on a specific chart. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

## What each metric means

Here’s how the two analytics articles define each number ([understanding analytics](https://help.recurpay.com/en/articles/12681844-understanding-analytics-in-recurpay), [monthly performance](https://help.recurpay.com/en/articles/13715437-tracking-subscription-revenue-and-monthly-performance)):

| Metric | Recurpay’s definition | Section |
|---|---|---|
| **Subscription Revenue** | Total revenue from active subscriptions in the selected period; the newer article calls it total income from recurring orders | Subscription Overview |
| **Average Revenue Per User (ARPU)** | The average amount earned per subscriber | Subscription Overview |
| **Average Subscription Lifetime** | The average number of days a customer stays subscribed | Subscription Overview |
| **Subscription Stats** | Counts of new, halted and canceled subscriptions | Subscription Overview |
| **Cancelled Subscription Reasons** | Why customers cancelled, such as “product too expensive” | Subscription Overview |
| **Cart Upsell / Account Upsell** | Revenue from extra items added at the subscription cart, or through the customer account portal | Revenue Boosters |
| **Smart Renewals** | Revenue captured by retrying failed renewals at optimized times | Revenue Boosters |
| **Upcoming Subscription Revenue / Renewals** | Estimated revenue and number of renewals due in the period | Subscription Forecast |
| **Product Inventory Forecast** | Products in upcoming subscriptions, with available inventory and expected revenue | Subscription Forecast |

![Recurpay’s Subscription Overview with Subscriptions Revenue, Average Revenue Per User and Average Subscriptions Lifetime tiles, Subscription Stats, and a Cancelled Subscriptions reasons list](/blog/recurpay/recurpay-analytics-1.webp)

*Image: Recurpay help center.*

Two charts sit below the tiles. **Revenue Over Time** plots daily subscription revenue, and you can hover over a point to see that day’s figure. **Active Subscriptions Over Time** shows how many subscriptions were active each day.

### What about MRR and churn rate?

Recurpay’s help center doesn’t use the term MRR or define a churn rate. The closest to monthly recurring revenue is **Subscription Revenue** with the date selector set to one calendar month. For churn, Recurpay gives you the raw counts (new, halted and canceled) plus cancellation reasons.

If you want a churn rate, work it out yourself: cancelled subscriptions in the month divided by active subscriptions at the start of the month. **Active Subscriptions Over Time** gives you the starting count. That’s our formula, not a Recurpay metric, so use it consistently month to month.

**For Dana:** she tracks “Subscription Revenue for the month” as her MRR line and keeps her own churn rate in a spreadsheet next to it.

## How to review a single month

The [monthly performance article](https://help.recurpay.com/en/articles/13715437-tracking-subscription-revenue-and-monthly-performance) gives three steps:

1. **Open the date selector** at the top right of **Analytics**.
2. **Choose a month** or set a custom range. The dashboard updates to that window.
3. **Compare months** by cycling through them for month-over-month revenue, or use the **Export** feature to download your subscription database as a CSV. In a spreadsheet, filter by **subscription status** and **billing month** for a detailed income report.

**For Dana:** her accountant gets the CSV, filtered to the past month’s billing, plus the Subscription Revenue figure from the dashboard.

## Plan ahead with the forecast and renewal calendar

**Subscription Forecast** estimates what’s coming: upcoming revenue, the number of renewals, and a **Product Inventory Forecast** that lists each product in upcoming subscriptions with its inventory and expected revenue. Recurpay says it’s meant to help you stock up so you never miss a renewal because something ran out.

![Recurpay’s Subscription Forecast showing Upcoming Subscription Revenue, Upcoming Subscription Renewals, and a Product Inventory Forecast table with a coffee product, SKU, inventory and estimated revenue](/blog/recurpay/recurpay-analytics-2.webp)

*Image: Recurpay help center.*

The **Renewal Calendar** breaks upcoming renewals down day by day, over any date range you pick. Recurpay pitches it at operations teams who need to be ready to fulfil.

**For Dana:** this is the roaster’s section. The inventory forecast tells her which coffees are due, and the calendar tells her which days the orders land. If you anchor all renewals to one date (covered in [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup)), the calendar shows one big day instead of a spread.

## Revenue boosters and the AI summary

The **Revenue Boosters** section separates revenue from Cart Upsell, Account Upsell and Smart Renewals, so you can see what those features add beyond standard renewals. How to switch them on is in [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn).

At the bottom, **Smart Analytics Summary by Recurpay AI** gives automated insights and suggestions from your data, such as churn risk or pricing changes. Treat it as a prompt for questions, not a verdict. A link there, **Book a call to get deeper insights and suggestions**, connects you with Recurpay’s team.

## Look up one customer’s lifetime spend

For a single subscriber, go to **Subscribers**, click the customer and find **Total Spent to date** ([lifetime spend](https://help.recurpay.com/en/articles/12627493-how-to-see-customer-lifetime-spend)). It shows the total that customer has spent so far.

**For Dana:** before a café asks for a wholesale discount, she checks its **Total Spent to date** first.

## Mistakes to avoid

- **Comparing different date ranges.** The selector changes the whole dashboard, so compare full months to full months.
- **Treating Subscription Revenue as all revenue.** It covers recurring subscription orders, not one-time sales.
- **Ignoring halted subscriptions.** Halted is its own count, separate from cancelled. Those customers haven’t left yet, and a payment fix can bring them back.
- **Reading reasons without counts.** One “too expensive” in a month of zero other cancellations isn’t a pricing problem.
- **Assuming a plan includes a chart.** Launch lists “analytics” and Grow “advanced analytics”, but the help center doesn’t map sections to plans.

## How Dana set it up

Dana’s monthly review runs on the 1st:

1. **Overview:** sets the date selector to last month and notes **Subscription Revenue**, **ARPU** and **Average Subscription Lifetime** in her sheet.
2. **Churn:** records new, halted and cancelled counts, works out her churn rate, and reads **Cancelled Subscription Reasons**.
3. **Boosters:** notes **Smart Renewals** and **Account Upsell** revenue to see whether her retention settings pay off.
4. **Forecast:** sets the selector to the coming month and sends the **Product Inventory Forecast** to her roaster.
5. **Calendar:** checks the busiest renewal days against her roasting schedule.
6. **Export:** downloads the CSV, filters by billing month and sends it to her accountant.

**What she checks afterward:** whether halted subscriptions recovered (a follow-up for [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions)), and whether “I already have more than I need” shows up often enough to promote the skip option harder.

## FAQ

### Does Recurpay show MRR?

Not under that name. Set the date selector to one month and read **Subscription Revenue**. That’s the closest figure the help center describes.

### What does Average Subscription Lifetime measure?

The average number of days a customer stays subscribed, according to Recurpay’s analytics article.

### Can I export Recurpay analytics to a spreadsheet?

You can export your subscription database to CSV with the **Export** feature, then filter by subscription status and billing month.

### Where do I see why customers cancelled?

Under **Cancelled Subscription Reasons** in the Subscription Overview section of **Analytics**.

**Related:** [Recurpay Notifications: Email Templates and Variables](/blog/recurpay-notifications) · [Recurpay Shipping Fees, Price Rules and Checkout Links](/blog/recurpay-shipping-price-rules) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
