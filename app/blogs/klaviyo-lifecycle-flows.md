---
title: "Klaviyo Birthday, Price Drop and Replenishment Flows"
description: "Build a Klaviyo birthday flow, a price drop flow, an SMS-ready replenishment flow and cross-sell flows for a Shopify store, using Klaviyo’s documented settings."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Flows", "Birthday Flow", "Price Drop", "Replenishment"]
keywords: ["klaviyo birthday flow", "klaviyo price drop flow", "klaviyo replenishment flow", "klaviyo cross-sell flow"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-lifecycle-flows.webp"
    alt: "Poster-style cover for Klaviyo Birthday, Price Drop and Replenishment Flows"
---

A Klaviyo birthday flow, a price drop alert and a well-timed reorder reminder are three of the easiest automations to justify, because each one fires on something the customer cares about. This guide builds all three, then adds the upsell and cross-sell flows Klaviyo documents, including the dynamic version that uses each customer’s predicted cross-sell date.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** Back in stock alerts are covered in [Connect Restock Alerts to Klaviyo and Shopify Flow](/blog/shopify-back-in-stock-klaviyo-flow), and sunset flows in [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her customers buy bags that last a few weeks, browse her pricier grinders without buying, and never hear from her on their birthday. She wants flows that reach them at those moments without adding more campaigns.

## Step 1: Collect birthdays

A birthday flow needs a birthday stored as a profile property. Klaviyo lists three ways to get it ([How to build a birthday flow](https://help.klaviyo.com/hc/en-us/articles/360054242492)):

- A date field on a sign-up form
- A CSV import
- Your ecommerce integration, if the platform already stores birthdays

The date must be in an accepted format, such as YYYY-MM-DD or MM/DD/YYYY, or it won’t show up as a trigger option. Sign-up forms convert DD-MM-YYYY and DD/MM/YYYY automatically ([date property-triggered flows](https://help.klaviyo.com/hc/en-us/articles/360002732652)). For birthday-month segments, see [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments).

## Step 2: Build the Klaviyo birthday flow

1. In **Flows**, click **Create flow**. The library has pre-built birthday flows, or click **Build your own** and choose the **Date property** trigger.
2. Pick the property that holds birthdays. At least one profile must have it for it to appear.
3. Choose to start on or before the birthday.
4. Set the time of day. Klaviyo recommends earlier in the day with **Recipient’s Local Timezone**, and **Yearly** for how often it repeats.
5. Click **Save**. If you start before the date, a target date delay appears, marking the birthday itself.
6. Add your messages. Set them to **Live** to send automatically; **Manual** messages need approval.

Klaviyo’s example sends an email a week before the birthday, then on the day uses a conditional split: an SMS for people who can receive SMS, an email for everyone else.

![Klaviyo birthday flow with an email a week before, a Wait until person’s Birthday step, and a split into SMS and email on the day](/blog/klaviyo/klaviyo-lifecycle-flows-1.webp)
*Image: Klaviyo help center.*

For a half-birthday message, start the flow 6 months before the birthday. Delays placed before the target date count down to it; delays after it work like normal delays ([time delays in date property flows](https://help.klaviyo.com/hc/en-us/articles/360054705431)).

## Step 3: Set up a Klaviyo price drop flow

A price drop flow tells people when something they viewed or added to checkout gets cheaper. It works with Shopify catalogs and only triggers for in-stock items ([How to create a price drop flow](https://help.klaviyo.com/hc/en-us/articles/4404249033755)).

1. Go to **Flows > Create flow > Build your own**, name the flow and click **Create flow**.
2. Select **All triggers > Price drop**.
3. Set the drop needed to trigger, as an amount or a percentage.
4. Under **Price drop profile requirements**, choose started checkout, viewed the product, or both. Checkout reaches fewer people who are more likely to convert.
5. If **Filter by favorites** appears, choose **All customers**, **Only if favorited** or **Only if not favorited**.
6. Optionally set the lookback under **Select a time period**: 30 days by default, or 1 to 90 days.
7. Click **Next**, then **Save** and **Confirm and save**.
8. Add a message directly after the trigger, plus any splits and follow-ups.
9. Click **Update status**, choose **Live** and save.

Anyone who bought the item in that period doesn’t enter, at full price or not. To send texts first, add a conditional split after the trigger that checks SMS or WhatsApp consent. To treat browsers and customers differently, split on past orders and add a delay before the customer path. For different rules by price, such as $2 off items under $20, build separate flows with trigger filters.

To preview `original_price` and `reduced_price` variables, set a message to **Manual** and trigger a real drop first: price drop events only register while the flow is live or manual. The trigger card also opens a **View price drop report**, exportable as CSV.

## Step 4: Add SMS to your Klaviyo replenishment flow

Our [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow) covers the basic replenishment flow: a **Placed Order** trigger with the filter **Placed Order zero times since starting this flow**. Here’s how Klaviyo adds SMS to it ([How to use SMS in replenishment flows](https://help.klaviyo.com/hc/en-us/articles/16318679373595)):

1. Open the flow and add a conditional split after the first time delay.
2. Set it to **If someone can or cannot receive marketing > can receive > text message marketing**.
3. Put an SMS on the YES path.
4. Drag the NO path’s rejoin to below the SMS.
5. Add a **1 day** time delay under the rejoin, then move your existing email below it.
6. Click **Update status**, choose **Live** and **Update status now**, and save.

Klaviyo’s timing advice: remind people when they’re low but not out, and allow for shipping, so around day 20 on a 30-day cycle. It suggests 1–2 messages per recipient at most.

To go further, Klaviyo describes three splits:

- **Timing test:** a **Random sample > 50%** split with different delays, such as 1 day versus 5 days. Klaviyo can’t pick a winner automatically here, so compare click and conversion rates yourself.
- **Order value:** a trigger split on **$value** is at least 100, with an incentive or different timing for bigger orders.
- **One-time vs repeat:** a split on **Placed Order is at least 2 over all time**, with an incentive for first-time buyers.

![Klaviyo replenishment flow with a trigger split on order value of at least 100, then SMS consent splits leading to SMS and email](/blog/klaviyo/klaviyo-lifecycle-flows-2.webp)
*Image: Klaviyo help center.*

## Step 5: Build an upsell or cross-sell flow

For a cross-sell, trigger on **Placed Order** or **Fulfilled Order** ([How to create an upsell or cross-sell flow](https://help.klaviyo.com/hc/en-us/articles/115002775212)). Klaviyo’s built-in product review / cross-sell flow uses **Fulfilled Order** and sends 14 days later. Add the profile filter **Fulfilled Order zero times since starting this flow**.

For an upsell, such as steering a shopper toward a pricier product, Klaviyo suggests a **Viewed Product** trigger. In both cases, a trigger filter for a category or collection and a product feed keep recommendations relevant.

## Step 6: Try the dynamic cross-sell flow

This flow triggers on each profile’s **Best cross-sell date**, from the product analysis report. It needs [Advanced KDP](https://help.klaviyo.com/hc/en-us/articles/17655007276059) or Personalization, including during a trial, which aren’t part of Klaviyo’s standard marketing plan ([dynamic cross-sell flow](https://help.klaviyo.com/hc/en-us/articles/33789205940507)). Klaviyo’s [pricing page](https://www.klaviyo.com/pricing) lists Personalization from $100/month and Advanced KDP from $500/month.

1. In **Create flow**, search for *Next best product cross-sell*, name the flow and click **Create flow**.
2. Edit the trigger: **Before the date property value** or **On the date property value**, plus a time of day and timezone. Click **Save**.
3. Optionally add the *Next best product* block to your emails.
4. Click **Review and turn on**, choose **Live** or **Manual**, and save.

## Mistakes to avoid

- **Birthdays in the wrong format.** Text or unaccepted formats won’t appear as a trigger option.
- **Picking the wrong date property.** You can’t change it later; you have to clone the flow.
- **Delaying price drop alerts.** Klaviyo doesn’t recommend a time delay, since you want to tell people right away.
- **Testing a price drop flow in draft.** Events only register while it’s live or manual.
- **A broad replenishment filter.** In a product-specific flow, limit the reorder filter to that product, or an unrelated order stops the reminder.

Dana now runs a birthday flow with an SMS split, a price drop flow for her grinders, and a replenishment flow with an order value split for her larger bags.

Not using Klaviyo? See [birthday discounts with Shopify’s own tools](/blog/shopify-birthday-discount).

## FAQ

### What triggers a Klaviyo birthday flow?

A **Date property** trigger on the profile property that stores birthdays, set to repeat **Yearly**.

### Does a Klaviyo price drop flow work for out-of-stock items?

No. It only triggers for in-stock items, and not for unpublished variants.

### When should a replenishment SMS go out?

Klaviyo suggests reminding people before they run out and allowing for shipping, such as around day 20 of a 30-day cycle.

### Do I need a special plan for the dynamic cross-sell flow?

Yes. It needs Advanced KDP or Personalization, or an active trial of either.

**Related:** [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow) · [Klaviyo Flow A/B Testing: What to Test and How](/blog/klaviyo-flow-ab-testing) · [Klaviyo RFM Analysis: Segments and Flows by Customer Value](/blog/klaviyo-rfm-analysis)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
