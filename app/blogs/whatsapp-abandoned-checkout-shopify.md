---
title: "WhatsApp Abandoned Checkout Recovery on Shopify"
description: "Shopify Messaging can now send abandoned checkout reminders on WhatsApp. Here is how it works, who it can reach, and the consent gap we would check first."
date: "2026-12-01"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Abandoned Checkout", "Shopify Messaging", "Cart Recovery"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-abandoned-checkout-shopify.webp"
    alt: "Poster-style cover: a WhatsApp cart reminder sent to a shopper who opted in"
---

Since October 28, 2026, you can send abandoned checkout reminders on WhatsApp from inside Shopify. [Shopify’s changelog](https://changelog.shopify.com/posts/create-whatsapp-marketing-automations-in-shopify-messaging) announced WhatsApp automations in Shopify Messaging for abandoned browse, abandoned cart, and abandoned checkout. Before that, a WhatsApp reminder meant installing a third-party app.

The feature is real progress. But the people a WhatsApp reminder can reach depend on consent, and there is a gap in that consent that we would check before expecting results.

**Documentation checked December 5, 2026.**

## What Shopify counts as an abandoned checkout

From [Shopify’s abandoned checkouts documentation](https://help.shopify.com/en/manual/orders/abandoned-checkouts):

- A checkout counts as abandoned when it has been incomplete for more than 10 minutes after the customer entered an email address.
- Abandoned checkouts are listed under **Orders → Abandoned checkouts**.
- They are deleted automatically after three months.

## What you need to send reminders on WhatsApp

Shopify’s [WhatsApp requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/requirements) set out the conditions for WhatsApp in Shopify Messaging:

- **A WhatsApp Business account,** connected through Meta’s embedded sign-up.
- **Marketing templates only,** each approved by Meta. Reminders count as marketing.
- **No sends to recipients in the United States,** China, or sanctioned regions.
- **A fixed STOP line** is added to every message.
- **You pay per message.** Our [WhatsApp pricing guide](/blog/whatsapp-business-pricing) explains how that is charged.

Shopify Messaging itself is available on the Basic, Grow, Advanced, and Plus plans, per [Shopify’s Messaging documentation](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging).

## The consent gap

Here is the detail we would look at first. Shopify says WhatsApp marketing consent at checkout is **saved only when the checkout is submitted**, according to its [guide to customer contact information](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/customer-contact-information).

An abandoned checkout, by definition, was not submitted. So a first-time shopper who ticks the WhatsApp box and then leaves has, on our reading of that documentation, not yet given saved consent. A WhatsApp reminder can only reach people who are already WhatsApp subscribers, for example from an earlier order or a sign-up form.

That changes the expectations. WhatsApp checkout recovery is mainly a channel for returning customers. For first-time shoppers, email remains the recovery channel. We would confirm this with a test checkout on your own store before relying on our reading.

There is a second gap on the email side. Shopify says recovery is email-based, and a checkout started with a phone number and no email gets no recovery email at all.

## The webhook route, for apps

If you build or use an app instead of Shopify Messaging, the data comes from Shopify’s APIs:

- The `checkouts/create` and `checkouts/update` webhooks carry the checkout, including the recovery URL and the customer’s email and phone, per [Shopify’s webhook reference](https://shopify.dev/docs/api/webhooks). There is no dedicated “abandoned” webhook, so the app decides when a checkout counts as abandoned.
- The `abandonedCheckouts` GraphQL query needs `read_orders`. Shopify says that from December 1, 2026 for public apps, and January 1, 2027 for custom apps, the `abandonedCheckoutUrl` field requires approval for all four protected customer fields: name, email, phone, and address. See the [abandonedCheckouts reference](https://shopify.dev/docs/api/admin-graphql/latest/queries/abandonedCheckouts).
- Shopify Flow has a **Customer abandons checkout** trigger, listed in its [trigger reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers).

As app developers, the protected-data change is the one we would plan for now. An app that has not been approved for those fields will get empty values, and its reminders will stop.

The same consent rule applies whatever tool sends the message. An app that has a phone number from a checkout does not have permission to message it.

## How we would set it up

1. **Keep the email reminder.** It reaches first-time shoppers that WhatsApp cannot.
2. **Add the WhatsApp reminder for subscribers.** Use it as a second channel, not a replacement.
3. **Avoid double reminders.** Decide which channel goes first and how far apart they are, so one shopper does not get two messages in the same hour.
4. **Write a short template.** Name the product, link back to the checkout, and give a way to reach a person.
5. **Measure recovered orders against message cost.** You pay per WhatsApp message, so track orders recovered by WhatsApp separately from email.

## What a reminder should say

Keep it to what a person needs to decide:

- what they left, by name;
- one link back to checkout;
- an answer to the likely doubt, such as delivery time or returns;
- how to reach a person if something went wrong.

Our view is that a discount in the first reminder trains customers to abandon on purpose. Test the reminder without one first. If you do add an offer later, check how it combines with your other discounts using the [discount stacking guide](/blog/shopify-discount-stacking).

Template wording must pass Meta’s review; see [WhatsApp message templates](/blog/whatsapp-message-templates).

## FAQs

### Can Shopify send abandoned checkout reminders on WhatsApp?

Yes. Shopify Messaging added WhatsApp automations for abandoned browse, cart, and checkout on October 28, 2026.

### Can I send WhatsApp abandoned checkout messages to US customers?

Not through Shopify Messaging. Its WhatsApp requirements exclude recipients in the United States.

### Why isn’t my WhatsApp reminder reaching first-time shoppers?

Shopify saves WhatsApp consent at checkout only when the checkout is submitted. A shopper who abandons has not completed that step, so they may not have saved consent.

### Is WhatsApp better than email for cart recovery?

They reach different people. Use email for everyone who gave an email, and WhatsApp for customers who have already opted in to WhatsApp.

### How long does Shopify keep abandoned checkouts?

Three months. After that they are deleted automatically.
