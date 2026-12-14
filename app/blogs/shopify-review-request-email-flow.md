---
title: "Shopify Review Request Email With a Delay"
description: "Part 8 of our Shopify Flow email series: send a Shopify review request email 14 days after fulfillment with FlowSend’s delayed email, and skip refunded orders."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Reviews", "Tutorial"]
keywords: ["shopify review request email", "shopify email delay", "shopify post purchase email", "FlowSend Send Delayed Email"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-review-request-email-flow.webp"
    alt: "Poster-style cover: “Wait 14 days, then ask” in red beside a delayed review request sent 14 days after fulfillment."
---

A Shopify review request email works best when it arrives after the customer has had time to use what they bought, not the day it ships. That means a delay, and a way to stop the email if the order is refunded in the meantime. This part covers FlowSend’s **Send Delayed Email** action, the ready-made review-request Flow template and the two ways the docs give to skip refunded orders.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 8 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 7](/blog/shopify-email-invoice-attachment), Leah set up wholesale invoice emails with the PDF attached and her bookkeeper on CC.

Her retail customers rarely leave reviews unless she asks, and she only remembers to ask now and then. Leather also needs a few days of use before anyone can say much about it. And she didn’t want to ask for a review from someone who had just been refunded for a $180 bag.

She decided to send the request two weeks after Theo fulfills each order, and to cancel it if the order is refunded.

## Why it matters

A post-purchase email sent at the right time feels like follow-up, not a sales push. Sent too early, the customer hasn’t used the product. Sent after a refund, it reads as careless.

## When to use it

- **You want an email a set time after an event:** **Send Delayed Email**, covered here.
- **You want it right away,** like an order confirmation: **Send Transactional Email** ([part 5](/blog/shopify-custom-order-confirmation-email)).
- **You want to email a whole tagged group,** like VIPs: **Send Bulk Email** ([part 11](/blog/shopify-bulk-email-tagged-customers)).
- **The email goes to your team,** not the customer: **Send Internal Alert** ([part 9](/blog/shopify-order-alert-emails-staff-suppliers)).

## How Shopify email delays work in FlowSend

**Send Delayed Email** sends after a delay you set in minutes. FlowSend lists it for follow-ups and review requests. The delay is in minutes, so convert days first:

| Delay | Minutes |
| --- | --- |
| 1 day | 1,440 |
| 2 days | 2,880 |
| 7 days | 10,080 |
| 14 days | 20,160 |

Each email sent counts as one action toward your plan.

## How to send a review request 14 days after fulfillment

FlowSend’s email ideas pair the **Fulfillment created** trigger with a review request 14 days later, using **Send Delayed Email**.

**The quick way:** open **Shopify Flow › Templates**, search for FlowSend and pick **Review request 14 days after fulfillment**, or start it from the FlowSend dashboard. Each ready-made template turns on a complete workflow in a few clicks.

**To build it yourself:**

1. Create a review request template in FlowSend under **Email Templates**. Use Liquid such as `{{ customer.firstName | default: "there" }}` and a loop over `order.lineItems` to name what they bought ([part 6](/blog/shopify-email-liquid-variables)).
2. In Shopify Flow, create a workflow on **Fulfillment created**.
3. Add **Send Delayed Email** from FlowSend.
4. Set the delay to 20,160 minutes.
5. Pick your template and set **To** to the customer, for example `{{ order.email }}`.
6. Turn the workflow on.

## How to skip refunded orders

The docs give two approaches.

| Approach | How it works |
| --- | --- |
| **Wait, then check** | Use Flow’s **Wait** step and a “not refunded” condition before sending, so the email only goes out if the order still qualifies |
| **Cancel the scheduled email** | Schedule it with **Send Delayed Email**, then cancel it with **Cancel Delayed Email** if the order is refunded |

**Cancel Delayed Email** cancels one scheduled email before it goes out, using its **Flow Run ID** from the FlowSend logs. For the refund case, FlowSend also has a ready-made Flow template: **Cancel a follow-up email if the order is refunded**.

When a scheduled email is cancelled, the **Delayed Email Cancelled** trigger fires, so another workflow can react if you need it to.

## Other delayed and follow-up templates

The same Flow template list includes more post-purchase emails:

- 24-hour order care tips
- Follow-up after purchase
- Draft order payment reminder (48 hours)
- Abandoned checkout reminder

## Good to know

- **The delay is set in minutes,** not days or hours.
- **Cancel Delayed Email works on one email at a time,** found by its Flow Run ID.
- **Every delayed email counts as one action** toward your plan.
- **The Flow Run ID comes from the FlowSend logs,** so look there before you cancel.
- **The docs don’t name a review platform.** Link to wherever your reviews live.

## How Leah uses it now

Leah turned on the **Review request 14 days after fulfillment** template, edited the email to mention leather care and link to her reviews page, and added the **Cancel a follow-up email if the order is refunded** template. She also liked the **24-hour order care tips** idea for later. Next, Theo needed pick lists and the tannery needed stock warnings, which is part 9.

If you use Judge.me for reviews, it can send these requests itself, with reminders; see our [Judge.me review request email guide](/blog/judgeme-review-request-emails).

Using Klaviyo instead? Our [Klaviyo post-purchase flow guide](/blog/klaviyo-post-purchase-flow) covers review requests and thank-you emails there.

## FAQ

### How do I send a Shopify review request email automatically?

Start a Flow workflow on **Fulfillment created** and add FlowSend’s **Send Delayed Email** with a 14-day delay, or use the ready-made **Review request 14 days after fulfillment** Flow template.

### Can I delay an email in Shopify Flow?

With FlowSend, yes. **Send Delayed Email** sends after a delay you set in minutes. You can also use Flow’s **Wait** step before a send.

### How many minutes is 14 days?

20,160 minutes, which is the value you’d enter in **Send Delayed Email** for a two-week delay.

### How do I stop a review email if the order is refunded?

Use Flow’s **Wait** step and a “not refunded” condition before sending, or cancel the scheduled email with **Cancel Delayed Email** and its Flow Run ID.

**Next:** [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers).
