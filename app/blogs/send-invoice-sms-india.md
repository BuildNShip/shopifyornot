---
title: "Can You Send Invoices by SMS in India? DLT Rules Explained"
description: "You can send an invoice by SMS in India, but only after DLT registration. See what TRAI asks for, what Shopify can text, and the easier channels to use first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "SMS", "DLT", "Invoices", "Shopify India"]
keywords: ["send invoice by sms india", "dlt registration for sms", "invoice link sms shopify", "shopify sms india"]
readingTime: "7 min read"
cover:
    url: "/blog/send-invoice-sms-india.webp"
    alt: "Poster reading “Invoice by SMS?” beside a checklist: sender – register; template – register; email – easier; WhatsApp – easier"
---

Yes, you can send an invoice by SMS in India, but not straight from Shopify or GST Pro. You need an SMS provider, and your business, sender name, message wording and link must all be registered on a telecom operator’s DLT platform first. For most stores, email, WhatsApp or a download button gets the invoice there with less work.

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them. GST Pro doesn’t send SMS.

**Rules checked against [TRAI](https://trai.gov.in/advice-to-senders) and PIB, and steps against Shopify’s Help Center and the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.** This isn’t legal advice. Your SMS provider or operator confirms what applies to your messages.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Many of Ananya Rao’s bed linen buyers at Saanjh Cotton Co., Bengaluru, check out with only a phone number. The invoice email has nowhere to go. When they call for a bill, her helper downloads the PDF, uploads it to a shared drive and texts the link from a personal phone.

It works for three customers a week. Ananya wants it for all of them, and wonders if a text could go out by itself.

## What the DLT rules ask for

Business SMS in India falls under TRAI’s Telecom Commercial Communications Customer Preference Regulations, 2018 (TCCCPR). DLT stands for Distributed Ledger Technology, the shared register that telecom operators check messages against.

TRAI’s [advice to senders](https://trai.gov.in/advice-to-senders) lists the steps for any business sending bulk messages, including transactional and service ones:

| Step | What it means for a store |
| --- | --- |
| **Principal Entity** | Register your business with a telecom operator |
| **Header** | Register the sender name customers see, up to 11 characters |
| **Content template** | Register the exact wording, with fixed and variable parts |
| **IDs on each message** | Your entity, header and template IDs go along with every SMS |
| **Consent** | Record it where the type of message needs it |

You register on an operator’s website. TRAI’s page links to them. An SMS that doesn’t match a registered template [isn’t delivered](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1927160&reg=48&lang=2).

### The link needs approval too

This is the step that catches invoice texts. Since October 1, 2024, operators [block messages containing links](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2058943&reg=48&lang=2) that haven’t been whitelisted. Your invoice link has to be on that list.

An invoice link is also different for every order. Ask your SMS provider how to whitelist a link with a changing part before you pay for anything.

### Is an invoice text promotional?

A plain “here’s your invoice” message isn’t advertising. TRAI’s [2025 amendment](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf) describes **transactional** messages as those sent within 30 minutes of a transaction the customer started, and **service** messages as information about a product or its delivery. Neither may be promotional.

Add “Get 10% off your next order” and the whole message is treated as **promotional**, with stricter rules. Keep the offer out.

### Can’t I just text from my phone?

Answering one customer who asked is a different thing from a system that texts every buyer. The same amendment says a sender who isn’t registered can’t make commercial communications, and that their telecom resources may be suspended or disconnected. Don’t run your order messages from a personal SIM.

## What Shopify can text

Very little, and not from an Indian store. Shopify’s [SMS notifications](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications) work only when your business address is in one of 12 listed countries. India isn’t on the list.

Even where it works, it’s a single order confirmation, sent only if the customer has no email address. You can’t edit the wording, so you couldn’t add an invoice link. For anything else, Shopify points you to a transactional SMS app.

## If you still want to send invoices by SMS in India

Plan it in this order:

1. **Pick the SMS app or provider first.** Ask whether it handles India DLT, which operator to register with, and whether it can insert a link for each order.
2. **Register** your business, header and template on the operator’s DLT portal.
3. **Write a short template**, such as: “Hi {#var#}, your Saanjh Cotton invoice for order {#var#} is ready: {#var#}”. Your provider will tell you the exact format for the changing parts.
4. **Whitelist the link.**
5. **Test on your own number**, then on one real order.

**Where the link comes from.** GST Pro has no public API for invoices, but its docs describe a [link that opens one order’s PDF](https://docs.gstproindia.com/docs/add-an-invoice-link-to-shopify-emails-a5cee1f8-9509-402d-9a32-ea0f2c2d7179), which an SMS tool can use. Go to **Automation**, open **Send via Shopify**, click **Generate Snippet** next to **Invoice**, and copy the web address inside it. Your tool then needs to put the order’s Shopify ID at the end. That’s the long number in the order’s admin address, not `#1001`.

Two limits to know:

- A brand-new order may show “Your invoice is being prepared” for the first moments. Send the text a few minutes later.
- Links pause for orders beyond your plan’s monthly limit.

## An invoice link is customer data

GST Pro’s docs are clear about this: there’s no sign-in on that link, and anyone who has it can open the invoice. The page shows a name, address, and what they bought.

- **Check the number.** One wrong digit sends a stranger your customer’s address.
- **Don’t use a public link shortener**, or a shared drive folder open to everyone.
- **Expect some doubt.** Scam texts use links too. Put your store name in the message, and tell customers on your website what your texts look like.

If customers report strange calls after ordering, work through [this checklist](/blog/customers-spam-calls-after-shopify-order).

## Easier ways to get the invoice there

| Channel | Best for | What it needs |
| --- | --- | --- |
| **Email with the PDF or a link** | Most orders, and all B2B | An email address, and GST Pro’s Startup plan or above |
| **Download button** | Customers who come back later | Shopify’s new customer accounts. Works on every GST Pro plan |
| **Button on the Thank you page** | Phone-only checkouts, right away | Works on every GST Pro plan, but not on Shopify’s Starter plan |
| **WhatsApp** | Customers who don’t read email | A WhatsApp app, an approved template and customer opt-in |
| **Printed in the parcel** | Everyone, including phone-only COD | A printer |
| **SMS link** | Customers you can’t reach by email or WhatsApp | SMS provider, DLT registration and an approved link |

**The Thank you page button is the quickest fix for phone-only orders.** In GST Pro, go to **Settings → Integrations → Customer invoice download** and click **Add to Thank You Page**. The customer can save the PDF before leaving. The [button guide](https://docs.gstproindia.com/docs/add-a-download-gst-invoice-button-to-customer-accounts-2616d7ca-f815-46ac-8344-4603f06770ce) has the steps.

**For WhatsApp,** Wavy, an app we don’t build, can attach the GST Pro PDF to an order message. For COD buyers, attach it to **Order fulfilled**, as explained in [sending GST Pro invoices with Wavy](/blog/wavy-gst-pro-invoices-whatsapp). WhatsApp messages have Meta’s rules and charges.

**Want more emails?** In Shopify, go to **Settings > Checkout** and set **Customer contact method** to **Email**. Checkout orders then have an address, though some phone-first shoppers may not finish.

All the methods are compared in [how to send GST invoices to customers](/blog/gst-pro-send-invoices-customers).

## How Ananya handles it now

She priced the SMS route in time, not only money: registration, a template, link approval and an app to run it. For her volume it wasn’t worth it yet.

Instead she added the download button to the Thank you page and order pages, and a WhatsApp message with the PDF when the parcel ships. Every parcel also carries a printed invoice. Her helper no longer texts drive links, and the old shared folder is closed.

## FAQ

### Can GST Pro send invoices by SMS?

No. It sends by email, adds links to Shopify’s emails and adds download buttons. An outside SMS tool can use the invoice link, if you’ve done the DLT registration.

### Does Shopify send SMS to customers in India?

Its built-in order SMS works only for stores with a business address in 12 listed countries, and India isn’t one. You’d need a transactional SMS app.

### Is DLT registration needed for transactional SMS?

Yes. TRAI’s list covers OTP, transactional, service and commercial messages sent in bulk.

### Do I have to send a GST invoice electronically?

[Rule 48](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html) asks for an original copy marked for the recipient, but doesn’t name SMS or email. A printed copy in the parcel works. Ask your CA if e-invoicing applies to you.

**Related:** [How to Send GST Invoices to Shopify Customers](/blog/gst-pro-send-invoices-customers) · [Send GST Pro Invoices on WhatsApp With Wavy](/blog/wavy-gst-pro-invoices-whatsapp) · [Add an Invoice Download Button to Shopify Accounts](/blog/shopify-invoice-download-button-customer-accounts) · [Customers Getting Spam Calls After Ordering? What to Check](/blog/customers-spam-calls-after-shopify-order)
