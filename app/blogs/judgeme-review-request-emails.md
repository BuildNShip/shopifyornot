---
title: "Judge.me Review Request Email: Timing and Reminders"
description: "Set up the Judge.me review request email on Shopify: order triggers, timing, reminders, media reminders, past orders, marketing consent, templates and sender domain."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Requests", "Email", "Product Reviews"]
keywords: ["judge.me review request email", "shopify review request email", "review reminder email", "request reviews for past orders"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-review-request-emails.webp"
    alt: "Poster-style cover for Judge.me Review Request Email: Timing and Reminders"
---

The Judge.me review request email is how most of your reviews will arrive: Judge.me schedules it automatically after an order event and sends it once your delay passes. This guide covers the settings that decide when it goes out and to whom, plus reminders, past orders, templates and sending from your own domain, with each feature’s plan noted.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

**Steps checked against the Judge.me help center on December 14, 2026.** New to the app? Start with [how to add reviews to Shopify with Judge.me](/blog/judgeme-setup-shopify).

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. Customers need time to brew a few cups before they can judge a roast, she has months of orders from before she installed a reviews app, and she runs a weekend POS tasting counter.

## How the Judge.me review request email works

Review requests are turned on when you install Judge.me, using the **Fulfilled** trigger ([Automatic review request emails](https://judge.me/help/en/articles/8379844-automatic-review-request-emails)):

1. A customer places an order.
2. When the trigger you chose is received, Judge.me schedules requests for the products in the order.
3. It checks each request. Valid ones show as **Will send on**; invalid ones, such as for an unsubscribed customer or excluded product, are skipped.
4. After your delay, it sends either one email per product or one email for the whole order.

Each request link is valid for 180 days, and reviews submitted through it are marked **Verified**.

## Step 1: Set the trigger and delay for each order type

All of this lives in **Settings > Request scheduling**, in the **Timing** section. Orders shipped to your **Domestic country** use **Domestic orders** settings, other countries use **International orders**, and POS orders always use **Point of sale (POS) orders**. Each type can be turned on or off on its own.

1. Click the order type you want to change.
2. Pick an **Order trigger**: **Created**, **Paid**, **Fulfilled** or **Archived** (Free), or **Delivered** (Awesome).
3. In **Send review request after**, enter a delay in **Days** (0 to 365) or **Hours** (0 to 24).
4. Click **Save**.

**Delivered** waits until Shopify marks the order delivered. USPS, UPS, FedEx, Canada Post and Sendle update that status when you add tracking; other carriers need a tracking app. Without an update, a request can stay in **Waiting for delivery** indefinitely, since the fallback only runs on certain stores.

On Awesome, a **Custom product timing** schedule gives chosen products their own trigger and delay.

### When in the day, and how many products

- **Email delivery time** (Free): send at a fixed time of day, or only on one weekday, in your store’s timezone. By default, emails go out at about the time of day the order was placed.
- **Multi-product order settings** (Free): ask about 1 to 7 products per order, and choose **Send separate emails for each product in the order** or **Send a single email with requests for multiple products**. Choosing which products come first (**Most expensive**, **Least reviews** and so on) is Awesome.
- **Request limits and fallbacks** (Free): skip repeat purchases, ask per product instead of per variant, and cap how often a customer is asked.

## Step 2: Add reminders (Awesome)

[Reminders](https://judge.me/help/en/articles/11792628-automatic-review-request-reminder-emails) follow up when a customer hasn’t reviewed. You can add up to 3 per order type.

1. In **Settings > Request scheduling**, click an order type.
2. In **Reminders**, click **Add reminder**.
3. Set the delay: 1 to 10 days, or 12 to 24 hours. The wait starts once all requests for the order have been sent.
4. Optional: check **Send reminders to customers who haven’t opened the initial review request email**. Without it, customers who didn’t open or click the first email are skipped.
5. Click **Save**.

Judge.me says the 2nd and 3rd reminders are more likely to be flagged as spam and recommends keeping to 1.

## Step 3: Turn on media reminders (Awesome)

When someone leaves a text-only review, the [media reminder email](https://judge.me/help/en/articles/8380115-media-reminder-emails) asks them to add a photo or video on a dedicated upload page, without rewriting the review.

1. Go to **Settings > Email templates > Media reminder**.
2. Select **Send a reminder if customers leave a review without a picture or video**.
3. Set **Send reminder after** to 1 to 30 days.
4. Pick a **Minimum stars rating for reminders**, from **Send reminder for all reviews** to **At least 5 stars**.
5. Click **Save**.

More on collecting media in our [photo and video reviews guide](/blog/judgeme-photo-video-reviews).

## Step 4: Request reviews for past orders (Free)

New orders get requests automatically, but orders fulfilled before you installed don’t. The [past orders tool](https://judge.me/help/en/articles/8380029-sending-review-request-emails-for-past-orders) fixes that once:

1. Go to **Settings > Request reviews** and click **Get started** next to **Request reviews from previous Shopify orders**.
2. For **Send requests for orders created starting from**, pick a date before you installed Judge.me.
3. Set **Maximum number of emails to send for each order** (Judge.me recommends 1).
4. Choose a **Type of review** and how to send: **Same as automatic requests** or **Pick a template**.
5. Click **Schedule request**.

It retrieves up to 5,000 fulfilled orders, skipping canceled, refunded and returned ones, and orders past your delay get their email about 10 minutes later. It’s a one-time import: running it again for the same dates processes 0 orders.

## Step 5: Decide on marketing consent

By default, requests go to all customers. In some regions, review request emails may count as marketing email, and Judge.me points to rules like GDPR ([marketing consent](https://judge.me/help/en/articles/14288340-sending-review-requests-based-on-shopify-marketing-consent)).

To send only to customers who accept marketing in Shopify, go to **Settings > Request scheduling**, and in **Advanced**, uncheck **Send review requests to customers who have opted out of Shopify marketing emails**. Skipped requests show **Skipped, email does not accept marketing**. This covers requests, reminders and coupon emails, but not media reminders or reply notifications, which Judge.me treats as service emails. The docs add that mentioning incentives like coupons can make a request more likely to count as marketing.

## Step 6: Edit the template

Templates live in **Settings > Email templates**. Judge.me recommends **Smart styling** templates, where the initial request and Reminder 1 to 3 are tabs in one editor ([Smart styling templates](https://judge.me/help/en/articles/11887051-customizing-your-review-request-emails-smart-styling-templates)). On Free you can choose the **Type of review** (product, store or both) and an English **Tone of voice**. The **Review trigger** (stars, button or an in-email form), AI-generated text and per-product templates are Awesome.

Personalize the text with [variables](https://judge.me/help/en/articles/8385527-using-variables-in-your-review-request-emails) such as `{{ buyer_first_name }}` and `{{ product_title }}`. With no name on file, name variables show “Customer”.

For template design, variables, languages and A/B tests, see [Judge.me Review Email Templates: Design, Variables, Tests](/blog/judgeme-review-email-templates).

## Step 7: Send from your own domain (optional, Free)

Requests come from a Judge.me address by default. To use your business address, go to **Settings > Email templates > Edit sender settings**, set a **Sender name**, click **Manage sender email**, then confirm the signature email from Postmark and add the DKIM and Return-Path records Judge.me shows you at your DNS provider ([custom sender email](https://judge.me/help/en/articles/8282420-setting-up-your-custom-sender-email-dkim-return-path-dmarc)). Gmail, Outlook and .shop addresses aren’t supported. If the records aren’t verified, Judge.me falls back to its own sender. The 2nd and 3rd reminders always send from a judgeme.email address.

## Step 8: Test your timing (Awesome)

All plans see a delay recommendation in **Request scheduling** if yours is longer than the suggested range. On Awesome, **Settings > Optimize collection > Email timing** splits emails across three delays and flags a winner ([timing optimization](https://judge.me/help/en/articles/16120030-optimizing-your-review-request-email-timing)). It tests one order type at a time and isn’t available if Klaviyo, Shopify Flow or Mailchimp sends your requests.

## Mistakes to avoid

- **Expecting changes to apply retroactively.** Timing and reminder changes affect new requests only.
- **Turning off a template to stop reminders.** That doesn’t stop them; remove each reminder in **Request scheduling** instead.
- **Picking Delivered without tracking.** Orders without a delivery update can wait forever.
- **Stacking reminders.** More than 1 reminder raises the spam risk, by Judge.me’s own note.

Sending from another tool? See [Judge.me with Klaviyo and Shopify Flow](/blog/judgeme-klaviyo-shopify-flow) or our [Shopify review request email flow](/blog/shopify-review-request-email-flow).

Dana kept **Fulfilled** for domestic orders with a delay long enough to brew the beans, turned on POS requests for her counter, and ran past orders once from a date before her install.

## FAQ

### When does Judge.me send the review request email?

After the order trigger you choose (Fulfilled by default) plus your delay, set per order type in **Settings > Request scheduling**.

### Are review reminders free in Judge.me?

No. Automatic reminders and media reminders need the Awesome plan.

### Can I request reviews for orders from before I installed Judge.me?

Yes, on the Free plan. The past orders tool schedules requests for up to 5,000 fulfilled orders from a date you choose.

### How long does a review request link last?

180 days. After that it shows a 404 error; use **Send again** in **Reviews > Review requests** to send a new link.

### Can I send review requests only to subscribers?

Yes. Uncheck **Send review requests to customers who have opted out of Shopify marketing emails** in the **Advanced** section.

**Related:** [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify) · [Shopify Photo Reviews: Judge.me Photos, Videos, Coupons](/blog/judgeme-photo-video-reviews) · [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
