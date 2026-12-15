---
title: "Klaviyo Campaigns: A/B Tests and Smart Send Time"
description: "Klaviyo A/B testing for Shopify campaigns: build a campaign, test subject lines or content, read win probability, run Smart Send Time and compare benchmarks."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Campaigns", "A/B Testing", "Email Marketing", "Shopify"]
keywords: ["klaviyo a/b testing", "klaviyo campaign", "klaviyo smart send time", "klaviyo audience optimization"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-campaign-ab-testing.webp"
    alt: "Poster-style cover for Klaviyo Campaigns: A/B Tests and Smart Send Time"
---

Klaviyo A/B testing lets you send two or more versions of a campaign to part of your list and send the winner to everyone else. It’s built into the campaign wizard, so this guide starts with creating a Klaviyo campaign, then covers subject line and content tests, reading results, Smart Send Time, and the paid send-time and audience tools. Klaviyo’s pricing page lists A/B testing on its paid plans, not the free plan.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Not warmed up yet? Read [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) first.

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She sends a weekly newsletter to about 9,000 subscribers and can’t tell whether her playful subject lines or plain ones get more opens, or whether her Sunday morning send time is helping.

## Step 1: Create the campaign

From [How to create and send an email campaign](https://help.klaviyo.com/hc/en-us/articles/115005054847):

1. Go to **Campaigns** and click **Create campaign** (or **View library** for pre-built drafts).
2. Name it, choose **Single channel** and **Email**, then click **Continue**.
3. Under **Send to**, pick lists or segments (up to 25). Klaviyo recommends sending mainly to engaged subscribers.
4. Optional: use **Don’t send to** for exclusions, and turn on Smart Sending to skip people who recently got an email. Smart Sending’s email window defaults to 16 hours ([Smart Sending](https://help.klaviyo.com/hc/en-us/articles/115002779311)).
5. Click **Next**, then set the subject line, preview text, sender name and sender email, and build the email.

## Step 2: Set up Klaviyo A/B testing on the campaign

From [How to A/B test an email campaign](https://help.klaviyo.com/hc/en-us/articles/115005228148):

1. On the message step, click **Create A/B test** above the subject line field. Klaviyo creates a second, identical variation.
2. Give each variation a descriptive **Variation name**.
3. In **A/B test setup**, choose **Test content** or **Test send times**.
4. Edit one variation, changing only one thing. You can **Clone** more variations, but Klaviyo recommends 2.

**AI subject lines.** Instead of building variation B yourself, enter a subject line, pick a template, and choose an option under **Generate a variation to A/B test**: **Personalization vs no personalization**, **Short vs long**, **Question vs statement** or **Emoji vs no emoji**. Variation A keeps your original.

**Send-time tests** keep content identical and give each variation its own **Send date** and **Send time**. They go to 100% of recipients, so there’s no winner send afterward.

## Step 3: Choose the winning metric and test size

![Klaviyo’s Content test settings with Open rate, Click rate and Placed order rate as winning metrics, and a 100% test size split 50/50 between variations A and B](/blog/klaviyo/klaviyo-campaign-ab-testing-1.webp)
*Image: Klaviyo help center.*

Pick the metric that decides the winner:

- **Open rate:** for subject lines, preview text and sender name.
- **Click rate:** for content such as button size or color.
- **Placed order rate:** for content aimed at conversions. It’s only available if your account has a *Placed Order* metric.

Then set the test size and duration. Klaviyo’s example: with a 40% test size and a 6-hour duration, 20% get variation A, 20% get variation B, and the other 60% get the winner after 6 hours. To send in each recipient’s local time zone, the test size must be 100%.

Accounts with at least 400,000 total profiles can also choose **Personalized variations for each recipient**, where Klaviyo predicts which variation each remaining recipient should get. Everyone else gets the standard winning-variation test.

Finish with **Next**, review, then **Schedule or send**.

## Step 4: Read the results

Open the campaign’s **A/B test results** tab ([reviewing A/B test results](https://help.klaviyo.com/hc/en-us/articles/360052794352)). The **Test overview** shows:

- **Winning variation** and **Status**.
- **Win probability:** how likely the winner truly performed best once random chance is accounted for.
- **Lift:** how much better the winner did, relative to the other variation.
- **Winning metric:** the winner’s actual rate.

A result is labeled statistically significant when win probability is above 90% and each variation has more than 50 successful email deliveries. Results can also be promising (repeat the test), inconclusive or not significant.

Lift isn’t the same as the gap in rates. In Klaviyo’s example, a 5% click rate against 4% is a 1-point difference but a 25% lift.

To end a running test early, go to **A/B test results**, open the menu next to a variation and click **Choose as winner**, then **Choose winner**. That only works when the test size is under 100%.

Flows have their own A/B tests, for emails, SMS and whole branches. See [Klaviyo Flow A/B Testing: What to Test and How](/blog/klaviyo-flow-ab-testing).

## Smart Send Time

![Klaviyo’s Schedule or send window with Smart send time selected as the type, a Test name dropdown and a Focused send type](/blog/klaviyo/klaviyo-campaign-ab-testing-2.webp)
*Image: Klaviyo help center.*

Klaviyo Smart Send Time finds the hour your audience is most likely to open, sending in each recipient’s local time ([understanding Smart Send Time](https://help.klaviyo.com/hc/en-us/articles/360029794371)). The catch is size: exploratory and focused sends need a campaign of at least 12,000 recipients, and your account needs at least 12,000 emailable profiles ([Smart Send Time tests](https://help.klaviyo.com/hc/en-us/articles/360049073691)).

It runs in 3 phases:

1. **Exploratory:** sends over 24 hours, randomly assigning each recipient an hour. In the scheduler, choose **Smart send time**, then **Exploratory (spread over 24 hours)** under **Send type**.
2. **Focused:** splits recipients into the recommended time, 2 hours before and 2 hours after.
3. **Optimal:** sends at the chosen time in each time zone, for an audience of any size.

How many exploratory sends you need depends on recipients:

| Recipients | Exploratory sends |
| --- | --- |
| 12,000–17,999 | 4–5 |
| 18,000–23,999 | 3–4 |
| 24,000–47,999 | 2–3 |
| 48,000–71,999 | 1–2 |
| Over 72,000 | 1 |

Klaviyo waits until the email attribution window (5 days by default) has passed after the final send before analyzing a campaign. View progress under **Campaigns**, the 3-dot menu, **Smart Send Time report**. Smart Send Time is email only, and you can’t use it with an A/B test or a follow-up message.

## Personalized Send Time and Audience Optimization

Both need the Personalization or Advanced KDP package, which Klaviyo bills separately from the standard app. The pricing page lists Personalization starting at $100 a month.

**[Personalized Send Time](https://help.klaviyo.com/hc/en-us/articles/45231714007323)** picks each recipient’s best hour within a window you set, rather than one time for everyone. In **Schedule or send**, choose **Personalized send time**, pick a date from tomorrow onward and set the **Sending window** (SMS stays within 11:00 AM–8:00 PM). A control group gets a non-personalized time so Klaviyo can report lift. To combine it with a content A/B test, set the test size to 100%.

**[Audience Optimization](https://help.klaviyo.com/hc/en-us/articles/48320692341019)** sits in the campaign’s audience step. **Skip** removes profiles based on predicted engagement, conversion and unsubscribe risk; **Add**, where shown, includes likely engagers outside your lists. A profile that hasn’t received a campaign on a channel in 30 days can be considered for that channel again. Removed profiles appear under **Recipient activity > Optimized**.

## How your campaign compares: Klaviyo’s benchmarks

Klaviyo publishes [campaign benchmarks](https://help.klaviyo.com/hc/en-us/articles/360033669492) as revenue per recipient (attributed revenue divided by delivered emails), grouped by annual revenue and average order value. For a store with $1–1M in revenue and a $28–$37 AOV, it lists $0.02 at the 25th percentile, $0.05 at the median and $0.15 at the 75th. Find your own row before comparing.

## Tips from Klaviyo’s docs

From [Best practices for A/B testing](https://help.klaviyo.com/hc/en-us/articles/360045012632):

- **Write a hypothesis first:** what you expect to change and why.
- **Test 1 variable at a time,** or you won’t know what caused the difference.
- **Use no more than 4 variations,** since each one needs more audience.
- **Don’t edit a live test.** For a campaign already sending, cancel the remaining send, then set up a new test.
- **Watch for inflated opens.** Apple Mail Privacy Protection prefetches the tracking pixel, so open-rate tests can count automatic opens.
- **Keep Smart Send Time away from deadlines.** It spreads delivery across time zones, so flash sales are a poor fit.

Dana’s list is under 12,000, so Smart Send Time isn’t available yet. She ran a **Question vs statement** subject line test on open rate with a 40% test size, and set a reminder to repeat it if the result came back only promising.

## FAQ

### Is A/B testing on Klaviyo’s free plan?

Klaviyo’s pricing page lists A/B testing on the Email and Marketing plans, not on Free.

### How many variations can a Klaviyo A/B test have?

You can clone more than 2, but Klaviyo recommends 2 for campaigns and no more than 4 per test.

### What’s the difference between Smart Send Time and Smart Sending?

Smart Send Time finds the best hour to send. Smart Sending skips people who received an email within a set window.

### Why can’t I see Smart Send Time?

Exploratory and focused sends need 12,000+ recipients and aren’t available with an A/B test or a follow-up email.

### When is an A/B result statistically significant in Klaviyo?

When win probability is above 90% and each variation has more than 50 successful deliveries.

**Related:** [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) · [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments) · [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
