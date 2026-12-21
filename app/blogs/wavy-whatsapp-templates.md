---
title: "Create WhatsApp Templates in Wavy and Get Approval"
description: "Create WhatsApp templates in Wavy for Shopify order updates: ready-made templates, variables, Meta review statuses, rejections, the on switch and test sends."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "WhatsApp Templates", "Meta Review", "Tutorial"]
keywords: ["wavy whatsapp templates", "whatsapp template approval shopify", "wavy template variables", "whatsapp template rejected"]
readingTime: "7 min read"
cover:
    url: "/blog/wavy-whatsapp-templates.webp"
    alt: "Poster-style cover: “Approved by Meta” beside a Utility template for Order fulfilled using {{order_status_url}}, approved in Meta review, with offers kept for Marketing templates"
---

Every WhatsApp message Wavy sends starts as a template: the text for one order event, approved by Meta before it can go out. This guide covers making one in Wavy, variables, review statuses, and switching a template on and testing it.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs on December 11, 2026.** This is one of our [Wavy guides](/blog/wavy-whatsapp-order-updates-review).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya sells handblock kurtas from her Shopify store in Jaipur. She wrote her own shipping message in Wavy, picked **Utility** as the category, and added a line at the end: “Use KURTA10 for 10% off your next order.”

Meta rejected it. The order update itself was fine. The offer line made it promotional.

## When to use it

- **You’re setting up Wavy’s first messages:** start with a ready-made template.
- **You want your own wording or buttons:** create a template.
- **A template is stuck, rejected or won’t switch on:** see the review statuses below.
- **You want the general rules for WhatsApp templates:** read our [WhatsApp message templates guide](/blog/whatsapp-message-templates). This post sticks to Wavy’s screens.

Connect your WhatsApp number before you submit anything. See [connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number).

## Start from a ready-made template

**Library** has one template for each order event Wavy can message about.

1. Click **Library** in Wavy.
2. Click **Preview & Personalize** to edit a card first, or **Submit** to use it as it is.
3. Check the **Template name** and click **Submit to Meta**.
4. Click **Done**.

| Library template | Category | GST Pro document |
|---|---|---|
| Order created | Utility | Invoice |
| Order fulfilled | Utility | Invoice |
| Order partially fulfilled | Utility | Packing slip |
| Order paid | Utility | Invoice |
| Order partially paid | Utility | None |
| Payment failed | Utility | None |
| Refund issued | Utility | Credit note |
| COD order created | Utility | None |
| Order cancelled | Utility | None |
| Abandoned checkout | Marketing | None |

A card shows **Submitted** when you already have a template for that event. The templates with a GST Pro document only send while the GST Pro integration is on. If you don’t use GST Pro, see [send GST Pro invoices on WhatsApp with Wavy](/blog/wavy-gst-pro-invoices-whatsapp) for what that means, or create your own template without one.

## Create your own template

1. Click **Create Template** on **Home**.
2. Type a **Template Name**. Customers don’t see it.
3. Choose a **Language** and a **Category**.
4. Choose the order event under **Send automatically when**.
5. Click **+ Add Header** if you want a title line.
6. Write the **Body**, and click **Add Variable** to insert details.
7. Click **+ Add Footer** or **+ Add Button** if you need them.
8. Click **Create & Submit**, or **Save** to keep a draft.

| Part | Limit |
|---|---|
| **Header** | Optional, 60 characters |
| **Body** | 1,024 characters |
| **Footer** | Optional, 60 characters |
| **Buttons** | Up to 4: **Visit website** (up to 2), **Call Phone Number** (1), **Copy offer code** (1) |
| **Button text** | 25 characters in Wavy (Meta allows 40) |

The body can use bold, italic, strikethrough, lists and emoji. **Template Name**, **Language** and **Category** can’t be changed after you submit, so check them first.

### Pick the category

| Category | Use it for |
|---|---|
| **Utility** | Order updates, payment and refund messages |
| **Marketing** | Promotions and abandoned checkout reminders |

Meta’s [template categorization rules](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization) say a utility template must have no promotional or persuasive intent, and content that mixes the two is treated as marketing. Meta can also move an approved utility template to marketing, usually with a day’s notice.

## Add variables

Variables fill in each customer’s details when Wavy sends the message.

1. Open the template on **Home**.
2. Click where you want the detail in **Body**.
3. Click **Add Variable** and pick one.
4. Click **Save**.

| Variable | Fills in |
|---|---|
| `{{customer}}` | Customer full name |
| `{{order_id}}` | Order ID |
| `{{order_name}}` | Order name, for example #1001 |
| `{{order_number}}` | Order number |
| `{{total_amount}}` | Total amount |
| `{{order_status_url}}` | Order status URL |
| `{{refund_amount}}` | Refund amount (**Refund issued** only) |
| `{{refunded_item_count}}` | Refunded item count (**Refund issued** only) |

**Abandoned checkout** templates have their own set: `{{customer}}`, `{{checkout_name}}`, `{{total_amount}}`, `{{abandoned_checkout_url}}`, `{{line_item_count}}` and `{{first_item_title}}`. See [WhatsApp abandoned checkout on Shopify](/blog/whatsapp-abandoned-checkout-shopify).

Two rules to know: variables only go in **Body**, and if an order is missing a detail a variable needs, Wavy skips that template for the order.

## Meta review statuses

Wavy’s docs say most reviews take from a few minutes to 24 hours. Meta’s [template review page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review) gives up to 24 hours. Watch the **Meta Review Status** column on **Home**.

| Status | What it means | Can it send? |
|---|---|---|
| **Draft** | Saved in Wavy, not sent to Meta yet | No |
| **Pending** | Meta is reviewing it | No |
| **Approved** | Meta approved it | Yes, once you turn it on |
| **Rejected** | Meta turned it down | No |
| **Pending resubmission** | Approved, then edited in Wavy | Submit it again to use your changes |

**Changing an approved template:** make your edits, click **Save**, then **Resubmit to Meta** and **Resubmit**. It can’t be used again until Meta approves it. To drop your edits, click **Restore from Meta**. Changing only the event or the **Send after** delay doesn’t need a new review.

**A rejected template:** the editor shows Meta’s reason. In Wavy, a rejected template can’t be submitted again, so create a new one with the fix. If Meta called it promotional, choose **Marketing**.

**Templates made in Meta:** click **Sync from Meta** on **Home**, then **Sync templates**. They come in switched off and set to **Order created**.

## Turn a template on

An approved template sends only while its **Send to Customer** switch is on.

1. Open **Home** in Wavy.
2. Turn on the switch under **Send to Customer**.
3. Click **Save**.

Each template has its own switch, and new templates start switched off. Templates that aren’t approved show **Not Meta-approved yet**. If two templates are on for the same event, each sends its own message, and each counts toward your plan.

Deleting a template from the three-dots menu also deletes it in Meta, unless it’s a draft. That can’t be undone, so switch a template off if you might want it back.

## Send a test

1. Click the three dots on the template on **Home**.
2. Click **Test Send...**.
3. Type a WhatsApp number with its country code, for example `+919876543210`.
4. Click **Send**.

Only **Approved** templates can be tested, and the number can’t be the one connected to Wavy. The test uses sample details, and it doesn’t count toward your monthly messages.

## How Ananya uses it now

Ananya created a new **Utility** template for **Order fulfilled** with only the shipping details and `{{order_status_url}}`, and Meta approved it. She kept the discount for a separate **Marketing** template on **Abandoned checkout**, where offers belong.

Before switching anything on, she sends a test to her own phone and reads it the way a customer would.

For the format rules behind most errors, see [why a template won’t save](/blog/whatsapp-template-wont-save).

## FAQ

### How long does Meta take to approve a Wavy template?

Usually a few minutes to 24 hours. The **Meta Review Status** column on **Home** shows **Approved** when it’s done.

### Why was my WhatsApp template rejected?

Open it in Wavy to see Meta’s reason. A common one is promotional content in a **Utility** template. Create a new template with the fix, since a rejected one can’t be resubmitted in Wavy.

### My template is approved, so why isn’t it sending?

Its **Send to Customer** switch may be off. New templates start switched off. Turn it on and click **Save**.

### Can I edit a template after Meta approves it?

Yes, but the body changes go back to Meta. Click **Resubmit to Meta**, and the template can’t be used until it’s approved again. Name, language and category can’t be changed.

### Can I put the customer’s name in the header?

No. Variables only go in **Body**.

**More Wavy guides:** [Wavy review: WhatsApp order updates for Shopify](/blog/wavy-whatsapp-order-updates-review).
