---
title: "Pixi SMTP for Zoho, IONOS and Microsoft 365"
description: "SMTP settings for Zoho, IONOS and Microsoft 365 in Pixi: host, port, security and username from each provider’s own help pages, plus when you need an app password."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "SMTP", "Email", "Zoho", "Microsoft 365"]
keywords: ["smtp settings zoho ionos", "zoho smtp settings", "ionos smtp settings", "microsoft 365 smtp settings", "pixi smtp"]
readingTime: "6 min read"
cover:
    url: "/blog/pixi-smtp-zoho-ionos-microsoft-365.webp"
    alt: "Poster reading “Send from your mailbox” beside a checklist: Zoho – smtp.zoho.com; IONOS – smtp.ionos.com; Microsoft 365 – port 587; port 465 – SSL"
---

To send Pixi invoice emails from a Zoho, IONOS or Microsoft 365 mailbox, enter that provider’s SMTP host, port and security in Pixi’s **SMTP Configuration**, with your full email address as the username. Zoho uses smtp.zoho.com or smtppro.zoho.com, IONOS uses smtp.ionos.com (smtp.ionos.co.uk in the UK), and Microsoft 365 uses smtp.office365.com on port 587 only.

The table below has the exact SMTP settings for Zoho, IONOS and Microsoft 365, taken from each provider’s own help pages. Three things need the most care: the right Zoho host, a port that matches the security setting, and a Microsoft 365 mailbox that’s allowed to send over SMTP.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/docs/enable-smtp-connection-b28f5995-8a41-4708-8e8c-ca89b886dc63) and the Zoho, IONOS and Microsoft help pages linked below on December 22, 2026.**

## SMTP settings for Zoho, IONOS and Microsoft 365

| Provider and account | Host | Port and Pixi **SMTP Security** | Username | Password |
| --- | --- | --- | --- | --- |
| Zoho, personal or free organization | smtp.zoho.com | 465 with **SSL**, or 587 with **TLS** | Full email address | Account password, or an app-specific password if 2FA is on |
| Zoho, paid organization (your own domain) | smtppro.zoho.com | 465 with **SSL**, or 587 with **TLS** | Full email address | As above |
| IONOS (US and Canada sites) | smtp.ionos.com | 465 with **SSL**, or 587 with **TLS** | Full email address | Mailbox password |
| IONOS (UK site) | smtp.ionos.co.uk | 465 with **SSL**, or 587 with **TLS** | Full email address | Mailbox password |
| Microsoft 365 business mailbox | smtp.office365.com | 587 with **TLS** only | Mailbox sign-in address | Mailbox password, with SMTP AUTH turned on |

Pixi’s own rule is the same for every provider: choose **TLS** for port 587 and **SSL** for port 465. Keep the pair together: don’t mix 465 with TLS or 587 with SSL.

Sources: [Zoho SMTP settings](https://www.zoho.com/mail/help/zoho-smtp.html), IONOS email program setup for [US](https://www.ionos.com/help/email/troubleshooting-mail-basic-mail-business/troubleshooting-email-program-setup/), [Canada](https://www.ionos.ca/help/email/troubleshooting-mail-basic-mail-business/troubleshooting-email-program-setup/) and [UK](https://www.ionos.co.uk/help/email/troubleshooting-mail-basic-mail-business/troubleshooting-email-program-setup/), and Microsoft’s guide for [applications that send email](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365).

We couldn’t load GoDaddy’s help pages when we checked, so GoDaddy isn’t in this table. If your mailbox is from GoDaddy, get the outgoing server settings from GoDaddy’s help for your email product before filling in Pixi.

Using Gmail instead? Follow [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup).

## A Toronto wholesaler with a web host mailbox

*Rachel is a fictional composite, not a real client: we made her up to show a setup many small Shopify stores have.*

Rachel sells bakery supplies wholesale from Toronto. Her email address came with her web hosting, and her café and bakery customers know it well. She wanted Pixi to send each invoice from that address instead of a Pixi address. She was about to type smtp.ionos.ca, guessing from her account’s country, but IONOS’s Canadian help page lists smtp.ionos.com.

## Fill in Pixi’s SMTP Configuration

SMTP in Pixi is available on the Pro plan and above.

1. In Pixi, open **Settings** and turn on **SMTP Configuration**.
2. Fill in the fields with your provider’s values from the table:

```
Host:           smtp.ionos.com        (your provider's host)
Port:           587
SMTP Security:  TLS                   (TLS for 587, SSL for 465)
Username:       orders@yourdomain.com (full email address)
Password:       mailbox password or app-specific password
From Email:     orders@yourdomain.com (same mailbox, or an alias it owns)
From Name:      Your store name
```

3. Click **Save**.
4. Open **Email**, create or open an automation, and under **Select Sender** choose **Send via SMTP Configuration** ([SMTP Email Configuration](https://pixi.rldocs.com/docs/smtp-email-configuration-59f38c16-92d2-454b-894e-81fe165fd32b)).
5. If you send with Shopify Flow, tick **Sent via SMTP** in Pixi’s **Send document** action. Unticked, it sends from a Pixi address.

Keep **From Email** to the mailbox you sign in with, or an address that mailbox is allowed to send as. Zoho says the address must match the account’s email address or one of its aliases. Microsoft bounces mail from another address unless the mailbox has **Send As** permission for it.

## Zoho: pick the right host

Zoho has two hosts, and using the wrong one stops sending:

- **smtp.zoho.com** for personal accounts and free organization accounts.
- **smtppro.zoho.com** for paid organization accounts on your own domain.

Zoho’s help page also says the exact server details for your account, by account type and data center, are in the **Server Configurations Details** section inside your Zoho Mail account. If your account is on a regional data center, check there rather than copying the table.

If you’ve turned on two-factor authentication, Zoho says you may need an application-specific password. Zoho’s [two-factor guide](https://www.zoho.com/mail/help/adminconsole/two-factor-authentication.html) explains how to make one:

1. Sign in to Zoho Accounts and open **Security**.
2. Click **App passwords**, then **Generate New Password**.
3. Name it, for example Pixi, and click **Generate**.
4. Paste it into Pixi’s **Password** field without spaces. Zoho shows it only once.

## IONOS: full address as username

IONOS’s page covers Mail Basic and Mail Business mailboxes. It asks for your full email address as the username and your mailbox password. Its Canadian page lists the same host as the US page, smtp.ionos.com, while the UK page lists smtp.ionos.co.uk. We didn’t find anything about app passwords on those pages, so start with your normal mailbox password.

## Microsoft 365: turn on SMTP AUTH first

Microsoft 365 is the one most likely to fail even with the right host and password. We cover it in depth in [Pixi SMTP Email Failing? Gmail and Outlook Fixes](/blog/pixi-smtp-email-failing). The short version from Microsoft’s pages:

- **Port 587 with TLS.** Microsoft says an app that defaults to port 465 doesn’t support the TLS this method needs.
- **SMTP AUTH must be on for the mailbox.** Microsoft’s [SMTP AUTH guide](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission) says it’s off for organizations created after January 2020. An admin turns it on in the Microsoft 365 admin center under **Users > Active users**, then the user, **Mail > Manage email apps**, and ticks **Authenticated SMTP**.
- **Security defaults block it.** If security defaults are on, SMTP AUTH is already disabled. That’s a decision for your Microsoft 365 admin.
- **Basic authentication is on the way out.** Microsoft says client SMTP submission with basic authentication is scheduled for deprecation and recommends OAuth. Pixi’s docs describe a username and password, so plan for another mailbox if this stops working.
- **Limits:** 10,000 recipients a day and 30 messages a minute per mailbox.

## Test before you switch your automations

Send one email to yourself with quick send, as Pixi’s [quick send doc](https://pixi.rldocs.com/docs/email-quick-send-9ea4e759-8205-4802-abd9-627cc92ae2d6) describes:

1. Create an automation with **Send via SMTP Configuration**, **Specific Email** set to your own address, and **I’ll send manually**.
2. On Pixi’s **Home** page, open the **...** menu on an order, choose **Send email**, pick the automation and click **Send Emails Now**.

If it doesn’t arrive, check this list:

| What you see | Check first |
| --- | --- |
| Fails to authenticate on Zoho | Host (smtp.zoho.com vs smtppro.zoho.com), and an app-specific password if 2FA is on |
| Fails to authenticate on Microsoft 365 | **Authenticated SMTP** on the mailbox, and security defaults |
| Times out or can’t connect | Port and **SMTP Security** pair: 587 with **TLS**, 465 with **SSL** |
| Email arrives from a Pixi address | The automation or Flow action isn’t set to SMTP |
| Bounces mentioning the sender | **From Email** isn’t the mailbox or one of its aliases |

Rachel used smtp.ionos.com with port 587 and **TLS**, and got her test invoice. Her wholesale invoices now come from the address her customers already reply to.

**Related:** [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup) · [Pixi SMTP Email Failing? Gmail and Outlook Fixes](/blog/pixi-smtp-email-failing) · [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically) · [Best SMTP Provider for Shopify Emails, Compared](/blog/shopify-smtp-provider-comparison)
