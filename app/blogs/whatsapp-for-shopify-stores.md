---
title: "WhatsApp for Shopify Stores: Where to Start"
description: "What a Shopify store can do with WhatsApp in 2026, what Shopify now does natively, what still needs an app, and the order we would set things up in."
date: "2026-11-03"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Shopify Messaging", "Shopify Apps", "Conversational Commerce"]
readingTime: "5 min read"
cover:
    url: "/blog/whatsapp-for-shopify-stores.webp"
    alt: "Poster-style cover: a WhatsApp chat between a shopper and a Shopify store"
---

In many markets, WhatsApp is where shoppers already message businesses. For a Shopify store, it can carry order updates, answer pre-sale questions, recover abandoned checkouts, and send offers to people who asked for them.

The landscape changed in 2026. Shopify Messaging, formerly Shopify Email, [added WhatsApp marketing on July 29, 2026](https://changelog.shopify.com/posts/shopify-messaging-now-supports-whatsapp-marketing), and WhatsApp abandoned-cart automations followed in October. A store no longer needs a third-party app just to send WhatsApp campaigns. It still needs one for most other things.

We build Shopify apps and work with merchants on their stores. This guide is the map we would draw before anyone signs up for a tool: what each piece does, what Shopify covers, and the order to set it up in.

**Documentation checked December 5, 2026.**

## What WhatsApp can do for a Shopify store

| Use | Message type | Shopify native? |
| --- | --- | --- |
| Marketing campaigns to subscribers | Marketing template | Yes, in Shopify Messaging |
| Abandoned browse, cart, and checkout reminders | Marketing template | Yes, in Shopify Messaging |
| Order confirmation and shipping updates | Utility template | No. Needs an app. |
| Answering customer questions in chat | Service message | No. Shopify Inbox covers website chat only. |
| Back-in-stock alerts | Marketing template | Partly. Flow has the trigger; sign-up needs an app. |
| Showing products in chat | Catalog or product messages | No. Set up on Meta’s side or through an app. |
| Ads that open a WhatsApp chat | Click-to-WhatsApp ads | Set up in Meta Ads Manager. |

The “Shopify native?” column comes from Shopify’s own documentation. We found no native WhatsApp support inbox, order notification flow, or chat widget. [Shopify Inbox](https://help.shopify.com/en/manual/inbox) documents online-store chat only.

## The two versions of WhatsApp for business

Everything else depends on this choice.

- **The WhatsApp Business app** is a free app for small businesses, run from a phone. It suits a founder answering customers by hand.
- **The WhatsApp Business Platform** is Meta’s API. It is what Shopify Messaging and every WhatsApp app for Shopify use. It allows automation, many staff, and messages triggered by store events.

Since 2025, one number can use both at once, which Meta calls onboarding Business app users and most people call coexistence. Our guides on [the app versus the API](/blog/whatsapp-business-app-vs-api) and [coexistence](/blog/whatsapp-coexistence-shopify) explain the trade-offs.

## The rules that shape everything

Three rules from Meta decide what you can send and when.

1. **Opt-in first.** You can only message people who gave you their number and agreed to hear from you. See [WhatsApp opt-in rules for Shopify stores](/blog/whatsapp-opt-in-policy-shopify).
2. **The 24-hour window.** When a customer messages you, a 24-hour window opens in which you can reply freely. Outside it, you can only send pre-approved templates, according to [Meta’s messaging guide](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages).
3. **Messages cost money.** Meta charges per delivered message, by category and country. From October 1, 2026, even service replies are charged after the first 1,000 a month per number. See [how WhatsApp pricing works](/blog/whatsapp-business-pricing).

One more rule catches many stores: Meta does not currently deliver marketing templates to US phone numbers. If most of your customers are in the United States, WhatsApp marketing is not available to you today.

## The order we would set it up in

### 1. Check that your products are allowed

WhatsApp bans a list of product categories, including alcohol, tobacco, drugs, and medical and healthcare products. Check the [prohibited list](/blog/whatsapp-opt-in-policy-shopify) before anything else.

### 2. Start collecting consent

Turn on the WhatsApp checkbox under **Settings → Checkout → Marketing opt-in**. Consent takes time to build. Start before you have anything to send.

### 3. Set up the account

Create a Meta business portfolio and register a number on the Platform. Verify the business early; it raises your sending limits. See [getting onto the WhatsApp Business Platform](/blog/whatsapp-business-platform-setup).

### 4. Add order updates

These are the messages customers want most and the least likely to be reported. They need an app. See [WhatsApp order and shipping updates](/blog/whatsapp-order-updates-shopify).

### 5. Add recovery and campaigns

Use Shopify Messaging or an app for [abandoned checkout reminders](/blog/whatsapp-abandoned-checkout-shopify) and campaigns to subscribers.

### 6. Answer chats

Decide who replies, and when. Every customer message opens a window where a reply is expected.

We put order updates before marketing on purpose. A new number’s [quality rating and sending limits](/blog/whatsapp-messaging-limits-quality) depend on how people react. Messages customers want build a good record; a cold campaign to a big list can damage it in a day.

## What WhatsApp will not fix

WhatsApp is a channel, not a strategy. It will not rescue a product page that does not answer questions, a checkout with a shipping surprise, or an offer nobody wants. If conversion is the problem, start with [why a store with traffic isn’t getting sales](/blog/shopify-traffic-but-no-sales).

## FAQs

### Does Shopify support WhatsApp natively?

For marketing, yes. Shopify Messaging can send WhatsApp campaigns and abandoned-cart automations. For order updates, customer chat, and catalogs, you still need an app.

### Can I send WhatsApp marketing to US customers?

Not currently. Meta does not deliver marketing templates to US numbers, and Shopify Messaging excludes US recipients.

### Is WhatsApp free for businesses?

The Business app is free. The Business Platform charges per delivered message, varying by message category and the recipient’s country.

### What should a Shopify store set up first on WhatsApp?

Consent collection, then order and shipping updates. Marketing comes after the number has built a good quality record.
