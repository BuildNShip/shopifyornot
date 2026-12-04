---
title: "How to Route Shopify WhatsApp Replies to a Human Agent"
description: "Set up reply ownership between Shopify Messaging and your support inbox, test handoffs, and make sure STOP requests are processed."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["Customer Support", "Conversation Routing", "Shopify Messaging"]
cover:
    url: "/blog/shopify-whatsapp-human-handoff.webp"
    alt: "An arrow points from a customer chat on one phone to a headset-wearing agent on another."
---

A tracking bot can send a link. When the customer says the parcel never arrived, a person should be able to take over without asking for the same order details again. Set up the handoff so one app owns the next reply and one agent owns the next action.

## Decide which inbox owns each reply

If Shopify Messaging and another app share your WhatsApp Business Account, check **Conversation Routing** in Meta Business Suite. Shopify recommends reviewing where replies to marketing messages and new inbound messages are routed. A STOP reply can still reach another app, including when that app is already handling the conversation or a late reply follows the new-message route. Write down who handles that opt-out and how it gets applied to later sends. [Shopify’s routing and STOP guidance](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup)

## Build and test the support handoff

1. **Choose the escalations.** Route a missing parcel, address change, payment dispute, or explicit request for an agent to the support queue. Offer a clear fallback when the queue is closed. Meta requires a direct escalation path when automation is used to respond in the customer-service window. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
2. **Give the agent enough context.** Pass the Shopify order reference, what the shopper is asking for, and what the automation already said. Restrict sensitive data to staff who need it. Pause the bot’s automatic replies for the conversation while the agent owns it if your inbox supports that control.
3. **Test four conversations.** Try a fresh inbound chat, a reply to a marketing message, a reply within a thread owned by your support app, and a STOP request. Confirm where each lands, who answers, and whether the opted-out contact is excluded from the next eligible send.
4. **Measure what happens after the transfer.** Track time to first human reply, duplicate replies, and unresolved handoffs. Use those three measures to see where conversations get stranded.

## FAQs

### Do all incoming messages go to the same app?
It depends on account routing and which app is handling the existing conversation. Test new chats and existing threads separately. [Shopify Conversation Routing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup)

### Will Shopify automatically unsubscribe every STOP reply?
Shopify Messaging can process replies it receives. If STOP lands in a different inbox, make sure that app or an assigned staff member applies the opt-out. [Shopify deliverability guidance](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/deliverability)

### What if an agent replies after the service window?
Outside the WhatsApp Business Platform’s customer-service window, use an approved template if there’s an eligible reason to follow up. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
