---
title: "How to Email Shopify Invoices Automatically with Pixi"
description: "Part 4 of our Pixi series: set up an automation that emails invoices to Shopify customers, choose a sender, a trigger, subject, CC, BCC and attachment name."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Email", "Automation", "Tutorial"]
keywords: ["Pixi Order Printer email automation", "email invoices automatically Shopify", "Shopify invoice email", "send invoice to customer Shopify"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-email-invoices-automatically.webp"
    alt: "Poster-style cover: an automatic invoice email for an order"
---

If customers keep writing in to ask for their invoice, the fix is to send it before they ask. Pixi, the app we build, can email invoices and other order documents to customers as soon as something happens in your store. This guide sets up your first email automation.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 4 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 3](/blog/pixi-packing-slips-gift-return-forms), Nisha gave Arjun a proper packing slip and set up gift and return forms.

Now her inbox was the problem. On a dozen orders a day, a few customers would write asking for an invoice, and each one meant opening the order, downloading the PDF and replying. The boutiques asked too, usually when they were closing their books.

She decided invoices should go out on their own, every order, with a message in her own words.

## Why it matters

Every “please send my invoice” email is a small interruption, and they add up. Sending the invoice automatically means customers have it when they need it, and you only deal with the exceptions.

## When to use it

- **Every customer should get an invoice:** an automation with a trigger event.
- **You want to send only sometimes:** an automation set to **I’ll send manually**, used with quick send ([part 7](/blog/pixi-quick-send-invoice-shopify-admin)).
- **You don’t want customers getting a second email:** **Send via Shopify** adds a link to Shopify’s own notification instead ([part 6](/blog/pixi-invoice-link-shopify-order-confirmation)).
- **Only certain orders should get an email, or it should go to someone else:** Shopify Flow ([part 8](/blog/pixi-shopify-flow-send-document)).

## Pick a sender

To start, open **Email** in the Pixi sidebar and click **Create new automation**. Then pick a sender:

| Sender | What it does | Plan |
| --- | --- | --- |
| **Send via Shopify** | Adds a link to the PDF in Shopify’s own customer notification emails. | Pro and above |
| **Send via Pixi** | Sends a separate email from a Pixi email address, with your store name as the sender name, your message and the PDF attached. | Plus and above |
| **Send via SMTP Configuration** | Sends a separate email from your own email address, with your message and the PDF attached. | Pro and above |

Draft order templates and templates set as the POS default need the Plus plan.

If you want emails to come from your own address, set up SMTP first ([part 5](/blog/pixi-gmail-smtp-setup)).

## How to set up an email automation

These steps cover **Send via Pixi** and **Send via SMTP Configuration**, which both send a separate email.

1. In Pixi, open **Email** and click **Create new automation**.

   ![Pixi’s Email Automations page with the Create new automation button.](/blog/pixi/smtp-email-configuration-0.webp)

2. Under **Select Sender**, choose **Send via Pixi** or **Send via SMTP Configuration**.

   ![Pixi’s Create email automation page with Send via Pixi selected, plus order type, template and trigger options.](/blog/pixi/pixi-email-automation-0.webp)

3. Choose the **Order Type** (**Final Order** or **Draft Order**) and the **Order template (Email attachment)**.
4. Under **Select Receiver**, choose **Customer** to email the order’s customer, or **Specific Email** to send to an address you enter.
5. Under **When to send email?**, choose one:
   - **Send automatically on trigger event:** pick the event that sends the email, such as order created or order fulfilled.
   - **I’ll send manually:** send it yourself with quick send.

   ![Pixi’s email automation settings: Select Receiver (Customer or Specific Email), Order type, Order template and When to send email?](/blog/pixi/smtp-email-configuration-3.webp)

6. Fill in the email details: **Subject**, **Reply to**, **CC**, **BCC**, **Message** and **Attachment name**.

   ![The Email details section with Subject, Reply to, CC, BCC and a Message that uses variables for the invoice number and download link.](/blog/pixi/smtp-email-configuration-5.webp)

7. Use the variables listed on the right to add order and customer details, such as the invoice number or customer name.

   ![The Variables panel in Pixi’s email automation editor.](/blog/pixi/smtp-email-configuration-6.webp)

8. Save the automation.

## Tips

- **Choose the trigger to match your process.** If customers want the invoice right away, order created fits. If you’d rather it arrive with the shipment, order fulfilled fits.
- **Put the invoice number in the subject and attachment name.** It makes the email and the file easy to find later.
- **Use CC or BCC for your own records.** A copy to your accounts inbox means you don’t have to dig the PDF out of Shopify.
- **Automatic automations can be quick sent too,** so one automation covers both the routine email and the occasional resend.
- **Code changes pause automations on lower plans.** If a template has code changes and you’re not on Plus, email automations that use it are paused.

## How Nisha uses it now

Nisha set up one automation for online orders with her invoice attached, a short thank-you message, and the invoice number in the subject. The “where’s my invoice?” emails stopped. But the emails came from a Pixi address, and she wanted them from her own, which is part 5.

To copy your bookkeeper, see [sending every invoice to your accountant](/blog/send-shopify-invoices-to-accountant).

## FAQ

### How do I email invoices automatically on Shopify?

In Pixi, open Email, click Create new automation, pick a sender and template, choose Send automatically on trigger event, fill in the email details and save.

### Can I send Shopify invoices from my own email address?

Yes. Choose Send via SMTP Configuration, available on the Pro plan and above, after enabling SMTP in Pixi settings.

### Which Pixi email sender needs the Plus plan?

Send via Pixi needs the Plus plan and above. Send via Shopify and Send via SMTP Configuration are Pro and above.

### Can I CC my accountant on invoice emails?

Yes. Each automation has CC and BCC fields along with Subject, Reply to, Message and Attachment name.

### Can I send an invoice email only when I choose?

Yes. Choose I’ll send manually under When to send email?, then send it with quick send.

**Next:** [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup).
