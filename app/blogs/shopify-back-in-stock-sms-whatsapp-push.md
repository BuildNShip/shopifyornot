---
title: "Back-in-Stock Alerts by SMS, WhatsApp and Push"
description: "Part 4 of our back in stock and pre-order series: send Shopify SMS back in stock alerts, WhatsApp and push with Notify Me, plus how SMS is billed."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "SMS and WhatsApp", "Tutorial"]
keywords: ["shopify sms back in stock", "whatsapp back in stock", "shopify push notifications", "Notify Me SMS alerts"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-back-in-stock-sms-whatsapp-push.webp"
    alt: "Poster-style cover: restock alert channels listed as email, SMS, WhatsApp and push"
---

Shopify SMS back in stock alerts reach shoppers on their phones, where a restock text is hard to miss. Notify Me! can send the same restock alert by SMS, WhatsApp and web push as well as email. This part covers turning on each channel, what shoppers see on the form, how SMS segments are billed, and the limits that apply to each channel.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 4 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 3](/blog/shopify-back-in-stock-alerts-setup), Kira turned on email restock alerts and set a minimum inventory threshold before her Moss Speckle batch.

More people were waiting on that batch than the free Lite plan’s 10 restock notifications could reach, and several market regulars asked for a text instead of an email. Some of her Canadian customers mentioned WhatsApp.

She decided to move to Kickstart, add SMS for everyone, offer WhatsApp to her Canadian shoppers and skip push for now.

## Why it matters

Different shoppers check different apps, and the help center notes that most stores see their best results with email plus SMS. Each channel has its own rules and costs, so know them before you switch everything on.

## When to use it

- **Your shoppers prefer texts:** turn on SMS.
- **You have customers outside the US who use WhatsApp:** add WhatsApp. For the wider picture, see our [WhatsApp back-in-stock guide](/blog/whatsapp-back-in-stock-shopify).
- **You already use PushOwl, or want browser alerts:** add push.
- **You want to change when alerts and reminders go out:** see [part 5](/blog/shopify-restock-alert-delivery-reminders).

**Plan note:** according to the App Store listing (December 2026), Kickstart costs $9.90/month for Basic Shopify stores in their first year, or $19.90 for established stores, with 500 alerts across email, SMS, push and WhatsApp.

## How to turn on SMS back in stock alerts

1. In Notify Me!, select **Back in Stock** from the left navigation bar, then click **Settings**.
2. In the **Back-in-stock notifications** section, click **Edit** next to the notification you want: **First Alert Notifications**, **Reminder Notifications**, **Thank You Message** or **GDPR Notifications**.
3. Enable SMS and save.
4. Make sure the **SMS** field is visible on your subscriber form under **Customize appearance › Subscriber Form**.

### Customize the SMS text

Go to **Back in stock › Customize Appearance › Notifications**, pick **First Back-In-Stock**, **Reminder Notification** or **Thank You Message**, then click **SMS**. You can add the variables **Shop Name**, **Product Name** and **Product URL**. The Product URL is required.

The help center says customers can reply “1” to unsubscribe, and the phone prefix defaults to the shopper’s location, such as +1 for Canada.

## How SMS segments and billing work

Notify Me! bills SMS by segment, not by message:

| Characters used | One segment holds |
| --- | --- |
| GSM-7 (standard English letters) | 160 characters |
| Unicode (emojis, accents, non-Latin scripts) | 70 characters |

In the help center’s example, a 300-character English message is 2 segments. Product names, the link and the automatic unsubscribe line all count, so keep the text short and skip emojis to stay in one segment.

Price per segment depends on the destination country, and the help center says those rates are set by third-party providers. Charges appear in the app under **Add-on charges** and on your Shopify invoice under **Transaction fees**, billed with your next Shopify cycle. Thank-you SMS are charged like other SMS.

Merchants should check their own consent obligations for SMS and WhatsApp in each country they send to. This isn’t legal advice.

## How to set up WhatsApp back in stock alerts

1. In Notify Me!, open **Back-in-Stock › Settings**.
2. In the **Back-in-stock notifications** card, click **Edit** next to **First alert notification**.
3. Under **Activated notifications**, check **WhatsApp**.
4. Click **Save**.

Turning WhatsApp on adds it to your subscriber form. With SMS also on, shoppers see an SMS phone field and an unticked **Also notify me on** checkbox with the WhatsApp logo. Ticking it sends the alert by SMS and WhatsApp to the same number. With SMS off, the field becomes a WhatsApp-only field.

Key limits from the help center:

- **No US numbers.** Meta doesn’t deliver these messages to US numbers, so the opt-in is hidden when +1 US is selected. Canadian numbers can use WhatsApp.
- **First alert only.** WhatsApp isn’t offered for reminders yet.
- **Fixed template.** Messages use an English template approved by Meta, with the product image and a button to the product page. You can’t edit or translate it yet.
- **Opt-out.** Replying STOP unsubscribes the customer from WhatsApp alerts.
- **Billing.** WhatsApp is billed per message by the customer’s country and shows as **WhatsApp delivery** under **Add-on charges**.

Sent WhatsApp alerts show a status: **Sent**, **Delivered**, **Failed**, **Opened**, **Clicked**, **Ordered** or **Forbidden content**.

## How to turn on push notifications

Notify Me! sends push through PushOwl, a separate app.

1. Install **Brevo PushOwl** from the Shopify App Store. The help center says its Basic plan is enough for the integration.
2. In PushOwl’s dashboard, click **Activate** to turn on its app embed.
3. In Notify Me!, go to **Settings › Integrations** and click **Connect** next to PushOwl.
4. Go to **Back in Stock › Customization › Subscriber Form** and click the eye icon next to **Push notification**.
5. Go to **Back in Stock › Settings**, click **Edit** on the first alert or reminder, check **Push Notification** and save.

If PushOwl’s embed isn’t active, or PushOwl is uninstalled, Notify Me! hides the push checkbox automatically.

To edit push content, go to **Customize Appearance › Notifications**, pick the notification type and click **Push**. You can edit the title and text with **Shop Name**, **Product Name** and **Product URL**, and relabel the **Add to Cart** and **View Product** buttons.

## Good to know: SMS not sending

The help center’s SMS troubleshooting points:

- **The SMS field is hidden** on the form, so shoppers can’t enter a number.
- **Billing permission is missing.** Older pricing plans may not include SMS fees. Switch to a current plan and accept the SMS charges pop-up during the upgrade.
- **Country rules.** Some countries, such as the Philippines, require sender registration for branded senders.

## What it can’t do

- **Trial caps.** During a trial, SMS and WhatsApp are each capped at 5 messages, and switching plans doesn’t reset that.
- **Hard caps on alerts.** The pricing article says notifications pause when you hit your plan’s limit until the cycle resets or you upgrade.
- **WhatsApp to US numbers** isn’t possible.

## How Kira uses it now

Kira upgraded to Kickstart, turned on SMS for the first alert, and trimmed her SMS text to fit one segment. She turned on WhatsApp for the first alert, knowing only her Canadian customers will see the checkbox. Push can wait. Next, she wanted control over when reminders go out, which is part 5.

## FAQ

### Can Notify Me! send back in stock alerts by SMS?

Yes. Enable SMS on each notification under **Back in Stock › Settings**, and make sure the SMS field is visible on the form.

### Why can’t my US customers choose WhatsApp?

The help center says Meta doesn’t deliver these WhatsApp messages to US numbers, so the opt-in is hidden for them. They can still use email or SMS.

### How much does a back in stock SMS cost?

It depends on the destination country and the number of segments. The in-app list shows rates per country.

### Do I need PushOwl for push notifications?

Yes. Notify Me! sends web push through PushOwl, and PushOwl’s app embed must be on.

### Can I edit the WhatsApp message?

Not yet. It uses a fixed English template approved by Meta.

**Next:** [Restock Alert Timing, Reminders and Resends](/blog/shopify-restock-alert-delivery-reminders).
