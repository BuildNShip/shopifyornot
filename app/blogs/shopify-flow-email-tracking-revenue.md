---
title: "Track Opens, Clicks and Revenue From Shopify Emails"
description: "Part 15 of our Shopify Flow email series: track opens, clicks and revenue from Flow emails in FlowSend, how revenue is counted, and why numbers are estimates."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Analytics", "Tutorial"]
keywords: ["shopify email tracking", "shopify email open rate", "shopify email revenue", "shopify email click tracking", "FlowSend revenue tracking"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-flow-email-tracking-revenue.webp"
    alt: "Poster-style cover: “Which emails earn their keep” in olive beside a bar chart of opens, clicks and revenue."
---

Shopify email tracking for Flow emails answers a simple question: are these emails doing anything? FlowSend tracks opens and link clicks, and credits orders to the emails customers clicked. This last part covers where those numbers live, how revenue is counted, and why the docs call every figure an estimate.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 15 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 14](/blog/shopify-email-not-sending-troubleshooting), Leah learned to find any email in the delivery logs and read its status.

Fernhill now sends confirmations, review requests, Spanish translations, wholesale invoices and a win-back check-in from Flow. Leah could see they were delivered, but not whether anyone clicked, or whether the review request and the win-back led to orders.

She decided to read FlowSend’s tracking numbers once a month, compare templates against each other, and not treat any single figure as exact.

## Why it matters

Delivery tells you an email arrived. Clicks and attributed orders tell you whether it was worth sending. With per-template numbers, you can see which emails earn their keep and which might need rewriting.

## When to use it

- **Comparing templates and spotting trends:** tracking and revenue, covered here.
- **Finding a single missing or failed email:** the delivery logs ([part 14](/blog/shopify-email-not-sending-troubleshooting)).
- **Asking “how many emails have I sent this month?” in plain words:** an AI assistant or Sidekick ([part 12](/blog/shopify-email-ai-assistant-mcp)).

## How to turn on Shopify email tracking

**Track opens and link clicks** in FlowSend’s **Settings** is on by default. With it on:

- outgoing emails include a small tracking image, and
- links pass through FlowSend before reaching their destination.

To stop tracking, turn it off and save. Emails sent while it’s off aren’t tracked.

## Where to see opens, clicks and revenue

| Where | What it shows |
| --- | --- |
| **Dashboard › Performance** | Emails delivered, failed and bounced, plus **Clicks (est.)** and **Revenue (est.)** with the number of attributed orders for the period you choose |
| **Template performance** | The same clicks and revenue for each template. Emails written directly in the Flow action are grouped as custom content |
| **Email Delivery Logs** | **Open rate**, **Click rate** and **Sends with clicks** at the top, a **Clicks** column and the **Last click time** for each email. Select a tile to filter the list |

![FlowSend Email Delivery Logs with sent today, success rate and monthly quota tiles above the email list](/blog/flowsend/delivery-logs.webp)

*Image: FlowSend App Store listing.*

## How FlowSend counts email revenue

The rule, from the docs:

1. A Shopify order comes in.
2. FlowSend checks whether that customer clicked a FlowSend email in the **previous 7 days**.
3. If so, the order total counts toward that email and its template.
4. **The order that triggered the email isn’t counted,** so an order confirmation doesn’t credit itself with the order it confirms.
5. **Cancelled orders are removed again.**

That last pair matters. Without them, every confirmation would look like a top earner.

## Why open rates and revenue are estimates

The docs list the reasons:

- **Opens:** some email apps block images, and Apple Mail Privacy Protection loads them for every email, so opens can be under or over counted.
- **Clicks:** security scanners and link previews can click links before the customer does.

FlowSend’s advice is to use the numbers to compare templates and spot trends, not as exact counts. Revenue rests on clicks, so the same caution applies to it.

## Good to know

- **Log retention depends on your plan:** 90 days on Professional, 180 days on Advanced and 365 days on Enterprise. Older per-email detail won’t be there to look back on.
- **Tracking is on every plan.** The pricing page lists open and click tracking, bounce status and 7-day revenue per template on all three plans.

## FlowSend pricing recap

According to FlowSend’s pricing page (December 2026):

| Plan | Price | Emails per month |
| --- | --- | --- |
| **Professional** | $9.99/month | 500 |
| **Advanced** | $29.99/month | 2,500 |
| **Enterprise** | $49.99/month | Unlimited |

- Every plan also gets **500 free lifetime emails**, which never expire.
- On Professional and Advanced, extra emails cost **$1.00 per 100**. Enterprise has no overage fees.
- Enterprise can also be billed yearly at $499.90.
- All plans include a 30-day money-back guarantee and are billed through Shopify.

Across this series, the plan differences that came up were the Rich editor, backup servers, which AI assistants can connect, log retention and file storage (2 GB, 5 GB and 15 GB).

## How Leah uses it now

Leah left tracking on. Once a month she opens **Template performance** and compares her templates side by side, reading the figures as estimates and looking at the direction more than the totals. Over fifteen parts she moved Fernhill’s emails into Shopify Flow one problem at a time: confirmations from her own domain, Spanish versions for Mexico, invoices for the boutiques, alerts for Theo and the tannery, and a backup for when Google has a bad day. What the numbers end up saying is hers to find out.

## FAQ

### How do I track Shopify email opens and clicks?

In FlowSend, **Track opens and link clicks** in **Settings** is on by default. Open rate and click rate show in **Email Delivery Logs**, and clicks show on the dashboard.

### How does FlowSend attribute revenue to an email?

An order counts when the same customer clicked a link in that email within the 7 days before ordering. The order that triggered the email isn’t counted, and cancelled orders are removed.

### Why is my Shopify email open rate inaccurate?

Opens are counted with a tiny image. Blocked images and Apple Mail Privacy Protection can hide real opens or add false ones, so FlowSend labels them estimates.

### Can I see revenue per email template?

Yes. **Template performance** shows clicks and revenue for each template. Emails written directly in the Flow action are grouped as custom content.

### Can I turn off email tracking?

Yes. Turn off **Track opens and link clicks** in **Settings** and save. Emails sent while it’s off aren’t tracked.

**Back to the start:** [Shopify Flow email series](/blog/shopify-flow-send-email-guide).
