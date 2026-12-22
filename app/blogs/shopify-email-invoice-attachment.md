---
title: "Attach an Invoice PDF to Shopify Emails"
description: "Part 7 of our Shopify Flow email series: send invoice PDFs from Shopify Flow with FlowSend attachments, per-order dynamic files, plus CC, BCC and Reply-To."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Invoices", "Tutorial"]
keywords: ["shopify send invoice email", "shopify email attachment", "shopify b2b invoice email", "FlowSend dynamic attachment"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-email-invoice-attachment.webp"
    alt: "Poster-style cover: “The invoice, already attached” in olive beside a PDF invoice attached to an email with the bookkeeper on CC."
---

To make Shopify send invoice emails with the PDF attached, you need an email action that can carry a file, and ideally a different file for each order. Wholesale buyers often expect the invoice in their inbox, with your bookkeeper copied. This part covers FlowSend’s attachment actions, template attachments, and the CC, BCC and Reply-To fields.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 7 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 6](/blog/shopify-email-liquid-variables), Leah used Liquid to add a name fallback and a packing note to her order confirmation.

The boutiques that buy wholesale, all tagged Wholesale, want an invoice PDF for every order, and her bookkeeper wants a copy of each one. Leah was downloading and forwarding them by hand. She already keeps a link to each wholesale invoice PDF in an order metafield.

She decided to send the invoice from Shopify Flow when a wholesale order is paid, with her bookkeeper on CC.

## Why it matters

An invoice that arrives on its own, from your own domain, with accounts copied, is one less thing to chase. The key is sending each buyer their own document, not a shared file.

## When to use it

- **Each order needs its own file,** like an invoice: **Send Email with Dynamic Attachment**, covered here.
- **Everyone gets the same file,** like terms or a price list: template attachments, covered here.
- **You only need copies to your team:** **Send Email with CC/BCC**, covered here.
- **You make invoices with an order printer app:** an app like Pixi can email them too; see [how Pixi emails invoices automatically](/blog/pixi-email-invoices-automatically).
- **You want the email in Spanish or another language:** [part 10](/blog/shopify-email-customer-language).

## Which FlowSend action to use

| Action | What it does |
| --- | --- |
| **Send Email with Attachment** | Attaches a file from a URL, such as an invoice PDF or a CSV export |
| **Send Email with Dynamic Attachment** | Attaches a file from an order metafield URL or a Shopify file, so each customer gets their own document |
| **Send Email with CC/BCC** | Adds CC and BCC recipients for this action only, overriding the defaults in Settings |

## Two places to add files

There are two places to add files, and both can be used together.

| | Template attachments | Attachments from the Flow action |
| --- | --- | --- |
| **Best for** | Files that are the same for everyone: terms and conditions, a price list, a returns form | A different file per email, such as an invoice link in an order metafield |
| **Where** | Open a template, then **Attachments** | In the Send email action, add a file URL from a variable |
| **Sent with** | Every Flow action and test email that uses the template | That email, alongside any template attachments |

Template attachments are new in FlowSend 2.0. FlowSend’s pricing page lists them as files sent with every email, “per language”. [Part 10](/blog/shopify-email-customer-language) covers translations.

## Attachment limits

| Limit | Value |
| --- | --- |
| Files per template | Up to 10 |
| Size per file | Up to 15 MB |
| Total per email | Up to 20 MB, including files the Flow step adds |

Template attachments count toward your plan’s file storage: 2 GB on Professional, 5 GB on Advanced and 15 GB on Enterprise. When storage is full, only new uploads are blocked; emails keep sending with their attachments.

## How to add a template attachment

1. Open the template in FlowSend.
2. Select **Attachments**.
3. Upload files, or add them from a link.
4. Send a test email to check the file arrives.

## How to send a Shopify B2B invoice email with Flow

FlowSend’s email ideas pair the **Order paid** trigger with “Invoice PDF to a wholesale buyer, CC accounts” and point to its B2B invoice recipe. The steps:

1. In Shopify Flow, create a workflow on **Order paid**.
2. Add a condition, for example on customer tags, so only wholesale orders continue.
3. Add **Send Email with Dynamic Attachment** from FlowSend.
4. Pick your template, and set the file from the order metafield URL or a Shopify file.
5. Set **To** to the buyer, for example `{{ order.email }}`, and add your bookkeeper in **CC**.
6. Turn the workflow on, place a test order and check **Email Delivery Logs**.

FlowSend sends a file that already exists at a URL. The docs don’t cover creating the PDF itself.

## CC, BCC and Reply-To

In the Send email action you can set **To**, **CC**, **BCC** and **Reply-To**. Each field accepts fixed addresses or Liquid variables, such as the customer’s email. Use **Reply-To** when you want answers to go somewhere other than the sending address.

## Ready-made Flow templates with files or copies

Open **Shopify Flow › Templates** and search for FlowSend, or pick one from the FlowSend dashboard:

- Order confirmation with an invoice PDF attached
- Order confirmation with BCC to accounting
- Order confirmation with CC to your fulfillment team
- Packing slip PDF on fulfillment

## What it can’t do

- **If FlowSend can’t download the file from its URL, the email isn’t sent.** The **Attachment Fetch Failed** trigger fires, so a workflow can alert you.
- **If the mail server refuses the message itself,** for example because a file is too large, FlowSend doesn’t try backup servers, because they would refuse it too.
- **It doesn’t create the invoice.** The file has to exist at a URL, in an order metafield or as a Shopify file.

## How Leah uses it now

Wholesale orders now trigger **Send Email with Dynamic Attachment** on **Order paid**, with the invoice link from the order metafield, the boutique in **To** and her bookkeeper in **CC**. She also built a small workflow on **Attachment Fetch Failed** that emails her. Next she wanted to ask retail customers for reviews, which is part 8.

Invoices carry personal data, so see [DPDP Act basics for invoice links](/blog/dpdp-act-invoice-links-shopify) too.

## FAQ

### Can Shopify send an invoice PDF by email automatically?

With FlowSend, a Shopify Flow workflow can send one. **Send Email with Dynamic Attachment** attaches a file from an order metafield URL or a Shopify file, so each buyer gets their own invoice.

### How big can a Shopify Flow email attachment be?

FlowSend allows up to 15 MB per file and 20 MB in total per email. A template can hold up to 10 files.

### How do I CC my accountant on Shopify order emails?

Add the address in **CC** or **BCC** in the FlowSend action, or start from the ready-made “Order confirmation with BCC to accounting” Flow template.

### What happens if the attachment link is broken?

FlowSend doesn’t send the email, and the **Attachment Fetch Failed** trigger fires so you can alert your team.

**Next:** [Shopify Review Request Email With a Delay](/blog/shopify-review-request-email-flow).
