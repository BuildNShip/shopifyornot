---
title: "WhatsApp Opt-In for Shopify: What to Collect, Store, and Suppress"
description: "Set up WhatsApp marketing consent in Shopify, keep a clear permission record, and test opt-outs before enabling automations."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["WhatsApp Opt-In", "Shopify Checkout", "Customer Consent"]
cover:
    url: "/blog/shopify-whatsapp-opt-in.webp"
    alt: "A phone showing an empty checkbox and a checked box beside a blank card and pencil."
---

A shopper may give you a phone number so a courier can deliver an order. Before that number enters a WhatsApp automation, your team should be able to answer three questions: what did the shopper agree to receive, where was that recorded, and what happens if they withdraw permission?

Meta requires opt-in permission to contact people on WhatsApp. Shopify Messaging also requires explicit opt-in for WhatsApp marketing. Check both the platform rules and the settings of the tool sending your messages. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) · [Shopify Messaging requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/requirements)

## Build permission into your Shopify workflow

1. **Choose where to ask.** If you use Shopify Messaging, follow its setup for the WhatsApp marketing opt-in at checkout. If you use Shopify Forms, select the consent option appropriate to the form and include the required phone field. Name your store and describe what shoppers are signing up to receive. [Shopify Messaging setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup) · [Shopify Forms settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms)
2. **Keep a usable record.** Keep the customer’s Shopify ID, number, consent state, capture time, source, and the wording or version shown at signup. If a third-party app keeps this record, document which system is authoritative and which systems receive changes.
3. **Keep order communications and marketing audiences distinct.** Document what permission supports each use case. A support conversation, email subscription, or imported phone number should never automatically enroll someone in a WhatsApp marketing list.
4. **Suppress future sends when permission changes.** Process requests made in chat, by email, or through support. Confirm that the sending tool excludes the customer before the next campaign and when a previously queued automation reaches its send step. Meta requires businesses to honor opt-out requests made on or off WhatsApp. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)

## Test the permission states

Create one internal customer who opts in, one who leaves the option unchecked, one who opts out after joining a queued flow, and one whose number has changed. Verify who gets selected and which number receives the message. Repeat this test after changing apps, importing contacts, or updating a checkout form.

Once those cases pass, try them again in your [abandoned-checkout flow](/blog/shopify-whatsapp-abandoned-checkout).

## FAQs

### Can I use my email subscriber list for WhatsApp?

Review the permission you actually collected for each contact. Shopify tracks email, SMS, and WhatsApp marketing consent separately in its customer import. [Shopify customer CSV guidance](https://help.shopify.com/en/manual/customers/import-export-customers)

### What if an app and Shopify disagree about consent?

Pause the affected audience, check the original permission record, and reconcile the systems before sending. Treat a recent withdrawal as a reason to suppress the contact while you investigate.

### Does template approval give me permission to send?

Template approval applies to the message. You still need a recipient who is eligible to receive it. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
