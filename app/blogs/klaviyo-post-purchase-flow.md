---
title: "Klaviyo Post-Purchase Flow for Shopify Stores"
description: "Build a Klaviyo post-purchase flow for Shopify: thank-you emails, partial fulfillment updates, replenishment reminders, SMS order updates and review requests."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Flows", "Post-Purchase", "SMS", "Shopify"]
keywords: ["klaviyo post purchase flow", "klaviyo thank you flow", "klaviyo replenishment flow", "shopify order updates sms klaviyo"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-post-purchase-flow.webp"
    alt: "Poster-style cover for Klaviyo Post-Purchase Flow for Shopify Stores"
---

A Klaviyo post-purchase flow is any flow that sends after someone places an order. Klaviyo groups thank-you, cross-sell, upsell, product review and replenishment flows under that heading. This guide builds the ones a Shopify store usually needs first: a thank-you flow, partial fulfillment updates, a replenishment reminder, SMS order updates and a review request.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Klaviyo not connected to your store yet? See our [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. A bag of beans lasts most customers a few weeks, her roaster sometimes ships an order in two batches, and customers keep asking where their package is.

## Why a Klaviyo post-purchase flow matters

Klaviyo’s [post-purchase flow guide](https://help.klaviyo.com/hc/en-us/articles/360028872611) says “according to our research,” post-purchase messaging sees a 217% higher open rate than the average email campaign, along with higher click rates and revenue per recipient. That’s Klaviyo’s own figure, not ours.

Klaviyo recommends keeping order and shipping confirmations in their own flows so they go out as soon as possible.

## Step 1: Build a thank-you flow

1. Go to the **Flows** tab and click **Create flow**.
2. Select **Build your own**, name the flow and click **Create flow**.
3. Choose **Placed order** as the trigger, then click **Save** > **Confirm and save**.
4. Skip the time delay. Klaviyo recommends delays for review, cross-sell and upsell flows, but not for thank-you flows.
5. Add a split for new vs returning customers: **Placed Order** equals 1 over all time. The order that triggered the flow counts, so a first-time buyer has exactly 1.
6. Write one message for each path, then click **Review and turn on**, select **Live** and click **Save**.

![A Klaviyo conditional split on Has Placed Order equals 1 over all time, sending new and repeat customers to different thank-you emails](/blog/klaviyo/klaviyo-post-purchase-flow-1.webp)
*Image: Klaviyo help center.*

Klaviyo suggests welcoming first-time buyers and thanking repeat ones. You can also add a split on order value (**$value** is greater than an amount you choose) for VIP messaging. If you run a points program, [Connect Shopify Loyalty to Klaviyo and Flow](/blog/shopify-loyalty-klaviyo-flow-integration) covers that side.

Use [Smart Sending](https://help.klaviyo.com/hc/en-us/articles/115002779311) so buyers also in your [welcome series](/blog/klaviyo-welcome-flow) aren’t flooded.

### Adding SMS to the thank-you flow

Placing an order doesn’t give SMS marketing consent, so the text only goes to people who already opted in ([How to add SMS to a thank you flow](https://help.klaviyo.com/hc/en-us/articles/15800790306715)). Add a **Split** before the first email with **If someone can or cannot receive marketing > Person cannot receive > text message marketing**, put a **Text message** on **Everyone else**, and rejoin it to the email path after the first email.

Klaviyo recommends just 1 SMS in this flow: send it with no delay and follow up with email after 3 days. Don’t send email and SMS at the same moment.

## Step 2: Tell customers when part of an order ships

If you fulfill orders in batches, Shopify’s **Fulfilled Partial Order** metric can trigger a message each time some items are fulfilled ([How to create a fulfilled partial order flow for Shopify](https://help.klaviyo.com/hc/en-us/articles/4401771131419)). Fulfillment doesn’t always mean shipped, so only include tracking when you have it.

1. Go to **Flows** > **Create flow** and search for **Partial Shipping Confirmation**.
2. Click the template, review its trigger, and click **Use template**.
3. Customize the messages, then click **Review and turn on**.

To decide how this works with your normal **Fulfilled Order** flow:

- **One message only when everything is fulfilled:** use just the **Fulfilled Order** flow.
- **A message per batch, with no duplicate at the end:** add the trigger filter **FulfillmentStatus equals partial** to the partial flow.
- **A message per batch, plus one message for orders fulfilled all at once:** add **HasPartialFulfillments is false** to the regular fulfilled flow.

![A Klaviyo trigger filter set to FulfillmentStatus equals partial](/blog/klaviyo/klaviyo-post-purchase-flow-2.webp)
*Image: Klaviyo help center.*

## Step 3: Set up a Klaviyo replenishment flow

For products people reorder on a cycle, a replenishment flow sends a reminder when they’re likely running low ([How to create a replenishment flow](https://help.klaviyo.com/hc/en-us/articles/360003195232)).

1. Go to **Flows** > **Create Flow**. Under *Browse by goal*, click **Encourage repeat purchases**, or search “replenishment.”
2. Pick the Shopify template and click **Use template**.
3. For one product, add a trigger filter such as **Items contains** plus the product name.
4. Make sure there’s a profile filter for **Placed Order zero times since starting this flow**, limited to that product if the flow is product-specific. Otherwise an unrelated purchase could stop the reminder.
5. Set the delay to fit your buying cycle, then click **Review and turn on**.

Klaviyo’s example: for a 30-day supply, send the first reminder about 25 days in. Its rule of thumb is two reminders, then one follow-up with an incentive after the cycle has passed. Its example for a coffee bean store: suggest a new flavor or a mug in a product block.

For SMS, Klaviyo’s [replenishment SMS guide](https://help.klaviyo.com/hc/en-us/articles/16318679373595) says these texts need SMS marketing consent, and suggests at most 1–2 messages, around day 20 of a 30-day cycle to allow for shipping.

For cross-sell, price drop and birthday flows, see [Klaviyo Birthday, Price Drop and Replenishment Flows](/blog/klaviyo-lifecycle-flows).

## Step 4: Send Shopify order updates by SMS

Klaviyo can text order updates to people who haven’t joined your SMS marketing program ([How to send order updates via SMS for Shopify](https://help.klaviyo.com/hc/en-us/articles/18389135527323)). Key limits:

- Only for paid Klaviyo accounts with Shopify stores, and not for alcohol or firearms brands.
- Consent covers only that 1 order, and only when the shopper enters a phone number in the shipping address at checkout. It doesn’t cover future orders or marketing.
- Each message needs Klaviyo’s approval, which can take up to 24 hours. Editing an approved message removes its transactional status.
- Usable triggers include **Placed Order**, **Fulfilled Order**, **Fulfilled Partial Order**, **Refunded Order**, **Cancelled Order** and shipment events such as **Delivered Shipment**.

**In Shopify:**

1. Go to **Settings > Checkout**. Under *Customer contact method*, select **Email**.
2. Set *Shipping address phone number* to **Optional** and save.
3. Click **Manage checkout language**, find *Checkout contact*, set the **Optional phone label** to “Phone number to receive order updates,” and add Klaviyo’s suggested consent wording to the **Phone tooltip** with links to your privacy policy and terms.
4. In **Notifications > Customer notifications**, open **Order Confirmation > SMS** and click **Deactivate** if it’s active, so customers aren’t texted twice.

**In Klaviyo:**

1. Add an SMS to a flow with one of the triggers above. Keep it free of discounts or sales.
2. Select the message, choose **Apply for transactional status**, click **Submit for review**, then **Submit**.
3. Keep it in **Draft** until approved. Messages set **Live** while under review send as marketing and need marketing consent.

Consent rules vary, so check your local rules. Transactional emails work similarly: paid accounts only, approved per email ([How to use flows to send transactional emails](https://help.klaviyo.com/hc/en-us/articles/360003165732)). Turn off matching Shopify emails to avoid duplicates.

## Step 5: Ask for a review

If you use Klaviyo Reviews, it can time requests after delivery for Shopify online orders. Our [Klaviyo Reviews for Shopify: Setup and Features](/blog/klaviyo-reviews-shopify) guide covers that setup.

With a third-party reviews app, search the flow library for **Product review / cross-sell**, check the trigger is **Fulfilled Order**, and set a delay longer than your average delivery time, such as Klaviyo’s 14-day example ([How to create a third-party product review flow](https://help.klaviyo.com/hc/en-us/articles/115002779391)). The template links to a `#reviews` anchor on the product page, so make sure that anchor exists. For Judge.me specifically, see [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow), and for timing ideas, our guide to a [Shopify review request email with a delay](/blog/shopify-review-request-email-flow).

## Mistakes to avoid

- **Adding a delay to the thank-you email.** Klaviyo doesn’t recommend one there.
- **Marketing in transactional messages.** No discounts or promotions, or the message won’t qualify.
- **A replenishment filter that’s too broad.** Limit **Placed Order zero times since starting this flow** to the product in a product-specific flow.

Dana now runs a split thank-you flow, the partial shipping template with **FulfillmentStatus equals partial**, and a replenishment flow for her bestselling roast, timed to arrive a little before a bag runs out.

## FAQ

### What triggers a Klaviyo post-purchase flow?

Usually **Placed Order**. Fulfillment and review flows use **Fulfilled Order**, and partial shipment updates use **Fulfilled Partial Order**.

### When should a replenishment email go out?

Before the customer runs out. Klaviyo’s email example sends about 25 days into a 30-day supply; its SMS guide suggests around day 20 to allow for shipping.

### Can I text order updates to customers who didn’t opt in to SMS marketing?

Yes, on a paid Klaviyo plan with Shopify, if they gave a phone number in the shipping address and you set up the consent wording. Each message needs Klaviyo’s transactional approval, and consent covers only that order.

### Can customers leave a review inside the Klaviyo email?

No. Klaviyo doesn’t support in-email reviews, so link to your review form instead.

**Related:** [Klaviyo Reviews for Shopify: Setup and Features](/blog/klaviyo-reviews-shopify) · [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow) · [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
