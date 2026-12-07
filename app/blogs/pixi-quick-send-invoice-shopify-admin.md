---
title: "Resend an Invoice from Shopify Admin"
description: "Part 7 of our Pixi series: quick send an invoice email from an order in Shopify admin or from Pixi’s order pages, using an email automation you set up once."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Email", "Quick Send", "Tutorial"]
keywords: ["Pixi Order Printer quick send", "resend invoice Shopify admin", "Shopify send invoice email manually", "email invoice to customer Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-quick-send-invoice-shopify-admin.webp"
    alt: "A paper airplane resting on a stack of blank paper beside a brass service bell and a glass candle."
---

Automatic emails handle most orders, but there is always the customer who lost the invoice, or the buyer who needs it sent to someone else. Digging out the PDF, attaching it, and writing a fresh email each time adds up. Pixi Order Printer, the app we build, lets you send an invoice email from the order itself, in a couple of clicks.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 7, 2026.** This is part 7 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s retail customers now get their invoice link inside Shopify’s order confirmation. Then one of her boutique buyers messaged: their accountant was closing the month and couldn’t find the invoice for an order from three weeks ago. Could she send it again?

Nisha could download the PDF and attach it to a new email, but she’d done that twice already that month, each time retyping the same polite note. She wanted the same subject and message every time, from the order page, without leaving Shopify.

She set up an email automation that only sends when she tells it to, and started using quick send.

## Why it matters

Resend requests usually come at awkward times: month-end, tax season, or when a buyer’s accounts team changes. A consistent, one-click resend means the customer gets a proper email with the right attachment name, and you don’t write it from scratch.

Quick send uses an automation you set up once, so every quick-sent email has your subject, message and attachment name.

## When to use it

- **A customer asks for an invoice again.**
- **You want to send an invoice to someone other than the customer**, such as a buyer’s accounts address.
- **You send invoices only on request**, not automatically.
- **Every order should get an email?** Use a trigger instead: see [email invoices automatically](/blog/pixi-email-invoices-automatically).
- **Rules based on tags or order value?** Use [Shopify Flow](/blog/pixi-shopify-flow-send-document).

## Plan requirements

Quick send uses your **Send via SMTP Configuration** automations (Pro plan and above) and **Send via Pixi** automations (Plus plan and above). Draft order templates and templates set as the POS default need the Plus plan.

## Step 1: Set up an automation for quick send

1. In Pixi, open **Email** and click **Create new automation**.
2. Under **Select Sender**, choose **Send via Pixi** or **Send via SMTP Configuration**.

   ![Pixi’s Create email automation page with the Send via Pixi and Send via SMTP Configuration senders.](/blog/pixi/email-quick-send-1.webp)

3. Choose the **Order Type**: **Final Order** or **Draft Order**.
4. Choose the **Order template (Email attachment)**.
5. Under **Select Receiver**, choose **Customer** to email the order’s customer, or **Specific Email** to send to an address you enter.
6. Under **When to send email?**, choose **I’ll send manually** if you only want to send it yourself. Automations that send automatically can be quick sent too.
7. Fill in the email details: **Subject**, **Reply to**, **CC**, **BCC**, **Message** and **Attachment name**. You can use the variables listed on the right, such as the invoice number or customer name.
8. Save the automation.

If you plan to send from your own address, [set up SMTP first](/blog/pixi-gmail-smtp-setup).

## Step 2: Quick send from Shopify admin

1. Open an order and choose **More actions → Send mail**. For a draft order, choose **More actions → Send email**.
2. Pick the automation to use. The email is sent as soon as you pick it.

Shopify admin lists all your automations.

## Step 3: Quick send from Pixi

1. On the **Home** (orders) page or the **Draft Orders** page, open the **...** menu on an order and choose **Send email**.

   ![Pixi’s Home orders page with the menu on an order, used to send an email.](/blog/pixi/email-quick-send-0.webp)

2. Select the automations to use.
3. Click **Send Emails Now**.

In Pixi, your Send via Pixi and SMTP automations for that order type are listed.

## Tips

- **Make one “resend” automation** with a subject that says it’s a copy, so the customer knows why they’re getting it again.
- **Use variables in the subject**, such as the invoice number, so the email is easy to find later.
- **Use BCC** if you want a copy of every resend for your own records.
- **Name the attachment clearly.** A good Attachment name helps the customer’s accountant file it.
- **In Shopify admin, choose carefully.** The email goes as soon as you pick an automation, so there’s no extra confirm step.

## How Nisha uses it now

When a boutique asks for an invoice again, Nisha opens the order in Shopify admin, picks her resend automation from More actions, and it’s done. But she noticed a pattern: every wholesale order needed the invoice to go to the buyer’s accounts team, not just the person who ordered. That was a job for a rule, not a resend.

## FAQ

### How do I resend an invoice to a customer on Shopify?

With Pixi, open the order in Shopify admin and choose More actions → Send mail, then pick an email automation. The email is sent straight away.

### Can I send an invoice email manually instead of automatically?

Yes. When you create the automation, choose I’ll send manually under When to send email?, then use quick send whenever you need it.

### Can I quick send from inside Pixi?

Yes. On the Home (orders) page or Draft Orders page, open the ... menu on an order, choose Send email, select automations and click Send Emails Now.

### Can I send the invoice to an address other than the customer’s?

Yes. Choose Specific Email under Select Receiver and enter the address. You can also add CC and BCC.

### Which Pixi plan do I need for quick send?

SMTP automations work on Pro and above; Send via Pixi automations need Plus. Draft order and POS default templates need Plus.

**Next:** [Send documents with Shopify Flow](/blog/pixi-shopify-flow-send-document).
