---
title: "Shopify Conversion Rate Dropped? Check This First"
description: "Shopify changed how it counts sessions in September 2026. Before you fix a conversion or traffic drop, here is how we would check whether it is real."
date: "2026-11-19"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify Analytics", "Conversion Rate", "Sessions", "Bot Traffic"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-conversion-drop-real-or-measurement.webp"
    alt: "Poster-style cover: a bar chart with one sudden low bar, asking whether tracking broke or sales fell"
---

If your Shopify sessions or conversion rate moved sharply in late 2026, check the measurement before you touch the store. Shopify changed how sessions are counted in September 2026 and tightened bot detection again in November. A conversion rate is orders divided by sessions, so when the way sessions are counted changes, the rate moves even if nothing about your store did.

Our first question for any “conversion dropped” report is always the same: **did orders drop?** If orders and revenue are steady and only the rate moved, you are probably looking at a change in the denominator.

**Shopify documentation checked December 5, 2026.**

## What changed in Shopify analytics in 2026

| Date | What Shopify changed | Likely effect |
| --- | --- | --- |
| September 21–23, 2026 | Identified bots are filtered out by default in reports with the “Human or bot session” filter. Sessions now follow continued activity, and some sessions without a pageview are counted. | Session counts shift; conversion rate shifts with them. |
| November 16, 2026 | Improved bot detection in cart and checkout activity. | Human-filtered reports may show slightly fewer sessions. |

These come from Shopify’s changelog posts on [session measurement improvements](https://changelog.shopify.com/posts/shopify-analytics-session-measurement-improvements) and [improved bot detection for cart and checkout activity](https://changelog.shopify.com/posts/improved-bot-detection-for-cart-and-checkout-activity).

Three details from [Shopify’s session measurement update](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/session-measurement-update) matter when you compare periods:

- **Orders, sales, and customer numbers were not changed.** Only session measurement was.
- **Shopify says to treat September 21 as a new baseline.** A comparison that crosses that date is comparing two different measurements.
- **Bot classification only exists for sessions from October 7, 2025.** Older history was not reprocessed.

A session, under the current definition, is a period of continuous activity from one visitor that ends after 30 minutes of inactivity. It is no longer cut at midnight UTC.

## How Shopify defines the rates

From [Shopify’s analytics field definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields):

- **Conversion rate** = sessions that completed checkout ÷ sessions.
- **Added to cart rate** = sessions with cart additions ÷ sessions.
- **Reached checkout rate** = sessions that reached checkout ÷ sessions.

All three share the same denominator. Anything that changes the session count changes all three at once. That is a useful clue: if every rate moved by a similar proportion on the same day, suspect the session count.

Sessions are also only counted when a visitor consents through the cookie banner, where one is active. A change to your banner changes your session count.

## The five checks, in order

### 1. Did orders and revenue actually fall?

Open your orders and sales for the same period. These come from transactions, not from session tracking.

- **Orders steady, rate down:** sessions went up or are being counted differently. Go to check 2.
- **Orders down, sessions steady:** this is a real conversion problem. Go to check 5.
- **Orders down, sessions down:** this is a traffic problem, not a conversion problem.

### 2. Does your comparison cross September 21, 2026?

If you are comparing October with August, or this year with last, you are comparing across the change. Re-run the comparison with both periods on the same side of that date. If the “drop” disappears, it was the measurement.

### 3. Are you looking at humans or everything?

Shopify’s [bot filtering documentation](https://help.shopify.com/en/manual/intro-to-shopify/bots/bot-filtering) gives the path: **Analytics → Reports**, open the report, then **Controls → Filters → Human or bot session**.

Set it to Human and look again. Bot sessions add to the denominator without adding orders, so they push the conversion rate down. Shopify’s own guidance for a low conversion rate is to filter to human sessions first.

Two cautions. Filtering only changes the report; it does not block bots from your store. And different surfaces behave differently: Home and Live View filter bots with no toggle, so their numbers will not always match a report you have filtered yourself.

### 4. Did anything change in consent or tracking?

A new cookie banner, a changed consent default, or a banner app that stopped working will change how many sessions Shopify records. Check whether one was installed, updated, or removed near the date the numbers moved.

### 5. Is the drop concentrated somewhere?

If you get here, the drop is probably real. Now find where. Split the conversion report by device, by traffic source, and by landing page.

- One device only: test the store on that device, especially checkout.
- One source only: the traffic mix changed. A new campaign bringing colder visitors lowers the blended rate without anything being broken.
- One landing page: check what that page links to and whether its offer still matches the ad.
- Everywhere at once: look for a store-wide change on that date, such as a theme publish, an app install, a payment method, or a shipping rate.

## A note on the “reached checkout” step

Shopify’s [analytics updates page](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/analytics-updates) says reached checkout now counts sessions where checkout starts loading, including from the cart, permalinks, and the cart API, and that this was applied back to October 2022. It excludes non-consented or ad-blocked sessions, draft order invoices, and POS.

Shopify’s behavior reports page still describes the step differently, as sessions with user input during checkout. We cannot tell you which wording your report follows. If your checkout step looks odd, do not rebuild your checkout on the strength of that one number. Compare completed orders against a period on the same side of the September change instead.

## What to do once you know it is real

A real drop needs the cause found before the fix. Use the split from check 5 to choose where to look, then:

- for the order of work, see [how to prioritize conversion work](/blog/prioritize-shopify-conversion-work);
- for a store that has traffic and too few orders, see [traffic but no sales](/blog/shopify-traffic-but-no-sales);
- if the numbers in Shopify and your ad platforms disagree, see [why order numbers differ](/blog/shopify-orders-vs-meta-ga4-numbers).

And write the date of every store change in one place. When a number moves, the first thing you will want is a list of what changed that week.

## FAQs

### Why did my Shopify sessions suddenly change in September 2026?

Shopify changed session measurement between September 21 and 23, 2026, including filtering identified bots by default. Shopify says to treat September 21 as a new baseline.

### Did the analytics change affect my orders or revenue?

No. Shopify says orders, sales, and customer figures were unchanged. Only session measurement changed.

### How do I remove bot traffic from Shopify reports?

Open the report under Analytics → Reports, then Controls → Filters → Human or bot session, and choose Human. This changes the report only; it does not block bots.

### Why did my conversion rate drop when sales stayed the same?

Because the session count rose or is being counted differently. Conversion rate is completed-checkout sessions divided by sessions.

### Can I compare this year’s conversion rate with last year’s?

Only with care. A comparison that crosses September 21, 2026 mixes two ways of counting sessions, and bot classification only exists from October 7, 2025.
