---
title: "Send Shopify Emails From Gmail or Outlook"
description: "Part 3 of our Shopify Flow email series: send Shopify emails from your custom domain through Gmail, Google Workspace, Outlook or Microsoft 365 with FlowSend."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Gmail", "Tutorial"]
keywords: ["shopify send emails from custom domain", "shopify gmail smtp", "shopify outlook email", "FlowSend Gmail Outlook connection"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-send-email-gmail-outlook.webp"
    alt: "Poster-style cover: “Send from your own inbox” in purple beside Gmail and Outlook connect buttons."
---

Many merchants want Shopify to send emails from their custom domain, through the Gmail or Outlook mailbox they already use every day. Shopify’s own notifications can’t do that, but Flow emails sent with FlowSend can. This part covers the one-click connection, the manual SMTP fallback, and the limits that come with using a mailbox to send store email.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 3 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 2](/blog/flowsend-install-send-first-email), Leah installed FlowSend and sent her first Flow email to her own inbox.

She had clicked **Connect Gmail** in a hurry. Before customers started getting email from that connection, she wanted answers: would it show her own domain, could FlowSend read her inbox, did she need an app password, and how many emails could her Workspace mailbox send in a day?

She decided to read the Gmail guide properly and keep the one-click connection if it held up.

## Why it matters

FlowSend’s docs say no Shopify setting sends store notifications from your Gmail or Outlook account. Connecting your mailbox in FlowSend means Flow emails come from your own address instead, and the kind of account decides whether that address is on your store’s domain.

## When to use it

- **Your business email is on Google Workspace or Microsoft 365, and volume is low:** connect it here.
- **You send a lot, or want a dedicated sending service:** compare SendGrid, Amazon SES and others in [part 4](/blog/shopify-smtp-provider-comparison).
- **You can’t afford a missed email:** add a backup server ([part 13](/blog/shopify-email-backup-smtp-failover)).

## How to connect Gmail or Google Workspace to Shopify

1. In FlowSend, open **Settings** and find **Connect Gmail / Microsoft Outlook**.
2. Choose **Gmail / Google Workspace** and select **Connect Gmail**.
3. Sign in with the Google account you want to send from, and select **Allow**.
4. You’re returned to FlowSend, which shows **Connected** as your address. Select **Send test email** to check it.

FlowSend sends through the Gmail API with send-only permission. According to the docs, it can’t read, delete or change your messages, no password is stored, and 2‑Step Verification doesn’t get in the way. It works for personal Gmail and Google Workspace accounts.

Google Workspace admins can restrict which apps users may connect. If sign-in is blocked, ask your admin to allow FlowSend, or use manual SMTP.

![FlowSend SMTP configuration settings with connection health](/blog/flowsend/smtp-settings.webp)

*Image: FlowSend App Store listing.*

## How to connect Outlook or Microsoft 365

1. In FlowSend, open **Settings** and find **Connect Gmail / Microsoft Outlook**.
2. Choose **Microsoft Outlook** and select **Connect Outlook**.
3. Sign in with the Microsoft account you want to send from and accept the permission to send email.
4. Back in FlowSend, check that it shows **Connected**, then select **Send test email**.

FlowSend sends through Microsoft’s own mail API, so it works even when your organization has turned off SMTP AUTH, and no password is stored. It works for Outlook.com, Hotmail and Microsoft 365 work or school accounts. Some Microsoft 365 organizations require an admin to approve new apps; if sign-in asks for approval, send the request to your IT admin.

## Will emails come from my own domain?

| Account | Sends from your store’s domain? |
| --- | --- |
| Google Workspace | Yes |
| Personal Gmail | No, from your @gmail.com address |
| Microsoft 365 on your domain | Yes |
| Outlook.com / Hotmail | No |

To send from your store’s domain with Google, the docs say to use a Google Workspace account on that domain.

## Shopify Gmail SMTP and Outlook SMTP settings (manual)

If you’d rather use SMTP, choose the provider in the manual SMTP picker.

**Gmail or Google Workspace:**

| Setting | Value |
| --- | --- |
| Host | smtp.gmail.com |
| Port | 587 (leave **Use secure (TLS/SSL)** off, STARTTLS is used) or 465 (turn it on) |
| Username | Your full Gmail or Google Workspace address |
| Password | A 16‑character app password |

To create an app password, turn on 2‑Step Verification for the Google account, open **Google Account → Security → App passwords**, create one for “FlowSend” and paste it into FlowSend’s **Password** field. Workspace admins can block app passwords; if the option is missing, use **Connect Gmail**, ask your admin, or use a sending service.

**Outlook or Microsoft 365:**

| Account type | Host | Port |
| --- | --- | --- |
| Outlook.com / Hotmail | smtp-mail.outlook.com | 587 (STARTTLS) |
| Microsoft 365 (work or school) | smtp.office365.com | 587 (STARTTLS) |

Leave **Use secure (TLS/SSL)** off for port 587, and use the full email address with your mailbox password or an app password. Microsoft is phasing out basic SMTP authentication in Microsoft 365, so ask your admin whether SMTP AUTH is enabled for the mailbox. If it isn’t, use **Connect Outlook**.

## Daily sending caps

Mailbox providers limit how much you can send, whichever way you connect:

| Mailbox | Limit the docs give |
| --- | --- |
| Personal Gmail | About 500 a day |
| Google Workspace | About 2,000 a day |
| Microsoft 365 (Exchange Online) | Up to 10,000 recipients a day and 30 messages a minute per mailbox; your tenant may set a lower limit for external recipients |

The docs’ advice is to plan to move to a sending service as you grow, or add one as a backup server.

## The Reconnect banner

If Google’s or Microsoft’s access expires, Settings shows a **Reconnect** banner (for Outlook, **Connection failed** with a **Reconnect** button). Emails through that connection stop until you select **Reconnect** and sign in again. Gmail connections made before FlowSend moved to send-only access also need renewing. With a backup server, emails keep going out through it in the meantime.

## Good to know

- **Your normal Gmail password won’t work over SMTP.** Google requires the 16‑character app password; one-click sign-in needs none.
- **Don’t repeat a Shopify notification.** Shopify’s order confirmation [can’t be turned off on most plans](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications), so make your Flow email say something different.
- **Backup servers need Advanced or Enterprise.** Professional includes one sending connection.

## How Leah uses it now

Leah kept **Connect Gmail** on her Google Workspace address, so Fernhill emails come from her own domain with no app password stored. At roughly 2,000 a day, the Workspace cap is far above her order volume for now. She still wondered whether a sending service would make sense later, which is part 4.

## FAQ

### Can I connect Gmail to Shopify?

Not for Shopify’s own notifications, which always send from Shopify’s servers. FlowSend connects Gmail to Shopify Flow, so workflows send from your Gmail or Workspace address.

### Do I need an app password to connect Gmail to FlowSend?

No. Select **Connect Gmail** and sign in with Google. You only need an app password for manual SMTP.

### Can FlowSend read my Gmail inbox?

No. The docs say FlowSend only asks for permission to send email and can’t read, delete or change your messages.

### Do I need SMTP AUTH turned on for Microsoft 365?

Not with **Connect Outlook**, which sends through Microsoft’s own API. SMTP AUTH is only needed for manual SMTP.

### How many emails can Gmail send per day?

About 500 a day for personal Gmail and 2,000 for Google Workspace, according to FlowSend’s docs. For more, use a sending service.

**Next:** [Best SMTP Provider for Shopify Emails, Compared](/blog/shopify-smtp-provider-comparison).
