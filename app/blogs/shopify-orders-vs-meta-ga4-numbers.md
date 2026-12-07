---
title: "Shopify vs GA4 vs Meta: Why Order Numbers Differ"
description: "Shopify, GA4, and Meta Ads count different things, so their order numbers never match. Here is what each one measures and which number we would trust for what."
date: "2026-11-18"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify Analytics", "GA4", "Meta Ads", "Attribution", "Conversion Tracking"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-orders-vs-meta-ga4-numbers.webp"
    alt: "Poster-style cover: Shopify orders, GA4 purchase events and Meta attributed purchases side by side"
---

Shopify says 100 orders. GA4 says 87. Meta Ads Manager says 64, and Google Ads claims 40 of its own. None of these is necessarily wrong. They are answers to three different questions, and the mistake is expecting them to agree.

We build Shopify apps and work with merchants on their stores, and the rule we would give any team is short: **Shopify is the record of what was sold. GA4 and Meta are estimates of how it happened.** Use each for its own job.

**Documentation checked December 5, 2026.** The numbers in this guide are illustrative.

## Which number is “right”?

| Question | Use | Why |
| --- | --- | --- |
| How many orders and how much revenue did we take? | Shopify | It is the system that took the payment. |
| How do visitors behave across the site? | GA4 | It measures behaviour, with gaps where consent is declined. |
| Which Meta ads should get more budget? | Meta Ads Manager | It compares Meta ads against each other on Meta’s own rules. |
| Which channel deserves credit overall? | Shopify’s attribution reports, read with caution | One consistent model across channels. |

If you only remember one thing: never add up the purchases claimed by each ad platform. [Shopify’s marketing performance documentation](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/marketing-performance) notes that each platform uses its own rules for credit, so one sale can be claimed by several of them.

## Why Shopify and GA4 disagree

Shopify’s [guide to analytics discrepancies](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies) lists the main causes: different session definitions, visitors who block JavaScript or cookies, browser extensions that block Google Analytics, different reporting time zones, and page reloads counted differently.

Four of these are worth checking first.

### 1. Consent and blockers

GA4 only sees a purchase if its tag runs in the shopper’s browser. An ad blocker or a declined cookie banner stops it. The order still exists in Shopify. According to [Google’s documentation on consent](https://support.google.com/analytics/answer/11161109), events from users who decline consent carry no persistent identifier, and Google only fills the gap with modelled data when a property meets fairly high traffic thresholds.

This is why you should expect GA4 to be lower than Shopify, and why the gap depends on how many of your visitors decline consent.

### 2. Time zones

If Shopify reports in one time zone and GA4 in another, a late-evening order lands on different days. Daily numbers will never match, and weekly totals will be off at the edges. Check both settings before you investigate anything else. It is the cheapest fix on this list.

### 3. Transaction IDs

[Google’s documentation](https://support.google.com/analytics/answer/12313109) says GA4 removes duplicate purchase events that share a transaction ID. That is useful, but it has a sharp edge: if purchases are sent with an empty transaction ID, GA4 treats them as the same purchase and undercounts.

### 4. What counts as an order

Shopify’s [sales discrepancies guide](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/sales-discrepancies) points out differences inside Shopify itself: sales reports exclude test orders while the orders export includes them, and sales reports show returns while finance reports show refunds. Orders that do not go through the online checkout in a shopper’s browser, such as draft orders or POS sales, will not fire a browser tag, so GA4 will not see them unless something sends them.

## Why Shopify and Meta disagree

Meta is not counting orders. It is counting orders it can connect to someone who saw or clicked a Meta ad, within a time window.

### Attribution windows

According to [Meta’s documentation on attribution settings](https://www.facebook.com/business/help/460276478298895), the standard settings for website conversions are:

- **Click-through:** 1 or 7 days after a link click.
- **View-through:** 1 day after an impression.
- **Engage-through:** 1 day after a non-link click or a 5-second video play.

So Meta can count a purchase from someone who saw an ad yesterday, never clicked it, and came back through a Google search. Shopify would credit that order to search. Both are following their own rules.

Meta changed these definitions in 2026. In an [announcement dated March 3, 2026](https://business.meta.com/news/click-attribution/), it said click-through now counts link clicks only, with other interactions moved to engage-through, and that the earlier approach caused gaps against tools such as Google Analytics. If your Meta numbers shifted around then, that is a likely reason.

### The date a purchase is reported on

Meta can report a conversion on the day the ad was seen instead of the day the purchase happened. Its [Insights API documentation](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights/) describes both options. A purchase on Friday from an ad seen on Tuesday may sit in Tuesday’s numbers, which is why Meta’s figures for a past day can keep changing.

### Tracking gaps and modelling

Meta’s [own explanation of reporting differences](https://www.facebook.com/business/help/147965221941551) lists people-based cross-device measurement, view-through credit, ad blockers stopping the pixel, lost referrer information, and conversion modelling for missing data. In other words, some of Meta’s reported purchases are estimates.

On the Shopify side, the [Meta data sharing settings](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing) matter. Standard uses the browser pixel only. Enhanced and Maximum also send data server to server through the Conversions API, which ad blockers do not stop.

## Why Shopify’s own numbers differ from each other

Before blaming GA4 or Meta, know that Shopify’s reports can disagree too. [Shopify’s customer discrepancies guide](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/customer-discrepancies) explains that:

- sessions are only collected after consent where a cookie banner is active;
- converted sessions can be lower than orders, because one session can contain several orders;
- a conversion is credited to the session in which it happened, so it can show as Direct.

Shopify’s default attribution model is last non-direct click, with a path to purchase that looks back up to 30 days. GA4’s session attribution uses a 90-day default lookback, per [Google’s documentation](https://support.google.com/analytics/answer/9191807). Different windows, different answers.

## The reconciliation we would run

Do this once, and keep the result.

1. **Fix the frame.** Same date range, same time zone, same currency, in all three tools.
2. **Start from Shopify orders** for that range. Remove test orders, draft orders, POS sales, and subscription renewals to get “online checkout orders”.
3. **Compare with GA4 purchases.** Expect GA4 to be lower. Record the gap as a percentage.
4. **Compare with Meta purchases.** Expect it to bear little relation to the total, because it only covers Meta-attributed orders.
5. **Take one order and trace it.** Find a single recent order in Shopify and look for it in GA4 by transaction ID. If it is missing, find out why for that one order.
6. **Write down your normal gap.** For example, “GA4 is usually 10–15% below Shopify”.

Step 6 is the point of the exercise. You are not trying to make the numbers match. You are trying to learn what the normal gap is, so you notice when it changes.

## When a gap means something is broken

A steady gap is normal. Investigate when:

- the gap **changes suddenly**, especially after a theme, app, or checkout change;
- a platform shows **zero** purchases while Shopify shows orders;
- a platform shows **more** purchases than Shopify has orders, which points to duplicate events;
- **revenue** differs far more than **order count**, which points to currency or value mapping.

For the zero-purchase case, follow our guide to [Shopify purchases missing in Google Ads or Meta](/blog/shopify-purchase-tracking-google-ads-meta). If the change is in Shopify’s own sessions or conversion rate, see [whether a conversion drop is real or a measurement change](/blog/shopify-conversion-drop-real-or-measurement).

## FAQs

### Which is more accurate, Shopify or Google Analytics?

For orders and revenue, Shopify, because it processes the sale. GA4 depends on a browser tag that consent settings and blockers can stop.

### Why does Meta show fewer purchases than Shopify?

Because Meta only reports purchases it can attribute to its own ads within its attribution windows. It is not trying to count all your orders.

### Why does Meta show more purchases than I expect?

View-through and engage-through attribution count purchases from people who saw or interacted with an ad without clicking through to your store.

### Can I make Shopify, GA4, and Meta match?

No. They measure different things under different rules. Aim for a stable, explainable gap.

### Why do Meta’s numbers for last week keep changing?

Meta can report a conversion on the date of the ad interaction, so later purchases are added to earlier days.
