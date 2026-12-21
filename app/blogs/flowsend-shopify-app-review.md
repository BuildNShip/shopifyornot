---
title: "FlowSend Review: Shopify Flow Email App Pros and Cons"
description: "An independent FlowSend review: what the Shopify Flow email app does, pricing by plan, what merchants say on the App Store, its limits, and who should use it."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Apps", "FlowSend", "Shopify Flow", "Email", "App Review"]
keywords: ["FlowSend review", "Shopify Flow email app", "shopify flow send email to customer", "FlowSend pricing", "send Shopify emails from own domain"]
readingTime: "9 min read"
cover:
    url: "/blog/flowsend-shopify-app-review.webp"
    alt: "Poster-style cover: “FlowSend, reviewed” in navy beside a scorecard: emails customers yes, your own domain yes, PDF attachments yes, free plan no."
---

FlowSend is a Shopify app that lets a Shopify Flow workflow email anyone, customers included, from your own domain. Flow on its own can only email your staff. This review looks at what FlowSend adds, what it costs, what merchants say about it, and when you don’t need it.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. We haven’t run it on a client store, so this review is based on FlowSend’s public website, documentation, pricing page and App Store listing, plus the merchant reviews on that listing. Where a claim comes from FlowSend itself, we say so.

**Website, docs, pricing and App Store listing checked December 7, 2026.** Prices and features change; the [App Store listing](https://apps.shopify.com/flowsend) is the source of truth for what you’ll be billed.

Want to set it up? Our 15-part [Shopify Flow email series](/blog/shopify-flow-send-email-guide) walks through every feature step by step.

## The short version

| | Summary |
| --- | --- |
| **What it does** | Adds 9 email actions and 9 email triggers to Shopify Flow, and sends through your own Gmail, Outlook or SMTP provider, with templates, attachments, translations, delivery logs and tracking |
| **Best for** | Stores already using Shopify Flow that want order-based emails to customers, wholesale buyers, suppliers or staff from their own domain, especially emails with attachments |
| **Not for** | Stores that only need Shopify’s standard notifications, want a free plan, or are looking for a newsletter and campaign tool |
| **Price** | Professional $9.99/month, Advanced $29.99/month, Enterprise $49.99/month, plus 500 free lifetime emails |
| **App Store rating** | 4.2 from 6 reviews, launched March 9, 2026 |

## The gap FlowSend fills

Shopify Flow ships with one email action, **Send internal email**. FlowSend’s comparison page quotes Shopify’s own reference for it, checked October 10, 2026:

- **Recipients are fixed.** You can’t put a variable such as the customer’s email in the To field.
- **It’s meant for staff.** Shopify points merchants to marketing automation for customer emails.
- **It sends from your store’s sender address,** which may show “via shopifyemail.com” without extra domain authentication.

There’s also **Send marketing email**, but it only reaches customers subscribed to email marketing, so it isn’t meant for order updates.

So if you want a Flow workflow to send a wholesale buyer their invoice, email a supplier when stock runs low, or follow up with the customer 14 days after delivery, Flow alone can’t do it. FlowSend’s action accepts Flow variables in To, CC, BCC and Reply-To, which is the core of what it adds.

![A Shopify Flow workflow where Order created and an order total condition lead to a FlowSend send email action](/blog/flowsend/flow-workflow.webp)

*Image: FlowSend App Store listing.*

## What FlowSend does

| Area | What the docs say it does |
| --- | --- |
| **Flow actions (9)** | Send Transactional Email, Send Email with CC/BCC, Send Email with Attachment, Send Email with Dynamic Attachment, Send Delayed Email, Cancel Delayed Email, Send Bulk Email, Send Internal Alert, Retry Failed Email |
| **Flow triggers (9)** | Email Queued, Delivered, Retry Scheduled, Failed, Bounced, Attachment Fetch Failed, Delayed Email Cancelled, Usage Limit Reached, Monthly Quota Reset |
| **Ready-made workflows** | 25 Flow templates: order confirmation, shipping, review request, refund, win-back, team alerts and more |
| **Sending** | One-click Gmail or Google Workspace and Outlook or Microsoft 365, or any SMTP server, with guides for SendGrid, Amazon SES, Mailgun, Resend, Postmark, Brevo, Zoho Mail, Mailtrap and Moosend |
| **Templates** | Rich (free canvas), Visual (blocks) and HTML editors with Liquid, 40+ ready-made emails, and the last 30 saved versions per template |
| **Attachments** | Up to 10 files per template (15 MB each, 20 MB per email), or a file URL from Flow, such as an invoice link in an order metafield |
| **Languages** | Template translations in 80+ languages, with the original sent when a language has no translation |
| **Delivery** | Delivery logs with status (including bounced), backup SMTP servers with automatic failover |
| **Tracking** | Opens, clicks and revenue from orders placed within 7 days of a click, labeled as estimates |
| **AI** | An MCP server for ChatGPT, Claude, Gemini and other assistants, plus Shopify Sidekick |

FlowSend claims most stores send their first email in about 10 minutes. It works on any Shopify plan that has Flow, so Shopify Plus isn’t required.

## Pricing

From FlowSend’s pricing page:

| | Professional | Advanced | Enterprise |
| --- | --- | --- | --- |
| **Price** | $9.99/month | $29.99/month | $49.99/month, or $499.90/year |
| **Emails a month** | 500 | 2,500 | Unlimited |
| **Extra emails** | $1.00 per 100 | $1.00 per 100 | No overage fees |
| **Sending connections** | 1 (no backups) | 3 (primary plus 2 backups) | Unlimited |
| **Editors** | Visual and HTML | Rich, Visual and HTML | Rich, Visual and HTML |
| **AI assistants** | ChatGPT | ChatGPT, Claude, Gemini | Any MCP client |
| **Delivery log history** | 90 days | 180 days | 365 days |
| **File storage** | 2 GB | 5 GB | 15 GB |

Every store also gets 500 free emails that never expire, on top of the plan. All plans have a 30-day money-back guarantee, and billing runs through Shopify. One email sent by a FlowSend action counts as one action, so a bulk send to 40 customers uses 40.

There’s no free plan. When we checked, a Black Friday promotion discounted the first month; check the listing for whatever offer is running when you install.

## What merchants say

The App Store listing showed a 4.2 rating from 6 reviews when we checked. That’s a small sample for an app launched in March 2026, so treat it as an early signal, not a verdict. The themes:

- **Support gets credit in most reviews.** Several merchants mention quick help with set-up questions, such as adding an attachment to a template.
- **One merchant says the team extended a Flow action for them.** They needed an order-specific PDF invoice attached to each email, which their B2B customers required, and the dynamic file URL support now covers it.
- **The missing free plan is the main complaint.** A 4-star review would have liked a small free tier for testing before launch. The 1-star review, written minutes after install, says the free option didn’t appear.

The developer replied that there’s no free tier and pointed to the discounted first month, the 500 free emails and the money-back guarantee.

## What it does well

- **It closes a real Flow gap.** Variable recipients turn Flow from a staff-alert tool into something that can email the person on the order, a supplier or a sales rep.
- **Your domain, your provider.** Emails go out through the account you connect, so they come from your own address and your provider’s reputation.
- **Attachments are a strength.** Per-order PDFs from a Flow variable, plus files attached to the template, are hard to do with Shopify’s own emails.
- **It reports back to Flow.** The Email Failed and Email Bounced triggers let a workflow alert your team or retry, and delivery logs show what happened to each send.
- **It’s honest about its numbers.** The docs label opens, clicks and revenue as estimates and explain why.
- **The docs are thorough.** Each SMTP provider guide gives exact hosts, ports and the usual gotchas, such as SES sandbox mode or Brevo’s SMTP key versus API key.

## Limits and things to watch

- **No free plan.** You pay from the first month, with only the 500 lifetime emails and the money-back guarantee as a cushion.
- **It doesn’t switch off Shopify’s notifications.** Shopify still sends its own order confirmation and shipping emails. FlowSend’s FAQ frames its emails as additions, while its provider guides say to turn off any Shopify notification you replace. Shopify’s order confirmation [can’t be turned off on most plans](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications), so give your Flow email a different job, or customers get the same news twice.
- **Some features are plan-gated.** The Rich editor, backup servers, and Claude or Gemini access start at Advanced.
- **Deliverability is on you.** FlowSend sends through your provider, so SPF, DKIM and DMARC on your domain matter. Gmail and Workspace have daily sending caps that the docs put at about 500 and 2,000.
- **You need to be comfortable in Flow.** Triggers, conditions and variables are where the logic lives. The ready-made templates help, but someone has to own the workflows.
- **It isn’t a marketing platform.** The FAQ says to send discounts and newsletters only to subscribed customers. For campaigns, use a marketing email tool.
- **It’s young.** Launched in March 2026 with 6 reviews, so there’s less track record than older email apps.

## Who should use FlowSend

**It’s a good fit if:**

- you already use Shopify Flow, or are willing to learn it;
- you send B2B or wholesale invoices that need to arrive as PDF attachments;
- you want order-based emails to suppliers, warehouses or sales reps, not just staff alerts;
- you want emails from your own domain through a provider you choose, with logs you can check.

**Skip it if:**

- Shopify’s standard notifications already cover what you send;
- you need a free plan or only send a handful of emails a year;
- you want newsletters and promotional campaigns, which need a marketing email tool and subscriber consent.

## Alternatives

- **Shopify Flow’s Send internal email.** Free and built in. Enough for fixed staff alerts such as “new high-value order”. Flow is also on our list of [must have Shopify apps](/blog/must-have-shopify-apps) for a new store.
- **Shopify’s own notifications.** Order confirmation and shipping emails are already sent by Shopify, and you can edit their templates in your admin.
- **A marketing email app.** For newsletters and promotions to subscribers. Our [email marketing apps comparison](/blog/best-email-marketing-apps-shopify) sets the free tiers side by side.
- **An invoice app with its own email sending.** If attachments are the only reason you’re looking, some invoice apps email documents directly. We build one, Pixi Order Printer, and covered its approach in our guide to [emailing invoices automatically](/blog/pixi-email-invoices-automatically). We mention it for completeness; weigh that against our interest.

## Our take

FlowSend does one job: it lets Shopify Flow send real emails to anyone, from your own domain, with the delivery tooling you’d expect. The docs are unusually clear, and the attachment, delayed-email and failure-trigger features match what stores ask Flow to do but can’t.

Treat it as a good fit for Flow-heavy stores with B2B, supplier or follow-up emails, and an unnecessary cost for stores happy with Shopify’s defaults. With only 6 reviews, it’s worth using the money-back window to test it against your own workflows before you rely on it.

## FAQ

### Is FlowSend free?

No. Plans start at $9.99 a month, every store gets 500 free lifetime emails, and all plans have a 30-day money-back guarantee, according to FlowSend’s pricing page.

### Can Shopify Flow send emails to customers?

Not with its built-in Send internal email action, which uses fixed recipients and is meant for staff. FlowSend’s action accepts the customer’s email as a variable, so a workflow can email the person on the order.

### Does FlowSend replace Shopify’s order confirmation emails?

Not by itself. Shopify keeps sending its notifications. On most plans, its order confirmation can’t be turned off, so make your Flow email add something new instead of repeating it.

### Do I need Shopify Plus for FlowSend?

No. FlowSend works on any Shopify plan that has Shopify Flow.

### Which email providers work with FlowSend?

Gmail, Google Workspace, Outlook and Microsoft 365 connect by signing in. SendGrid, Amazon SES, Mailgun, Resend, Postmark, Brevo, Zoho Mail, Mailtrap, Moosend and any other SMTP server connect with host, port and credentials.

**Next:** start the set-up with [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide).
