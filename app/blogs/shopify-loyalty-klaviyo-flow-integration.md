---
title: "Connect Shopify Loyalty to Klaviyo and Flow"
description: "Part 15 of our Shopify loyalty series: connect Flits loyalty to Klaviyo for points reminders, award points with Shopify Flow and add Judge.me review points."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Integrations", "Tutorial"]
keywords: ["shopify loyalty klaviyo", "klaviyo loyalty points", "shopify flow loyalty", "Flits Klaviyo integration"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-loyalty-klaviyo-flow-integration.webp"
    alt: "Poster-style cover: “Loyalty data, every email” in olive beside rows sending points balance and tier changes to Klaviyo and Shopify Flow."
---

Connecting your Shopify loyalty program to Klaviyo means points and rewards can show up in the same emails as the rest of your marketing. Flits also has a Shopify Flow action that awards points from a workflow, and a Judge.me connection for review points. This last part covers all three, along with which steps you do yourself and which go through Flits’ support team.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 15 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 14](/blog/shopify-loyalty-migration-smile-io), Maya brought her customers’ 2024 Smile.io points into Flits, added on top of what they’d earned since.

All her other email runs through Klaviyo, but her loyalty emails were still going out from her Google Workspace inbox. The migration page’s **Sync data with marketing apps** toggle had done nothing, because Klaviyo wasn’t connected yet.

She decided to connect Klaviyo, send a points balance reminder from there, and see what Shopify Flow could take off Jonah’s plate.

## Why it matters

A loyalty program only works if customers remember it. When points data sits in your email platform, you can mention a customer’s balance in the emails they already get, instead of running a separate stream from a separate sender.

## When to use it

- **Your marketing email runs on Klaviyo:** connect it, covered here.
- **You want a points balance reminder campaign:** Klaviyo segments and campaigns, covered here.
- **You want expiry reminders without Klaviyo:** Flits’ own emails, in [part 11](/blog/shopify-loyalty-points-expiry).
- **You want to trigger points from a Shopify workflow:** Shopify Flow, covered here.
- **You want points for product reviews:** Judge.me, covered here. The review earning rule is in [part 2](/blog/shopify-loyalty-points-earning-rules).

**Plan note:** according to Flits’ pricing page (December 2026), Starter allows one active integration, Growth three, and Established unlimited, with Shopify Flow on Established. Flits’ Klaviyo article lists the integration for Growth and Established. One older article puts Klaviyo-sent notifications on a different plan, so confirm with Flits before you rely on them.

## How to connect Flits to Klaviyo

1. In Klaviyo, go to **Settings › Account › API keys** and copy a Private API key. Treat it like a password.
2. In Flits, go to **Integration**, find **Klaviyo** and paste the key into **API Key**.
3. Click **Connect**, then **Activate**.

## How to send loyalty emails through Klaviyo

Flits can send credit-activity emails through Klaviyo using a “Flits Flow” in your Klaviyo account. This one isn’t self-serve.

1. In Klaviyo, go to **Settings › Users › Add new user**.
2. Invite support@getflits.com with the **Manager** role.
3. Email Flits’ client success team to set up the Flits Flow.

The docs call this a highly technical process and recommend leaving it to Flits’ team. Adding them as a Manager gives that team access to your Klaviyo account, so decide whether you’re comfortable with that first.

## How to send a points balance reminder from Klaviyo

This part you can do yourself with Klaviyo segments and a campaign.

1. In Klaviyo, go to **Audience › List and Segment**, create a new segment, and give it a name, a tag and a definition for the customers you want to reach.
2. Go to **Campaigns** and click **Create Campaign**. Name it and pick or create a tag.
3. Select your segment, set your preferences and click **Save & Continue Content**.
4. Build the email. For the balance, add the dynamic property the docs name **Flits Store Credit**. They note this isn’t the same as store credit refunds.
5. Click **Review & Send Campaign**, then **Schedule** or **Send Now**.

Points expiry also connects here. The thresholds you set in [part 11](/blog/shopify-loyalty-points-expiry) time the points-expiry event Flits sends to integrations.

## How to award loyalty points with Shopify Flow

The Flow action tells Flits when to award points. Your existing earning rules still decide how many.

1. In Flits, go to **Loyalty Program › Settings › Integrations › Shopify Flow** and click **Integrate**.
2. Click **Open Shopify Flow** and create a workflow with the trigger from the table below.
3. Add the **Award Flits Loyalty Points** action and save the workflow.
4. Back on the Flits page, copy the **Flits API Token**, **Activity Type** and **Identifier ID** into the action’s fields.
5. On the same Flits page, enable the matching activity: **Order Points**, **Customer Signup Points** or **Newsletter Subscription Points**.
6. Test with one order or signup before relying on it.

| Activity | Shopify Flow trigger | Identifier ID |
| --- | --- | --- |
| Order placed | **Order Created** or **Order Paid** | `{{order.id}}` |
| New customer signup | **Customer Created** | `{{customer.id}}` |
| Newsletter subscription | **Customer subscribed to email marketing** | `{{customer.id}}` |

Points are awarded only when the activity is enabled in Flits and the workflow is on. A mismatched trigger, activity type and identifier means the reward won’t process.

One catch for Klaviyo users: the newsletter trigger fires only for your store’s own signup form or the Shopify Forms app, not for third-party forms or email apps.

## How to give review points with Judge.me

1. In Flits, set up the **Product Review** rule under **Loyalty Program › Earning Rules** and make sure Loyalty & Rewards is **Active**.
2. In Flits, go to **Settings › Integration**, find **Judge.me** and click **Connect**.
3. In Judge.me, go to **General settings › Integrations**, search for Flits and click **Connect**.
4. Select **Enable Flits** and save.
5. Set **Reward Conditions** in Judge.me so both apps agree on who qualifies.

The review points rule is listed for Growth and Established.

If Judge.me isn’t collecting reviews yet, start with [how to add reviews to Shopify with Judge.me](/blog/judgeme-setup-shopify). Its other loyalty, Klaviyo and Flow connections are in our [Judge.me Klaviyo and Shopify Flow guide](/blog/judgeme-klaviyo-shopify-flow).

## Other integrations

Flits’ integration list covers point of sale, email and SMS, reviews (Judge.me, Loox and others), subscriptions, shipping and returns, checkout and mobile apps. Some are marked as available on request. Brands on Enterprise can ask for custom integrations.

## Good to know

- **The Flow integration supports three activities:** order placed, customer signup and newsletter subscription.
- **You don’t set point values in Flow.** Flits uses your earning rules.
- **Downgrading** asks you to deactivate extra integrations first; nothing is turned off automatically.
- **Klaviyo-sent loyalty emails need Flits’ team** to set up the Flits Flow.

## How Maya uses it now

Maya connected Klaviyo and built a segment for customers with a balance, with a reminder email that leads with refills. She asked Flits’ team about the Flits Flow for loyalty emails, and kept her Flits expiry reminders running in the meantime. In Shopify Flow, she set up **Customer Created** for sign-up points and tested it with one account. Newsletter points stayed off Flow, because her signup popup is a Klaviyo form.

That’s the full setup: points, redemption, VIP tiers, referrals, store credit, POS, expiry, wishlist, accounts, migration and email. She hasn’t judged results yet. After the holidays, she’ll look at the program’s numbers and start planning [BFCM 2027](/blog/bfcm-loyalty-marketing-calendar) from there.

For Klaviyo itself, including pricing by active profiles and the free plan, see our [Klaviyo review](/blog/klaviyo-review-shopify); [Klaviyo segments](/blog/klaviyo-segments) covers building VIP and lapsed-member audiences.

## FAQ

### Does Flits integrate with Klaviyo?

Yes. Paste a Klaviyo Private API key under **Integration › Klaviyo**, click **Connect**, then **Activate**.

### Can I send a loyalty points reminder email from Klaviyo?

Yes. Build a segment, create a campaign and add the **Flits Store Credit** property to show the balance.

### What can Shopify Flow do with Flits loyalty?

It can award Flits points on order placed, customer signup or newsletter subscription, using the **Award Flits Loyalty Points** action.

### Why isn’t my Flow newsletter reward working?

The **Customer subscribed to email marketing** trigger only fires for your store’s own signup form or Shopify Forms. Signups from third-party forms won’t trigger it.

### How do I give loyalty points for Judge.me reviews?

Set up the **Product Review** earning rule in Flits, connect Judge.me from both apps, and set matching **Reward Conditions** in Judge.me.

**Back to the start:** [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).
