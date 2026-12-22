---
title: "Customize the GST Invoice Email: Subject, Message, CC"
description: "Customize the invoice email your Shopify store sends with GST Pro: subject, message, variables, CC and BCC for your CA, PDF or link, plus two templates to copy."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Email", "Invoices", "Templates", "Tutorial"]
keywords: ["customize invoice email shopify", "gst invoice email template", "invoice email subject variables", "bcc invoice to ca"]
readingTime: "7 min read"
cover:
    url: "/blog/customize-gst-invoice-email.webp"
    alt: "Poster reading “Invoice email” beside a checklist: subject – {{invoice_number}}; message – {{link}}; BCC – your CA; test – before go-live"
---

To customize the invoice email your Shopify store sends, open **Automation** in GST Pro, click **Customize** next to **Invoice** on your sending method’s card, and edit the **Subject**, **Message**, **CC** and **BCC**. Variables such as `{{invoice_number}}` and `{{client_first_name}}` fill in each order’s details when the email goes out.

This guide covers every field and variable in that editor, with two templates you can paste in. It uses [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

Emailing documents needs the Startup plan or above. If invoices aren’t going out at all, start with [GST Invoice Email Not Sent? Fix Automatic Invoices](/blog/gst-pro-invoice-email-not-sent).

## One email for homes and retailers

*Mehul is a fictional composite, not a real client: we made him up to show a problem many Shopify stores run into.*

Mehul sells steel kitchenware from Rajkot. Families buy one tiffin set at a time; retailers order by the carton and need the invoice for input tax credit. He wants the invoice number in the subject, a PDF retailers can forward to their accounts team, and a copy of every invoice for his CA without forwarding anything himself.

## Where to customize the invoice email in Shopify

GST Pro keeps a separate email for each document. To open one:

1. In GST Pro, go to **Automation**.
2. Open the card for your sending method: **Send via GST Pro** or **Send from my own Email**.
3. Click **Customize** next to the document: **Invoice**, **Packaging slips**, **Credit Notes** or **Estimates (Draft)**.
4. Make your changes (fields below) and click **Save**.

The [Customize invoice emails](https://docs.gstproindia.com/docs/customize-invoice-emails-de65f795-41a0-41e9-b8c9-6689156e2613) page lists these fields:

| Field | What it does |
| --- | --- |
| **Subject** | Required. Variables allowed. |
| **CC** and **BCC** | Optional. Separate several addresses with commas. |
| **Message Format** | **Plain Text**, or **Rich Text (HTML)** for bold text, links and formatting |
| **Message** | The body of the email. Variables allowed. |
| **Attach PDF to email** | On: the PDF is attached. Off: nothing is attached. |
| **Attachment file name** | Shows when the PDF is attached. Use the name from Settings, or set one for this email only. |

With **Rich Text (HTML)**, keep it simple: some mail apps strip complex styling.

## Every variable you can use

Click a variable in the **Variables** table to copy it, then paste it into the subject or message:

| Variable | Replaced with |
| --- | --- |
| `{{invoice_number}}` | The invoice number |
| `{{order_number}}` | The Shopify order number |
| `{{order_id}}` | The Shopify order ID |
| `{{link}}` | A link to download the PDF |
| `{{total_amount}}` | The invoice total |
| `{{order_date}}` | The order’s creation date, in your date format |
| `{{shop_name}}` | Your store name |
| `{{shop_phone}}` | Your store phone number |
| `{{client_first_name}}` | The customer’s first name |
| `{{client_last_name}}` | The customer’s last name |

There’s no variable for the customer’s GSTIN, company name or line items. Those belong on the invoice itself, not in the email.

`{{order_date}}` follows the **Date format** under **Settings → Invoice number & formatting** ([Currency and date formats](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0)). For Indian customers, a day-first format such as 15-12-2026 avoids confusion.

The attachment name doesn’t use these variables. It has its own **Add a detail** chips, covered in [Name GST Invoice PDFs by Invoice Number, Not Order Number](/blog/gst-invoice-pdf-file-name).

## Attach the PDF or send a link?

- **Attach** when the customer needs the file itself, such as a retailer who forwards it to their accounts team.
- **Link** to keep emails small and less likely to be filtered. Turn off **Attach PDF to email** and put `{{link}}` in the message.

Don’t turn off the attachment without adding `{{link}}`. The email will then carry neither the PDF nor a link. The link always opens the latest version of the document, so a corrected HSN code shows up for the customer without a resend.

## Two templates to copy

You get one invoice email per sending method, used for every order. Pick the version that suits most of your buyers.

**Template 1: shoppers (plain text, link only, attachment off)**

```text
Subject:
Your invoice {{invoice_number}} from {{shop_name}}

Message:
Hi {{client_first_name}},

Thanks for your order {{order_number}}, placed on {{order_date}}.
Your GST invoice {{invoice_number}} for {{total_amount}} is ready.
Download it here: {{link}}

Questions? Call us on {{shop_phone}}.
{{shop_name}}
```

**Template 2: trade buyers (plain text, PDF attached)**

```text
Subject:
Tax invoice {{invoice_number}} | Order {{order_number}} | {{shop_name}}

Message:
Dear {{client_first_name}} {{client_last_name}},

Please find attached tax invoice {{invoice_number}} for order {{order_number}} dated {{order_date}}, total {{total_amount}}.

If your business claims input tax credit, please forward this invoice to your accounts team.
You can also download it here: {{link}}

Regards,
{{shop_name}} | {{shop_phone}}
```

Mehul uses Template 2: retailers get the PDF, and the tax credit line reads fine for a family too.

### How Template 2 renders for one order

Say a Rajkot retailer places order 2045 on 15 December 2026. The invoice is MK/26-27/0318 and the total is ₹4,720.00.

| Variable | Shows as |
| --- | --- |
| `{{invoice_number}}` | MK/26-27/0318 |
| `{{order_number}}` | 2045 |
| `{{order_date}}` | 15-12-2026 (day first, with dashes) |
| `{{total_amount}}` | ₹4,720.00 |
| `{{client_first_name}} {{client_last_name}}` | The buyer’s first and last name from the order |

His subject line reads: *Tax invoice MK/26-27/0318 | Order 2045 | (your store name)*.

How the order number and total look depends on your store’s settings, so check them in a test email before you go live.

## CC and BCC: a copy for your CA

Automatic emails always go to the email address on the order. Add your CA’s address under **BCC** on the invoice email to send them a copy of every invoice. The customer won’t see that address. Use **CC** only when the customer should see who else got the email.

CC and BCC are the same for every email of that document, so you can’t copy in one retailer’s accounts team. For rules like “B2B orders also go to accounts@”, use GST Pro’s **Send document** action in Shopify Flow, which takes several addresses in **Send To Email** ([Send documents with Shopify Flow](https://docs.gstproindia.com/docs/send-documents-with-shopify-flow-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f)). The setup is in [How to Send GST Invoices to Shopify Customers](/blog/gst-pro-send-invoices-customers).

Replies to these emails go to your Shopify store’s sender email, whichever method you use.

## Don’t forget the other documents

Each document has its own email, and the docs list when each one is sent:

| Document | Sent when | Starter subject |
| --- | --- | --- |
| Invoice | A new order is created | `Your invoice {{invoice_number}} from {{shop_name}}` |
| Packing slip | An order is fulfilled | `Your order {{order_number}} is on its way` |
| Credit note | A refund is created | `Credit note for your order {{order_number}}` |
| Estimate | A draft order is created | `Your estimate from {{shop_name}}` |

**Packaging slips**, **Credit Notes** and **Estimates (Draft)** aren’t sent automatically until their email has been saved once. For each one you’ve switched on, click **Customize**, then **Save**, even if you keep the default wording ([Send invoices automatically by email](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0)).

## Test before customers see it

On the sending method’s card, click **Test Email**. A sample goes to your Shopify store contact email. Then run this checklist:

- [ ] Subject isn’t empty and includes `{{invoice_number}}`
- [ ] Variables use double braces, copied from the **Variables** table
- [ ] Attachment off? `{{link}}` is in the message
- [ ] Your CA’s address is under **BCC**, not **CC**
- [ ] Packing slip, credit note and estimate emails each saved once
- [ ] Test email received and read on your phone

## FAQ

### Do manual sends use the same wording?

Yes. **Quick send** and **Preview & send** on the **Orders** page use the same subject and message as your automatic emails. **Preview & send** shows them but doesn’t let you edit them there. Click **Customize email** in that window to change the template ([Send an invoice to a customer manually](https://docs.gstproindia.com/docs/send-an-invoice-to-a-customer-manually-9ddca3aa-e6ff-47cd-8a45-698105219ab6)).

### Does this change Shopify’s emails or my Flow emails?

No. If you use **Send via Shopify**, the invoice link sits inside Shopify’s own notification, which you edit in Shopify. Shopify’s order emails can only carry a link, not the PDF. Flow workflows aren’t affected either: GST Pro’s **Send document** action has its own subject and body fields.

### Can I write a different invoice email for B2B and B2C orders?

Not in **Automation**: each document has one email, sent to every order. A Flow workflow with a condition such as a customer tag can send business buyers a second email with its own wording, but it comes on top of the automatic one, so most stores write one email that suits both.

**Related:** [How to Send GST Invoices to Shopify Customers](/blog/gst-pro-send-invoices-customers) · [Which Email Sends Your GST Pro Invoices?](/blog/gst-pro-invoice-sender-email) · [GST Invoice Email Not Sent? Fix Automatic Invoices](/blog/gst-pro-invoice-email-not-sent) · [Name GST Invoice PDFs by Invoice Number, Not Order Number](/blog/gst-invoice-pdf-file-name)
