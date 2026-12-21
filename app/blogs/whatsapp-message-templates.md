---
title: "WhatsApp Message Templates: Approval and Rejections"
description: "How WhatsApp templates are categorised, reviewed, paced, and paused, why they get rejected, and how we would write Shopify order and marketing templates that pass."
date: "2026-11-20"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Message Templates", "WhatsApp Business API", "Shopify Messaging"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-message-templates.webp"
    alt: "Poster-style cover: WhatsApp message templates marked approved or rejected"
---

Every message a Shopify store sends on WhatsApp outside a customer conversation is a template: a message format approved by Meta in advance, with blanks for details like the order number. Order updates, abandoned checkout reminders, and campaigns are all templates.

Templates are where most WhatsApp setups get stuck. They get rejected, re-categorised as marketing, or paused after customers react badly. This guide covers how Meta handles each step, and how we would write templates that get through.

**Documentation checked December 5, 2026.** Sources are Meta’s template documentation, linked in each section.

## The three template categories

| Category | Use it for |
| --- | --- |
| **Utility** | Updates about a specific transaction the customer started: order confirmed, shipped, delivered, refund issued |
| **Marketing** | Anything promotional: offers, new products, reminders to complete a purchase, back-in-stock alerts |
| **Authentication** | One-time passcodes |

You choose the category when you submit. Meta checks it against the content, and according to its [categorisation rules](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization), **content that is mixed or unclear is treated as marketing.**

That is the rule that matters for Shopify stores. An order confirmation that ends with “Use code THANKS10 on your next order” is a marketing template. It will be charged as marketing, and it cannot reach customers who only opted in to order updates.

### Re-categorisation

Since April 9, 2025, a template submitted as utility that is really marketing is approved as marketing. Meta also re-checks approved templates on an ongoing basis. You can request a review within 60 days. Repeated misuse of utility templates escalates from a warning to rate limits, then to utility restrictions lasting 7 to 30 days.

## What a template is made of

From Meta’s [components documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components):

| Part | Limit |
| --- | --- |
| Header (optional) | Text up to 60 characters with one variable, or an image, video, document, or location |
| Body (required) | Up to 1,024 characters, with variables |
| Footer (optional) | Up to 60 characters |
| Buttons (optional) | Up to 10 in total: quick replies, up to 2 URL buttons, 1 phone button, 1 copy-code button |

Variables are the blanks, written as `{{1}}`, `{{2}}`, and so on, and filled in when the message is sent.

## Approval and the usual rejections

Meta reviews templates with a mix of automated and manual checks, and says review takes up to 24 hours, per its [review documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review). Appeals are also decided within 24 hours.

Common rejection reasons Meta lists:

- variables that are malformed or out of sequence, such as `{{1}}` then `{{3}}`;
- a template that starts or ends with a variable;
- missing sample values for the variables;
- content that breaks WhatsApp’s commerce or business policies;
- asking for full sensitive identifiers, such as a complete card number;
- threatening language;
- a body and footer that repeat each other.

The first three are the ones we would expect most often from a store’s first templates, and all are easy to fix.

If Meta blocks you from submitting at all, see [“WABA not allowed to manage templates”](/blog/waba-not-allowed-to-manage-templates).

## How many templates you can have

250 per WhatsApp Business account if your business is unverified, and 6,000 once it is verified, per [Meta’s template management documentation](https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates).

## After approval: quality, pacing, and pausing

Approval is not the end. Meta watches how people respond.

**Quality rating.** Each template is rated green, yellow, or red, or unknown when new, based on negative feedback such as blocks and on read rates, per [Meta’s quality documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-quality).

**Pausing.** A template that drops to red is paused: for 3 hours the first time, 6 hours the second, and disabled the third, per [Meta’s pausing rules](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pausing). Messages sent while it is paused are rejected and not charged.

**Pacing.** New marketing templates, and ones that are not rated green, go to an initial batch of recipients first while the rest are held, per [Meta’s pacing documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pacing). Good reactions release the held messages. Bad ones pause the template and drop the held messages.

Pacing is why a big first campaign can stall. Meta is testing your message on a small group before letting it reach the rest.

## Limits on marketing templates

- **Per-person limit.** WhatsApp limits how many marketing templates one person receives from all businesses, based on their engagement. Meta publishes no fixed number. A message blocked by this limit fails with error 131049; Meta says to wait at least 24 hours before retrying. See [Meta’s per-user limits](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits).
- **United States.** Meta says marketing templates are currently not delivered to US numbers. Utility templates are not affected.

## How we would write a Shopify order update template

A shipping update, as a utility template:

> **Header:** Your order is on its way
> **Body:** Hi {{1}}, your order {{2}} has shipped with {{3}}. Track it here, and reply to this message if you need help.
> **Button:** Track order (URL)

What keeps it utility: it is about one order the customer placed, it contains no offer, and it does not point anywhere except the order.

## How we would write an abandoned checkout template

A marketing template:

> **Body:** Hi {{1}}, you left {{2}} in your checkout. It’s saved for you if you’d like to finish your order. Questions about delivery or returns? Just reply here.
> **Button:** Return to checkout (URL)

We would leave the discount out of the first version and see what it recovers without one. See [WhatsApp abandoned checkout recovery](/blog/whatsapp-abandoned-checkout-shopify).

For the other pieces a store needs around its templates, see [our WhatsApp for Shopify starter guide](/blog/whatsapp-for-shopify-stores).

If the form rejects it before review, see [template won’t save or submit](/blog/whatsapp-template-wont-save).

## FAQs

### How long does WhatsApp template approval take?

Meta says review takes up to 24 hours.

### Why was my utility template approved as marketing?

Because it contained promotional content, or the category was unclear. Since April 2025 Meta approves such templates as marketing.

### Why was my WhatsApp template rejected?

Common reasons include malformed or out-of-order variables, a template that starts or ends with a variable, missing sample values, and policy violations.

### Why did my template get paused?

Its quality rating fell to red because of negative feedback such as blocks. The first pause lasts 3 hours, the second 6 hours, and the third disables the template.

### Can I send marketing templates to US customers?

Not currently. Meta does not deliver marketing templates to US numbers.
