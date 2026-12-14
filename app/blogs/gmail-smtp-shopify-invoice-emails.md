---
title: "Gmail SMTP Setup for Shopify Invoice Emails"
description: "Send Shopify GST invoices from your own Gmail or Google Workspace address: create an app password, enter the SMTP settings, and stay within Google’s limits."
date: "2026-12-03"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Gmail", "SMTP", "Email", "GST Pro", "Invoices"]
keywords: ["GST Pro invoice email SMTP", "Shopify Gmail SMTP", "Gmail app password SMTP"]
readingTime: "6 min read"
cover:
    url: "/blog/gmail-smtp-shopify-invoice-emails.webp"
    alt: "Poster-style cover: Gmail SMTP settings with host, port and app password"
---

When a customer receives their invoice, the sender should be you: `orders@yourbrand.in`, not an address they have never seen. GST Pro, the app we build, sends invoice emails through your own mailbox using SMTP, the standard way email apps send mail. Gmail and Google Workspace are what most stores use, so this guide covers them in detail, with other providers at the end.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify). Sending invoice emails through your own SMTP is on GST Pro’s Startup plan and above.

## Why an app password

Google does not let apps sign in with your normal password. Instead you create an **app password**: a 16-character password for one app, which you can revoke at any time without changing your main password. It only works when 2-Step Verification is on.

## Step 1: Turn on 2-Step Verification

1. Open your [Google Account security settings](https://myaccount.google.com/security).
2. Find **2-Step Verification** and turn it on.

   ![Searching for 2-Step Verification in Google Account settings.](/blog/gst-pro/setup-gmail-smtp-provider-0.webp)

3. Add a second step, such as your phone or an authenticator app.

   ![The second steps list in a Google Account: passkeys, Google prompt, authenticator, phone number, and backup codes.](/blog/gst-pro/setup-gmail-smtp-provider-1.webp)

## Step 2: Create an app password

1. In your Google Account, open **App passwords**. If you cannot see it, search for “App passwords” in the account search bar.

   ![Searching for App passwords in Google Account settings.](/blog/gst-pro/setup-gmail-smtp-provider-2.webp)

2. Enter a name, such as **GST Pro**.
3. Click **Create**.
4. Copy the 16-character password. Google shows it once.

**Google Workspace users:** if App passwords is missing, your administrator may have turned it off. Ask them to allow it for your account, or use a dedicated sending address.

## Step 3: Enter the settings in GST Pro

1. In GST Pro, open the **Automation** page and turn on **Send from My Own Email**.

   ![GST Pro’s Automation page with Send from my own Email enabled, the SMTP Configuration panel and the Test Email button.](/blog/gst-pro/email-automation-using-smtp-0.webp)

2. Enter:

| Field | Value |
| --- | --- |
| Host | `smtp.gmail.com` |
| Port | `465` |
| Username | Your full Gmail or Workspace address |
| Password | The 16-character app password |
| From email | The same address, or another address you have set up in Gmail’s “Send mail as” |

3. Save.
4. Customize the email subject and body.
5. Click **Test Email** and check it arrives.

## Sending limits

Google limits how many emails an account can send per day. For Google Workspace, Google’s [sending limits page](https://support.google.com/a/answer/166852) sets **2,000 messages per user per day**, with lower limits for trial accounts. Personal Gmail accounts have lower limits.

If you send more invoices than that, or close to it during a sale, use a dedicated provider, or send from a second address. When a limit is hit, Google pauses sending for up to 24 hours, and sending may fail until the limit resets.

## Getting invoices into the inbox

- **Use your own domain.** `orders@yourbrand.in` on Google Workspace is trusted more than a free Gmail address.
- **Set up SPF and DKIM** for your domain in your DNS. Google Workspace’s admin help explains both.
- **Keep the email plain.** A short message with the invoice attached or linked. No promotions in an invoice email.

To see which address customers get with each sending option, and how to copy yourself in, see [which email sends your GST Pro invoices](/blog/gst-pro-invoice-sender-email).

## Other providers

You need four things from any provider: the SMTP server, the port, your email address, and a password or app password.

| Provider | SMTP server | Port |
| --- | --- | --- |
| Outlook / Hotmail / Microsoft 365 | `smtp.office365.com` | 587 |
| Yahoo | `smtp.mail.yahoo.com` | 587 |
| iCloud | `smtp.mail.me.com` | 587 |

Port 587 uses TLS and port 465 uses SSL. Use whichever your provider gives. Most also require an app password.

## Troubleshooting

- **Authentication failed.** You used your normal password, or the app password has spaces. Paste it again without spaces.
- **No App passwords option.** 2-Step Verification is off, or your Workspace admin has disabled app passwords.
- **Emails land in spam.** Set up SPF and DKIM, and send from your own domain.
- **Sending stopped mid-sale.** You hit the daily limit.

## FAQ

### What are the Gmail SMTP settings?

Host `smtp.gmail.com`, port 465 (SSL), your full email address as username, and an app password.

### Why does Gmail reject my password?

Apps need an app password, not your normal password. Turn on 2-Step Verification and create one.

### How many emails can Google Workspace send per day?

2,000 messages per user per day, per Google’s published limits. Trial accounts have lower limits.

### Can I send invoices from Outlook instead?

Yes. Use `smtp.office365.com` on port 587 with an app password.

**Back to:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
