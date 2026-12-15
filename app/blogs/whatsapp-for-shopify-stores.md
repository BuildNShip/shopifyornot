---
title: "WhatsApp for Shopify Stores: Where to Start"
description: "WhatsApp for Shopify stores: what Shopify Messaging does natively, what still needs an app, the order we would set it up in, and every guide in our WhatsApp series."
date: "2026-11-03"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Shopify Messaging", "Shopify Apps", "Conversational Commerce"]
keywords: ["whatsapp for shopify", "shopify whatsapp integration", "whatsapp marketing shopify", "whatsapp order updates shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/whatsapp-for-shopify-stores.webp"
    alt: "Poster-style cover: a WhatsApp chat between a shopper and a Shopify store"
---

In many markets, WhatsApp is where shoppers already message businesses. WhatsApp for Shopify stores can carry order updates, answer pre-sale questions, recover abandoned checkouts, and send offers to people who asked for them.

The landscape changed in 2026. Shopify Messaging, formerly Shopify Email, [added WhatsApp marketing on July 29, 2026](https://changelog.shopify.com/posts/shopify-messaging-now-supports-whatsapp-marketing), and WhatsApp abandoned-cart automations followed in October. A store no longer needs a third-party app just to send WhatsApp campaigns. It still needs one for most other things.

We build Shopify apps and work with merchants on their stores. This guide is the map we would draw before anyone signs up for a tool: what each piece does, what Shopify covers, and the order to set it up in.

**Documentation checked December 5, 2026. Meta’s pricing and template pages rechecked December 14, 2026.**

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

## All our WhatsApp guides for Shopify

The rest of the series, grouped by the job in front of you. Some of these guides cover third-party apps, such as Wavy, that we don’t build. GST Pro, the invoice app in one of them, is ours.

### Getting started

- [WhatsApp Business app vs API](/blog/whatsapp-business-app-vs-api): which version of WhatsApp a store needs, and why automation settles it.
- [WhatsApp Business Platform setup](/blog/whatsapp-business-platform-setup): the business portfolio, number, display name and verification a store needs.
- [WhatsApp coexistence](/blog/whatsapp-coexistence-shopify): run one number on the Business app and the API at once, and what switches off.

### Choosing a provider

- [How to choose a WhatsApp provider](/blog/choose-whatsapp-provider-shopify): Shopify Messaging, an app or direct API access, and the questions to ask each.
- [How WhatsApp Business pricing works](/blog/whatsapp-business-pricing): per-message charges, categories, countries and how to budget.

### Templates and opt-in

- [WhatsApp opt-in rules](/blog/whatsapp-opt-in-policy-shopify): the consent Meta requires, banned products and where Shopify stores consent.
- [WhatsApp message templates](/blog/whatsapp-message-templates): categories, review, pacing, pauses and the common rejection reasons.

### Order updates and COD

- [WhatsApp order and shipping updates](/blog/whatsapp-order-updates-shopify): what Shopify sends natively and what WhatsApp updates need.
- [Confirm COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation): confirm-or-cancel buttons for cash on delivery orders, with order tags.

### Recovery and marketing

- [WhatsApp abandoned checkout recovery](/blog/whatsapp-abandoned-checkout-shopify): reminders from Shopify Messaging, who they reach and the consent gap.
- [WhatsApp back-in-stock alerts](/blog/whatsapp-back-in-stock-shopify): restock alerts on a store with triggers but no native waitlist.
- [WhatsApp product catalogs](/blog/whatsapp-catalog-shopify): show Shopify products inside chats with catalogs and product messages.
- [Click-to-WhatsApp ads](/blog/click-to-whatsapp-ads): ads that open a chat instead of a product page, and the free window they open.

### Wavy guides

- [Wavy review](/blog/wavy-whatsapp-order-updates-review): the order events Wavy messages about, its plans and Meta’s separate charges.
- [Connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number): the Meta connection, its statuses and switching numbers.
- [Create WhatsApp templates in Wavy](/blog/wavy-whatsapp-templates): ready-made templates, variables, review statuses and test sends.
- [Send GST Pro invoices on WhatsApp with Wavy](/blog/wavy-gst-pro-invoices-whatsapp): invoices, packing slips and credit notes as PDFs.

### Limits and troubleshooting

- [WhatsApp messaging limits and quality](/blog/whatsapp-messaging-limits-quality): how many people you can message a day and how the limit grows.
- [Why WhatsApp messages are not delivered](/blog/whatsapp-messages-not-delivered): the common failures, Meta’s error codes and what to check first.
- [WhatsApp account banned: a seller’s story](/blog/whatsapp-account-banned-shopify-india): what a ban does to a Shopify store, how people got numbers back, and how to protect yours.
- [Wavy messages not sending?](/blog/wavy-messages-not-sending): templates, connection status, payment method, limits and phone numbers.

Prefer chat on the store itself? See our [Shopify Inbox review](/blog/shopify-inbox-app).

Shopify’s own app now sends WhatsApp campaigns too: see [Shopify Messaging WhatsApp Campaigns: Setup Guide](/blog/shopify-whatsapp-marketing).

Already on Klaviyo? See [Klaviyo WhatsApp for Shopify: Setup, Consent and Sending](/blog/klaviyo-whatsapp).

## FAQs

### Does Shopify support WhatsApp natively?

For marketing, yes. Shopify Messaging can send WhatsApp campaigns and abandoned-cart automations. For order updates, customer chat, and catalogs, you still need an app.

### Can I send WhatsApp marketing to US customers?

Not currently. Meta does not deliver marketing templates to US numbers, and Shopify Messaging excludes US recipients.

### Is WhatsApp free for businesses?

The Business app is free. The Business Platform charges per delivered message, varying by message category and the recipient’s country.

### What should a Shopify store set up first on WhatsApp?

Consent collection, then order and shipping updates. Marketing comes after the number has built a good quality record.

### When does a store need a WhatsApp message template?

Whenever it messages someone outside the 24-hour customer service window. Meta’s [template documentation](https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates) says templates are the only message type allowed outside that window, and only approved templates can be sent.

### Does Meta charge for WhatsApp messages that fail?

No. Meta’s [pricing page](https://developers.facebook.com/docs/whatsapp/pricing) says businesses are charged only when a message is delivered, and messages customers send to you are free.
