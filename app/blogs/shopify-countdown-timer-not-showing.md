---
title: "Shopify Countdown Timer Not Showing? Fixes and Limits"
description: "Part 11 of our Shopify countdown timer series: fix a timer that won’t show, learn what counts as a view, restore unpublished timers and change or cancel plans."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Countdown Timer Guides"
tags: ["Essential Countdown Timer", "Countdown Timers", "Troubleshooting", "Tutorial"]
keywords: ["shopify countdown timer not showing", "countdown timer not working shopify", "shopify countdown timer app embed", "essential countdown timer views"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-countdown-timer-not-showing.webp"
    alt: "Poster-style cover: a checklist for a missing timer: app embed, published, theme and views"
---

Shopify countdown timer not showing? The cause is usually a setting, not a bug. This last part covers the fixes in Essential Countdown Timer Bar’s help center, then views, limits and billing.

We’re a Shopify agency, and we don’t build Essential Countdown Timer or have any tie to its developer. This series is an independent walkthrough based on [the app’s public help center](https://help.essential-apps.com/collection/1-essential-countdown-timer).

**Steps checked against the Essential Countdown Timer help center on December 7, 2026.** This is part 11 of our [Shopify countdown timer series](/blog/shopify-countdown-timer-guide).

## Rosa’s story

*Rosa is a fictional composite, not a real client: we made her up to show how a typical US store would set up countdown timers.*

In [part 10](/blog/shopify-countdown-timer-targeting-translation), Rosa added a Canada-only holiday bar, French translations and a tag-based timer for her gift boxes.

Then Jun opened the new theme Rosa is preparing for her January subscription launch, and the bar wasn’t there. With several timers running, Rosa also wondered how close she was to her view limit, and what would happen to her timers if she changed plans after the holidays.

She decided to go through the troubleshooting checklist once, then read up on views and billing before January.

## Why it matters

A missing timer means a missing deadline message, and a timer unpublished for going over your limit won’t come back on its own. If a fixed-minute or daily timer is involved, also confirm its end still matches a real offer or cutoff; consumer-protection rules where you sell may apply.

## When to use it

- **A timer or bar has vanished:** start with the checklist below.
- **It vanished after a theme change:** see the theme section.
- **It looks wrong on phones:** see the mobile section, and [part 7](/blog/shopify-countdown-timer-design) for design settings.
- **A country or language timer is missing:** check [targeting](/blog/shopify-countdown-timer-targeting-translation).

## Why isn’t my Shopify countdown timer showing?

Most missing timers come down to the first two checks, per the help center. Work through them in order.

1. **Turn on the app embed for each theme.** Go to **Online Store → Themes → Customize → App embeds**, turn on **Countdown Timer**, and select **Save**.
2. **Add the app block for manual placement.** With **Custom position**, add the Countdown Timer app block and paste the **Timer ID**. Each product template needs its own block.
3. **Check the theme.** Shoppers only see the published theme.
4. **Check the placement.** Top bar, bottom bar, product page or cart page. Cart timers are hidden while the cart is empty.
5. **Check the schedule and targeting.** Start and end dates, recurring days and times, country and product rules, and that the timer is published, not a draft.

Changes can take about 20 seconds to reach the live store, so refresh or use an incognito window. Still missing? Contact support with your theme name and a link to the page.

## Countdown timer gone after a theme change

Each theme has its own app embed setting, and it isn’t turned on when you switch. Open the new theme’s **Customize** screen, select **App embeds**, turn on **Countdown Timer** and save. App blocks also need adding to the new theme’s templates. The same goes for an unpublished theme you want to preview with timers.

## Other reasons a timer won’t appear

| Symptom | Likely cause and fix |
| --- | --- |
| Product page timer missing below Add to cart | Another app replaces that button or adds buttons (often pre-order, bundle or sticky cart apps). Add the timer as an app block |
| Timer missing on one product | The product is a draft. Timers only appear on active products |
| Timer gone after it ran out | Fixed minutes or daily recurring set to hide when time ends. Switch to **Do nothing**, or test fixed minutes in incognito |
| Missing after switching store language | Add the timer as an app block |
| Missing on another store domain | Possibly caching; contact support |
| Two timers stacked | Two app blocks or snippets with different Timer IDs on one template |
| Wrong timer on a page | Only one automatic timer shows per placement, and tag-matched timers are used first |

## Countdown timer not showing on mobile

Run the same checks, then test the published theme on a real phone, not only the editor preview. If alignment is off, set product page and landing page timers to the **Standard** layout. On a top bar, text and timer shrink at 620px and below and center at 430px and below. A sticky top bar can overlap your header; if it does, turn off **Stick to top while scrolling**.

## What counts as a view?

A view is each time a timer loads on your live storefront, not a unique visitor, so refreshes count again. Theme editor and Preview mode loads don’t count. Views reset on the 1st of each month.

| Plan | Monthly views |
| --- | --- |
| Free | 1,000 |
| Starter | 10,000 |
| Essential | 50,000 |
| Professional | Unlimited |

**Plan note:** according to the developer’s pricing page (December 2026), Starter is $6.99, Essential $9.99 and Professional $29.99 a month, with 20% off annual billing.

## Why were my timers unpublished?

- The app warns you as you approach your limit.
- Once you go over, it blocks publishing new timers and shows an upgrade banner. It doesn’t upgrade your plan or charge for extra views.
- If you stay over for about three days, published timers are unpublished.
- After a downgrade or cancellation, timers using features the new plan lacks (cart, email, recurring, scheduled, translation, tag or geolocation) are unpublished. One FAQ says to unpublish them before downgrading.

**To get them back:** make sure your plan covers your views and features under **Apps → Essential Countdown Timer → Pricing plans**, then publish each timer again. They stay saved but aren’t restored automatically, even after the counter resets.

## Changing plans, annual billing and cancelling

- **Change plan:** in **Pricing plans**, pick **Monthly** or **Annual** (it preselects **Annual**), choose the plan, and approve the charge in Shopify’s billing window.
- **Annual by mistake:** choose the plan with **Billed Monthly**. The newer FAQ says the app doesn’t prorate or refund unused annual time; an older article says Shopify applies eligible credit.
- **Cancel:** choose **Choose this plan** on the Free card, or **Cancel subscription**. This stops future charges. Uninstalling also cancels a paid plan.
- **Charged after going back to Free:** review it in **Settings → Billing**. The app offers a 30-day money-back guarantee if you write to support within 30 days of subscribing.

## How Rosa uses it now

Rosa turned on the app embed in her January theme and noted to check its templates for app blocks before launch. She’s staying on Essential through the holidays and will check her views and decide on a plan once she knows which timers she still needs. That closes her setup, from a first free bar to email timers and country targeting.

## FAQ

### Why did my countdown bar disappear after I changed themes?

The app embed is set per theme. Turn on **Countdown Timer** under **App embeds** in the new theme.

### Will I be charged if I go over my view limit?

No. Timers are unpublished if you stay over the limit for about three days.

### Do unpublished timers come back automatically?

No. Make sure your plan covers them, then publish each timer again.

### How do I cancel Essential Countdown Timer?

Choose Free or **Cancel subscription** under **Pricing plans**, or uninstall the app.

**Back to the start:** [Shopify countdown timer series](/blog/shopify-countdown-timer-guide).
