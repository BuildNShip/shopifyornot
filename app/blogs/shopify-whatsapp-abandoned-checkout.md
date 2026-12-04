---
title: "How to Recover Abandoned Shopify Checkouts on WhatsApp"
description: "Set up one WhatsApp recovery message for an abandoned Shopify checkout, then test checkout links, consent, and suppression before launch."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["Shopify Messaging", "Abandoned Checkout", "WhatsApp Automation"]
cover:
    url: "/blog/shopify-whatsapp-abandoned-checkout.webp"
    alt: "A phone showing a cart message beside a miniature shopping cart and a product box."
---

The first job of a WhatsApp checkout reminder is to help someone resume checkout. Start with one message that offers a way back and lets the shopper ask about delivery, sizing, or payment. You can learn what stopped the purchase before offering a discount.

## Set up one recovery message

1. **Choose the checkout trigger.** In Shopify admin, go to **Apps → Messaging → Automations → Create automation**. Choose **Recover abandoned checkout** and select **WhatsApp** if it’s available for your store. The **Recover abandoned cart** template is a separate workflow for shoppers who added items without starting checkout. [Shopify’s automation setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create)
2. **Review who can receive it.** Shopify Messaging requires explicit WhatsApp marketing opt-in. Its abandoned-checkout audience can’t be switched to all customers for WhatsApp. If you use another app, check how it reads and updates permission before enabling sends. [Shopify Messaging requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/requirements)
3. **Give the shopper one next step.** Use the recovery link provided by your automation and confirm it opens the intended checkout on a phone. Make sure someone can respond if the shopper asks for help. When using the WhatsApp Business Platform directly or through an app, business-initiated sends require an approved template. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
4. **Check for overlapping messages.** Review any existing email, SMS, or app-based recovery flows. For the first rollout, use one WhatsApp reminder and check that completing the order or withdrawing permission before the scheduled send suppresses it.

**Example message**

> Hi {first name}, it’s {store name}. You can pick up where you left off here: {checkout link}. Have a question about delivery or sizing? Reply and we’ll help.

## Test before sending to shoppers

Use internal test contacts and run four cases. An opted-in shopper who abandons checkout should receive the message. An opted-in shopper who completes the purchase during the wait should receive nothing. A shopper who never opted in should receive nothing. A shopper who opts out during the wait should receive nothing. Inspect the workflow history alongside the actual phone inbox. [Shopify’s abandoned-checkout trigger and testing guidance](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-abandons-checkout)

See [how to record and test WhatsApp opt-ins](/blog/shopify-whatsapp-opt-in) before inviting shoppers into the flow.

## FAQs

### Should the first reminder include a discount?

Start without one. If shoppers keep replying about delivery or sizing, fixing that purchase blocker may be more useful than reducing your price.

### Does adding an item to the cart trigger checkout recovery?

Adding an item and abandoning checkout are separate events in Shopify Messaging. Choose the automation that matches the shopper action you want to follow up on. [Shopify’s automation types](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create)

### What should I measure?

Track how many eligible shoppers received the reminder, how many replied, and how many completed an order. A completed order after a message is an attribution signal. Use a holdout group if you want to estimate how many extra orders the reminder caused.
