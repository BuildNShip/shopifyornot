---
title: "Klaviyo RFM Analysis: Segments and Flows by Customer Value"
description: "Use Klaviyo RFM analysis to score Shopify customers by recency, frequency and spend, then build RFM segments, churn prevention and nurture flows by group."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "RFM", "Segmentation", "Email Flows", "Retention"]
keywords: ["klaviyo rfm", "rfm segments klaviyo", "rfm analysis report", "churn prevention flow klaviyo", "klaviyo rfm groups"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-rfm-analysis.webp"
    alt: "Poster-style cover for Klaviyo RFM Analysis: Segments and Flows by Customer Value"
---

Klaviyo RFM analysis scores each customer on recency (how recently they bought), frequency (how often) and monetary value (how much they spent), then sorts them into six groups, from *Champions* to *Inactive*. This guide covers the Klaviyo RFM report, how the groups are scored, building RFM segments, the three prebuilt RFM flows, discounting by group, and when to run more than one model.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** For a short intro to RFM segments alongside other segment types, see [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Some customers reorder beans every few weeks, others bought one bag a year ago, and every one of them gets the same 15% code. She wants to stop giving discounts to people who would buy anyway and focus them on regulars who are drifting.

## What you need for Klaviyo RFM

RFM isn’t part of Klaviyo’s standard marketing application. It needs an [Advanced KDP](https://help.klaviyo.com/hc/en-us/articles/17655007276059) or [Personalization](https://help.klaviyo.com/hc/en-us/articles/33789259613595) subscription, or an active trial of either ([How to avoid over-discounting using RFM groups](https://help.klaviyo.com/hc/en-us/articles/26978522793627)). On [Klaviyo’s pricing page](https://www.klaviyo.com/pricing), Personalization starts at $100/month and Advanced Klaviyo Data Platform at $500/month.

Your account also has to meet these data requirements ([Getting started with the RFM report](https://help.klaviyo.com/hc/en-us/articles/17797889315355)):

- At least 500 customers who have placed an order (not 500 profiles)
- An ecommerce integration such as Shopify, or orders sent by API
- At least 180 days of order history, with orders in the last 30 days
- Some customers with 3 or more orders

Only Owners, Admins, Managers and Analysts can open the report.

## Step 1: Open the RFM analysis report

1. Go to **Personalization > Customer insights > RFM analysis**.
2. Pick a model under **RFM scoring model**.
3. Set **Snapshot date 1** (start) and **Snapshot date 2** (end). The default compares 30 days ago with today.

The report has three cards ([source](https://help.klaviyo.com/hc/en-us/articles/17797889315355)):

- **Compare distribution of customers:** each group’s size at the start and end dates.
- **Group change over time:** **Map**, **Added or dropped** and **Percent change** tabs show who moved between groups.
- **Median performance:** median days since purchase, number of orders and order revenue per group.

![Klaviyo RFM report Group change over time map, showing customers moving between Champions, Loyal, Recent, Needs attention, At risk and Inactive between two dates](/blog/klaviyo/klaviyo-rfm-analysis-1.webp)
*Image: Klaviyo help center.*

## Step 2: Understand the scores and groups

Each customer gets a score of 1–3 on each dimension ([Understanding scoring and customer groups](https://help.klaviyo.com/hc/en-us/articles/17797937793179)). By default:

- **Recency:** 3 if the last purchase was within 180 days, 2 if within 365 days, 1 if longer.
- **Frequency and monetary value:** split at the 33rd and 66th percentiles of your customer data.

Only orders with a positive value count, so a 100%-discounted order is ignored. The three scores map to six groups:

| Group | Score combinations (R, F, M) | Klaviyo’s description |
|---|---|---|
| **Champions** | 333, 332, 323 | Your best customers |
| **Loyal** | 321, 322, 331, 232, 233 | Valuable, engaged repeat buyers |
| **Recent** | 312, 313, 311, 222, 223 | Bought recently, but not often |
| **Needs attention** | 213, 221, 123, 132, 133 | Valuable, but hasn’t bought recently |
| **At risk** | 231, 212, 122, 131, 211 | Not recent, low or medium spend |
| **Inactive** | 111, 112, 113, 121 | Lapsed, infrequent customers |

Click **Edit** to change thresholds, the **Time frame cutoff** (all time, or the last 12, 24 or 36 months) or the **Conversion metric**. Klaviyo requires **Preview** before **Save**.

## Step 3: Build RFM segments in Klaviyo

RFM adds three profile properties: **Current RFM group**, **Previous RFM group** and **RFM group last changed** ([How to build a segment using RFM properties](https://help.klaviyo.com/hc/en-us/articles/18193920339483)).

1. In **RFM analysis**, scroll to the **RFM segments** card and click **Create segment**. If it says **Generate segments**, go to **Audience > Lists & segments** and select **Create > Segment** instead.
2. Choose **Properties about someone**, then **Current RFM group** or **Previous RFM group**.
3. Choose **equals** or **does not equal**, select a group under **Value**, and leave **Type** set to **Text**.
4. Join groups with **OR** (for example, *Inactive* OR *At risk*).
5. Optional: add **AND RFM group last changed**, with **Type** set to **Date** and **is in the last 30 days**, to catch recent movers.
6. Click **Create segment**.

Properties refresh nightly, so a purchase made today may not change someone’s group until tomorrow.

## Step 4: Turn on the RFM flows

Klaviyo documents three segment-triggered flows, each built on a segment from Step 3. In each case, go to **Flows > Create flow**, search the flow library, pick the segment, customize the emails and turn the flow on with **Review and turn on**.

| Flow | Segment | Library search |
|---|---|---|
| Churn prevention | **Current RFM group** equals *Inactive* | **Churn Prevention** (segment-triggered version) |
| Nurture recent customers | equals *Recent* | **Nurture recent customers** |
| Reward champions | equals *Champions* | **Reward recent champions** |

Sources: [churn prevention](https://help.klaviyo.com/hc/en-us/articles/32652195725083), [recent customers](https://help.klaviyo.com/hc/en-us/articles/32786564072347), [champions](https://help.klaviyo.com/hc/en-us/articles/32756348967323).

Klaviyo suggests at least 2–3 days between added messages. For the churn flow, you can add **AND Placed Order equals 1 over all time** to reach only one-time buyers who went inactive.

### A custom retention flow

For *At risk* or *Needs attention*, Klaviyo walks through building one yourself ([How to create a retention flow](https://help.klaviyo.com/hc/en-us/articles/25408596027547)):

1. Create a segment where **Current RFM group** equals *At Risk* OR equals *Needs Attention*.
2. In **Flows**, click **Create flow > Build your own**, then choose the **Added to segment** trigger and your segment.
3. Set **Re-entry criteria**: **No re-entry**, **Allow re-entry** or **Allow re-entry after a time period**.
4. Add a welcome-back email, a 2–3 day delay, a second email, and optionally a third with a time-sensitive offer.
5. Click **Review and turn on**, choose **Live** or **Manual**, and save.

Moving between the two groups while staying in the segment doesn’t restart the flow.

## Step 5: Personalize content and discounts by group

You don’t need a flow per group. Klaviyo describes two ways to vary one message ([How to avoid over-discounting](https://help.klaviyo.com/hc/en-us/articles/26978522793627)):

- **Show/hide logic in an email.** Select the coupon or product block, open **Display**, choose **Personalize for multiple audiences**, and add a variant per group with a condition like `person|lookup:'Current RFM group' == 'Champions'`. Click **Add fallback** for everyone else, including profiles with no RFM data.
- **A split in a flow.** Drag **Split** from **Logic**, then set each path to **Properties about someone > Current RFM group > equals** a group. Older accounts may show **Conditional split** instead, which still works.

![Klaviyo post-purchase flow using conditional splits on Current RFM group to send Champions and Inactive customers different emails](/blog/klaviyo/klaviyo-rfm-analysis-2.webp)
*Image: Klaviyo help center.*

On discounts, Klaviyo suggests smaller discounts, or none, for *Champions* and *Loyal*, or codes that reward actions like leaving a review. For *At risk* and *Needs attention*, test larger ones. To compare groups, run a **Funnel analysis** per RFM segment, or send each group a different static code and report on **Discount Codes**.

For product picks, Klaviyo’s examples are higher-value items for *Champions* and *Loyal*, and lower-cost items or bestsellers for *Inactive* and *At risk* ([How to personalize product recommendations by RFM group](https://help.klaviyo.com/hc/en-us/articles/26365073803675)).

## Step 6: Add a second model if your customers buy differently

You can run up to 4 RFM models per account, each with its own conversion metric and thresholds ([How to create multiple RFM models](https://help.klaviyo.com/hc/en-us/articles/55365449650459)). Click **Create new model** in **RFM analysis**. Klaviyo suggests one when you sell subscriptions alongside one-time purchases, mix in-store or wholesale orders with online ones, or run distinct product lines.

Each model needs its own 500 qualifying customers. You can’t delete or deactivate a model yet, and Klaviyo builds the prebuilt RFM segments for your first model only.

## Mistakes to avoid

- **Changing settings without checking dependents.** A new metric, cutoff or threshold can change group membership and resets **Previous RFM group** to *Unknown*.
- **Expecting existing members to enter new flows.** Turning a segment-triggered flow on doesn’t add people already in the segment. Use [add past profiles](https://help.klaviyo.com/hc/en-us/articles/360049924272).
- **Skipping the fallback.** Without one, profiles without RFM data don’t see the personalized block.
- **Treating RFM as engagement.** Groups reflect purchases. Klaviyo says to check email engagement separately.
- **Letting subscriptions skew the scores.** Shopify includes subscription orders in **Placed Order**. A [custom metric](https://help.klaviyo.com/hc/en-us/articles/18194102384539) can filter them out.

Dana uses the first-order discount only for *At risk* and *Needs attention*. *Champions* get early access to new roasts and a review request instead.

## FAQ

### Is Klaviyo RFM included in the free or standard plan?

No. It needs an Advanced KDP or Personalization subscription or active trial, plus enough order data.

### How often do RFM groups update?

Profile properties refresh nightly. After you change RFM settings, Klaviyo says profile changes appear within 2 hours.

### What’s the difference between RFM groups and the winback flow?

A [winback flow](/blog/klaviyo-winback-flow) triggers on time since the last order. RFM flows trigger when someone joins a group, which also factors in frequency and spend.

### Can a customer be in two RFM groups at once?

Only across models. With multiple models, a customer can be *Champions* in one and *At risk* in another.

**Related:** [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments) · [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow) · [Klaviyo Flow A/B Testing: What to Test and How](/blog/klaviyo-flow-ab-testing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
