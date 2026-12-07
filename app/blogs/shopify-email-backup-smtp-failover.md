---
title: "Backup SMTP for Shopify Emails That Must Arrive"
description: "Part 13 of our Shopify Flow email series: add a backup SMTP server so Shopify Flow emails fail over on their own, then catch and retry failed emails with Flow."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "SMTP", "Tutorial"]
keywords: ["backup smtp server shopify", "shopify email failover", "shopify email failed retry", "FlowSend backup servers"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-email-backup-smtp-failover.webp"
    alt: "Poster-style cover: “If one fails, the next one sends” in ochre beside a failed primary SMTP server and a backup that is sending."
---

A backup SMTP server for Shopify emails is the difference between a provider outage that stops your order emails and one nobody notices. Mail servers fail for ordinary reasons: a password changes, Google or Microsoft access expires, or the provider has an outage. FlowSend can keep sending through a second connection, and Shopify Flow can catch the emails that still fail.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 13 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 12](/blog/shopify-email-ai-assistant-mcp), Leah connected ChatGPT to FlowSend so she could ask about her store and her emails.

All of Fernhill’s emails now leave through one Google Workspace connection: order confirmations, Theo’s pick lists, the tannery’s low-stock emails and the boutiques’ invoices. If Google’s access expired over a weekend, every one of those would stop until she noticed.

Back in [part 4](/blog/shopify-smtp-provider-comparison) she had planned Amazon SES for later. She decided now was the time, as a backup behind Workspace.

## Why it matters

Without a backup, FlowSend’s docs say temporary errors are retried later, and emails that fail for good show in the delivery logs and fire the **Email Failed** Flow trigger. That’s recoverable, but customers wait. With a backup, FlowSend sends through the next connection instead of stopping.

## When to use it

- **Order, invoice or shipping emails customers rely on:** a backup server, covered here.
- **Your Gmail or Outlook connection shows Reconnect:** reconnect it ([part 3](/blog/shopify-send-email-gmail-outlook)); a backup covers the gap meanwhile.
- **An email failed and you want to know why:** troubleshooting ([part 14](/blog/shopify-email-not-sending-troubleshooting)).
- **Still choosing a second provider:** the comparison ([part 4](/blog/shopify-smtp-provider-comparison)).

## How to set up a backup SMTP server for Shopify

1. In FlowSend, open **Settings** and connect your main server as usual: Gmail, Outlook or any SMTP server. The first one is your **Primary**.
2. Add another connection. It’s labeled **Backup 1**.
3. Use **Move up** or **Set as primary** to change the order.
4. Keep each connection **Active** for failover rotation. Paused connections are skipped.

### Pick a different provider

The docs advise using different providers for the primary and the backup, so one outage doesn’t take out both. Their examples:

| Primary | Backup |
| --- | --- |
| Google Workspace | Amazon SES |
| Zoho Mail | Brevo |
| Outlook | Mailgun |

Authenticate your domain with each provider, so emails pass SPF and DKIM whichever connection sends them. Send from addresses on the same domain so customers see a consistent sender.

### If the backup is Amazon SES

Part 4 covers SES in full. The points that matter for a backup:

- Use **SES SMTP credentials**, not your AWS access key and secret.
- The FlowSend preset fills in the us-east-1 host. Use the Region where your sending domain is verified, since SMTP credentials only work in the Region they were created for.
- New SES accounts start in the sandbox and only deliver to verified addresses. Request production access first, or the backup will fail when you need it.

```
Host: email-smtp.<region>.amazonaws.com
Port: 587 (Use secure (TLS/SSL) off) or 465 (on)
```

## How failover works

- **Each email goes to the primary first.** If the connection fails (it can’t connect, sign-in is refused, or the server is temporarily unavailable), FlowSend tries the next active connection in order.
- **A refused message doesn’t fail over.** If the message itself is refused, for example an unknown recipient or a file that’s too large, FlowSend doesn’t try the backups, because they’d refuse it too.
- **You’re told when a backup is sending.** The dashboard and **Settings** say FlowSend is currently sending with a backup SMTP connection, so you know to fix the primary.
- **If every connection fails,** temporary errors are retried later. Permanent errors mark the email as failed in the delivery logs, where you can retry it, and the **Email Failed** trigger fires.

## Plan limits

| Plan | Sending connections |
| --- | --- |
| **Professional** | 1 |
| **Advanced** | 3 (primary plus 2 backups) |
| **Enterprise** | Unlimited |

If you move to a plan with fewer connections, the connections at the top of your order keep sending and the rest are locked until you upgrade. Your primary is never locked.

## Catch the emails that still fail

Failover handles a server that’s down. For everything else, FlowSend adds Flow triggers and an action:

| Piece | What it does |
| --- | --- |
| **Email Failed** trigger | Fires when an email failed for good after all retries |
| **Email Bounced** trigger | Fires when an email bounced after the mail server accepted it |
| **Email Retry Scheduled** trigger | Fires when a temporary error happened and FlowSend will try again |
| **Retry Failed Email** action | Queues a failed email for another delivery attempt |

Two ready-made Flow templates under **Keeping email running** put these together:

- **Alert when an email fails**
- **Auto-retry failed emails**

Open **Shopify Flow › Templates**, search for **FlowSend** and turn them on. You can also retry failed emails by hand from the delivery logs.

## Good to know

- **A bad recipient address never triggers failover,** because every server would refuse that email.
- **Mailbox limits still apply.** Google limits daily sending per account; a sending service as a backup gives you room if you outgrow it.
- **A Reconnect banner** means emails through that Gmail or Outlook connection stop until you reconnect. With a backup, they keep going out through it meanwhile.

## How Leah uses it now

Backup servers come with Advanced and Enterprise, so Leah moved to Advanced. Workspace stays as **Primary**, Amazon SES sits below it as **Backup 1** in the Region where she verified her domain, and both are **Active**. She turned on the **Alert when an email fails** template so she hears about any email that still doesn’t make it, which leads into part 14.

## FAQ

### What happens if my SMTP server goes down?

With a backup server, FlowSend sends through it automatically and the dashboard shows a backup is in use. Without one, temporary errors are retried and permanent ones fail the email, which you can retry from the logs.

### Which FlowSend plans include backup SMTP servers?

Advanced includes 3 sending connections (a primary plus 2 backups) and Enterprise unlimited. Professional includes 1.

### Does a bad email address switch to the backup server?

No. If the message itself is refused, such as an unknown recipient, FlowSend doesn’t try the backups because they would refuse it too.

### Can Shopify Flow retry a failed email automatically?

Yes. Turn on FlowSend’s **Auto-retry failed emails** Flow template, or use the **Email Failed** trigger with the **Retry Failed Email** action.

### Should the backup use a different provider?

The docs recommend it, for example Google Workspace with Amazon SES, so one outage doesn’t stop both.

**Next:** [Shopify Flow Emails Not Sending? Fix It Fast](/blog/shopify-email-not-sending-troubleshooting).
