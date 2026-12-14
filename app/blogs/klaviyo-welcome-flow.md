---
title: "Klaviyo Welcome Flow for Shopify, Step by Step"
description: "Build a Klaviyo welcome flow for Shopify: pick the list trigger, time 3 emails, add unique Shopify coupon codes, link a code straight to the cart and add SMS."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Welcome Series", "Email Flows", "Coupons", "Shopify"]
keywords: ["klaviyo welcome flow", "klaviyo welcome series", "welcome email discount shopify", "klaviyo unique coupon codes"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-welcome-flow.webp"
    alt: "Poster-style cover for Klaviyo Welcome Flow for Shopify, Step by Step"
---

A Klaviyo welcome flow is the series of emails that goes out automatically when someone joins your list. Klaviyo lists it first among the flows to set live, ahead of abandoned cart and post-purchase ([Getting started with flows](https://help.klaviyo.com/hc/en-us/articles/115002774932)). This guide covers the list trigger, timing, unique Shopify coupon codes, a link that drops the code into the cart, and a short SMS welcome.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Not connected yet? Start with the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her popup promises 15% off a first bag, and her theme’s footer form already collects emails. She wants each new subscriber to get their own code, without handing discounts to people who’ve already bought.

## How the Klaviyo welcome flow is triggered

A welcome series is **list-triggered**: someone enters when they’re added to a list ([How to create an email welcome series](https://help.klaviyo.com/hc/en-us/articles/115002775172)). That happens through a sign-up form, a subscribe page, a manual add, or the API. New accounts come with an empty list called *Email List* you can use.

Point every source at the same list:

- **Shopify subscribers.** In **Integrations > Shopify**, the list chosen for **Sync your Shopify email subscribers to Klaviyo** should match your welcome list. Theme footer forms and the checkout checkbox both sync there and both queue people for the welcome flow ([How to sync Shopify email subscribers](https://help.klaviyo.com/hc/en-us/articles/115005080667)).
- **Klaviyo forms.** Any live Klaviyo sign-up form should submit to the same list. Forms are covered in [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify).

Every Klaviyo list is **double opt-in** by default, and Klaviyo recommends keeping that on for your main list. With double opt-in, the subscriber confirms first, then joins the list, then enters the flow.

## Step 1: Create the welcome series

The quickest route is the pre-built flow:

1. Go to **Flows**.
2. With no flows yet, click **Create welcome series**. Otherwise, look for a **Welcome Series** card under recommended flows and click **Use flow**, or click **Create flow** and search the library for “welcome series”.
3. Select the list that should trigger it and click through **Next** to finish.

To build it yourself: **Create Flow > Build your own**, name it, pick **Added to list** as the trigger, choose your main list and click **Done**. Then drag in emails and time delays. No flow filters are needed for a plain welcome to all new subscribers.

## Step 2: Set the timing

Klaviyo’s pre-built series, and its recommendation for a standard welcome, is 3 emails over about a week:

1. **Email 1, immediately:** introduce your brand. Put it straight after the trigger with no delay.
2. **Email 2, after 3 days:** invite people to follow you on social media.
3. **Email 3, 4 days after Email 2:** show your best sellers.

Klaviyo adds that every audience is different and suggests A/B testing flow branches to compare timings. For each email, click the message, edit the subject and sender, then click **Edit** under *Template* to match your branding.

## Step 3: Create a unique Shopify coupon

If your form promises a discount, Klaviyo says to deliver it in the first welcome email. Unique codes give each subscriber their own single-use code ([How to create unique coupon codes for Shopify](https://help.klaviyo.com/hc/en-us/articles/115006155388)).

1. Go to **Content > Coupons** and click **Create Shopify Coupon**.
2. Set a **Name** (you’ll reference it exactly in messages) and an optional **Prefix**, such as WELCOME.
3. Pick the discount type: fixed amount, percentage, or free shipping.
4. Set **Applies to** (entire order, products or collections), any **Require minimum purchase**, and **Combinations**.
5. Choose an **Activation date** and **Expiration**. Flow coupons can expire after a set number of days or hours.
6. Click **Create coupon**.

![Klaviyo’s Create Coupon page with a Welcome15 name, WELCOME prefix and a 15% percentage discount on the entire order](/blog/klaviyo/klaviyo-welcome-flow-1.webp)
*Image: Klaviyo help center.*

For flows, Klaviyo generates and tops up codes automatically, so you don’t add batches. Each code is your prefix plus 8 random letters and numbers. A days-or-hours expiry gets an extra 24-hour grace period; a fixed date doesn’t.

## Step 4: Add the coupon to the welcome email

1. Open the first email in the flow editor.
2. Click the personalization icon (a person icon, or a **Personalization** button).
3. From the *All types* menu, select **Coupons**, then your coupon.

In Klaviyo’s preview the code shows as `CouponName-PREVIEW`. To test a real code, set the flow to **Manual**, sign up with a test profile, then open **Needs Review** under recipient activity and click **Send Now**. Set the flow back to **Live** when you’re done.

If you use the same coupon in more than one email, the subscriber gets the same code while it’s unexpired.

## Step 5: Add a link that applies the code to the cart

A link can carry the code into the Shopify cart so the shopper doesn’t have to type it ([How to add a link that applies a coupon code to a Shopify cart](https://help.klaviyo.com/hc/en-us/articles/115005253088)). Put it in a button’s **Link address**:

- Homepage: `https://yourstore.com/discount/{% coupon_code 'CouponName' %}`
- A collection: `https://yourstore.com/discount/{% coupon_code 'CouponName' %}?redirect=/collections/your-collection`

Use the coupon’s exact Klaviyo name inside the tag. Klaviyo notes it can’t guarantee the code survives when you link to a non-checkout page, since some themes strip it from the URL; that’s one for your theme developer. The cart still has to meet the coupon’s rules.

For bulk codes made in Shopify itself, see [Bulk Discount Codes on Shopify: Generate Thousands](/blog/shopify-bulk-unique-discount-codes).

## Step 6: Hold the discount for non-buyers

Klaviyo suggests 2 ways to avoid giving discounts to people who’d buy anyway ([How to create an email welcome series](https://help.klaviyo.com/hc/en-us/articles/115002775172)):

- **Only for first-time buyers:** add a conditional split under the trigger set to *Has Placed Order at least once over all time*. Send the coupon email down the **No** path.
- **Only if they haven’t bought yet:** before a later coupon email, add a split for *Has Placed Order at least once since starting this flow*, with the coupon on the **No** path.

![Klaviyo flow builder with a conditional split on Has Placed Order, a thank-you email on Yes and a 15% off email on No](/blog/klaviyo/klaviyo-welcome-flow-2.webp)
*Image: Klaviyo help center.*

## Step 7: Add an SMS welcome (briefly)

Keep email and SMS welcomes as separate flows. People can sign up to each at different times, and they can only enter a welcome flow once. Inside the email flow, you can add a split on *can receive SMS marketing* and send non-subscribers an email that invites them to text sign-up.

For the SMS flow itself ([How to create an SMS welcome flow](https://help.klaviyo.com/hc/en-us/articles/360036122291)), Klaviyo recommends a template: **Flows > Create Flow**, search “welcome”, filter to SMS, pick one, replace the coupon placeholder and click **Review and Turn On**. Built from scratch, it uses the **Subscribed to SMS Marketing** metric with a **Has not been in this flow** filter. Add a coupon with `{% coupon_code 'CouponName' %}`; SMS allows only 1 code per message. Klaviyo suggests 1 to 3 messages. The full setup is in [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify).

## Tips from Klaviyo’s docs

- **Pause before importing.** Set the welcome flow to **Manual** before importing a list, or everyone imported gets Email 1, even if they subscribed months ago.
- **It’s once per person.** Someone who unsubscribes and later resubscribes won’t get the list-triggered welcome again.
- **Don’t share coupons between flows and campaigns.** Campaign codes must be generated in advance; flow codes aren’t. Klaviyo recommends separate coupons.
- **Edit with care.** Changing a coupon’s settings in Klaviyo removes its unused codes. Changing the discount in Shopify changes codes already sent.
- **Not for subscriptions.** Klaviyo coupon codes work on one-off orders, not subscription orders such as Recharge.

Dana used the pre-built series, put a WELCOME-prefixed 15% code in Email 1 behind a first-time-buyer split, and linked the button to her single-origin collection.

## FAQ

### How many emails should a Klaviyo welcome flow have?

Klaviyo recommends 3 for a standard series: one right away, one after 3 days, and one 4 days later.

### Why didn’t my Shopify subscriber get the welcome email?

Check that the Shopify subscriber sync and your welcome flow use the same list, that the flow is **Live**, and that a double opt-in list subscriber confirmed.

### Do I need to generate coupon codes for a welcome flow?

No. Klaviyo generates and replenishes unique codes for flows automatically. You only add codes manually for campaigns.

### Can the welcome discount apply automatically at checkout?

Yes, with a `/discount/` link that includes the coupon tag, as long as the cart meets the coupon’s rules and your theme doesn’t strip the code.

### Should SMS and email share one welcome flow?

No. Klaviyo recommends separate email and SMS welcome flows, because each welcome flow can only be entered once.

**Related:** [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration) · [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify) · [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
