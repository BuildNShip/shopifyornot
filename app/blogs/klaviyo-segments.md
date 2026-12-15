---
title: "Klaviyo Segments: Examples for Shopify Stores"
description: "Build Klaviyo segments for a Shopify store: conditions, AND vs OR, consent filters, engaged, VIP, RFM, birthday and AI segments, plus list and segment limits."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Segmentation", "Email Marketing", "Shopify"]
keywords: ["klaviyo segments", "klaviyo segment examples", "klaviyo rfm segment", "klaviyo engaged segment", "klaviyo list vs segment"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-segments.webp"
    alt: "Poster-style cover for Klaviyo Segments: Examples for Shopify Stores"
---

Klaviyo segments decide who gets each campaign and which profiles enter segment-triggered flows. This guide covers how Klaviyo segments work, the condition types, the consent filter most stores forget, and the segment examples Shopify stores use most: engaged, VIP, repeat buyers, birthdays, RFM groups and persona segments. It ends with the limits on lists and segments.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** If Klaviyo isn’t connected to your store yet, start with the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She has one big list of everyone who ever signed up, and every campaign goes to all of it. Her regulars get the same first-order discount as people who haven’t opened an email in a year.

## Lists vs Klaviyo segments

[Klaviyo explains the difference](https://help.klaviyo.com/hc/en-us/articles/115005061447) this way:

- **Lists are static.** People join through sign-up forms, imports or by being added manually.
- **Segments are dynamic.** A segment is a set of conditions. It grows as profiles meet them and shrinks as they stop meeting them.

You can’t add people to a segment by hand, import into one, or point a sign-up form at one. Those jobs belong to lists. Klaviyo recommends [one main list per channel](https://help.klaviyo.com/hc/en-us/articles/360043947571), with segments doing the targeting.

Segments [update in close to real time](https://help.klaviyo.com/hc/en-us/articles/115005233488) when someone takes an action. When a profile qualifies or drops out only because time has passed (for example, “purchased in the last 30 days”), it’s added or removed once every 24 hours.

## Step 1: Create a segment

From [Getting started with segments](https://help.klaviyo.com/hc/en-us/articles/115005237908):

1. Go to **Audience > Lists & segments**.
2. Click **Create**, then select **Segment**.
3. Enter a name. If the **Create segment** panel opens, click **Create segment** to open the builder.
4. Add your conditions.
5. Click **Create segment**.

Large segments take a while to populate, so leave time before scheduling.

## Step 2: Pick your condition types

The [segment conditions reference](https://help.klaviyo.com/hc/en-us/articles/115005062847) lists these options:

- **What someone has done (or not done):** any tracked event, such as **Placed Order** or **Opened Email**, with a frequency and timeframe. Click the filter icon to narrow by event properties.
- **Properties about someone:** profile attributes, including custom properties.
- **Where someone is located**, **If someone is or is not in the EU (GDPR)** and **If someone is in or not in a list.**
- **If someone can or cannot receive marketing:** per channel (email, SMS or push).
- **Predictive analytics about someone:** such as predicted CLV, if your account meets the criteria.

Only top-level event properties can be segmented. For **Placed Order**, that includes **Value**, **Collections / Categories**, **Item Count**, **Items** and **Source Name**. Text values in event filters are case sensitive.

### AND vs OR

New conditions are joined with **OR** by default. **AND** means a profile must meet every condition; **OR** means any one is enough. Be careful with negative conditions: “Country doesn’t equal United States” **OR** “Country doesn’t equal Canada” matches everyone. Join them with **AND** instead ([AND vs. OR reference](https://help.klaviyo.com/hc/en-us/articles/360036534631)).

## Step 3: Add the consent condition

A segment pulls from every profile in your account, including people who never opted in. To target email subscribers only, add **If someone can or cannot receive marketing > can receive > email marketing**, click **Add filter**, and choose **Subscribed** under **because person**. Join it with **AND** ([segmenting on channel consent](https://help.klaviyo.com/hc/en-us/articles/19514751281307)).

Without the **Subscribed** filter, **can receive > email marketing** can include “never subscribed” profiles that have an email address and no global suppression, unless your account requires explicit email consent. Being on a list doesn’t confirm consent either.

The same condition handles SMS. Klaviyo’s examples include “subscribed to email but not SMS” (email **Subscribed** **AND** **cannot receive > text message marketing**), which makes a good audience for an SMS sign-up push.

## Klaviyo segment examples for Shopify

### Engaged email subscribers

Klaviyo’s [engaged segment](https://help.klaviyo.com/hc/en-us/articles/115000200072) is the one to send regular campaigns to:

- **can receive > email marketing > because person subscribed**
- **AND** **Opened Email** at least once in the last 30 days
- **OR** **Clicked Email** at least once in the last 30 days
- **OR** (optional) subscribed in the last 15 days, so brand-new subscribers aren’t left out

If you send less often, Klaviyo suggests a longer window, such as 60 days. To stop Apple Mail Privacy Protection from inflating opens, filter **Opened Email** so **Apple Privacy Open** is **False**.

![Klaviyo segment definition with a subscribed-to-email condition joined by AND to Opened Email or Clicked Email at least once in the last 30 days](/blog/klaviyo/klaviyo-segments-2.webp)
*Image: Klaviyo help center.*

### VIP customers

The [VIP article](https://help.klaviyo.com/hc/en-us/articles/115005065707) gives three versions, all over the last 365 days:

- **Big spenders:** **Revenue** (or **Placed Order Value**) is greater than a figure slightly above your average customer’s yearly spend.
- **Frequent purchasers:** **Placed Order** is greater than a number slightly above average orders per year.
- **Blended:** either one, joined with **OR**.

Keep the time limit, or you capture customers who have simply bought from you for years.

### Repeat purchasers

**Placed Order is at least 2 over all time** ([repeat purchaser segment](https://help.klaviyo.com/hc/en-us/articles/115005066067)). To narrow it to one product, filter **Placed Order** by **Items contains** and pick the product name.

### Birthday segments

First collect birthdays as a profile property, through a sign-up form, a CSV upload or your preference page. Then use **Properties about someone > Birthday**, set **Type** to **Date**, and choose **day is in the month of** with a month ([birthday segments](https://help.klaviyo.com/hc/en-us/articles/360054684072)).

### Persona segments

Klaviyo’s [persona article](https://help.klaviyo.com/hc/en-us/articles/360000407272) groups customers by recency, frequency and spend, with personas such as *High rollers*, *Nearly theres* (engaged but never bought) and *Lapsed high rollers*. Its starting guidelines: “recent” means within 4 months, “frequent” means 3 or more purchases.

### RFM segments (paid add-on)

[RFM properties](https://help.klaviyo.com/hc/en-us/articles/18193920339483) such as **Current RFM group** come from the RFM analysis in Advanced KDP or Personalization. Neither is part of the standard plan, and each needs a subscription or an active trial. The [RFM report](https://help.klaviyo.com/hc/en-us/articles/17797889315355) also needs at least 500 customers who have ordered, 180 days of order history, and orders in the last 30 days.

If you have it, use **Properties about someone > Current RFM group equals** a group such as *At risk* or *Champions*, and leave **Type** set to **Text**.

### AI-defined segments

Type a description in the condition selector, then choose your text under **Define with AI**. Klaviyo generates the conditions for you to review ([define segments with AI](https://help.klaviyo.com/hc/en-us/articles/18986425586715)). It needs a paid account, it isn’t available for accounts hosted in the EU, and you remain responsible for the final definition. Klaviyo’s sample prompts include “Engaged profiles last 30 days.”

![Klaviyo segment builder with a plain-language prompt typed in and the Define with AI option shown below it](/blog/klaviyo/klaviyo-segments-1.webp)
*Image: Klaviyo help center.*

To go further with RFM groups, including the report and flows for each group, see [Klaviyo RFM Analysis: Segments and Flows by Customer Value](/blog/klaviyo-rfm-analysis). For the birthday flow, see [Klaviyo Birthday, Price Drop and Replenishment Flows](/blog/klaviyo-lifecycle-flows).

## Klaviyo list and segment limits

From [List and segment limits](https://help.klaviyo.com/hc/en-us/articles/48218796985883), most accounts get:

| Item | Default limit |
|---|---|
| Lists | Up to 1,000 |
| Active segments | Up to 1,000 |
| Inactive segments | No limit |
| Criteria per segment | Up to 100 |
| New lists or segments in any 7 days | 1,250 of each |

Multi-value event filters share a limit of 500 values per segment. A banner appears on **Lists & segments** when you’re within 50 of a count limit. To free up room, delete unused lists or use **Deactivate segment**, which keeps the definition without counting against the active cap. Deleting or deactivating doesn’t reset the 7-day creation limit.

## Mistakes to avoid

- **Skipping the Subscribed filter.** Purchase-based segments such as VIP include people who never opted in. For a blended VIP segment, make sure the consent condition applies to both branches.
- **Mixing up OR with negatives.** Use **AND** to exclude several values.
- **Deleting a segment that’s in use.** Check the segment’s **Usage** tab first; it lists the flows and campaigns that use it.
- **Expecting a manual update to trigger flows.** Clicking **Update segment** refreshes membership, but it doesn’t add those members to segment-triggered flows.
- **Leaving out the time window.** VIP and engagement segments need one, or they fill up with lapsed customers.

Dana now sends regular campaigns to her 30-day engaged segment, gives her VIP segment early access instead of a discount, and uses “subscribed to email but not SMS” to invite email fans to texts.

## FAQ

### What is the difference between a list and a segment in Klaviyo?

A list is static: people join through forms, imports or manual adds. A segment is a set of conditions that updates automatically as profiles meet or stop meeting them.

### Do Klaviyo segments only include subscribers?

No. Segments pull from every profile in your account. Add **can receive > email marketing** with the **Subscribed** filter, joined with **AND**, to limit a segment to subscribers.

### How often do Klaviyo segments update?

In close to real time when someone takes an action. When membership changes only because time has passed, profiles are added or removed once every 24 hours.

### Can I use RFM segments on the standard Klaviyo plan?

No. RFM properties come from Advanced KDP or Personalization, which need a subscription or an active trial, plus enough order history for the RFM report.

### How many segments can a Klaviyo account have?

By default, up to 1,000 active segments and 1,000 lists, with no limit on inactive segments and up to 100 criteria per segment.

**Related:** [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow) · [Klaviyo Campaigns: A/B Tests and Smart Send Time](/blog/klaviyo-campaign-ab-testing) · [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
