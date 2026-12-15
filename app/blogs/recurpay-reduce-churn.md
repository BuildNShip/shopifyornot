---
title: "Reduce Subscription Churn With Recurpay: Renewals, Upsells"
description: "How to reduce subscription churn on Shopify with Recurpay: Smart Renewals for failed payments, renewal reminders, subscriber upsells, campaigns and product trials."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Churn", "Failed Payments", "Upsells"]
keywords: ["reduce subscription churn shopify", "recurpay smart renewals", "failed subscription payments", "subscription upsell"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-reduce-churn.webp"
    alt: "Poster-style cover for Reduce Subscription Churn With Recurpay: Renewals, Upsells"
---

Most subscription stores lose subscribers in two ways. Some customers decide to leave. Others drop off by accident when a card expires and the renewal fails. This guide shows how to reduce subscription churn on Shopify with Recurpay’s retention tools: Smart Renewals for failed payments, renewal reminders, refunds, upsells to current subscribers, converting one-time buyers, email campaigns and product trials.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and launched coffee subscriptions on Recurpay a few months ago. Three problems keep coming up:

- A handful of subscriptions stop each month because a card was declined.
- Some subscribers email her, surprised by a charge they forgot was coming.
- People buy her house blend once and never come back, and current subscribers rarely try anything new.

She wants to fix the accidental losses first, then give people more reasons to stay.

## What Recurpay’s revenue boosters are

Recurpay groups three tools under **Revenue Boosters**: **Upsell existing subscribers**, **Convert one time buyers** and **Smart renewals**. You find them under **Settings > Revenue Boosters** in the Recurpay dashboard ([revenue boosters](https://help.recurpay.com/en/articles/12486965-what-are-revenue-boosters-in-recurpay)). Campaigns and bots sit outside that menu, but they work toward the same goal.

Here’s what the [pricing page](https://www.recurpay.com/pricing) lists for each plan. Where neither it nor the docs name a plan, we haven’t guessed one.

| Tool | What it does | Pricing page lists |
|---|---|---|
| Smart Renewals | Retries failed renewal payments on a schedule | “Dunning and automatic payment recovery” on Launch |
| Before Subscription Renewal email | Reminds customers before a charge | Not stated |
| Convert One-Time Buyers | Offers subscription discounts to one-time buyers | “Cart upsell” on Launch |
| Upsell existing subscribers | Recommends add-ons inside the customer portal | “Upsells” on Grow |
| Campaigns | Sends email campaigns to subscribers | “Email campaigns” on Grow |
| Trials via product swap | A bot that swaps a trial product for the full one | “Recurpay bots (discounts, gifts, swaps)” on Grow |

## How to reduce subscription churn on Shopify, step by step

### 1. Turn on Smart Renewals

Failed payments come from expired cards, low balances or temporary gateway problems. According to Recurpay, **Smart Renewals** finds failed renewals and retries them automatically ([Smart Renewals](https://help.recurpay.com/en/articles/12680012-how-smart-renewals-help-reduce-failed-payments-and-churn)):

1. In the Recurpay dashboard, click **Settings**. It sits right under **Orders** in the sidebar.
2. Open **Revenue Boosters** and choose **Smart renewals**.
3. Under **Retry schedule**, set when each attempt runs, such as **Attempt 1st retry after** a number of hours or days. Recurpay picks a default schedule, but you can change it.
4. Save. Every subscription with a failed payment then follows that schedule.

![The Recurpay Smart Renewals page, with a retry schedule of 1st, 2nd and 3rd attempts and an hour or day interval for each](/blog/recurpay/recurpay-reduce-churn-1.webp)

*Image: Recurpay help center.*

Track recovered renewals under **Analytics**. The [analytics article](https://help.recurpay.com/en/articles/12681844-understanding-analytics-in-recurpay) lists **Smart Renewals** revenue in the **Revenue Boosters** section, plus **Cancelled Subscription Reasons**.

**For Dana:** she spaced the retries out over several days rather than hours, so customers have time to update a card after the first failure email.

### 2. Know what happens when a payment fails

Recurpay’s [failed payments and refunds guide](https://help.recurpay.com/en/articles/12344446-when-payments-fail-a-merchant-s-guide-to-managing-refunds-on-recurpay) says a failed payment pauses the subscription automatically. The customer gets an email with a secure link to update their payment details. Once the new card is charged, the subscription renews without changing its history or billing cycle.

You can also send a link yourself. Open **Subscriptions**, find the customer, go to **Payment Mode** in the right sidebar, click **Change** and send the link ([change payment details](https://help.recurpay.com/en/articles/7434010-how-to-change-payment-mode-and-card-details-for-a-customer)). The Shopify payment link only works for 8 hours. After that you have to send a new one. The **Timeline** section confirms it went out.

### 3. Handle refunds in Shopify

Recurpay doesn’t process refunds. For a full or partial refund, open the order in Shopify’s **Orders** section, click **Refund**, enter the amount and confirm. Shopify credits the original payment method and emails the customer ([refunds](https://help.recurpay.com/en/articles/12344446-when-payments-fail-a-merchant-s-guide-to-managing-refunds-on-recurpay)).

### 4. Send a reminder before each renewal

Unexpected charges lead to disputes and chargebacks. To set up a reminder ([renewal notifications](https://help.recurpay.com/en/articles/12391118-automatic-renewals-renewal-notifications-in-recurpay)):

1. Go to **Settings > Notifications**.
2. Under **Customer notifications**, open **Before Subscription Renewal**.
3. Set **Days Before**. It defaults to 1 day.
4. Optionally, edit the **Subject Line** and **Email Body**, and add **CC** or **BCC** addresses.
5. Use the **Toggle** at the top to turn it on.

**For Dana:** she changed **Days Before** to 3, so people have time to skip a bag if they still have beans left.

### 5. Upsell to existing subscribers

Go to **Settings > Revenue Boosters > Upsell existing subscribers** and add a policy. The newest article (May 2026) says to set a **Trigger Product**, meaning what the customer already subscribes to, and an **Upsell Product**, the add-on you suggest. Then switch the policy to **Active** ([configure upsells](https://help.recurpay.com/en/articles/12566692-how-to-configure-products-for-upsell-on-customer-account)). Subscribers who qualify see the add-on as a recommended box in their portal. You can edit or remove policies at any time.

An older article (January 2026) and the screenshot below show the rule a different way. **If** a **Subscribed Product** is a certain product, **then** show products with chosen **tags**, with an optional **discount (%)** ([upsell guide](https://help.recurpay.com/en/articles/12681410-how-to-upsell-to-existing-subscribers-in-recurpay)). If your screen uses tags, tag the add-ons in Shopify first.

![The Recurpay upsell rule builder: if Subscribed Product is Coffee, then show products tagged coffee with a 10% discount](/blog/recurpay/recurpay-reduce-churn-2.webp)

*Image: Recurpay help center.*

### 6. Convert one-time buyers

Turn on **Convert One-Time Buyers** to offer subscription discounts during or after a one-time purchase ([best practices](https://help.recurpay.com/en/articles/12511509-boosting-subscription-revenue-recurpay-best-practices-you-need-to-know)). The same article suggests highlighting “Subscriber-Only” savings so subscribing looks better than buying once.

### 7. Run campaigns to subscribers

**Campaigns** in the sidebar lets you email subscribers about upsells, renewals, or win-backs for people who cancelled ([campaigns](https://help.recurpay.com/en/articles/12680023-what-are-campaigns-in-recurpay)). Click **Create your first campaign**, then pick **Build from scratch** or **Use a fully designed template**. Templates include “Upsell more products to current subscribers” and “Convert non-subscribers into paid subscribers”. Set the **campaign name**, **target audience**, **subject line** and **sender email**. Then click **Preview and Send** to send now or schedule it. Results appear in **Campaign Analytics**.

Before your first campaign, verify your sending domain. In **Settings > Notifications**, click **Click to verify** next to your sender email and add the **CNAME** and **TXT** records to your DNS provider. Changes can take up to 72 hours to show up ([sender domain](https://help.recurpay.com/en/articles/12681110-how-to-verify-your-sender-email-domain-in-recurpay)).

### 8. Offer product trials with a swap bot

Under **Settings > Recurpay Bots**, click **Create a bot**. Set the condition to **Subscribed Product** and pick the trial product. Under **then**, choose the full-size product and set the swap to happen **On 2nd** order ([product trials](https://help.recurpay.com/en/articles/6610136-offer-product-trials-via-swapping-products)). Recurpay switches to the new product’s price automatically.

## Mistakes to avoid

- **Turning off renewal reminders.** Recurpay warns this can lead to more support tickets about unexpected charges.
- **Waiting too long on a payment link.** The Shopify link expires after 8 hours, so you’ll have to send a new one.
- **Looking for refunds in Recurpay.** Refunds are handled in Shopify’s **Orders**.
- **Sending campaigns before the domain is verified.** Emails may be blocked or marked as spam. Incorrect or partial DNS values can also stop verification.
- **Leaving an upsell policy inactive.** It only appears in the portal once its status is **Active**.

## How Dana set it up

Dana worked through the accidental losses first:

1. Turned on **Smart renewals** with retries spaced across several days.
2. Set **Before Subscription Renewal** to 3 days and rewrote the email in plain language.
3. Verified her sending domain and waited for the **Verified** status.
4. Created an upsell policy with the house blend as the **Trigger Product** and a reusable filter as the **Upsell Product**, then set it to **Active**.
5. Set up a swap bot so a sample-size bag becomes a full bag on the 2nd order.

**What she checks afterward:** each week she looks at the **Smart Renewals** and **Account Upsell** figures in **Analytics** and reads the **Cancelled Subscription Reasons**. She also checks the **Timeline** on any subscription where she sent a payment link.

## FAQ

### How does Recurpay handle failed subscription payments?

The subscription pauses and the customer gets an email with a link to update their payment details. With **Smart Renewals** on, Recurpay also retries the charge on your schedule.

### Can Recurpay issue refunds?

No. You issue full and partial refunds from the order in Shopify admin.

### How far ahead does the renewal reminder go out?

1 day by default. You can change it in the **Days Before** field.

### Do I need to verify my domain to send campaigns?

Yes. Recurpay requires a verified sender domain for campaign emails, and DNS changes can take up to 72 hours.

**Related:** [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots) · [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal) · [Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier](/blog/recurpay-integrations)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
