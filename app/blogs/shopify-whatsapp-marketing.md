---
title: "Shopify Messaging WhatsApp Campaigns: Setup Guide"
description: "Shopify WhatsApp marketing in Shopify Messaging: who can send, connecting a WhatsApp Business Account, routing, pricing, templates, campaigns and quality ratings."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Messaging", "WhatsApp Marketing", "WhatsApp Business", "Campaigns"]
keywords: ["shopify whatsapp marketing", "shopify messaging whatsapp", "whatsapp campaigns shopify", "shopify whatsapp pricing"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-whatsapp-marketing.webp"
    alt: "Poster-style cover for Shopify Messaging WhatsApp Campaigns: Setup Guide"
---

Shopify WhatsApp marketing is now built into Shopify Messaging, the app formerly called Shopify Email. You connect a WhatsApp Business Account, collect consent at checkout, and send template-based campaigns from your admin. This guide covers eligibility, setup, pricing, campaigns and keeping your number in good standing.

Shopify Messaging is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to WhatsApp for business? Read [WhatsApp for Shopify Stores: Where to Start](/blog/whatsapp-for-shopify-stores) first.

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Her Canadian customers, especially in Quebec, keep asking whether she’s on WhatsApp. She isn’t sure a US store can use Shopify WhatsApp marketing at all.

## Who can use Shopify WhatsApp marketing

The [requirements page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/requirements) lists:

- Shopify Messaging installed, with the general [Messaging requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/requirements) met.
- Compliance with WhatsApp’s Business Solution Terms and Business Messaging Policy.
- A business entity not registered in China.
- A WhatsApp Business Account (WABA) connected through Meta Embedded Signup. Shopify checks eligibility during onboarding.
- **Brazil or Indonesia:** stores there must verify with Meta, or scale to 1,000 business-initiated conversations a day for 30 days, to market outside their own country.

### Where you can send

This is the part that matters most for US stores. Per the docs:

- **United States:** WhatsApp marketing messages can’t be sent to customers in the US. A US store can still market to subscribers in other supported countries.
- **China:** not supported, for sending or for stores based there.
- **Sanctioned regions:** Cuba, Iran, North Korea, Syria, Crimea, Donetsk and Luhansk are excluded.

So Maya can message her Canadian subscribers, but not her US ones.

## How to set up Shopify Messaging WhatsApp

Steps from [setting up WhatsApp marketing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup).

### 1. Prepare your details

Have your legal business name and category, your Facebook and Meta Business login, and a phone number ready. The number can be an existing business number, one requested from WhatsApp during setup, or one bought from a provider such as Twilio or Infobip. If you request one from WhatsApp, Meta reviews your business and display name first, which can take up to 5 business days.

If your WABA is connected to another provider, disconnect it first. A WABA with a payment method on file can’t be connected. Disconnecting in the first 4 or last 3 days of a month delays sending: Shopify’s example is that disconnecting between June 27 and July 4 means no sends until August 1.

### 2. Connect WhatsApp

1. Go to **Apps > Messaging > Settings**.
2. In the **WhatsApp** section, click **Connect WhatsApp**.
3. Select **Set up a new WhatsApp account**, or **Switch from another provider** to keep your existing profile and number. Click **Continue**.
4. Review the preparation steps, then click **Connect to WhatsApp**.
5. In **Facebook Login for Business**, click **Next**, enter your **WhatsApp Business Account name** and choose a **Category**.
6. To request a number from WhatsApp, select **Use a display name only** and enter your **WhatsApp Business display name**. To use your own number, select **Add a new number**, enter it with the display name, and verify by text or call.
7. Click **Finish**, then **Continue** once Meta confirms.

### 3. Review Conversation Routing

If other apps share your WABA, Meta’s Conversation Routing decides which app gets each customer message. If a STOP reply goes to another app, Shopify Messaging can’t unsubscribe that customer or send keyword replies.

In Meta Business Suite, open **Manage conversation routing** and set **Customer replies to a marketing message** to **Shopify Messaging**. For **Customer sends a message**, pick **Shopify Messaging** unless another app handles your support. If it does, unsubscribe stray STOP senders by hand: open the customer, click **Edit marketing settings**, turn off **WhatsApp** and **Save**.

### 4. Collect consent

Turn on the WhatsApp marketing opt-in in checkout settings so customers can subscribe at checkout. To bring over subscribers who opted in elsewhere, import a customer CSV with **Accepts WhatsApp Marketing** set to `yes`, or bulk edit **Accepts WhatsApp marketing** in **Customers**.

WhatsApp marketing goes only to customers who explicitly opted in. Check the consent rules where your customers live as well. This isn’t legal advice; our [WhatsApp Opt-In Rules for Shopify Stores](/blog/whatsapp-opt-in-policy-shopify) covers the basics.

### 5. Optional: verify your business and add keyword replies

Verifying in your Meta Business account is optional, but Shopify says it typically speeds template approval and raises messaging limits. For automated answers, click **Add keyword** next to **Keyword replies** in the **WhatsApp** settings and enter a **Keyword** and **Response**.

## Shopify WhatsApp pricing

From the [WhatsApp pricing page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/pricing), you pay per message, billed monthly, at your recipients’ regional rate:

- **Marketing rate:** campaign messages, new-subscriber confirmations and automated keyword replies.
- **Service rate:** your replies inside the 24-hour customer service window that opens when a customer messages you. Each WABA gets 1,000 free service messages a month across all connected platforms. Since October 1, 2026, service messages beyond that are charged to your Shopify bill.
- **Tests:** up to 25 free a week.

A sample of the published rates (USD):

| Country or region | Marketing message | Service message |
| --- | --- | --- |
| Canada | $0.050 | $0.0034 |
| United Kingdom | $0.106 | $0.0220 |
| France | $0.172 | $0.0300 |
| Germany | $0.248 | $0.0550 |
| India | $0.024 | $0.0014 |
| Rest of Western Europe | $0.118 | $0.0171 |

The full table lists more countries and regions. Charges appear on your Shopify bill as **WhatsApp**. For how Meta’s pricing works more broadly, see [How WhatsApp Business Pricing Works in 2026](/blog/whatsapp-business-pricing).

## How to create a WhatsApp campaign in Shopify

Steps from [creating WhatsApp campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/create-campaigns):

1. Go to **Apps > Messaging** and click **Create message**.
2. Select **WhatsApp**, then a template: **Back in stock**, **Blank WhatsApp**, **Upcoming sale**, **Product showcase** or **VIP exclusive**.
3. Enter a **Message name** (customers don’t see it).
4. In **Send to**, pick a customer segment.
5. Optional: add a **Header**: **Text** (up to 60 characters), **Image** or **Product**.
6. Write the **Body**, up to 1,024 characters.
7. In **Buttons**, choose **Custom** (label and URL), **Call phone number**, **Discount code** or **Quick reply**. You can add up to 10 buttons, with at most 2 custom and 1 discount code. Group multiple quick replies at the top or bottom.
8. Click **Send for approval**. Meta approval can take up to 24 hours.

Once approved, go to **My templates**, optionally click **Send test**, then **Schedule send**, choose a **Send date** and **Send time**, and click **Schedule**. An **Estimated cost** shows when you schedule.

Every message includes a **STOP-to-unsubscribe** line that you can’t edit or remove. Video headers and carousel cards aren’t supported. For automatic abandoned cart messages, see [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations).

## WhatsApp deliverability and limits

Meta’s quality rating acts as your sender reputation ([WhatsApp deliverability](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/deliverability)). It shows as green, yellow or red in WhatsApp Manager, and drops when customers block or report you, usually because messages lacked clear consent, came too often or felt irrelevant.

Two separate limits apply:

- **Messaging limit:** how many different customers you can reach outside a service window in a rolling 24 hours. It rises while quality stays green.
- **Per-user marketing limit:** WhatsApp caps how many marketing messages each person gets from all businesses. If a report shows **Delivery limited by WhatsApp**, those customers hit the cap. Wait at least 24 hours before messaging them again.

Templates customers often block or report can be paused, then deactivated. Check their status under **Templates** in the app.

## Mistakes to avoid

- **Planning WhatsApp campaigns for US customers.** They can’t receive them.
- **Leaving routing unchecked.** STOP replies that land in another app leave customers subscribed.
- **Disconnecting your old provider at month’s end.** It can block sending until the 1st of the month after next.
- **Scheduling the same day you write the message.** Meta approval can take up to 24 hours.

Maya connected a new WhatsApp account and set a Canada-only segment for her first **Product showcase** campaign. Her US customers stay on email and SMS.

## FAQ

### Can a US Shopify store use WhatsApp marketing?

Yes, but only to subscribers in supported countries outside the US. WhatsApp marketing messages can’t be sent to US customers.

### How much does Shopify WhatsApp marketing cost?

It’s per message at the recipient’s regional rate, such as $0.050 USD per marketing message to Canada. You get 1,000 free service messages per WABA each month.

### How long does WhatsApp template approval take?

Meta approval can take up to 24 hours after you click **Send for approval**.

### Can I keep my existing WhatsApp number?

Yes. Choose **Switch from another provider**, after disconnecting your account from that provider. A WABA with a payment method on file can’t be connected.

**Related:** [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app) · [Shopify SMS Marketing With Shopify Messaging](/blog/shopify-sms-marketing) · [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
