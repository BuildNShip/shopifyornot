---
title: "Why WhatsApp Business Messages Are Not Delivered"
description: "The common reasons WhatsApp business messages fail, from the closed 24-hour window to US marketing blocks, with Meta’s error codes and what we would check first."
date: "2026-11-25"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Deliverability", "Error Codes", "WhatsApp Business API"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-messages-not-delivered.webp"
    alt: "Poster-style cover: a checklist for undelivered WhatsApp messages"
---

When a WhatsApp message from your store does not arrive, Meta returns an error code that usually says why. The most common causes for a Shopify store are a closed 24-hour window, a marketing message to a US number, the per-person marketing limit, and a paused template.

We build Shopify apps, and when a merchant tells us “WhatsApp stopped working”, the first thing we ask for is the error code. Most tools show it in a message log. Without it, everyone is guessing.

**Documentation checked December 5, 2026.** Error codes come from Meta’s [Cloud API error code reference](https://developers.facebook.com/docs/whatsapp/cloud-api/support/error-codes).

## Failures caused by the customer

| Code | Meaning | What to do |
| --- | --- | --- |
| 131026 | The number is not on WhatsApp, the person has not accepted WhatsApp’s terms, or their app is out of date | Use email or SMS for this customer |
| 130403 | The person blocked your business | Remove them from WhatsApp sends |
| 131050 | The person opted out of marketing messages | Stop marketing to them; utility updates may still be allowed |

These are not problems to fix. They are customers telling you something.

## Failures caused by timing

| Code | Meaning | What to do |
| --- | --- | --- |
| 131047 | More than 24 hours since the customer’s last message, so free-form messages are not allowed | Send an approved template instead |

This is the most common failure we would expect from a store answering chats by hand. A support agent replies on Monday to a question asked on Saturday, and the message is refused. The fix is to reply faster, or to reopen the conversation with a template.

## Failures caused by marketing limits

| Code | Meaning | What to do |
| --- | --- | --- |
| 131049 | Blocked by WhatsApp’s per-person marketing limit, or a marketing template sent to a US number | Wait at least 24 hours before retrying; do not send marketing to US numbers |
| 130472 | The person is in a Meta experiment group that does not receive this message | Nothing to fix on your side |

The per-person limit caps how many marketing templates one person receives from all businesses, based on their engagement. There is no published number. Meta currently does not deliver marketing templates to US numbers at all, per its [per-user limits page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits).

A store with many US customers will see 131049 often. That is the rule working, not a broken integration.

## Failures caused by your templates

| Code | Meaning | What to do |
| --- | --- | --- |
| 132001 | The template does not exist, or is not approved in that language | Check the template name and language |
| 132000, 132012 | The variables sent do not match the template | Check the number and format of variables |
| 132015 | The template is paused for low quality | Wait, then review its content and audience |
| 132016 | The template is disabled after repeated pauses | Create a new, better template |

A paused template is a warning about your audience as much as your wording. See [WhatsApp message templates](/blog/whatsapp-message-templates).

## Failures caused by your account

| Code | Meaning | What to do |
| --- | --- | --- |
| 131042 | A billing or payment problem | Check the payment method on your WhatsApp account |
| 130429 | Sending faster than your throughput allows | Slow down; your tool should retry |
| 80007 | Your account hit a rate limit | Spread sends out |
| 131056 | Too many messages to one person in a short time | Combine messages |
| 131048 | Restricted for spam | Review recent campaigns and opt-in |
| 131064 | Utility templates limited for misuse | Remove promotional content from utility templates |
| 368, 131031 | Account restricted or disabled | Check WhatsApp Manager for the reason |
| 133010 | The number is not registered | Finish registration |

Payment problems became more likely in 2026. When service replies became chargeable on October 1, Meta stopped service-message delivery for accounts with no payment method. See [WhatsApp pricing](/blog/whatsapp-business-pricing).

## What we would check first

1. **Get the error code** from your tool’s message log.
2. **Is the recipient in the US and is it marketing?** That will not deliver.
3. **Has it been more than 24 hours** since the customer last wrote? Use a template.
4. **Is the template approved, unpaused, and in the right language?**
5. **Is billing set up?**
6. **Did many messages fail at once?** If so, look at the account or template, not the customers.

A handful of failures among thousands of sends is normal. A sudden jump almost always has one cause, and the error code points to it.

## FAQs

### Why are my WhatsApp marketing messages not delivered to US customers?

Meta currently does not deliver marketing templates to US numbers. The failure returns error 131049.

### What does WhatsApp error 131047 mean?

More than 24 hours have passed since the customer’s last message, so you can only send an approved template.

### What does WhatsApp error 131049 mean?

The message was blocked by WhatsApp’s per-person marketing limit, or was a marketing template sent to a US number. Wait at least 24 hours before retrying.

### Am I charged for WhatsApp messages that fail?

No. Meta charges per delivered message.
