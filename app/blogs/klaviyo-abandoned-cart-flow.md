---
title: "Klaviyo Abandoned Cart Flow for Shopify"
description: "Set up a Klaviyo abandoned cart flow for Shopify: Added to Cart vs Started Checkout triggers, filters that stop post-purchase sends, timing, SMS and site flows."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Abandoned Cart", "Email Flows", "SMS", "Shopify"]
keywords: ["klaviyo abandoned cart flow", "klaviyo added to cart flow", "klaviyo abandoned checkout", "shopify abandoned cart email"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-abandoned-cart-flow.webp"
    alt: "Poster-style cover for Klaviyo Abandoned Cart Flow for Shopify"
---

A Klaviyo abandoned cart flow reminds shoppers who added something to their cart or started checkout but didn’t buy. Klaviyo uses “abandoned cart” as the umbrella term for two flows, and recommends running both. This guide covers the two Shopify triggers, the filters that stop emails after a purchase, timing, adding SMS, and the related site abandonment flow.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** You’ll need the integration and onsite tracking from our [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration) first.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Shopify’s own abandoned checkout email is on, and she sees plenty of shoppers drop a bag of beans in the cart and leave before checkout. She wants both groups covered without anyone getting a reminder after they’ve paid.

## Klaviyo abandoned cart flow triggers: Added to Cart vs Started Checkout

Per [How to create an abandoned cart flow](https://help.klaviyo.com/hc/en-us/articles/115002779411):

| | Started Checkout flow | Added to Cart flow |
|---|---|---|
| Targets | Abandoned checkouts | Abandoned carts, before checkout |
| Shopify event | *Checkout Started* | *Added to Cart* (Shopify pixel) |
| Needs | Shopify integration | App embed plus **Track behavioral events** |
| Cart link | `{{ event.extra.checkout_url }}` | Product URL from the event |

*Checkout Started* is recorded once Shopify sends checkout details with a valid email or phone number. Its checkout URL rebuilds the shopper’s cart even on another device ([Shopify data reference](https://help.klaviyo.com/hc/en-us/articles/115005080447)). Most pre-built abandoned cart flows use this trigger.

The automatic *Added to Cart* event for Shopify tracks 1 item per event, not the whole cart, and only for identified shoppers: people who submitted a Klaviyo or Shopify form, entered details at checkout, or logged in ([How to migrate to our automatic Added to Cart event](https://help.klaviyo.com/hc/en-us/articles/28709780787355)). Shopify Network Intelligence must be on in **Settings > Customer privacy** for Klaviyo to attribute it to a profile ([Getting started with Shopify](https://help.klaviyo.com/hc/en-us/articles/115005080407)).

## Step 1: Build the Started Checkout flow

1. Go to **Flows > Create Flow** and pick a pre-built abandoned cart flow from the library. Klaviyo recommends starting there because it includes the dynamic cart block.
2. Or click **Build your own**, name it, choose **Metric** and select *Started Checkout*.
3. Click the trigger, choose **Profile Filters**, click **Add a Flow Filter**, choose **What someone has done (or not done)**, and set *Placed Order zero times since starting this flow*. Click **Save**.
4. Optionally add **Has not been in this flow** for a set number of hours, days or weeks, so recent recipients don’t get it again.

Klaviyo checks profile filters before each message, so someone who buys after the first email is skipped for the rest. Expect lots of “failing profile filters” skips; Klaviyo says that means the flow is working.

## Step 2: Build the Added to Cart flow

Klaviyo’s Shopify version is a template ([How to create an abandoned “Added to Cart” flow for Shopify](https://help.klaviyo.com/hc/en-us/articles/35510464880027)):

1. Open the [flow library](https://www.klaviyo.com/library/flows), find **Prevent lost sales** or search **Abandoned Cart Reminder**.
2. Pick an **Abandoned Cart Reminder, Shopify Added to Cart Trigger** flow: email only, or email and SMS.
3. Click **Use template**. The flow opens in **Draft**.
4. Under **Profile filters**, confirm both conditions are joined with **AND**:
   - *Checkout Started* (Shopify) zero times since starting this flow
   - *Placed Order* (Shopify) zero times since starting this flow

The *Checkout Started* filter hands shoppers over to your checkout flow once they reach checkout, so nobody gets both. Test *Added to Cart* tracking before you go live.

If you set up *Added to Cart* with Klaviyo’s older code snippet (gear icon), Klaviyo recommends moving to the Shopify-branded event: enable **Track behavioral events**, clone flows onto the new trigger, update segments, then remove the snippet. Price comes through as a number instead of text, so check your templates.

## Step 3: Set the timing

Klaviyo’s pre-built abandoned cart flows wait 4 hours before the first message. Its guidance is to send the first message 2 to 4 hours after checkout starts and a second one 20 to 48 hours later, and it says 2 to 3 messages perform best, citing its [abandoned cart benchmark report](https://www.klaviyo.com/marketing-resources/abandoned-cart-benchmarks#section2). Bigger purchases may suit a longer delay.

## Step 4: Keep the content on the cart

The pre-built emails include a dynamic block that repeats for each cart item with its image, title, quantity and price, plus a **Return to Cart** button. Klaviyo recommends **saving those blocks** before restyling the template, since they use integration-specific tags that are hard to rebuild. If you delete one, add the pre-built flow again from the library.

On discounts, Klaviyo advises against a coupon in the first email, as it can train shoppers to abandon carts. Save it for the last email, or only for people who’ve never bought. A checkout link can carry the code: `{{ event.extra.checkout_url }}&discount={% coupon_code 'CouponName' %}` ([How to add a link that applies a coupon code](https://help.klaviyo.com/hc/en-us/articles/115005253088)). That link doesn’t work in an *Added to Cart* flow; use the `/discount/` redirect format from the same article instead.

## Step 5: Add SMS

Klaviyo suggests getting the email-only flow working first ([How to add SMS to your abandoned cart flow](https://help.klaviyo.com/hc/en-us/articles/9352115400219)):

1. Open the flow and add a **Conditional split** after the first time delay.
2. Set **If someone can or cannot receive marketing > Person cannot receive > text message marketing**.
3. On the **No** path (people who *can* get texts), add a **Text message**. Keep the email on the **Yes** path.
4. Write a short message with the cart link, such as `{{ event.extra.checkout_url }}` for a Shopify Started Checkout flow, and preview it.
5. Drag the rejoin icon under the SMS onto the email path after the first email.
6. Keep quiet hours on, set the SMS to **Live** and click **Save**.

For US recipients, Klaviyo lists requirements from the TCPA, CTIA or carriers: double opt-in, only 1 SMS per recipient in the flow, sent within 48 hours of the trigger, express consent for cart reminders, and disclosures in your mobile terms and privacy policy ([US guidelines for SMS cart abandonment flows](https://help.klaviyo.com/hc/en-us/articles/4404189657755)). Klaviyo says this isn’t legal advice, and neither is ours: check the rules that apply to you. More in [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify).

## Step 6: Turn it live and switch off Shopify’s email

Click **Update status** (or **Review and turn on**), choose **Live** and click **Save**. Then turn off Shopify’s abandoned checkout automation, which Klaviyo doesn’t do for you ([How to disable notification emails sent by Shopify](https://help.klaviyo.com/hc/en-us/articles/4403589811611)). Klaviyo’s advice is to switch it off right before the Klaviyo flow goes live, to avoid both a gap and duplicates.

## Bonus: the site abandonment flow

A site abandonment flow catches identified visitors who leave without viewing a product, starting checkout or buying ([How to create an abandoned site flow with email and SMS](https://help.klaviyo.com/hc/en-us/articles/21137997887771)). It’s built from scratch:

1. **Flows > Create Flow > Build your own**, choose **Metric**, select **Active on site**.
2. Add filters for *Active On Site*, *Viewed Product*, *Started Checkout* and *Placed Order* zero times since starting this flow, plus *Has not been in this flow in the last 30 days*. Shopify stores tracking *Added to Cart* add that too.
3. Wait 15 minutes, send an email, wait 1 day, then split on SMS consent: SMS on yes, a second email on no.

Shoppers who view products are better served by our [Klaviyo Browse Abandonment Flow Setup](/blog/klaviyo-browse-abandonment-flow).

## Mistakes to avoid

- **Forgetting the Placed Order filter.** It’s the usual reason buyers get cart reminders.
- **Running both flows without the Checkout Started filter.** Shoppers end up in both.
- **Leaving Shopify’s abandoned checkout on.** Customers get two reminders.
- **Turning off quiet hours for SMS.** Klaviyo doesn’t recommend it for cart reminders.

Dana set up the Started Checkout flow from the library with Klaviyo’s 4-hour delay, added the Shopify Added to Cart template, and saved a first-time-buyer code for the last email.

For the math on adding a code, see [discounts in abandoned checkout emails](/blog/shopify-abandoned-checkout-discount).

## FAQ

### What’s the difference between Klaviyo’s abandoned cart and abandoned checkout flows?

An abandoned checkout flow uses *Started Checkout*; an abandoned cart flow uses *Added to Cart* and reaches shoppers before checkout. Klaviyo recommends both.

### Why did a customer get an abandoned cart email after buying?

Usually the *Placed Order zero times since starting this flow* filter is missing, or *Placed Order* isn’t syncing.

### How long should I wait before the first abandoned cart email?

Klaviyo’s pre-built flows wait 4 hours and it suggests 2 to 4 hours, with a second email 20 to 48 hours later.

### Does the Added to Cart event include the whole cart?

No. The automatic Shopify *Added to Cart* event tracks 1 item per event.

### Can I send more than one abandoned cart SMS?

For US recipients, Klaviyo lists 1 SMS per recipient, within 48 hours, as a requirement.

**Related:** [Klaviyo Browse Abandonment Flow Setup](/blog/klaviyo-browse-abandonment-flow) · [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow) · [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
