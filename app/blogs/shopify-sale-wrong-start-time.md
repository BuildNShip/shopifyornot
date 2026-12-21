---
title: "Shopify Sale Started at the Wrong Time? Fix the Clock"
description: "Shopify discount start time wrong? See which time zone discounts, apps, themes and Flow each use, fix the live sale, and convert midnight for other countries."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Time Zones", "Scheduling", "Hype Discounts", "Troubleshooting"]
keywords: ["shopify discount start time wrong", "shopify sale started early", "shopify scheduled discount time zone", "change shopify store time zone"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-sale-wrong-start-time.webp"
    alt: "Poster reading “Wrong start time?” beside a checklist: your store – New York; shopper – London; gap – 5 hours; before – test it"
---

Is your Shopify discount start time wrong by a few whole hours? Then two clocks disagree. Shopify’s own discounts follow your store’s time zone, while some apps follow the computer you set them up on. Turn the sale off or on by hand now, then check which clock each part of the sale uses before you schedule the next one.

The gap is the clue. Five hours early or late usually means a time zone. A few minutes late usually means caching.

**Steps checked against Shopify’s Help Center and the Hype Discounts, Hype Cart and Valet docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters on New York time and has a growing list of customers in London. While visiting a roaster there, she scheduled a one-day sale from her laptop: midnight on Friday, in her discount app.

The sale prices went live at 7 PM on Thursday in New York, five hours early. Her announcement email was still set for Friday morning.

She had typed the right time. Her laptop was on London time.

## Fix a sale that’s live too early, or not live yet

**Too early:**

1. In your Shopify admin, open **Discounts** and click the discount.
2. Click **Deactivate**, then confirm. If an app made it, turn it off in the app.
3. Correct the start date and time before you turn it back on.
4. Decide about the orders already placed. Honoring them is usually simplest.

**Not started:**

1. Check the start date and time, including AM and PM.
2. If it should already be on, activate it now.
3. Test it in a private window, all the way to checkout.

One catch when you bring back an expired discount: Shopify says a [reactivated discount has no end date](https://help.shopify.com/en/manual/discounts/managing-discounts). Set the end date again, or the sale runs on.

If the times look right and it still doesn’t apply, the clock isn’t the problem. Go to our [discount fix list](/blog/shopify-discount-not-working).

## Shopify discount start time wrong? Check whose clock it uses

| Part of the sale | Time zone it uses | Where to check |
| --- | --- | --- |
| Shopify discounts | [Your store’s](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) | **Settings > General** |
| Products, collections and pages set to publish later | [Your store’s](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/future-publishing) | **Settings > General** |
| Shopify Rollouts | [Your store’s](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout) | **Settings > General** |
| A Shopify Flow scheduled workflow | [Your store’s, unless you pick another](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/scheduled-time) | The **Scheduled time** trigger |
| Hype Discounts campaigns | [Your computer’s](https://discount-docs.usehype.com/docs/schedule-pause-or-duplicate-a-campaign-4134438e-ff42-413c-9657-f5754c3404ad) | The label beside **Start Time** |
| Hype Cart schedules | [Your store’s](https://cart-docs.usehype.com/docs/activate-and-schedule-a-cart-113f484c-8d01-43b5-8d50-4aa3ed93a73b) | **Settings > General** |
| Themes scheduled with Valet | [Your browser’s, until you pick one](https://valet.rldocs.com/docs/choose-your-time-zone-961dc514-b933-43af-894b-cc57503210c2) | The time zone button at the top |
| Countdown timers | Depends on the app | The app’s help page |
| Email campaigns | Depends on the tool | The send screen |

We’re a Shopify agency, and we don’t build Hype Discounts, Hype Cart or Valet. This guide is an independent walkthrough based on their public documentation, starting with [Hype Discounts’ docs](https://discount-docs.usehype.com/).

Two rows deserve a second look:

- **Countdown timers.** Essential Countdown Timer, for one, uses the time zone of the computer you set it up on. Our [timer targeting guide](/blog/shopify-countdown-timer-targeting-translation) covers that.
- **Email.** Shopify’s page on [sending campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/create-campaigns) explains how to pick a send date and time, but it doesn’t say which time zone that follows. Schedule a small test to yourself first.

## Check your store’s time zone

1. Go to **Settings > General**.
2. Find **Store defaults** and read **Time zone**.
3. If it’s wrong, pick the right one and click **Save**.

These are the steps in Shopify’s [business settings guide](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings). A store set up from another country, or handed over by an agency, may still be on the wrong zone.

Don’t change it just to fix one sale. Everything in the table that says “your store’s” follows it. Shopify’s page doesn’t say what happens to discounts you’ve already scheduled, so after any change, open each scheduled discount, product and rollout and read its time again.

## Worked example: a New York store with London shoppers

A sale starts at one moment for the whole world. Only the clock on the wall differs. Here’s midnight in New York on three Fridays in 2027:

| Midnight Friday in New York | London | India |
| --- | --- | --- |
| March 5 | 5:00 AM | 10:30 AM |
| March 19 | **4:00 AM** | 9:30 AM |
| April 2 | 5:00 AM | 9:30 AM |

The middle row is the trap. US clocks go forward on [the second Sunday of March](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst), which is March 14 in 2027. UK clocks change on [March 28](https://www.gov.uk/when-do-the-clocks-change). For the two weeks between, London is four hours ahead of New York, not five. India doesn’t change its clocks, so the gap with New York moves by an hour twice a year.

So convert each date on its own. Don’t reuse the difference you worked out last month.

### “Midnight” for each country

If you promise London shoppers a midnight start, a single New York start time won’t do it. In Shopify, set **Eligibility** to **Markets** and make one discount per market:

1. Create the US discount for your US market. Start it at 12:00 AM Friday.
2. Duplicate it for the UK market. Start it at 7:00 PM Thursday, store time, which is midnight in London when the gap is five hours.
3. Set each end time the same way.

Shopify [requires each code to be unique](https://shopify.dev/docs/api/admin-rest/latest/resources/discountcode), so give each market its own. Or keep one start time and write the start time with its zone in your email: “Starts Friday, 12 AM New York time (5 AM in London).”

## If you sell from India

India Standard Time runs on the half hour, which is where the odd gaps come from. A Shopify store still set to New York time starts a “midnight” sale at 10:30 AM in India in winter and 9:30 AM in summer. If your store and shoppers are in India, set the store’s time zone to India and midnight means midnight.

## When it’s minutes, not hours

A short delay is a different problem. Hype says changes usually show within a few minutes and [can take up to 10](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949). **Clear Cache** in its **Settings** speeds that up.

Give yourself room: schedule the sale 15 minutes before the email goes out, not at the same minute.

## Test the schedule before the day

1. Create a small test discount on one low-traffic product, with a code only you know.
2. Set it to start ten minutes from now and end ten minutes later.
3. In a private window, try the code before, during and after.
4. If it starts at the right minute, your clock is right. If it doesn’t, you’ve found the gap safely.
5. Delete the test.

### Midnight checklist

- [ ] Store time zone read in **Settings > General**
- [ ] Zone label read in every app that has one
- [ ] AM and PM checked, since 12:00 AM is midnight at the start of the day
- [ ] End time set, as well as the start
- [ ] Theme, banner, timer and email all set to the same moment
- [ ] Clock changes checked for each country you sell to

For the full set-up of a scheduled campaign, see [how to schedule a sale](/blog/shopify-schedule-black-friday-sale). For the theme side, see [fixing a theme that went live at the wrong time](/blog/shopify-scheduled-theme-not-published).

## How Dana handles it now

Dana switched the campaign off, honored the early orders and set the start again, this time reading the zone in the label. She started it at 5:00 AM London time, which was midnight in New York.

Now she keeps one line at the top of her sale plan: “All times New York.” Next to each item she notes whose clock it uses. She also does her scheduling before she travels, not from a hotel.

Running the same hours every week? See [happy hour sales on autopilot](/blog/shopify-happy-hour-discount).

## FAQ

### What time zone do Shopify discounts use?

Your store’s time zone, set in **Settings > General**. Shopify’s example: with the store on Eastern time, a November 26 start date means 12:00 AM Eastern on November 26.

### Why did my Shopify sale start hours early?

It was probably scheduled on a different clock, such as a laptop in another country. Compare the store’s time zone with the zone shown in the app that made the discount.

### Can a Shopify sale start at midnight in every country?

Not with one discount. Each discount has a single start time. Make one per market, with the start converted to your store’s time zone.

### Does daylight saving affect a scheduled sale?

It changes the gap between countries. The US and UK switch on different dates, so the difference shrinks by an hour for part of March. Convert each sale date separately.

**Related:** [How to Schedule a Shopify Black Friday Sale](/blog/shopify-schedule-black-friday-sale) · [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish) · [Shopify Rollouts: Launches, Events and A/B Tests](/blog/shopify-rollouts)
