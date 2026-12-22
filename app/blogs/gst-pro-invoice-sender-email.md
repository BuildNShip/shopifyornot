---
title: "Which Email Sends Your GST Pro Invoices?"
description: "See which address customers see on GST Pro invoice emails with Send via GST Pro, your own SMTP or Shopify Flow, and how to get a copy to your own inbox."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Email", "SMTP", "Shopify Flow"]
keywords: ["GST Pro sender email", "change invoice sender email Shopify", "send invoice from own email", "GST invoice email SMTP"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-invoice-sender-email.webp"
    alt: "Poster-style cover: which address sends GST Pro invoices, compared across Send via GST Pro, SMTP, Shopify and Flow"
---

A customer forwards you an invoice email and asks who sent it. Or your accountant wants every invoice to land in the accounts inbox too. Both come down to one question: which address does GST Pro send invoices from, and can you change it? The answer depends on the route you picked.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.** This post builds on our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

Ananya runs a D2C kurta store and turned on **Send via GST Pro** on day one because it needed no setup. A few weeks in, two customers asked whether the invoice email was genuine, because it didn’t come from her store’s address. Her accountant also wanted a copy of every B2B invoice.

What we do in a case like this: move her to SMTP so invoices come from her own business address, and add a Shopify Flow workflow that sends B2B invoices to the accounts inbox as well.

## The short answer

| Route | Address the customer sees | Can you change it? |
| --- | --- | --- |
| **Send via GST Pro** | GST Pro’s own sending address | No. That’s the point of this option: no setup |
| **Email automation using SMTP** | The address in your SMTP settings | Yes, by changing your SMTP settings |
| **Add link to Shopify** | No separate email. The invoice link sits inside Shopify’s order confirmation | Not from GST Pro |
| **Shopify Flow** | GST Pro’s docs don’t say | Flow controls who receives it, not the sender |

All four need GST Pro’s Startup plan or above. On the Free plan nothing is emailed automatically.

## Send via GST Pro: no setup, not your address

According to GST Pro’s [email automation guide](https://docs.gstproindia.com/docs/email-automation-with-smtp-send-via-gst-pro-f1fd0f96-2276-4146-8784-e0bbdeafa9c0), **Send via GST Pro** sends emails through GST Pro’s default mailing system. No SMTP configuration is needed.

The trade-off is the sender. Every email comes from GST Pro’s own sending address, not yours. Some customers won’t recognise it, as Ananya found.

GST Pro’s [automatic email guide](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0) says there is nothing to configure on this route, and its docs describe no way to change the sender. To send from your own address, use SMTP. Either way, replies go to your Shopify store’s sender email.

## SMTP: your own address

To send from your own address, use SMTP. GST Pro’s [SMTP guidelines](https://docs.gstproindia.com/docs/smtp-configuration-guidelines-for-email-automation-c04c9788-5f90-4a50-b541-f6abe8b5b472) list three reasons to set it up: emails come from your own business address, you get more control over delivery, and your branding stays consistent.

1. Go to the **Automation** page in GST Pro and turn on **Send from My Own Email**.
2. Enter your SMTP details: server, port (usually 587 for TLS or 465 for SSL), username and password or app password.
3. Customize the email subject and body.
4. Click **Test Email** and check it in your inbox.

The address customers see is the one in your SMTP settings. With Gmail, GST Pro’s [Gmail SMTP guide](https://docs.gstproindia.com/docs/smtp-configuration-using-google-account-90fe2ae4-a813-4bc4-bf84-7fef5488ba8a) says the **From Email** can be your Gmail address or another address set up in your Gmail account. So a Gmail or Google Workspace user can send as, say, a billing address their account already has, as long as Gmail itself allows it.

The full Gmail walkthrough, including the app password, is in our [Gmail SMTP guide](/blog/gmail-smtp-shopify-invoice-emails). If emails stop arriving after you switch, see [GST invoice email not sent](/blog/gst-pro-invoice-email-not-sent).

## Add link to Shopify: Shopify’s email, not GST Pro’s

This route doesn’t send a separate email. You paste GST Pro’s snippet into Shopify’s **Order confirmation** template, and the invoice link travels inside the email Shopify already sends. The sender is whatever your Shopify notifications use, so change it in Shopify, not in GST Pro. Setup steps are in [sending GST invoices to customers](/blog/gst-pro-send-invoices-customers).

## Getting a copy to your own inbox

This is usually what merchants mean when they ask to “use my own email”. They want the invoice to reach them, not only the customer.

- **CC or BCC on the default automation.** GST Pro’s [email FAQ](https://docs.gstproindia.com/docs/email-faq-dbd1e84b-4078-418e-bb06-ebf9373d2bd9) says automatic emails always go to the customer’s address on the order. To get a copy, click **Customize** next to the document in **Automation** and add your address, or your CA’s, under CC or BCC. Each document has its own setting.
- **Shopify Flow for anything else.** Build a workflow with GST Pro’s **Send document** action. In **Send To Email** you can enter several addresses separated by commas, such as `{{order.email}}, accounts@yourstore.in`, or only your internal address. Add CC and BCC recipients there too.

Flow lets you filter as well: send copies only for customers tagged B2B, or only above an order value. GST Pro’s [Flow integration guide](https://docs.gstproindia.com/docs/shopify-flow-integration-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) lists the fields, and our [Shopify Flow invoice automation post](/blog/shopify-flow-gst-invoice-automation) has ready-made workflows. Flow needs GST Pro’s Startup plan or above.

## Which one to pick

- **You want zero setup:** Send via GST Pro. Accept that the sender isn’t your address.
- **Customers should see your brand:** SMTP with your business address.
- **You want one email, not two:** add the link to Shopify’s order confirmation.
- **Your team needs copies, or only some orders should go to them:** CC/BCC on the automation, or a Flow workflow.

To change what the email says rather than who sends it, see [customizing the GST invoice email](/blog/customize-gst-invoice-email).

## FAQ

### Can I change the sender email on GST Pro invoices?

Not on Send via GST Pro, which always uses GST Pro’s own sending address. With SMTP, the sender is the address in your SMTP settings, so change those to send from a different address.

### Why do my invoice emails come from an address that isn’t mine?

You’re using Send via GST Pro. Turn on Send from My Own Email on the Automation page and add SMTP details to send from your own address.

### Can I send GST invoices from Gmail?

Yes. Use smtp.gmail.com on port 465 with a Google app password. The From Email can be your Gmail address or another address set up in that Gmail account.

### How do I get a copy of every invoice email?

Set the store email in CC or BCC on the automation, or build a Shopify Flow workflow with GST Pro’s Send document action that sends to your own address.

### Does Shopify Flow need a paid GST Pro plan?

Yes. GST Pro’s Flow integration needs the Startup plan or above.
