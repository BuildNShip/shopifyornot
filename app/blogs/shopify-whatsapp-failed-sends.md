---
title: "How to Troubleshoot Failed Shopify WhatsApp Messages"
description: "Trace a failed Shopify WhatsApp send from the store trigger through consent, template status, sender limits, and provider delivery."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["WhatsApp Deliverability", "Shopify Messaging", "Troubleshooting"]
cover:
    url: "/blog/shopify-whatsapp-failed-sends.webp"
    alt: "A phone showing a chat warning beside a magnifying glass and troubleshooting checklist."
---

When a WhatsApp message fails, work out where it stopped before you resend it. Start with one affected Shopify order or customer and one successful example from the same workflow. Compare the two without sharing phone numbers or private order details outside your support team.

## Trace the failed send in order

| What you see | What to check |
| --- | --- |
| No automation run | Confirm the Shopify event happened and matched the flow. Check whether another workflow owns that event or the message is still waiting. |
| A run skipped the recipient | Check the selected number and relevant consent in the sending tool. Look for an unsubscribe or audience exclusion before changing the filter. |
| The provider rejected the send | Record the timestamp, provider status, template name and language, and any error shown. Check whether the template was approved for that use and whether the account can send it. |
| The provider accepted the send but delivery is unclear | Check the final delivery status with your provider. A submitted or sent message doesn’t establish that the customer received it. |

In Shopify Messaging, check the template status and the campaign report. If failures affect several unrelated test recipients, review number restrictions, messaging limits, and quality in WhatsApp Manager. Shopify documents a **Delivery limited by WhatsApp** banner for some marketing sends. Use that clue to investigate the applicable limit instead of repeatedly retrying the campaign. [Shopify’s WhatsApp deliverability guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/deliverability) · [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)

## Recover safely

Fix the confirmed cause and send a controlled test to an eligible internal contact. Before resending anything customer-facing, check whether the order was completed, the notice is still relevant, or permission changed while you investigated. If an app handles STOP replies, verify the [human handoff and opt-out routing](/blog/shopify-whatsapp-human-handoff) before resuming the flow.

## FAQs

### Should I resend every failed message?
No. Check eligibility and current order state, and suppress duplicates before sending a message again.

### Can an approved template still fail?
Yes. Review recipient eligibility, the sending number, template language and status, and any applicable delivery limit.

### What should I include in a support request?
Share the workflow name, template name and language, timestamp with timezone, masked test contact, and the provider’s status or error. Keep customer data out of shared screenshots.
