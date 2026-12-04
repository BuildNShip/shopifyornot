---
title: "How to Move an Existing WhatsApp Number to Shopify Messaging"
description: "Plan a Shopify Messaging WhatsApp provider switch, check number eligibility, preserve consent records, and test reply routing before resuming sends."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["WhatsApp Migration", "Shopify Messaging", "Conversation Routing"]
cover:
    url: "/blog/shopify-whatsapp-number-migration.webp"
    alt: "An arrow between two phones displaying green chat bubbles."
---

A phone number switch affects more than campaign sends. Your checkout link, pending messages, support inbox, and opt-outs may depend on the old provider. Inventory those dependencies before disconnecting anything.

## Plan the switch while the old setup still works

1. **Confirm ownership and eligibility.** Identify the Meta business, WhatsApp Business Account, number, active provider, billing method, and people who control them. Shopify says an account already connected to another provider must first be disconnected to switch to Shopify Messaging. It also says an account with an existing payment method on file can’t be connected through that route and requires a new WhatsApp Business Account. Confirm your exact setup before committing to a cutover date. [Shopify’s WhatsApp setup and switching requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup)
2. **Decide what the team needs to retain.** Inventory templates, queued automations, open support conversations, and consent records. Ask your current provider what can be exported or accessed after the switch. Don’t assume that a retained number brings historical chats, templates, or subscriber records with it.
3. **Book a quiet cutover.** Review Shopify’s stated billing-cycle restrictions for disconnection near the beginning or end of a month. Pause marketing sends, assign someone to handle open support cases, and agree on an alternative contact channel if the new connection takes longer than expected. [Shopify’s switching restrictions](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup)
4. **Connect and test before resuming.** In **Apps → Messaging → Settings → Connect WhatsApp**, follow the applicable Shopify setup path. Use the Meta login that controls the intended business. Confirm the storefront number, an approved template send, a new inbound chat, and a STOP reply. Check that you can honor opt-outs in every inbox that receives them. [Shopify Conversation Routing setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup) · [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)

## FAQs

### Can I keep the same phone number?
Shopify has a switch-from-another-provider option for eligible setups. Verify the current account, billing connection, and control of your number with both providers before disconnecting.

### Is a provider switch the same as connecting another app?
They’re different changes. A provider switch moves the sending setup. A supported multi-app connection still requires you to decide where new chats, replies, and opt-outs go.

### Can I count all old WhatsApp contacts as subscribers?
Import only contacts whose permission supports the marketing you plan to send. Reconcile withdrawals from the old system before resuming campaigns. [Shopify consent import instructions](https://help.shopify.com/en/manual/customers/import-export-customers)
