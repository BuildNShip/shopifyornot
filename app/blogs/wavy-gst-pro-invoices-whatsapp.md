---
title: "Send GST Pro Invoices on WhatsApp With Wavy"
description: "Send GST Pro invoices, packing slips and credit notes as WhatsApp PDFs with Wavy: turn on the integration, attach a document, pick events and fix skipped sends."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "GST Pro", "GST Invoices", "WhatsApp Order Updates"]
keywords: ["send gst invoice on whatsapp shopify", "wavy gst pro integration", "whatsapp invoice pdf shopify", "gst pro whatsapp"]
readingTime: "5 min read"
cover:
    url: "/blog/wavy-gst-pro-invoices-whatsapp.webp"
    alt: "Poster-style cover: “The invoice, on WhatsApp” beside a GST Pro invoice sent by Wavy on Order fulfilled, a credit note on Refund issued, for prepaid and COD orders"
---

Indian customers often want the GST invoice where they already read everything: WhatsApp. If your store uses GST Pro for invoices and Wavy for WhatsApp order updates, Wavy can attach the GST Pro PDF to the order message itself. This guide covers turning that on, which document fits which event, and why a message with a document sometimes doesn’t go out.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/). GST Pro, the invoice app the PDFs come from, is ours: we build it.

**Steps checked against the Wavy docs on December 11, 2026.** This is one of our [Wavy guides](/blog/wavy-whatsapp-order-updates-review).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya turned on the invoice for her **Order created** message, and prepaid customers started getting their invoice PDF on WhatsApp a minute after checkout.

Then a cash on delivery customer asked where her invoice was. About half of Ananya’s orders are COD, and none of those customers had received one.

## When to use it

- **You already send GST Pro invoices by email** and want them on WhatsApp too.
- **Customers ask for the invoice after delivery,** and you’re downloading PDFs to send by hand.
- **You want a packing slip at dispatch** or a credit note with a refund.
- **You don’t use GST Pro:** you don’t need it for Wavy. It’s only for attaching GST documents.

For the other ways GST Pro delivers invoices, such as email from your own address and a download button in customer accounts, see [how to send GST invoices to Shopify customers](/blog/gst-pro-send-invoices-customers).

## Before you start

- **GST Pro is installed** on the same store, with your invoice settings done.
- **Wavy is connected** to your WhatsApp number. See [connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number).

## Turn on the integration

1. Click **Settings** in Wavy.
2. Turn on **Enable GST Pro integration**.
3. Click **Save**.

## Attach a document to a template

1. Open the template on **Home**.
2. Check **Attach document** on the **GST Pro** card.
3. Choose the **Document**.
4. Click **Save**, then submit the template to Meta.

The PDF replaces the template’s header, so a header line you wrote won’t show. Adding or removing a document on an approved template means submitting it to Meta again, and it can’t send until Meta approves it. See [create WhatsApp templates in Wavy](/blog/wavy-whatsapp-templates) for the review statuses.

The library templates for **Order created**, **Order fulfilled**, **Order paid**, **Order partially fulfilled** and **Refund issued** already include a document, so they’re the fastest start.

## Which document goes with which event

| Document | Events it can be attached to |
|---|---|
| **Invoice** | Order created, Order fulfilled, Order paid, Order partially paid |
| **Packing Slip** | Order fulfilled, Order partially fulfilled |
| **Credit Note** | Refund issued |
| **Estimate (Draft)** | Order created |

Notice what’s missing: **COD order created**. A cash on delivery order sends **COD order created** templates instead of **Order created** ones, and that event can’t carry a document. So an invoice on **Order created** only reaches prepaid customers.

If you want every customer to get the invoice, attach it to an event that fires for COD orders too, such as **Order fulfilled**. For how COD messages work, see [confirm COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation).

The customer gets the PDF named after the document and order, for example `Invoice-#1001.pdf`.

## Test it

Send a test from the template’s three-dots menu: **Test Send...**, a number with its country code, then **Send**. A template with a GST Pro document sends a sample PDF, so you can check the layout on a phone. The number can’t be the one connected to Wavy.

## When a template with a document doesn’t send

| What happened | Why | Fix |
|---|---|---|
| No message at all for that template | **Enable GST Pro integration** is off | Turn it on in **Settings** and click **Save** |
| Messages stopped after a cleanup | GST Pro was uninstalled | Reinstall GST Pro |
| One order didn’t get it | GST Pro couldn’t provide the PDF for that order | Check the order in GST Pro |
| COD customers never get the invoice | The invoice is on **Order created** | Add it to **Order fulfilled** |
| The edited template won’t send | Waiting for Meta to approve the change | Wait for **Approved** |

For everything else, such as the connection or the monthly limit, see [Wavy WhatsApp messages not sending](/blog/wavy-messages-not-sending).

Messages with a GST Pro document count toward your Wavy plan’s monthly messages like any other. Meta’s charges for the message are separate. See [WhatsApp Business pricing](/blog/whatsapp-business-pricing).

## How Ananya uses it now

Ananya moved the invoice from **Order created** to **Order fulfilled**, resubmitted it and switched it on once Meta approved it. Now every customer, prepaid or COD, gets the invoice on WhatsApp when the parcel leaves.

Her **Refund issued** template carries the credit note, so returns get their paperwork too.

Comparing it with SMS? See [what DLT rules ask for](/blog/send-invoice-sms-india).

## FAQ

### Do I need GST Pro to use Wavy?

No. Wavy sends order updates without it. GST Pro is only needed to attach invoices and other GST documents.

### Why didn’t my COD customer get the invoice on WhatsApp?

COD orders send **COD order created** templates, not **Order created** ones, and that event can’t carry a document. Attach the invoice to **Order fulfilled** instead.

### Can I send the invoice when the order is paid?

Yes. **Order paid** and **Order partially paid** can both carry the invoice.

### Why did my invoice template stop sending?

Check that **Enable GST Pro integration** is still on in Wavy’s **Settings** and GST Pro is still installed. If you just added or removed the document, the template is waiting for Meta to approve it again.

### Can customers download the invoice anywhere else?

Yes. GST Pro can email it and add a download button to customer accounts. See [how to send GST invoices to Shopify customers](/blog/gst-pro-send-invoices-customers).

**More Wavy guides:** [Wavy review: WhatsApp order updates for Shopify](/blog/wavy-whatsapp-order-updates-review).
