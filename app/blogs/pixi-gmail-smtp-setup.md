---
title: "Gmail SMTP Setup for Pixi Invoice Emails"
description: "Part 5 of our Pixi series: send Shopify invoice emails from your own Gmail address with SMTP, a Google app password, and the right host, port and security."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Email", "Gmail", "SMTP", "Tutorial"]
keywords: ["Pixi Order Printer SMTP", "Gmail SMTP Shopify invoice", "Gmail app password SMTP", "send Shopify invoices from Gmail"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-gmail-smtp-setup.webp"
    alt: "Poster-style cover: Gmail SMTP settings for Pixi with a test email sent"
---

Customers trust an email from an address they recognise. If your invoices arrive from someone else’s address, some people hesitate to open them, and replies go to the wrong place. Pixi, the app we build, can send invoice emails through your own email account with SMTP, so they come from you.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 5 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 4](/blog/pixi-email-invoices-automatically), Nisha set up an automation so every customer gets their invoice by email.

The emails worked, but they came from a Pixi email address with her store name on top. A boutique owner asked whether the email was really from her. Nisha runs her store from a Gmail address, and that’s the one her customers and stockists know.

She decided to connect her Gmail account so invoices go out from the address people already have in their contacts.

## Why it matters

The sender address is the first thing a customer sees. With SMTP, Pixi sends from your own email address, and the docs put it plainly: your customers see the email as coming from you, not from Pixi.

## When to use it

- **You want invoice emails from your own address:** set up SMTP, then use **Send via SMTP Configuration**. Available on the Pro plan and above.
- **You use Gmail:** follow the Gmail steps below.
- **You use another provider:** Pixi works with Gmail or any other email provider. Get the host, port, username and password from your provider.
- **You’d rather not send a separate email at all:** add a link to Shopify’s order confirmation instead ([part 6](/blog/pixi-invoice-link-shopify-order-confirmation)).

## Step 1: Get an app password from Google

Gmail needs an app password for SMTP, not your normal password.

1. Go to your Google Account settings and open the **Security** tab.

   ![The Security & sign-in page of a Google Account with 2-Step Verification.](/blog/pixi/setup-gmail-smtp-provider-0.webp)

2. Turn on **2-Step Verification** if it isn’t already on. You’ll find it under **Google Account → Security & sign-in → 2-Step Verification**.
3. Add any of the second steps so 2-Step Verification works properly.
4. Under 2-Step Verification, scroll down and click **App passwords**. If you can’t find it, use the search bar.

   ![Searching for App passwords in Google Account settings.](/blog/pixi/setup-gmail-smtp-provider-2.webp)

5. Create a new app-specific password. Enter a name for the app, such as Pixi, and click **Create** to get your 16-character app password.

   ![Google’s App passwords page with an app name entered and the Create button.](/blog/pixi/setup-gmail-smtp-provider-3.webp)

6. Keep this page open, or copy the password somewhere safe. You’ll paste it into Pixi next.

## Step 2: Turn on SMTP in Pixi

1. In Pixi, open **Settings** and turn on **SMTP Configuration**.
2. Fill in the fields:
   - **Host:** `smtp.gmail.com`
   - **Port** and **SMTP Security:** port 587 with TLS (the default), or port 465 with SSL.
   - **Username:** your full Gmail address.
   - **Password:** the 16-character app password from step 1.
   - **From Email:** the same as your username, or another address you’ve set up in your Gmail account.
   - **From Name:** the sender name your customers see, such as your store name.
3. Click **Save**.

For other providers, choose the **SMTP Security** your provider uses: TLS for port 587, SSL for port 465.

## Step 3: Use SMTP in your automations

Once SMTP is on, you can use it in email automations and in the Shopify Flow action.

1. Open **Email** in Pixi and click **Create new automation**, or open an existing one.
2. Under **Select Sender**, choose **Send via SMTP Configuration**.

   ![Pixi’s Create email automation page with Send via SMTP Configuration selected.](/blog/pixi/smtp-email-configuration-1.webp)

3. Choose the **Order Type**, the **Order template (Email attachment)**, the receiver and when to send, as in [part 4](/blog/pixi-email-invoices-automatically).
4. Fill in **Subject**, **Reply to**, **CC**, **BCC**, **Message** and **Attachment name**, and save.

Draft order templates and templates set as the POS default need the Plus plan.

## Troubleshooting

- **Can’t find App passwords:** 2-Step Verification has to be on first. Then search for “App passwords” in your Google Account.
- **Port and security don’t match:** use 587 with TLS, or 465 with SSL.
- **Wrong password:** use the app password, not your normal Gmail password.
- **Wrong From Email:** use your username, or another address already set up in your Gmail account.

## How Nisha uses it now

Nisha connected her Gmail account, set the From Name to her store name, and switched her invoice automation to **Send via SMTP Configuration**. Invoices now come from the address her customers know. Some customers still found two emails per order too many, which is where part 6 comes in.

Using Zoho, IONOS or Microsoft 365 instead? See [their SMTP settings for Pixi](/blog/pixi-smtp-zoho-ionos-microsoft-365).

## FAQ

### What are the Gmail SMTP settings for Shopify invoice emails in Pixi?

Host smtp.gmail.com, port 587 with TLS (or 465 with SSL), your full Gmail address as username, and a Google app password.

### How do I get a Gmail app password?

Turn on 2-Step Verification in your Google Account, open App passwords, create one named for the app, and copy the 16-character password.

### Which Pixi plan do I need for SMTP?

SMTP is available on the Pro plan and above.

### Can I use an email provider other than Gmail?

Yes. Get your provider’s host, port, username and password, and choose the SMTP Security it uses.

### Can the From address be different from my Gmail login?

Yes, if it’s another address you’ve set up in your Gmail account.

**Next:** [Add an Invoice Link to Shopify Order Confirmation](/blog/pixi-invoice-link-shopify-order-confirmation).
