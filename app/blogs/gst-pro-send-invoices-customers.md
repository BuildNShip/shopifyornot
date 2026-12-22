---
title: "How to Send GST Invoices to Shopify Customers"
description: "Part six of our GST Pro series: email invoices from your own address, add a link to order emails, add a download button, automate with Flow, and bulk print."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoices", "Shopify Flow", "Email", "Tutorial"]
keywords: ["GST Pro invoice email", "send GST invoice Shopify", "Shopify invoice email"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-pro-send-invoices-customers.webp"
    alt: "Poster-style cover: an email to a customer with a GST invoice PDF to download"
---

An invoice only helps if the customer can get it. GST Pro, the app we build, gives you five ways to deliver invoices, and most stores use two or three together. This guide covers each one and when to use it. Invoices can also go out on WhatsApp through Wavy, covered at the end.

Automatic invoice emails, Shopify Flow and bulk print need the Startup plan or above. On the Free plan you can still add the download button to customer accounts, or download the invoice PDF from the order and share it yourself by email or WhatsApp.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 6 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

| Method | Best for |
| --- | --- |
| Email from your own address | Every customer, automatically |
| Link in Shopify’s order confirmation | Stores that want no extra email |
| Download button in customer accounts | Customers who come back for invoices later |
| Shopify Flow | Rules such as “email B2B invoices to accounts@” |
| Bulk print | Packing invoices with shipments |

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store gets a steady stream of “please send my invoice” emails, mostly at month-end from business buyers closing their books. Invoices exist, but only in the admin.

What we do in a case like this: turn on automatic invoice emails from the store’s own address, add the invoice link to Shopify’s order confirmation, and add the download button to customer accounts. The emails cover new orders; the button covers everything a customer comes back for later.

## 1. Email invoices from your own address

GST Pro can send invoice emails through your own mail account using SMTP, so customers see your address, not ours.

1. Go to the **Automation** page in GST Pro and turn on **Send from My Own Email**.

   ![GST Pro’s Automation page with Send from my own Email enabled, the SMTP Configuration panel and the Test Email button.](/blog/gst-pro/email-automation-using-smtp-0.webp)

2. Enter your SMTP settings (below).
3. Customize the email subject and body.
4. Click **Test Email** and check the result in your inbox.

If you would rather skip SMTP, choose **Send via GST Pro** instead. Emails then go out from GST Pro’s default sender address, not yours, with no setup. Both options need the Startup plan or above.

### Gmail or Google Workspace

Gmail needs an app password, not your normal password.

1. In your [Google Account security settings](https://myaccount.google.com/security), turn on **2-Step Verification** if it is off.
2. Open **App passwords** (search for it if you cannot find it), create one named “GST Pro”, and copy the 16-character password.
3. In GST Pro enter:
   - **Host:** smtp.gmail.com
   - **Port:** 465
   - **Username:** your full Gmail address
   - **Password:** the app password
   - **From email:** the same address, or another address set up in your Gmail account

### Other providers

You need the SMTP server, port (usually 587 for TLS or 465 for SSL), your email address, and a password or app password. Common servers:

| Provider | SMTP server | Port |
| --- | --- | --- |
| Outlook / Hotmail | smtp.office365.com | 587 |
| Yahoo | smtp.mail.yahoo.com | 587 |
| iCloud | smtp.mail.me.com | 587 |

Check your provider’s own help pages for the exact settings.

## 2. Add an invoice link to Shopify’s order confirmation

This adds a download link to the email Shopify already sends, so customers get one email instead of two. It is available from the Startup plan.

1. In GST Pro, go to **Email → Send via Shopify → Invoice** and copy the code snippet.

   ![GST Pro’s Generate snippet for invoice page with the code to copy.](/blog/gst-pro/add-link-to-shopify-email-0.webp)

2. In Shopify, go to **Settings → Notifications → Customer notifications**.
3. Open **Order confirmation** and click **Edit code**.
4. Find `{% endcapture %} <!DOCTYPE html>`, usually around line 49.
5. Paste the snippet just above `{% endcapture %}`.

   ![Shopify’s order confirmation template with the paste point marked above endcapture.](/blog/gst-pro/add-link-to-shopify-email-3.webp)

6. Click **Preview → Send test email** and check the link.

Keep a copy of the original template before you edit it, so you can roll back.

## 3. Add a download button to customer accounts

Customers can download invoices from their order history whenever they need them.

**New customer accounts:**

1. Make sure new customer accounts are on under **Shopify Admin → Settings → Customer accounts**.
2. Go to **Settings → Checkout** and click **Customize**.
3. Open **App embeds**, search for **GST Pro**, and add the **Download GST Invoice** button.

   ![Shopify’s checkout editor with GST Pro’s Download GST Invoice block being added to Orders and Order status.](/blog/gst-pro/adding-download-invoice-button-in-new-customer-page-2.webp)

4. Change the button label if you want, then save.

## 4. Automate with Shopify Flow

[Shopify Flow](https://help.shopify.com/en/manual/shopify-flow) can send GST Pro documents when an event happens. This needs GST Pro’s Startup plan or above.

1. Install Shopify Flow if you have not, and click **Create workflow**.
2. Choose a trigger, such as **Order created**, **Order paid**, or **Draft order created**.
3. Add conditions if you want, such as order value, customer tags, product type, or location.
4. Add an action, search for **GST Pro**, and choose **Send document**.
5. In **Document Type**, enter one of `invoice`, `estimate`, `credit-note` or `packing-slip`.
6. Fill in **Send to email**, **Email subject**, and **Email body**. Tick **Email body contains HTML** to use HTML.
7. Add CC or BCC recipients if needed, tick **Include PDF attachment**, and set a file name.
8. For draft-order triggers, enter `{{draftOrder.id}}` in the **Draft order ID** field.
9. Click **Turn on workflow**.

Workflows we would set up first:

- **B2B invoice to accounts:** Order paid, customer tagged “B2B”, invoice sent to the customer with your accounts team in BCC.
- **Estimate for draft orders:** Draft order created, estimate sent as a PDF, for wholesale quotes.
- **Credit note on refund:** send the credit note so the customer has a record of the refund.

## 5. Bulk print invoices

For stores that pack a printed invoice in every box:

1. In Shopify admin, go to **Orders**.
2. Select orders with their checkboxes, or tick the header box to select the whole page.
3. Click the **⋯** (More actions) button and choose **Print GST Invoice**.
4. Choose the documents, wait for the previews to load, then click **Print** or save as PDF.

You can print up to 250 orders at a time.

## And WhatsApp?

Invoices can also go out on WhatsApp through Wavy, a third-party WhatsApp app that connects to GST Pro. We don’t build Wavy. GST Pro’s [Wavy guide](https://docs.gstproindia.com/docs/send-gst-invoices-on-whatsapp-with-wavy-e3bf4f83-b61d-4bbf-9171-26382aac1247) covers the setup. WhatsApp’s own rules on consent and message templates apply; our guide to [WhatsApp order updates on Shopify](/blog/whatsapp-order-updates-shopify) explains them.

## Go deeper

- [Gmail SMTP setup](/blog/gmail-smtp-shopify-invoice-emails)
- [Which email sends your invoices](/blog/gst-pro-invoice-sender-email)
- [Automate invoices with Shopify Flow](/blog/shopify-flow-gst-invoice-automation)
- [Bulk print GST invoices](/blog/bulk-print-gst-invoices-shopify)
- [Invoice download button in customer accounts](/blog/shopify-invoice-download-button-customer-accounts)

Away from your desk? See [how to print or share a Shopify invoice from your phone](/blog/print-shopify-invoice-from-phone).

To set the attachment’s name, see [naming GST invoice PDFs](/blog/gst-invoice-pdf-file-name).

Thinking about texts? Read [sending invoices by SMS in India](/blog/send-invoice-sms-india) first.

To change the wording, variables and CC or BCC, see [customizing the GST invoice email](/blog/customize-gst-invoice-email).

## FAQ

### How do I email GST invoices automatically from my own address?

Turn on Send from My Own Email on GST Pro’s Automation page and add your SMTP settings. It needs the Startup plan or above.

### What are the Gmail SMTP settings for GST Pro?

Host smtp.gmail.com, port 465, your Gmail address as username, and a Google app password.

### Can customers download invoices from their account?

Yes. Add GST Pro’s Download GST Invoice button through App embeds in the checkout and accounts editor.

### How do I bulk print invoices?

Select the orders in Shopify admin, click the ⋯ (More actions) button, choose Print GST Invoice, then click Print once the previews load. It needs the Startup plan or above.

### Can GST Pro send invoices through Shopify Flow?

Yes, on the Startup plan and above, with the Send document action.

**Next:** [Collect GSTIN from B2B customers](/blog/gst-pro-collect-gstin-b2b).
