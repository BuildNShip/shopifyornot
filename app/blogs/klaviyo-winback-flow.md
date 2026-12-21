---
title: "Klaviyo Winback Flow and Unengaged Segments"
description: "Set up a Klaviyo winback flow for lapsed Shopify customers, find your buying cycle with predictive analytics, and build unengaged and sunset segments to suppress."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Flows", "Winback", "Segments", "Deliverability"]
keywords: ["klaviyo winback flow", "klaviyo unengaged segment", "klaviyo predictive analytics", "sunset flow klaviyo"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-winback-flow.webp"
    alt: "Poster-style cover for Klaviyo Winback Flow and Unengaged Segments"
---

A Klaviyo winback flow emails customers who bought from you once but haven’t come back within your normal buying cycle. It sits next to two other jobs: spotting subscribers who stopped opening your emails, and phasing out the ones who never will. This guide covers all three, using Klaviyo’s own segment definitions and flow steps.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.**

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. Plenty of customers bought one bag and disappeared, and her list has grown with subscribers who haven’t opened anything in months, which she suspects is hurting her inbox placement and her bill.

## Step 1: Work out your buying cycle

Klaviyo says the winback flow should only reach people who haven’t engaged for longer than your average buying cycle, and that cycle varies a lot by product ([How to create a winback flow](https://help.klaviyo.com/hc/en-us/articles/115002775192)).

To measure it for repeat customers:

1. Create a segment with **What someone has done (or not done)** > **Placed Order** > **is at least 2** > **in the last 2 years**.
2. Export it to CSV and average the *Average Time Between Orders* column.

### Klaviyo predictive analytics

That column comes from Klaviyo predictive analytics, which you’ll find in the **Predictive analytics** section of a profile’s **Metrics and insights** tab ([Understanding Klaviyo’s predictive analytics](https://help.klaviyo.com/hc/en-us/articles/360020919731)). Fields include historic, predicted and total CLV, **Churn risk prediction** (a percentage that rises as time passes between orders), **Avg time between orders** and **Expected date of next order**.

Your account has to qualify first:

- At least 500 customers who have placed an order (not cancelled, refunded or zero-value)
- An ecommerce integration such as Shopify, or orders sent by API
- At least 180 days of order history, with orders in the last 30 days
- Some customers with 3 or more orders

If you don’t qualify yet, Klaviyo suggests asking when a customer would need more of your product.

## Step 2: Build the Klaviyo winback flow

If you have an ecommerce integration, Klaviyo autopopulates a winback flow in your account. You can use it or pick another from the flow library. To build one yourself ([source](https://help.klaviyo.com/hc/en-us/articles/115002775192)):

1. Go to the **Flows** tab and click **Create Flow**.
2. Click **Create From Scratch**, name the flow and select **Create Flow**.
3. For the trigger, choose **All triggers > Metric > Placed Order**.
4. Add the profile filter **Placed Order zero times since starting this flow** and click **Save**.
5. Add a time delay a little longer than your average buying cycle.
6. Add an email below it, then add more delays and emails until you have the series.
7. Click **Review and turn on**, select **Live**, choose **Update status now** and click **Save**.

The filter stops the emails for anyone who orders again.

### What to send

Klaviyo recommends 3 emails per recipient:

- **Email 1:** short and light. Show three to six bestsellers or new releases, and consider an incentive. A **Product** block can pull them from a feed or from **Static > Add Products**.
- **Email 2:** remind them of the incentive, add urgency such as an expiry date, and show different products from the first email.
- **Email 3:** a last call to re-engage, update preferences or unsubscribe, with a prominent unsubscribe link. Klaviyo says it’s better for someone to unsubscribe than to ignore you or mark you as spam.

Klaviyo also suggests separate paths for VIPs, and moving replenishable products into a [replenishment flow](/blog/klaviyo-post-purchase-flow) instead.

### Ready-made audiences

Shopify accounts get default segments that fit this job ([Klaviyo’s default lists and segments reference](https://help.klaviyo.com/hc/en-us/articles/360024538231)):

- **Win-Back Opportunities:** can receive email marketing, at least 1 order ever, none in the last 180 days.
- **Churn Risks:** the same, plus at least 2 emails received and none opened in the last 90 days.

## Step 3: Create an engaged segment

Klaviyo recommends sending regular campaigns to an engaged segment ([How to create an engaged segment of email subscribers](https://help.klaviyo.com/hc/en-us/articles/115000200072)):

1. Go to **Audience > Lists & segments**, then **Create > Segment**.
2. Add **can receive email marketing because person subscribed**, then AND one of these, joined with OR:
   - **Opened email** at least once in the last 30 days
   - **Clicked email** at least once in the last 30 days
   - Optional: subscribe date in the last 15 days, so new subscribers count
3. Click **Create segment**.

If you send less often, Klaviyo suggests a longer window, such as 60 days. More on building these in [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments).

## Step 4: Create a Klaviyo unengaged segment

Klaviyo warns that sending to people who haven’t engaged in 3–6 months can push your emails into spam at Gmail, Yahoo and Outlook ([How to create an unengaged segment](https://help.klaviyo.com/hc/en-us/articles/32826141659675)).

1. Go to **Audience > Lists & segments** and select **Create > Segment**.
2. Add these conditions, joined with AND:
   - **Person can receive email marketing**
   - **Received Email** is at least 5 over all time
   - **Opened Email** 0 times in the last 90 days
   - **Clicked Email** 0 times in the last 90 days
3. Click **Create segment**.

![Klaviyo segment builder with the unengaged segment conditions: can receive email marketing, received at least 5 emails, and zero opens and clicks in the last 90 days](/blog/klaviyo/klaviyo-winback-flow-1.webp)
*Image: Klaviyo help center.*

Two refinements from Klaviyo: add **because person Subscribed** to limit it to actual subscribers, and on the **Opened Email** condition, click **Add filter** and set **Apple Privacy Open** to false. Apple Mail Privacy Protection inflates opens, which can keep inactive people out of the segment.

Exclude this segment from most campaigns. For profiles that have never opened, clicked or ordered, Klaviyo also describes a **Never Engaged** segment ([How to create a never engaged segment](https://help.klaviyo.com/hc/en-us/articles/115005078347)).

## Step 5: Run a sunset flow, then suppress

A sunset flow is a final attempt to re-engage inactive profiles before you suppress them ([How to create a sunset flow](https://help.klaviyo.com/hc/en-us/articles/360017518492)). Suppressed profiles can’t receive marketing email, but SMS and push aren’t affected.

**Create the sunset segment.** In **Audience > Lists & segments**, open the **Segment library** tab and select **Sunset (Email)**, then click **Create**. It finds profiles created at least 180 days ago that received at least 5 emails in the last 72 weeks but have never opened, clicked, visited, viewed a product, started checkout or ordered.

**Build the flow.**

1. In **Flows** > **Create flow**, search “sunset” and pick the “sunset unengaged subscribers” template.
2. Select your sunset segment as the trigger and click **Use template**.
3. Check the profile filters: **Opened Email** 0 times AND **Clicked Email** 0 times since starting this flow.
4. Keep it to 1 to 3 emails that invite people to stay or unsubscribe.
5. After the last email, add a grace period: 3 days if you send daily, or 7–10 days if you send less often.
6. Add a **Property update** action: **Create new property** named **Unengaged**, type **Boolean**, value **True**.
7. Click **Review and turn on**, select **Live** and save.

![Klaviyo sunset flow ending in a profile property update that creates Unengaged as True](/blog/klaviyo/klaviyo-winback-flow-2.webp)
*Image: Klaviyo help center.*

Existing segment members don’t enter automatically. Use **Add past profiles** on the trigger card and choose **At the beginning**.

**Suppress.** The property update doesn’t suppress anyone, and there’s no flow action for it. Create a segment where **Unengaged** is true, open its action menu on **Lists & segments**, choose **Suppress current members**, review the dialog, and confirm. Profiles that join later aren’t covered, so repeat this before future campaigns.

Suppression also matters for your bill. Klaviyo prices by active profiles, and on the free plan, profiles suppressed from email don’t count toward the limit ([Understanding how free and paid plans differ](https://help.klaviyo.com/hc/en-us/articles/360050759151)). See our [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify).

## Mistakes to avoid

- **Starting the winback too early.** Set the first delay a little longer than your buying cycle.
- **Treating predictions as exact.** Klaviyo says they work best averaged across many customers.
- **Counting Apple privacy opens as engagement.** Filter them out of your unengaged segment.
- **Assuming the sunset flow suppresses people.** It only tags them. You suppress the segment yourself.
- **Re-mailing sunset profiles in campaigns.** Klaviyo says repeated sends to them put your sending reputation at risk. Our [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) guide goes further.

Dana didn’t yet have the 500 ordering customers predictive analytics needs, so she estimated her cycle from how long a bag lasts, plus leeway. Campaigns now go to her engaged segment, and she suppresses sunset-tagged profiles monthly.

Not using Klaviyo? See [win-back discounts with Shopify’s own tools](/blog/shopify-win-back-discount).

## FAQ

### What triggers a Klaviyo winback flow?

**Placed Order**, with the profile filter **Placed Order zero times since starting this flow** and a first delay a little longer than your buying cycle.

### What does Klaviyo predictive analytics need?

At least 500 customers who have ordered, an ecommerce integration or API orders, 180 days of order history with orders in the last 30 days, and some customers with 3 or more orders.

### How do I define an unengaged segment in Klaviyo?

Klaviyo’s example: can receive email marketing, received at least 5 emails, and 0 opens and 0 clicks in the last 90 days. Adjust the window to your sending frequency.

### Does suppressing profiles stop SMS too?

No. Email suppression doesn’t affect SMS or push notifications.

**Related:** [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments) · [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) · [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
