---
title: "Install FlowSend and Send Your First Flow Email"
description: "Part 2 of our Shopify Flow email series: install FlowSend, connect your mail, build a template, add the Flow action and confirm it in the delivery logs."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Setup", "Tutorial"]
keywords: ["shopify flow email setup", "shopify flow send email", "send email from shopify flow", "FlowSend install"]
readingTime: "6 min read"
cover:
    url: "/blog/flowsend-install-send-first-email.webp"
    alt: "Poster-style cover: “Your first Flow email” in navy beside four set-up steps: connect your mail, create a template, add the Flow action, check the logs."
---

A Shopify Flow email setup has more moving parts than a tagging workflow: an app, a mail account, a template and the workflow itself. Get one of them wrong and nothing arrives, with no obvious reason why. This part follows FlowSend’s install guide from start to finish, so your first email goes out and you can see that it did.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 2 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 1](/blog/shopify-flow-send-email-guide), Leah worked out why Flow’s built-in email couldn’t reach her customers and listed the emails she wanted to move into Flow.

Her worry was the first send. She didn’t want a half-built workflow emailing real customers while she was still learning the app, and she didn’t want to hire a developer for it.

She decided to follow the install guide exactly, send the first email to her own inbox, and only then build anything customer-facing.

## Why it matters

Every later part of this series assumes four things work: the app is installed, a mail account is connected, a template exists, and a Flow workflow runs the FlowSend action. FlowSend’s docs say most stores send their first email in about 10 minutes. Checking each piece once now saves guessing later when a real email doesn’t arrive.

## When to use it

- **You’re new to FlowSend:** start here.
- **You want the details of connecting Gmail or Outlook:** see [part 3](/blog/shopify-send-email-gmail-outlook).
- **You’re choosing a sending service such as SendGrid or Amazon SES:** see [part 4](/blog/shopify-smtp-provider-comparison).
- **You’re ready for a customer-facing confirmation:** go to [part 5](/blog/shopify-custom-order-confirmation-email).

## How to install FlowSend

1. Open FlowSend on the Shopify App Store and select **Install**.
2. Approve the permissions.
3. Choose a plan. Every store gets 500 free lifetime email actions.

The docs’ FAQ answers the two usual questions up front: you don’t need Shopify Plus, because Flow is available on all current plans and FlowSend works wherever Flow does, and you don’t need a developer.

## How to connect your mail server

In FlowSend, open **Settings**.

- **Gmail, Google Workspace, Outlook or Microsoft 365:** select **Connect Gmail** or **Connect Outlook** and sign in. No password or SMTP settings are needed.
- **Any other provider:** use manual SMTP and enter the fields below, then select **Verify credentials**.

```
Host
Port
Username
Password
From name
Reply-to address
```

Either way, use **Send test email** to check delivery. On Advanced and Enterprise you can add more connections as backup servers, so emails keep sending if one fails.

## How to create your first email template

1. Open **Email Templates**.
2. Pick a ready-made email from the **Library**, or select **Create template**.
3. Choose an editor: the **Rich editor** to design freely on a canvas, the **Visual editor** to arrange ready-made blocks, or the **HTML editor** to write HTML with Liquid variables such as `{{ order.name }}`.
4. Check the preview, which shows the result with sample order data on desktop, mobile and in dark mode.

The Visual and HTML editors are on every plan; the Rich editor is included on Advanced and Enterprise. The HTML editor is optional, so you can build without code.

## How to send email from Shopify Flow with FlowSend

1. Open **Shopify Flow** and create a workflow, or edit an existing one.
2. Choose a trigger, for example **Order created**.
3. Add any conditions you need.
4. Add a FlowSend action, such as **Send Transactional Email**, from **FlowSend ‑ Flow Mail App**.
5. Pick your template and recipients.
6. Turn the workflow on.

![A Shopify Flow workflow that runs Order created, then a condition, then FlowSend’s send email action](/blog/flowsend/flow-workflow.webp)

*Image: FlowSend App Store listing.*

### Prefer a head start?

Pick one of the ready-made Flow templates from the FlowSend dashboard or **Shopify Flow › Templates** (search for FlowSend). Each one turns on a complete workflow in a few clicks. The list includes an order confirmation, a shipping notification, a review request 14 days after fulfillment and a new-order team alert, among 25 in total.

## How to check that it worked

Place a test order, or trigger the workflow another way, then open **Email Delivery Logs** in FlowSend. Each email shows its recipient, subject, status and time.

If nothing shows up, FlowSend’s guide suggests checking that the workflow is turned on and opening its recent runs in Shopify Flow, since a condition may have stopped it.

## What counts as an action?

One action is one email sent by the FlowSend action in a workflow. Your plan’s monthly actions and your 500 free lifetime actions are used for these sends. A send that goes to several people through **Send Bulk Email** is counted per email: the docs say each email sent counts as one action.

## Good to know

- **The Flow action accepts variables in To, CC, BCC and Reply‑To.** That’s the difference from Flow’s **Send internal email**, and it’s how you reach the customer on the order.
- **Some orders have no email,** such as phone-only or POS orders. FlowSend’s guide suggests a Flow condition that checks the order email isn’t empty before the action.
- **Shopify’s own notifications keep sending.** If your Flow email replaces one, turn the Shopify notification off so it doesn’t go out twice.
- **If your SMTP stops working,** temporary errors are retried, and emails that fail for good appear in the delivery logs and fire the **Email Failed** trigger.

## How Leah uses it now

Leah selected **Connect Gmail** and signed in with her Google Workspace address, sent a test email, and built an **Order created** workflow that sent a Library template to her own address. She placed a test order and found the email in **Email Delivery Logs**. Before pointing anything at customers, she wanted to understand that Workspace connection properly, which is part 3.

## FAQ

### How long does Shopify Flow email setup take with FlowSend?

FlowSend’s docs say most stores send their first email in about 10 minutes: connect your SMTP, create a template, then add the action to a Flow workflow.

### Do I need Shopify Plus to use FlowSend?

No. Shopify Flow is available on all current plans, and FlowSend works wherever Flow does.

### Do I need a developer to set up FlowSend?

No. You connect Gmail or Outlook by signing in (or paste SMTP settings), start from a Library template and add the action in Flow, all without code.

### Where do I find the FlowSend action in Shopify Flow?

Add an action in your workflow and search for FlowSend. The actions come from **FlowSend ‑ Flow Mail App**.

### How do I test FlowSend before going live?

Connect your account (or select **Verify credentials** for SMTP), then **Send test email**. Once it arrives, add the action to a workflow and check **Email Delivery Logs** after a test order.

**Next:** [Send Shopify Emails From Gmail or Outlook](/blog/shopify-send-email-gmail-outlook).
