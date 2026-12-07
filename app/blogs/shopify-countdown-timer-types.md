---
title: "Fixed-Date, Evergreen and Daily Countdown Timers"
description: "Part 5 of our Shopify countdown timer series: how to-date, fixed-minute and daily recurring timers work, plus scheduled starts, midnight and time zones."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Countdown Timer Guides"
tags: ["Essential Countdown Timer", "Countdown Timers", "Timer Types", "Tutorial"]
keywords: ["shopify countdown timer types", "evergreen countdown timer shopify", "daily recurring countdown timer", "shopify countdown timer midnight", "essential countdown timer daily recurring"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-countdown-timer-types.webp"
    alt: "Poster-style cover: three timer types listed as to a date, fixed minutes and daily recurring"
---

Shopify countdown timer types decide what a timer counts down to: one shared deadline, a personal clock for each visitor, or a window that repeats daily. This part explains the three types in Essential Countdown Timer Bar, scheduled starts, and which time zone the countdown follows.

We’re a Shopify agency, and we don’t build Essential Countdown Timer or have any tie to its developer. This series is an independent walkthrough based on [the app’s public help center](https://help.essential-apps.com/collection/1-essential-countdown-timer).

**Steps checked against the Essential Countdown Timer help center on December 7, 2026.** This is part 5 of our [Shopify countdown timer series](/blog/shopify-countdown-timer-guide).

## Rosa’s story

*Rosa is a fictional composite, not a real client: we made her up to show how a typical US store would set up countdown timers.*

In [part 4](/blog/shopify-product-page-countdown-timer), Rosa added a countdown to her product pages for the Ridgeway Roasters holiday gift sale, still on the Free plan.

Two jobs were left. Orders placed before 1 p.m. Pacific, Monday to Friday, ship the same day, and she wanted a timer counting down to that cutoff every weekday. She also wanted to build a countdown to her January subscription launch now and have it appear on its own after holiday shipping closes on December 18. Meanwhile, the app was warning her that her views were nearing the Free plan’s 1,000 a month.

Both features need Starter, which also raises the limit to 10,000 views a month, so she upgraded.

## Why it matters

Pick the wrong type and the timer can show a deadline that doesn’t match your real offer, such as a per-visitor clock for a shipping cutoff that’s the same for everyone.

## When to use it

- **One sale or launch with a set end:** countdown to a date, on a [bar](/blog/shopify-countdown-timer-announcement-bar) or [product page](/blog/shopify-product-page-countdown-timer).
- **A short offer that really is per visitor:** fixed minutes.
- **A daily dispatch or delivery cutoff:** daily recurring (Starter and up).
- **A campaign to prepare now and show later:** a scheduled start (Starter and up).

## Shopify countdown timer types compared

You choose the type under **Timer Type** on the **Content** tab.

| Type | What shoppers see | Options under **Once it ends** | Plan |
| --- | --- | --- | --- |
| **Countdown to a date** | Everyone counts down to the same end moment | **Unpublish timer**, **Show custom title**, **Do nothing** | Free |
| **Fixed minutes** | Each visitor gets their own countdown | Hide the timer for the buyer, **Repeat the countdown**, **Show custom title**, **Do nothing** | Free |
| **Daily recurring timer** | The same daily window, at the same moment for everyone | Hide the timer for the buyer, **Show custom title**, **Do nothing** | Starter |

## How to set up a countdown to a date, or schedule it to start later

1. On the **Content** tab, under **Timer Type**, select **Countdown to a date**.
2. Under **Timer starts**, choose **Right now**, or **Schedule to start later** (Starter and up) and set the start date. A scheduled timer stays hidden until its start.
3. Under **End date**, pick the date, hour, minute and AM or PM. The help center asks you to double-check AM and PM around midnight or noon.
4. Under **Once it ends**, choose what shoppers see at zero. **Unpublish timer** removes it from the storefront but keeps it saved.
5. Publish the timer.

## How the fixed-minutes (evergreen) timer works

Each visitor gets their own countdown, starting when the timer first appears in their browser. The browser saves it, so a 15-minute timer refreshed with 10 minutes left carries on from about 10. Clearing browser data, or switching browser or device, starts a fresh one, and so can changing the timer type or the number of minutes. (An older help article says a refresh restarts it; we’ve followed the newer FAQ and guides.)

If you choose to hide the timer when it ends, it won’t show again for that buyer. Test again in an incognito window or another browser.

A timer should mean something real: if it repeats or restarts for each visitor, make sure the offer it promotes actually ends when it says, and check the consumer-protection rules where you sell. This isn’t legal advice.

## How to set up a daily recurring timer for a shipping cutoff

Daily recurring timers need Starter or higher and work on product page, top bar and landing page timers.

1. On the **Content** tab, under **Timer Type**, select **Daily recurring timer**.
2. Under **Repeat on**, tick the days the timer should run, for example Monday to Friday.
3. Set the **Daily start time** and **Daily end time**. The timer shows only inside this window.
4. Under **Starts** and **Ends**, set the campaign dates; **Today** and **Never** repeat it indefinitely.
5. Choose what happens at zero: hide the timer, show a custom title such as “Today’s dispatch window has ended”, or do nothing.
6. Publish the timer.

Recurring timers have no days unit, and **Repeat the countdown** doesn’t apply to them.

## How to make a timer end at midnight every day

Use a daily recurring timer with all seven days under **Repeat on**, a 12:00 AM start and an 11:59 PM end. A 12:00 AM end means the start of the day, so the editor shows “Start time can not be later than end time”.

A fixed-minutes timer won’t do this: each visitor’s countdown starts when they first see it.

## Which time zone does the countdown use?

There’s no time zone setting, and the store’s time zone isn’t used. Times follow the computer or device used to set up the timer, and the countdown runs on each shopper’s device clock. A 1:00 PM end set up in Portland ends at 1:00 PM Pacific for everyone, so a Toronto shopper sees it end at 4:00 PM their time. Around daylight-saving changes, it can be an hour off for shoppers in other countries. For another region’s time, see [part 10](/blog/shopify-countdown-timer-targeting-translation).

**Plan note:** according to the developer’s pricing page (December 2026), Starter is $6.99 a month for up to 10,000 views, with a 7-day free trial.

## Good to know

- **Recurring timer not showing?** Check that today is ticked under **Repeat on**, the time is inside the window, the campaign dates are current, and the app embed is on.
- **One automatic timer per placement.** If several match a page, the app picks one by its targeting rules.
- **Downgrading** to Free unpublishes recurring and scheduled timers; you republish them yourself.
- **A wrong device clock** can show a shopper a wrong countdown.

## How Rosa uses it now

Rosa’s cutoff timer runs Monday to Friday, 6:00 AM to 1:00 PM, hidden outside that window, placed under the product price with **Custom position** and an app block. Her holiday bar unpublishes on December 18, and a launch bar is scheduled to start the next day. She skipped fixed minutes: none of her offers end per visitor. Next, she wanted a homepage countdown.

## FAQ

### What’s the difference between fixed minutes and countdown to a date?

Fixed minutes gives each visitor their own countdown; a date countdown is shared.

### Does refreshing the page restart a fixed-minutes timer?

According to the newer help articles, no: the browser saves the countdown.

### Which plan do I need for a daily recurring timer?

Starter or higher, as do scheduled starts.

### Why won’t my daily timer end at 12:00 AM?

12:00 AM means the start of the day. Use 11:59 PM as the end time.

### Does the timer use my Shopify store’s time zone?

No. It uses the time zone of the computer used to set up the timer.

**Next:** [Put a Countdown Timer on Your Shopify Homepage](/blog/shopify-landing-page-countdown-timer).
