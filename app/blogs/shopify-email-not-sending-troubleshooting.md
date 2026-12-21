---
title: "Shopify Flow Emails Not Sending? Fix It Fast"
description: "Part 14 of our Shopify Flow email series: fix Shopify Flow emails that fail, time out, bounce or land in spam, using FlowSend’s delivery logs and docs."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Troubleshooting", "Tutorial"]
keywords: ["shopify email notifications not working", "shopify order confirmation email not sending", "shopify emails going to spam", "FlowSend troubleshooting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-email-not-sending-troubleshooting.webp"
    alt: "Poster-style cover: “Why didn’t it send?” in red beside a checklist of ports, app passwords, SPF, DKIM, DMARC and a bounced email."
---

When Shopify email notifications are not working, the first job is finding out which email failed and why. If the email comes from a Shopify Flow workflow through FlowSend, the answer is almost always in one of two places: the workflow’s recent runs in Flow, or FlowSend’s delivery logs. This part turns FlowSend’s troubleshooting docs into symptom, cause and fix tables.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 14 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 13](/blog/shopify-email-backup-smtp-failover), Leah added Amazon SES as a backup behind Google Workspace and turned on a Flow alert for failed emails.

A customer who bought a $180 bag wrote to ask where her order confirmation was. Leah wasn’t sure whether the email had failed, bounced, gone to spam or never been sent at all.

She decided to learn the delivery logs properly, so the next time someone asks she can find the answer in a minute.

## Why it matters

Shopify always sends its own notifications from Shopify’s mail servers. Emails from your Flow workflows go through your own mail connection, so when one goes missing, the fix is on your side: the workflow, the template, the connection or your domain’s DNS. FlowSend logs every send with its status, which narrows it down quickly.

## When to use it

- **An email is missing, failed, bounced or in spam:** this part.
- **Your mail server keeps going down:** add a backup server ([part 13](/blog/shopify-email-backup-smtp-failover)).
- **Setting up Gmail or Outlook from scratch:** [part 3](/blog/shopify-send-email-gmail-outlook).
- **Choosing ports and DNS records for a sending service:** [part 4](/blog/shopify-smtp-provider-comparison).

## Start with the delivery logs

Open **Email Delivery Logs** in FlowSend. You’ll see:

1. **Sent today, success rate and monthly quota** at the top.
2. A list of every email with **recipient, subject, status and time**.
3. **Search** by recipient or subject, and **filter by status**: delivered, failed, bounced and more.
4. A bounced email’s **Bounce details**, which give the reason.
5. A way to **retry failed emails** from the list.

![FlowSend Email Delivery Logs showing emails sent today, success rate and monthly quota above the list of sent emails](/blog/flowsend/delivery-logs.webp)

*Image: FlowSend App Store listing.*

If the email isn’t in the logs at all, FlowSend never got it. Check the workflow in Flow first.

## Shopify Flow email not sending: workflow problems

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Nothing was sent | The workflow is off, or a condition stopped it | Check the workflow is on and open its recent runs in Shopify Flow, then look for the email in the delivery logs |
| A Liquid variable prints blank | The value is empty, or the variable isn’t available for your trigger | Check the **Variables** tab in the template editor and add a fallback |
| The customer gets two order confirmations | Shopify still sends its own notification | Make the Flow email add something Shopify’s doesn’t. Shopify’s order confirmation [can’t be turned off on most plans](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) |
| Flow shows an error in the recipient field | A variable was put in Shopify’s **Send internal email**, which doesn’t allow one | Use the FlowSend action for a variable recipient |
| Some orders fail with no address | Phone-only or POS orders have no email | Add a Flow condition that checks the email isn’t empty |

A fallback for a blank first name looks like this:

```liquid
{{ customer.firstName | default: "there" }}
```

## Connection problems

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| **Authentication failed** | Wrong password, or the provider needs an app password | Re-enter the username (usually the full email address) and password |
| Authentication fails on Gmail or Microsoft 365 | Manual SMTP needs an app password, or Microsoft 365 has SMTP AUTH turned off | Use **Connect Gmail** or **Connect Outlook** in **Settings**: no app password, and SMTP AUTH can stay off |
| **Connection failed** or a **Reconnect** banner | Google or Microsoft access expired, or an older Gmail connection needs send-only access | Select **Reconnect** and sign in again |
| Connection timed out or refused | The port and the secure setting don’t match, or the host has a typo | Port 465 needs **Use secure (TLS/SSL)** on; 587 and 25 need it off. Check the host name |

## Bounces and spam

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Status is **Bounced** | The recipient’s server refused the email after accepting it, usually because the address doesn’t exist or the mailbox is full | Open **Bounce details**, and use the **Email Bounced** Flow trigger to alert your team or tag the customer |
| Emails land in spam | SPF, DKIM or DMARC is missing for your domain | Send from an address on your own domain and set up all three |

FlowSend’s deliverability checklist:

- SPF record includes your provider.
- DKIM signing is enabled for your domain.
- A DMARC record exists (start with `p=none` and tighten later).
- The From address uses the same domain you authenticated.

## Plan limits and storage

- **Usage Limit Reached:** this Flow trigger fires when a send was refused because your plan’s email limit was reached. The **Alert when the usage limit is near** Flow template warns you first.
- **Storage full doesn’t stop sending.** Storage only limits new uploads. Your Flow emails keep going out with their images and attachments. To upload more, delete unused files in **Settings › Storage**.

## Still stuck?

Find the error in **Email Delivery Logs**, then contact support from the app with that error message.

## Good to know

- **Log retention depends on your plan:** 90 days on Professional, 180 days on Advanced and 365 days on Enterprise.

## How Leah uses it now

Leah searched the logs for the customer’s email and found the confirmation there with its status, which told her where to look next. She now checks the success rate at the top of the logs when she starts work. Those same logs also show opens and clicks, which is part 15.

If the whole workflow is failing, not just the email, see [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting).

## FAQ

### Why is my Shopify order confirmation email not sending from Flow?

Check that the workflow is on and look at its recent runs in Flow, since a condition may have stopped it. Then search FlowSend’s delivery logs for the email and its error.

### Why are my Shopify emails going to spam?

Usually SPF, DKIM or DMARC is missing. Send from an address on your own domain and set up all three for it.

### Why does my SMTP connection time out?

The port and the secure setting usually don’t match. Port 465 needs **Use secure (TLS/SSL)** on; ports 587 and 25 need it off.

### What does Bounced mean in FlowSend?

The recipient’s server refused the email after accepting it, usually because the address doesn’t exist or the mailbox is full. **Bounce details** shows the reason.

### Do emails stop when FlowSend storage is full?

No. Storage only limits new uploads, and sending is never affected.

**Next:** [Track Opens, Clicks and Revenue From Shopify Emails](/blog/shopify-flow-email-tracking-revenue).
