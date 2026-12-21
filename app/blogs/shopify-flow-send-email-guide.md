---
title: "How to Send Emails From Shopify Flow to Customers"
description: "Shopify Flow send email, explained: why the built-in action only reaches staff, and how FlowSend emails customers from your own domain. A 15-part guide."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Automation", "Tutorial"]
keywords: ["shopify flow send email", "shopify flow send email to customer", "shopify flow send internal email", "can you send emails from shopify", "FlowSend Shopify Flow email"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-flow-send-email-guide.webp"
    alt: "Poster-style cover: “Flow triggers, your email sends” in red beside a Shopify Flow workflow from Order created to a FlowSend send email action."
---

If you’ve tried to make Shopify Flow send email to a customer, you’ve probably hit the same wall most merchants do: the built-in action is meant for your staff, not the person on the order. This series shows how to send customer, team and supplier emails from Flow, from your own domain, using an app called FlowSend.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** FlowSend is on the [Shopify App Store](https://apps.shopify.com/flowsend).

Still deciding whether to install it? Read our [FlowSend review](/blog/flowsend-shopify-app-review) first.

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

Leah Moreno runs Fernhill Leather Co., a small Shopify store in Austin, Texas, selling handmade leather wallets, belts and bags. A few boutiques buy wholesale, she ships across the US and to Mexico, and Theo packs orders part time. She already uses Shopify Flow to tag orders, and her business email is on Google Workspace.

She wanted Flow to do more than tag: invoices to boutiques, low-stock notes to the tannery, and a care note in Spanish when a $180 bag ships to Monterrey. Flow’s own email action couldn’t send any of that to the right person.

She decided to move those emails into Flow one at a time, with FlowSend. The rest of this series follows her.

## Why it matters

Shopify Flow ships with one email action, **Send internal email**. As FlowSend’s guide summarizes Shopify’s documentation, its recipients are fixed: you can list staff addresses, but you can’t use a variable such as the customer’s email. So it covers internal alerts. An invoice to the buyer or a note to a supplier that depends on the order needs an action that accepts a variable recipient.

## When to use it

- **You want Flow to email the customer on the order:** that’s what FlowSend adds, starting with [part 2](/blog/flowsend-install-send-first-email).
- **You only need a fixed alert to your own staff:** Flow’s **Send internal email** may be enough, though FlowSend’s alerts are covered in [part 9](/blog/shopify-order-alert-emails-staff-suppliers).
- **You want promotions and newsletters:** FlowSend’s FAQ says it isn’t a marketing platform; send those only to subscribed customers.

## Shopify’s Send internal email vs FlowSend

This comparison comes from FlowSend’s own guide to sending email from Shopify Flow:

| | Shopify Flow: Send internal email | FlowSend: Send email |
| --- | --- | --- |
| Main purpose | Notify your staff | Email anyone: customers, staff, suppliers |
| Recipients | Fixed addresses only | Fixed addresses or Liquid variables, such as the customer’s email |
| Sent from | Your store’s sender address (may show “via shopifyemail.com”) | Your own SMTP or domain |
| Templates | Basic message | Rich, Visual or HTML editor with Liquid, 40+ ready-made templates |
| Attachments | No | Yes, on the template or as file URLs from Flow |
| Translations | No | Yes, in each customer’s language |
| Delivery logs | No | Yes, with success rate and SMTP health |

FlowSend notes that the built-in details were checked against Shopify’s reference on October 10, 2026, and that Shopify may change them.

## Can you send emails from Shopify through your own domain?

Not with Shopify’s own notifications, which FlowSend’s docs say always go out from Shopify’s mail servers. FlowSend sends the emails your Flow workflows trigger through the account you connect, so they come from your address. Flow is available on all current plans, and FlowSend works wherever Flow does, so you don’t need Shopify Plus.

## What FlowSend adds to Shopify Flow

Search for FlowSend when you add an action or trigger in Flow. Every action can use a saved template or content typed into the action.

| The 9 actions | The 9 triggers |
| --- | --- |
| **Send Transactional Email** | **Email Queued** |
| **Send Email with CC/BCC** | **Email Delivered** |
| **Send Email with Attachment** (file from a URL) | **Email Retry Scheduled** |
| **Send Email with Dynamic Attachment** (order metafield URL or Shopify file) | **Email Failed** (after all retries) |
| **Send Delayed Email** (delay in minutes) | **Email Bounced** |
| **Cancel Delayed Email** (by Flow Run ID) | **Attachment Fetch Failed** |
| **Send Bulk Email** (one copy per recipient) | **Delayed Email Cancelled** |
| **Send Internal Alert** (owner or team) | **Usage Limit Reached** |
| **Retry Failed Email** | **Monthly Quota Reset** |

There are also 25 ready-made Flow templates for order, shipping, refund, review, win-back and team alert workflows. Open **Shopify Flow › Templates** and search for FlowSend, or pick one from the FlowSend dashboard.

![A Shopify Flow workflow that runs Order created, then a condition, then FlowSend’s send email action](/blog/flowsend/flow-workflow.webp)

*Image: FlowSend App Store listing.*

## How FlowSend works, in 5 steps

1. **A Flow trigger fires,** such as a new order, a paid order, a tag added or an inventory change.
2. **Flow checks your conditions:** order total, customer tags, sales channel, location, anything Flow supports.
3. **Flow runs the FlowSend action.** You choose the template and recipients (To, CC, BCC, Reply‑To) in the action.
4. **Liquid fills your template** with order, customer and shop data.
5. **FlowSend sends it through your SMTP and logs it.** The email comes from your domain, and its status appears in your delivery logs.

## Who it suits

FlowSend’s FAQ names Shopify merchants, B2B and wholesale teams, and agencies who use Flow and want to email customers, staff or suppliers from their own domain. If you only want marketing campaigns, it isn’t aimed at you.

## Pricing

According to FlowSend’s pricing page (December 2026):

| Plan | Price | Emails included |
| --- | --- | --- |
| Professional | $9.99/month | 500 per month |
| Advanced | $29.99/month | 2,500 per month |
| Enterprise | $49.99/month | Unlimited |

Every store also gets 500 free lifetime emails on top of any plan’s quota. Extra emails on Professional and Advanced cost $1.00 per 100; Enterprise has no overage fees. One email sent by a FlowSend action counts as one action.

## The series

1. [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide)
2. [Install FlowSend and Send Your First Flow Email](/blog/flowsend-install-send-first-email)
3. [Send Shopify Emails From Gmail or Outlook](/blog/shopify-send-email-gmail-outlook)
4. [Best SMTP Provider for Shopify Emails, Compared](/blog/shopify-smtp-provider-comparison)
5. [Custom Shopify Order Confirmation Email via Flow](/blog/shopify-custom-order-confirmation-email)
6. [Liquid Variables in Shopify Flow Emails](/blog/shopify-email-liquid-variables)
7. [Attach an Invoice PDF to Shopify Emails](/blog/shopify-email-invoice-attachment)
8. [Shopify Review Request Email With a Delay](/blog/shopify-review-request-email-flow)
9. [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers)
10. [Send Shopify Emails in Your Customer’s Language](/blog/shopify-email-customer-language)
11. [Email Tagged Shopify Customers in Bulk From Flow](/blog/shopify-bulk-email-tagged-customers)
12. [Manage Shopify Emails With ChatGPT or Claude](/blog/shopify-email-ai-assistant-mcp)
13. [Backup SMTP for Shopify Emails That Must Arrive](/blog/shopify-email-backup-smtp-failover)
14. [Shopify Flow Emails Not Sending? Fix It Fast](/blog/shopify-email-not-sending-troubleshooting)
15. [Track Opens, Clicks and Revenue From Shopify Emails](/blog/shopify-flow-email-tracking-revenue)

## Good to know

- **FlowSend doesn’t replace Shopify’s notifications.** They keep working and are still sent by Shopify. If a Flow email replaces one, the docs say to turn off the Shopify notification. That isn’t always possible: Shopify’s order confirmation [can’t be turned off on most plans](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications), so give your Flow email a different job.
- **Setup has three parts after install:** connect your SMTP, create a template, add the action to a workflow. The docs say most stores send their first email in about 10 minutes.

## How Leah uses it now

Leah listed the emails she wanted, starting with an order confirmation and ending with invoices and alerts. Her first step was installing the app and getting one email through, which is part 2.

New to Flow itself? Start with [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions).

## FAQ

### Can Shopify Flow send emails to customers?

Not with the built-in **Send internal email** action, which doesn’t accept a variable recipient. An email action app such as FlowSend can send to the customer on the order, for example `{{ order.email }}`.

### Can I send Shopify Flow emails from my own domain?

Yes, with FlowSend. Emails go out through the account you connect, such as Gmail, Outlook, SendGrid or your own mail server, so they come from your address.

### Do I need Shopify Plus to send email from Shopify Flow?

No. FlowSend’s docs say Flow is available on all current plans and FlowSend works wherever Flow does.

### Does FlowSend replace Shopify’s order notifications?

No. Shopify’s notifications keep working. Some can be turned off, such as **Out for delivery** and **Delivered**, but most plans can’t turn off the order confirmation.

**Next:** [Install FlowSend and Send Your First Flow Email](/blog/flowsend-install-send-first-email).
