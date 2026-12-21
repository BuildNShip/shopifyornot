---
title: "WhatsApp Order and Shipping Updates for Shopify"
description: "Shopify sends order updates by email and limited SMS, not WhatsApp. Here is what Shopify sends natively, what WhatsApp updates need, and how we would set them up."
date: "2026-11-27"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Order Notifications", "Shipping", "Shopify Apps"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-order-updates-shopify.webp"
    alt: "Poster-style cover: WhatsApp order confirmation, shipping and delivery updates"
---

Order confirmations and shipping updates are the WhatsApp messages customers are most likely to welcome. They asked for the order, and they want to know where it is. They are also messages Shopify does not send on WhatsApp by itself.

We checked Shopify’s notification documentation and found no native WhatsApp order or shipping notifications. Shopify Messaging’s WhatsApp support covers marketing templates only. So order updates on WhatsApp need an app, or your own integration.

**Documentation checked December 5, 2026.**

## What Shopify sends natively

From [Shopify’s customer notifications documentation](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications):

| Notification | When it is sent |
| --- | --- |
| Order confirmation | Automatically. It cannot be turned off. |
| Shipping confirmation | When you fulfill and leave “Notify customer” on. |
| Shipping update | When tracking changes and “Notify customer” is on. |
| Out for delivery | Optional, driven by carrier tracking events. |
| Delivered | Optional, driven by carrier tracking events. |

You edit them under **Settings → Notifications → Customer notifications**.

### Shopify’s own SMS is narrow

Shopify’s [SMS notifications documentation](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications) describes a single order-confirmation SMS, sent only when the customer checked out with a phone number and no email. Its content cannot be edited, there are no shipping-update texts, and it is free to the merchant. It is available only to stores with a business address in a list of countries that includes the US, UK, Canada, and Australia. India is not on that list.

That is the gap WhatsApp fills, especially in markets where customers check out with a phone number and expect messages on WhatsApp rather than email.

## Why order updates are a different kind of message

WhatsApp classifies business messages. Order and shipping updates fall under **utility** messages, not marketing. That matters in two ways:

- **Pricing.** Utility and marketing messages are charged differently. Our [WhatsApp pricing guide](/blog/whatsapp-business-pricing) explains how.
- **Templates.** Outside the 24-hour window that opens when a customer messages you, a business can only send pre-approved templates, according to [Meta’s Cloud API messaging guide](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages). An order update template that slips into promotional wording can be re-categorised as marketing. See [WhatsApp message templates](/blog/whatsapp-message-templates).

Consent still applies. WhatsApp’s [opt-in rules](/blog/whatsapp-opt-in-policy-shopify) cover transactional messages as well as marketing, so ask for permission to send order updates specifically.

## Where the data comes from

An app sending WhatsApp updates listens to Shopify events. The relevant ones, from [Shopify’s webhook reference](https://shopify.dev/docs/api/webhooks):

| Customer message | Shopify event |
| --- | --- |
| Order confirmed | `orders/create` or `orders/paid` |
| Order shipped | `fulfillments/create` |
| Tracking update, out for delivery, delivered | `fulfillment_events/create` |
| Order cancelled | `orders/cancelled` |

Shopify Flow offers equivalent triggers, including **Order created**, **Order fulfilled**, and **Fulfillment event created**, listed in its [trigger reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers).

Speaking as app developers: the customer’s phone number is protected customer data, and an app has to be approved to read it under Shopify’s [protected customer data requirements](https://shopify.dev/docs/apps/launch/protected-customer-data). When you evaluate an app, ask whether it has that approval. Without it, the phone number arrives empty and nothing is sent.

## How we would set it up

1. **Decide on one channel per message.** If WhatsApp sends the shipping update, consider whether the email version is still needed. Two identical messages a minute apart feel like spam.
2. **Start with shipping, not confirmation.** Shopify always sends the email confirmation. A WhatsApp shipping update with a tracking link is where customers feel the difference.
3. **Keep templates strictly about the order.** Order number, items, tracking link, a way to reach support. No offers.
4. **Make replies useful.** Customers will reply to these messages. A reply opens the 24-hour window, so someone or something needs to answer.
5. **Test with a real order** on a phone, including a delivery exception.

## What not to put in an order update

- A discount code or product recommendation. That turns it into marketing.
- A link to anything other than the order or tracking.
- More than one message per event.

Customers forgive a plain message. They do not forgive one that uses an order update as an excuse to sell.

To see how order updates fit with consent, recovery and campaigns, read [WhatsApp for Shopify stores: where to start](/blog/whatsapp-for-shopify-stores).

For the courier stage, see [WhatsApp “out for delivery” messages on Shopify](/blog/whatsapp-out-for-delivery-shopify).

For store collection, see [the ready for pickup message](/blog/shopify-ready-for-pickup-notification).

When customers write back, see [replying inside the 24-hour window](/blog/whatsapp-24-hour-window-replies). Sending on several channels? [Tidy up duplicate messages](/blog/too-many-order-notifications-shopify).

## FAQs

### Does Shopify send order confirmations on WhatsApp?

Not natively, based on Shopify’s notification documentation. Shopify sends notifications by email, with a limited order-confirmation SMS in some countries. WhatsApp updates need an app.

### Are WhatsApp order updates marketing messages?

No. Order and shipping updates are utility messages, provided the template contains no promotional content.

### Which Shopify events trigger shipping updates?

The `fulfillments/create` webhook for a new shipment and `fulfillment_events/create` for tracking changes. Shopify Flow has matching triggers.

### Do I need consent to send WhatsApp order updates?

Yes. WhatsApp requires opt-in before a business messages someone, including for order updates.
