---
title: "Best SMTP Provider for Shopify Emails, Compared"
description: "Part 4 of our Shopify Flow email series: compare Shopify SMTP providers like SendGrid, Amazon SES and Brevo, with the exact FlowSend settings and DNS steps."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "SMTP", "Tutorial"]
keywords: ["shopify smtp", "shopify smtp settings", "shopify smtp server", "sendgrid shopify", "amazon ses shopify", "FlowSend SMTP providers"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-smtp-provider-comparison.webp"
    alt: "Poster-style cover: “Choose your mail server” in teal beside SMTP providers SendGrid, Amazon SES, Brevo and Resend with their ports."
---

Picking a Shopify SMTP provider sounds technical, but the question is simple: whose servers should send your store’s Flow emails, and from which domain? Shopify’s own notifications can’t use any of them. With FlowSend, any SMTP server works, and its docs compare 12 providers with exact settings for each.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 4 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 3](/blog/shopify-send-email-gmail-outlook), Leah connected her Google Workspace mailbox with one click and checked its daily cap.

A friend who runs a bigger store told her to “just use SES.” Leah wasn’t sure whether she needed a sending service yet, or what setting one up would involve.

She decided to read FlowSend’s comparison before changing anything, and to keep notes on the provider she’d move to later.

## Why it matters

FlowSend sends your Flow emails through the provider you choose, so its docs say they come from your own domain and your provider’s reputation, not Shopify’s. A mailbox like Gmail is quickest to set up but caps daily sending. A sending service takes DNS work but is built for volume. Whichever you pick, the docs say to authenticate your domain and avoid sending the same message as a Shopify notification.

## When to use it

- **You’re choosing between a mailbox and a sending service:** this part.
- **You’re staying on Gmail or Outlook:** [part 3](/blog/shopify-send-email-gmail-outlook) has the settings.
- **You want two providers so one outage doesn’t stop email:** [part 13](/blog/shopify-email-backup-smtp-failover).
- **Emails are failing or landing in spam:** [part 14](/blog/shopify-email-not-sending-troubleshooting).

## Shopify SMTP providers compared

A condensed version of FlowSend’s table. “Built-in preset” means you pick the provider in FlowSend and the host and port are filled in; “Custom SMTP” means you enter them yourself.

| Provider | Best for | How you connect | Setup effort |
| --- | --- | --- | --- |
| Gmail / Google Workspace | Small stores already on Google | One-click sign-in (or SMTP) | Minutes |
| Outlook / Microsoft 365 | Small stores already on Microsoft | One-click sign-in (or SMTP) | Minutes |
| SendGrid | All-round transactional sending | Built-in preset | DNS records |
| Amazon SES | High volume, low cost per email | Built-in preset | Most: DNS, SMTP credentials, leave the sandbox |
| Mailgun | Stores that want an EU region | Built-in preset | DNS records |
| Resend | Developers, simple setup | Built-in preset | DNS records |
| Postmark | Transactional-only sending | Custom SMTP | DNS records |
| Brevo | EU stores, marketing and transactional in one | Custom SMTP | DNS records |

The docs also cover Zoho Mail, Mailtrap, Moosend and any other SMTP server, and leave out prices because providers change them often.

## Which SMTP provider should a Shopify store pick?

FlowSend’s “pick by situation” advice:

- **You just want it working today:** Gmail / Google Workspace or Outlook / Microsoft 365. No DNS changes or API keys, but mailbox providers cap daily sending.
- **High volume or lowest cost:** Amazon SES, which takes the most setup.
- **A well-known all-rounder:** SendGrid.
- **Developer-friendly and quick:** Resend or Postmark, both built for transactional email.
- **You already use Brevo, Mailgun, Zoho or Moosend:** keep it.
- **You’re testing:** Mailtrap’s sandbox, which never reaches real customers.
- **You can’t afford missed emails:** pair two providers, for example Google Workspace with Amazon SES as a backup.

![FlowSend SMTP configuration settings with connection health](/blog/flowsend/smtp-settings.webp)

*Image: FlowSend App Store listing.*

## SendGrid Shopify settings

| Setting | Value |
| --- | --- |
| Host | smtp.sendgrid.net |
| Port | 587 (STARTTLS) or 465 (turn on **Use secure (TLS/SSL)**) |
| Username | `apikey` |
| Password | Your SendGrid API key, with Mail Send permission |

The username is literally `apikey` for every account. Create the key under **Settings → API Keys → Create API Key** with **Mail Send** on; SendGrid shows it only once. Complete Domain Authentication before sending.

## Amazon SES Shopify settings

| Setting | Value |
| --- | --- |
| Host | `email-smtp.<region>.amazonaws.com`, for example email-smtp.us-east-1.amazonaws.com |
| Port | 587 (**Use secure (TLS/SSL)** off) or 465 (on); 2587 and 2465 if your network blocks those |
| Username / password | Your SES SMTP credentials |

Three things trip people up, according to the docs:

1. **SMTP credentials, not access keys.** Create them in the SES console under **SMTP settings → Create SMTP credentials**. An AWS access key and secret won’t authenticate, and AWS shows the password only once.
2. **The sandbox.** New SES accounts only deliver to verified addresses until you request production access.
3. **The Region.** Credentials only work in the Region they were created in. FlowSend’s preset fills in the us-east-1 host, so change it to the Region where your domain is verified.

## Brevo, Mailgun, Resend and Postmark in brief

| Provider | Host | Username | Password |
| --- | --- | --- | --- |
| Brevo | smtp-relay.brevo.com, port 587 | Your SMTP login from Brevo’s SMTP tab | An SMTP key, not an API key |
| Mailgun | smtp.mailgun.org (EU domains: smtp.eu.mailgun.org) | Your sending domain’s SMTP login | That login’s SMTP password |
| Resend | smtp.resend.com, 465 or 587 | `resend` | A Resend API key |
| Postmark | smtp.postmarkapp.com, port 587 | Your Server API token | The same Server API token |

For Postmark, use the Server API token, not the Account API token.

## Custom SMTP fields, and 465 vs 587

For any other server, FlowSend asks for:

```
Host:     mail.yourbrand.com
Port:     587 (recommended), 465 or 25
Use secure (TLS/SSL): on for 465, off for 587 or 25
Username / password
From name
Reply-to
```

Both 587 and 465 are encrypted. The rule that matters: **port 465 needs Use secure (TLS/SSL) on; 587 and 25 need it off.** A mismatch is the usual cause of timeouts. FlowSend stores your password encrypted at rest.

## SPF, DKIM and DMARC

FlowSend’s deliverability checklist:

- Your SPF record includes your provider.
- DKIM signing is enabled for your domain.
- A DMARC record exists. The docs suggest starting with `p=none` and tightening later.
- The From address uses the same domain you authenticated.

## Good to know

- **Shopify’s notifications can’t use any of these providers.** Send your own email from Flow. Shopify’s order confirmation [can’t be turned off on most plans](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications), so don’t repeat it.
- **EU data:** the docs list Brevo, Mailgun’s EU region and SES in Frankfurt for stores that want data kept in the EU, and say this is general information, not legal advice.

## How Leah uses it now

Leah is staying on Google Workspace for now, since her volume is well inside its cap and it needed no DNS work. She noted Amazon SES as the provider to add later, as a backup or for volume. Next she wanted her first customer-facing email: an order confirmation, which is part 5.

For Shopify’s own order emails that bounce, see [finding and fixing bounced order emails](/blog/shopify-order-emails-bouncing).

## FAQ

### What is the best SMTP provider for Shopify?

FlowSend’s docs say it depends on volume and location: the Workspace or Microsoft 365 mailbox you have for a small store, Amazon SES for large volume at low cost per email, and SendGrid as a well-known all-rounder.

### Can Shopify’s built-in notifications use my SMTP server?

No. Shopify always sends its own notifications from its own mail servers. Send the email from Flow with FlowSend instead.

### What is the SendGrid SMTP username?

The word `apikey`, for every account. The password is an API key with Mail Send permission.

### Can I use my AWS access key as the SES SMTP password?

No. Create SES SMTP credentials in the SES console. An access key pair fails to log in.

**Next:** [Custom Shopify Order Confirmation Email via Flow](/blog/shopify-custom-order-confirmation-email).
