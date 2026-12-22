---
title: "Wavy WhatsApp Messages Not Sending? Fixes"
description: "Wavy WhatsApp messages not reaching customers? Check templates, connection status, Meta’s payment method, the monthly limit, phone numbers and COD orders."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "WhatsApp Order Updates", "Troubleshooting", "Shopify"]
keywords: ["wavy whatsapp messages not sending", "shopify whatsapp order updates not working", "wavy test message failed", "whatsapp payment method needed"]
readingTime: "7 min read"
cover:
    url: "/blog/wavy-messages-not-sending.webp"
    alt: "Poster-style cover: “No WhatsApp message?” beside checks: 100 Free plan messages used, a valid phone on the order, connection status, Meta’s payment method and an old template turned off"
---

When Wavy’s WhatsApp messages stop reaching customers, the cause is usually in one of a few places: the template, the connection to Meta, your plan’s monthly messages or the phone number on the order. Here are the fixes from Wavy’s troubleshooting docs, in the order to check them.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs on December 11, 2026.** This is one of our [Wavy guides](/blog/wavy-whatsapp-order-updates-review).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya stayed on Wavy’s Free plan while her kurta store was small. Then a Diwali sale went well, and a week into the month customers started asking why they hadn’t heard anything after ordering.

Her templates were approved and switched on, and the connection said **Connected**. Nothing looked broken.

## When to use it

- **Customers don’t get messages** for real orders.
- **A test message works, but real orders send nothing.**
- **A test message fails** on an approved template.
- **Messages stopped part way through the month.**
- **For WhatsApp delivery problems in general,** such as customers without WhatsApp or Meta’s marketing limits, see [WhatsApp messages not delivered](/blog/whatsapp-messages-not-delivered). This post covers Wavy’s settings.

## Quick lookup

| What you see | Likely cause | Jump to |
|---|---|---|
| Nothing sends for one event | No approved template switched on | Template not switched on |
| Nothing sends at all | Connection needs attention | Connection status |
| Status says **Payment method needed** | No payment method in Meta | Meta’s payment method |
| Messages stopped mid-month | Monthly messages used up | Monthly limit |
| Test works, COD orders get nothing | COD orders use their own event | COD orders |
| One order got nothing | No valid phone number | The phone number |
| Templates with an invoice don’t send | GST Pro integration is off | GST Pro document |

## No template is switched on for the event

Wavy only sends templates that are **Approved** and switched on.

1. Open **Home** in Wavy.
2. Check that a template for the event shows **Approved** under **Meta Review Status**.
3. Turn on its switch under **Send to Customer** and click **Save**.

New templates start switched off. A template edited after approval shows **Pending resubmission** and needs Meta’s approval again. See [create WhatsApp templates in Wavy](/blog/wavy-whatsapp-templates).

## The connection needs attention

1. Click **Connection** in Wavy.
2. Read the badge on the **WhatsApp Business Account** card.
3. Follow the banner, then click **Check again**.

| Status | What to do |
|---|---|
| **Payment method needed** | Click **Open Meta Business Settings**, add a payment method, then **Check again** |
| **Setup pending on your phone** | Update the WhatsApp Business app to 2.24.17 or later, accept Meta’s prompt, then **Check again** |
| **Reconnect needed** or **Disconnected** | Click **Reconnect** and sign in with Facebook again |
| **Action needed** | Fix the warnings for the number in Meta WhatsApp Manager, then **Check again** |
| **Status not checked** | Click **Check again** |

Wavy doesn’t send while the status is **Payment method needed**, **Setup pending on your phone**, **Reconnect needed** or **Disconnected**. When you reconnect, use a Facebook user that still has admin access to the business portfolio.

If Meta shows an error for the number that isn’t listed here, check the number in Meta’s WhatsApp Manager and contact Wavy with what you see. For connection setup, see [connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number).

## Meta’s payment method

Meta bills WhatsApp messages to your own WhatsApp Business account, separately from your Wavy plan. Meta’s [pricing page](https://developers.facebook.com/docs/whatsapp/pricing) says it charges per delivered message, by category. Wavy’s docs say Meta stops Wavy from sending when your number has no payment method, and the **Connection** page shows **Payment method needed**.

This is also the first thing to check if a test send fails on an approved template. Add the payment method in Meta, click **Check again** in Wavy, then test again. For what Meta charges, see [WhatsApp Business pricing](/blog/whatsapp-business-pricing).

Step by step: [set up a WhatsApp API payment method in Meta](/blog/whatsapp-business-api-payment-method).

## You’ve used this month’s messages

Each plan has a monthly message allowance. When it runs out, Wavy stops sending until the 1st of next month.

| Plan | Messages per month |
|---|---|
| Free | 100 |
| Startup | 2,500 |
| Business | 4,500 |
| Advanced | Unlimited |

Messages start again on the 1st of each calendar month, not your billing date. Test messages, failed messages and Wavy’s replies after a COD button tap don’t count. Wavy doesn’t show a count of messages sent, so if you think you’ve run out, message the Wavy team.

To send more straight away, upgrade on **Plans**. The new allowance applies as soon as the plan is active, and moving from Free to a paid plan starts a 7-day free trial.

If more than one template is on for the same event, each sends and counts.

## COD orders use their own event

A cash on delivery order sends **COD order created** templates instead of **Order created** ones. If you only have an **Order created** template, COD customers get nothing when they order, even though a test send of that template works.

Create or submit a **COD order created** template and switch it on. See [confirm COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation).

## The phone number on the order

Wavy uses the first phone number it finds, in this order:

1. The shipping address phone
2. The customer’s phone
3. The order’s phone
4. The billing address phone

A number typed without a country code gets the code of the address’s country. If the order has no valid phone number, Wavy sends nothing. Open the order in Shopify and check the numbers there.

## The template has a GST Pro document

Templates with a GST Pro invoice, packing slip or credit note don’t send while the integration is off.

1. Click **Settings** in Wavy.
2. Turn on **Enable GST Pro integration** and click **Save**.

See [send GST Pro invoices on WhatsApp with Wavy](/blog/wavy-gst-pro-invoices-whatsapp).

## The template belongs to another portfolio

A template only sends from the business portfolio it was created in. If you switched portfolios, switch back on **Connection**, or create the template again.

## Test a template the right way

Click the three dots on the template on **Home**, then **Test Send...**. Type a number with its country code, such as `+919876543210`, that isn’t the one connected to Wavy. Only **Approved** templates can be tested, and a test uses sample details, so it won’t catch a missing phone number on a real order.

## If none of these fix it

Open the chat on any page in Wavy. Include your store’s URL, the template name and order number, and a screenshot. Never send your Meta or Facebook password.

## How Ananya uses it now

Ananya’s store had used Free’s 100 messages. Each order was getting an order or COD message and then a fulfilled message, so the sale used them up fast. She upgraded to Startup, and messages started again as soon as the plan was active.

She also turned off an old **Order created** template she’d forgotten about, which had been sending a second message with every order.

Numbers stored without +91 cause many failures: see [fixing phone country codes on Shopify](/blog/shopify-phone-number-country-code).

## FAQ

### Why are my Wavy messages not sending to customers?

Check, in order: an approved template switched on for the event, a **Connected** status on **Connection**, messages left this month and a valid phone number on the order.

### Why does my test message work but real orders get nothing?

If the orders are cash on delivery, they send **COD order created** templates, not **Order created** ones. Switch on a template for **COD order created**.

### Why did my Wavy test message fail?

Check that the template is **Approved**, the number isn’t the one connected to Wavy, and Meta has a payment method for your WhatsApp Business account.

### Does Wavy charge me after 100 messages on Free?

No. Wavy stops sending until the 1st of next month, or until you upgrade.

### Do customers need +91 in their phone number?

No. A number without a country code gets the code of the address’s country.

**More Wavy guides:** [Wavy review: WhatsApp order updates for Shopify](/blog/wavy-whatsapp-order-updates-review).
