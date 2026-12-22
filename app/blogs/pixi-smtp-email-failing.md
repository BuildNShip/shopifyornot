---
title: "Pixi SMTP Email Failing? Gmail and Outlook Fixes"
description: "SMTP failed to authenticate, Outlook asking for 2-factor, or invoice emails sent from a Pixi address again? Here’s what to check in Pixi, Gmail and Microsoft 365."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Email", "SMTP", "Troubleshooting"]
keywords: ["smtp failed to authenticate", "outlook smtp shopify invoice", "pixi test email failing", "sending paused"]
readingTime: "7 min read"
cover:
    url: "/blog/pixi-smtp-email-failing.webp"
    alt: "Poster-style cover: “SMTP email not sending?” beside Microsoft 365 settings: smtp.office365.com, port 587 with TLS, SMTP AUTH enabled, and a failed test send"
---

You filled in your SMTP details, but the email keeps failing. The error says SMTP failed to authenticate, or Outlook wants 2-factor authentication, or your invoices quietly went back to being sent from a Pixi address. Sometimes sending just shows as paused.

These problems have a short list of causes. This post walks through them for [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer): the Pixi settings first, then Gmail, then Outlook and Microsoft 365.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) and Microsoft’s [SMTP AUTH](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission) and [device and application email](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365) guides on December 11, 2026.**

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s new business partner set up a Microsoft 365 mailbox on the store’s domain, and they agreed invoices should come from it. Nisha entered the mailbox address and password in Pixi and saved.

The first invoice email failed. She checked the password twice, then Outlook asked her to set up 2-factor sign-in. The real problem: the mailbox wasn’t allowed to send over SMTP at all.

## First, check the Pixi side

Before blaming your email provider, check three places in Pixi.

1. **SMTP is on.** In Pixi, open **Settings** and check that **SMTP Configuration** is turned on and saved. SMTP is available on the Pro plan and above ([Enable SMTP connection](https://pixi.rldocs.com/docs/enable-smtp-connection-b28f5995-8a41-4708-8e8c-ca89b886dc63)).
2. **The automation uses it.** Open **Email**, open your automation, and check that **Select Sender** is set to **Send via SMTP Configuration** ([SMTP Email Configuration](https://pixi.rldocs.com/docs/smtp-email-configuration-59f38c16-92d2-454b-894e-81fe165fd32b)).
3. **Shopify Flow uses it.** If you send with the Pixi **Send document** action, tick **Sent via SMTP**. Unticked, the action sends from a Pixi email address ([Flow integration](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c)).

## “Went back to sent from noreply”

Pixi has three senders, and only one uses your own address ([Email Integration](https://pixi.rldocs.com/docs/email-integration-c941ba38-5303-4747-99ea-b01470aac902)):

| Sender | Sends from | Plan |
| --- | --- | --- |
| Send via Shopify | Adds a PDF link to Shopify’s own notification emails | Pro and above |
| Send via Pixi | A Pixi email address, with your store name as sender name | Plus and above |
| Send via SMTP Configuration | Your own email address | Pro and above |

If customers see a Pixi address, the email went through a **Send via Pixi** automation or a Flow action with **Sent via SMTP** unticked. Check every automation for that order type, not just the one you edited.

## How to test without a real customer

The Pixi docs don’t describe a separate test button, so use quick send to yourself:

1. Create an automation with **Send via SMTP Configuration**.
2. Under **Select Receiver**, choose **Specific Email** and enter your own address.
3. Under **When to send email?**, choose **I’ll send manually**.
4. On the Pixi **Home** page, open the **...** menu on an order, choose **Send email**, pick the automation and click **Send Emails Now** ([Email quick send](https://pixi.rldocs.com/docs/email-quick-send-9ea4e759-8205-4802-abd9-627cc92ae2d6)).

If it arrives, your SMTP details work. If it doesn’t, work through the provider sections below.

## “Sending via Pixi is paused”

This one usually isn’t an SMTP problem. Pixi’s docs say code editing is a Plus plan feature: on lower plans, a template with code changes stops printing, and email automations that use it are paused ([No-code customizations unavailable](https://pixi.rldocs.com/docs/no-code-customizations-unavailable-142de60b-4fea-452e-b59d-c0f09d3a8468)). Pixi AI edits and query edits count as code changes too.

Check which template the automation attaches. Either move to Plus, or switch the automation to a template without code changes. We cover this in [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit).

## Gmail: app password, not your normal password

If you use Gmail, the usual cause of “failed to authenticate” is using your normal Google password. Gmail needs a 16-character app password, which needs 2-Step Verification turned on first. Host `smtp.gmail.com`, port 587 with TLS or 465 with SSL ([Setup Gmail SMTP Provider](https://pixi.rldocs.com/docs/setup-gmail-smtp-provider-e1a76c35-8752-4ce7-8075-ed048284a020)).

We cover every step with screenshots in [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup).

## Outlook and Microsoft 365: why it fails to authenticate

Microsoft calls this “client SMTP submission”, or SMTP AUTH. This section covers Microsoft 365 business mailboxes, the kind on your own domain.

### The settings

From Microsoft’s guide for applications that send email:

- **Host:** `smtp.office365.com`. Don’t use an IP address.
- **Port:** 587 (recommended). Microsoft’s guide says an app that defaults to port 465 doesn’t support the TLS this method needs, so in Pixi choose **TLS** with port 587.
- **Username and password:** the sign-in details of the mailbox you send from.

### SMTP AUTH must be on for the mailbox

Microsoft says SMTP AUTH is disabled for organizations created after January 2020, but it can be enabled per mailbox. An admin turns it on in the Microsoft 365 admin center: **Users → Active users**, select the user, then **Mail → Manage email apps**, tick **Authenticated SMTP** and save.

### “Outlook requires 2 factor authentication”

This is where most setups get stuck. Microsoft’s docs say:

- If **security defaults** are on, SMTP AUTH is already disabled. Security defaults also block older sign-in methods, including SMTP. Microsoft marks turning them off as “not recommended”, so that’s a call for your admin, not a quick fix.
- If your organization’s authentication policy blocks basic authentication for SMTP, SMTP AUTH won’t work even with the mailbox setting on.
- Basic authentication for client submission is scheduled for deprecation, and Microsoft recommends OAuth instead. Pixi’s docs describe SMTP with a username and password, so plan for this route to stop working.
- App passwords exist for accounts with multifactor authentication, but an admin has to allow them first, and they don’t work for accounts required to use modern authentication.

If your admin won’t enable SMTP AUTH, use a different mailbox for invoices, such as [Gmail](/blog/pixi-gmail-smtp-setup), or use **Send via Shopify** to put a PDF link in Shopify’s own emails.

### Sending from a different address

If **From Email** isn’t the mailbox you sign in with, Microsoft requires **Send As** permission on that address. Without it, emails bounce with error 5.7.60, “Client doesn’t have permissions to send as this sender”.

### Limits

Microsoft limits client SMTP submission to 10,000 recipients a day and 30 messages a minute per mailbox.

### Personal Outlook.com or Hotmail

The Microsoft admin guides above cover Microsoft 365 business mailboxes. Personal accounts have no admin center, and we didn’t find official Microsoft documentation confirming password-based SMTP works for them. Send a quick test to yourself. If it fails, use a business mailbox or Gmail.

## How Nisha uses it now

Nisha’s partner, who manages their Microsoft 365 account, checked the settings and found security defaults on. They agreed not to switch them off. Nisha moved invoice emails to the store’s Gmail account with an app password, sent a quick-send test to herself, and switched her automation to **Send via SMTP Configuration**.

When invoices stop now, she first checks whether the attached template has code changes.

If a large attachment is the problem, see [making an invoice PDF smaller](/blog/shopify-invoice-pdf-too-large).

For Zoho and IONOS hosts, see [Pixi SMTP for Zoho, IONOS and Microsoft 365](/blog/pixi-smtp-zoho-ionos-microsoft-365).

## FAQ

### Why does Pixi say SMTP failed to authenticate?

Usually the password is wrong for SMTP: Gmail needs an app password, and Microsoft 365 needs SMTP AUTH turned on for the mailbox. Also check the port and security match: 587 with TLS, or 465 with SSL where your provider supports it.

### What are the Outlook SMTP settings for Shopify invoice emails?

For Microsoft 365, use host smtp.office365.com, port 587 with TLS, and the mailbox’s sign-in details. An admin must enable Authenticated SMTP for that mailbox.

### Why did my invoices go back to being sent from a Pixi address?

That address comes from a **Send via Pixi** automation, or a Flow action with **Sent via SMTP** unticked. Check the sender on each automation and Flow action.

### Why is sending via Pixi paused?

On plans below Plus, email automations that use a template with code changes are paused. Switch to a template without code changes, or move to Plus.

### Can I use Outlook with 2-factor authentication turned on?

Only if your admin allows SMTP AUTH for the mailbox and doesn’t block basic authentication. Security defaults disable SMTP AUTH, so many Microsoft 365 accounts can’t send this way.
