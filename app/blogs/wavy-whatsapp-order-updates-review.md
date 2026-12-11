---
title: "Wavy Review: WhatsApp Order Updates for Shopify"
description: "A docs-based Wavy review: the order events it messages about, plans from free to unlimited, Meta’s separate charges, the 7-day trial, data access and uninstalling."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "WhatsApp", "Order Notifications", "Review"]
keywords: ["wavy whatsapp order updates review", "shopify whatsapp order notifications app", "wavy pricing", "whatsapp cod confirmation shopify app"]
readingTime: "6 min read"
cover:
    url: "/blog/wavy-whatsapp-order-updates-review.webp"
    alt: "Poster-style cover: “Wavy, read closely” beside Wavy’s plans: Free with 100 messages, Startup $9.99 for 2,500, Business $14.99 for 4,500, Advanced unlimited, and Meta’s fees separate"
---

This Wavy review is for Shopify merchants who want order confirmations, shipping updates and cash on delivery checks to reach customers on WhatsApp. It’s built from Wavy’s help center, not hands-on testing.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs on December 11, 2026.** Wavy is on the [Shopify App Store](https://apps.shopify.com/wavy-whatsapp-automation).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas on Shopify from Bengaluru. Her customers rarely open order emails, but they read WhatsApp within minutes. Before installing a WhatsApp app, she wanted two numbers: what the app would cost each month, and what Meta would charge on top.

## When to use it

- **You’re deciding whether to install Wavy:** read this review first.
- **You’re ready to connect your number:** go to [connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number).
- **You sell on cash on delivery:** go to [confirm COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation).
- **Messages aren’t arriving:** go to [Wavy messages not sending](/blog/wavy-messages-not-sending).

For the wider picture, see [WhatsApp order and shipping updates for Shopify](/blog/whatsapp-order-updates-shopify).

## What Wavy does

Wavy sends a WhatsApp message when something happens to an order in Shopify. Each message is a template that Meta approves first, and you switch each one on in Wavy. Nothing sends until a template is approved and on.

The events, from the [When Wavy sends messages](https://wavy.rldocs.com/docs/5a3ad6ba-cfbc-4187-b203-4b8ceb9bf024) doc:

| Event | Sent when |
| --- | --- |
| **Order created** | A new order is placed |
| **COD order created** | A new cash on delivery order is placed |
| **Order cancelled** | You cancel an order |
| **Order fulfilled** | An order is fulfilled |
| **Order partially fulfilled** | Some items of an order are fulfilled |
| **Order paid** | An order is fully paid |
| **Order partially paid** | A payment leaves the order partially paid |
| **Payment failed** | A payment on the order fails |
| **Refund issued** | You refund an order |
| **Abandoned checkout** | A customer leaves checkout |

A cash on delivery order sends **COD order created** templates instead of **Order created** ones. Abandoned checkout reminders only go to customers who agreed to marketing in Shopify; see [WhatsApp opt-in policy for Shopify](/blog/whatsapp-opt-in-policy-shopify). **Library** has a ready-made template for every event.

## Plans and message counts

The plans differ only by how many automated messages you can send each month. Prices are in USD, billed by Shopify every 30 days or once a year:

| Plan | Monthly | Yearly | Messages per month |
| --- | --- | --- | --- |
| Free | $0 | $0 | 100 |
| Startup | $9.99 | $99.90 | 2,500 |
| Business | $14.99 | $149.90 | 4,500 |
| Advanced | $39.99 | $399.90 | Unlimited |

The [pricing doc](https://wavy.rldocs.com/docs/1e522c59-a5f6-4113-ac03-a23a2bc9f19e) counts order messages, abandoned checkout reminders and messages with a GST Pro document. It doesn’t count test sends, Wavy’s replies after a customer taps a COD button, or messages that failed.

Messages reset on the 1st of each calendar month, not on your billing date. At the limit, Wavy stops sending until next month or until you upgrade. The docs describe no overage charge.

Two templates on the same event send two messages, and both count. Wavy doesn’t show how many you’ve sent this month.

## The 7-day trial

Every store starts on Free, with nothing to approve. Moving from Free to a paid plan starts a 7-day free trial. Switching between paid plans, or between monthly and yearly, has no trial, and cancels the old subscription straight away.

## Meta’s charges are separate

Wavy’s price doesn’t include WhatsApp’s own charges. Meta bills those to your business directly, through the payment method on your WhatsApp Business account, and Wavy can’t send automated messages until that payment method exists.

Meta’s [pricing docs](https://developers.facebook.com/docs/whatsapp/pricing) say it charges per message, only when a message is delivered. Templates fall into Marketing, Utility or Authentication, with rates set by category and the customer’s country. Wavy’s ready-made order templates use Utility, and its abandoned checkout reminders use Marketing.

So your monthly cost is the Wavy plan plus Meta’s per-message charges. To estimate the Meta side, multiply your expected messages by the rate for India on Meta’s rate card. Our [WhatsApp Business pricing guide](/blog/whatsapp-business-pricing) explains how to budget.

## Your own business number

Wavy sends from your own WhatsApp Business number, through your own Meta account. The number can be new, or one you already use in the WhatsApp Business app, where you keep chatting while Wavy sends the automated messages. A personal WhatsApp number has to move to the Business app first. The [connection guide](/blog/wavy-connect-whatsapp-number) has the steps.

Customers can reply, but Wavy doesn’t show replies. If your number is on the WhatsApp Business app, they show there.

## What data Wavy can access

| Permission | What Wavy does with it |
| --- | --- |
| Read orders | Reads orders, payments, refunds and abandoned checkouts, with the customer’s name, phone and order details, to fill in templates |
| Write orders | Adds the `pending [wavy]`, `confirmed [wavy]` and `cancelled [wavy]` tags to COD orders |
| Write products | Listed, but the docs say Wavy doesn’t change your products |

Per the [data doc](https://wavy.rldocs.com/docs/274516bb-5a72-4e56-87f4-54c8f7bac177), Wavy doesn’t change order totals, cancel or refund orders, take payments or see card details. It keeps the phone numbers it messages until you uninstall.

## Downgrading and uninstalling

**To stop paying but keep your setup:** click **Plans**, then **Unsubscribe** and confirm. The paid plan ends straight away and messages drop to 100 a month. Templates and connection stay.

**To uninstall:** go to **Settings** > **Apps** in your Shopify admin, click the horizontal ellipsis icon for Wavy, select **Uninstall** and confirm.

Uninstalling stops all messages, cancels your subscription, removes Wavy’s access in Meta and deletes your templates, connection details and message history from Wavy. Your number, WhatsApp Business account and Meta-approved templates stay in Meta. If you reinstall, reconnect and click **Sync from Meta** on **Home**. Templates return switched off and set to **Order created**, so check each event before turning it on.

## Pros and cons from the docs

These come from the documentation, not from running the app.

**Pros**

- A free plan with 100 messages a month, and a 7-day trial on paid plans.
- Sends from your own number, alongside the WhatsApp Business app.
- A COD confirm or cancel flow that tags orders for you.

**Cons**

- Meta’s charges come on top, and you budget for them yourself.
- No in-app count of messages sent, and replies don’t show in Wavy.
- Only the order events listed, so nothing for courier statuses like out for delivery.

## The guides

1. [Connect Your WhatsApp Number to Wavy on Shopify](/blog/wavy-connect-whatsapp-number)
2. [Confirm COD Orders on WhatsApp in Shopify](/blog/shopify-whatsapp-cod-confirmation)
3. [Create WhatsApp Templates in Wavy and Get Approval](/blog/wavy-whatsapp-templates)
4. [Send GST Pro Invoices on WhatsApp With Wavy](/blog/wavy-gst-pro-invoices-whatsapp)
5. [Wavy WhatsApp Messages Not Sending? Fixes](/blog/wavy-messages-not-sending)

## How Ananya uses it now

Ananya installed Wavy on Free and connected the number she already used in the WhatsApp Business app. She submitted the **Order created**, **COD order created** and **Order fulfilled** templates from **Library**. Her order volume would clearly pass 100 messages a month, so she moved to Startup and got the 7-day trial. She checks Meta’s bill separately each month.

## FAQ

### Is Wavy’s free plan really free, including WhatsApp charges?

Wavy’s Free plan costs $0 for 100 messages a month. Meta still charges for delivered messages, billed to your own WhatsApp Business account.

### What happens when I go over my monthly messages?

Wavy stops sending until the 1st of next month, or until you upgrade on **Plans**. The docs mention no overage fee.

### Can I keep replying to customers from my phone?

Yes, if your number is on the WhatsApp Business app version 2.24.17 or later. Wavy sends the automated messages and you reply in the app.

### Do I lose my templates if I uninstall?

They’re deleted from Wavy, but Meta-approved templates stay in your Meta account. Reinstall, reconnect and click **Sync from Meta** to bring them back.

**Next:** [Connect Your WhatsApp Number to Wavy on Shopify](/blog/wavy-connect-whatsapp-number).
