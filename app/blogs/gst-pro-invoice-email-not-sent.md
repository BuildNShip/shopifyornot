---
title: "GST Invoice Email Not Sent? Fix Automatic Invoices"
description: "GST invoice email not sending from your Shopify store? Check the plan, the order limit, SMTP details, the Shopify email snippet and Flow, then resend one invoice."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Email", "Invoices", "Troubleshooting"]
keywords: ["gst invoice email not sending shopify", "automatic invoice email shopify", "gst pro email automation", "smtp invoice email"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-invoice-email-not-sent.webp"
    alt: "Poster-style cover: “Invoice email not sent?” beside checks for a paid new order, automation switched on and a connected SMTP sender"
---

The customer is waiting and the GST invoice never reached their inbox. Or emails went out fine last month and stopped this week. Automatic invoice emails in [GST Pro](https://apps.shopify.com/gst-invoice-pro) fail for a short list of reasons, and the first two checks catch most of them. Here they are in order, plus how to send one invoice by hand meanwhile.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s Flow help page](https://help.shopify.com/en/manual/shopify-flow) on December 11, 2026.**

If you haven’t set up invoice emails yet, start with [how to send GST invoices to customers](/blog/gst-pro-send-invoices-customers). This post is for when it’s set up and something isn’t arriving.

## First: which route are you using?

GST Pro can email an invoice to the customer in four ways, and each fails differently. Customers can also download it with the **Download GST Invoice** button, and it can go out on WhatsApp through [Wavy](https://docs.gstproindia.com/docs/send-gst-invoices-on-whatsapp-with-wavy-e3bf4f83-b61d-4bbf-9171-26382aac1247), a separate app we don’t build. This post covers the four email routes.

| Route | Sent from | Plan in GST Pro |
| --- | --- | --- |
| **Send via GST Pro** | GST Pro’s default sender address | Startup and above |
| **Email automation using SMTP** | Your own address, through your mail provider | Startup and above |
| **Add link to Shopify** | Shopify’s order confirmation email, with an invoice link | Startup and above |
| **Shopify Flow** | A workflow you build, using GST Pro’s **Send document** action | Startup and above |

The first three are listed in GST Pro’s [email automation options](https://docs.gstproindia.com/docs/configuring-email-automation-in-gst-pro-16fb2720-15a5-487e-9e9a-35e89a4d396d). Flow is covered in the [Shopify Flow integration](https://docs.gstproindia.com/docs/shopify-flow-integration-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) page.

## 1. Your plan doesn’t include automatic emails

**Check:** open **Plans and Pricing** in GST Pro and see which plan is active.

Per GST Pro’s [plans page](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98), automatic invoice emails need the Startup plan or above. On the Free plan nothing is emailed automatically. If you cancelled a paid plan, the store moves to Free and paid features stop straight away, including emails.

**Fix:** upgrade, or on Free add the **Download GST Invoice** button for customers, or download the PDF from the order and send it yourself. Billing questions: [Shopify app billing, trials and refunds](/blog/shopify-app-billing-trials-refunds).

## 2. You’ve crossed this month’s order limit

This is the one that catches stores that were working fine. Each plan covers a number of orders per calendar month: up to 50 on Free, 300 on Startup, 2,500 on Business and unlimited on Advanced.

When you pass the limit, the plans page says invoice printing, PDF downloads, invoice links and automatic invoice emails pause **for the orders beyond the limit**. They resume when you upgrade or when the next month starts. GST Pro doesn’t charge extra for going over.

**Check:** if emails stopped partway through the month, compare this month’s order count with your limit.

**Fix:** upgrade from **Plans and Pricing**, or wait for the new month.

## 3. The store is in Invoice Only mode

**Check:** go to **Settings → Taxes** and look for **Tax Behaviour**. Not every store has this option.

GST Pro’s page on [Default Mode vs Invoice Only Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31) lists automation, including Flow, as a Default Mode feature, not available in Invoice Only mode.

**Fix:** switch to Default Mode. Read that page first: the two modes calculate invoices differently.

## 4. SMTP details are wrong

If you send from your own address, a wrong setting stops every email. The [SMTP guidelines](https://docs.gstproindia.com/docs/smtp-configuration-guidelines-for-email-automation-c04c9788-5f90-4a50-b541-f6abe8b5b472) list what GST Pro needs: the SMTP server address, the port (typically 587 for TLS or 465 for SSL), your email address as the username, and a password or app-specific password.

Common mistakes:

- **Gmail with your normal password.** GST Pro’s [Gmail SMTP steps](https://docs.gstproindia.com/docs/smtp-configuration-using-google-account-90fe2ae4-a813-4bc4-bf84-7fef5488ba8a) use a 16-character app password, which needs 2-Step Verification turned on in your Google account. Host `smtp.gmail.com`, port 465, and your full Gmail address as the username.
- **A revoked app password.** Create a new one and paste it in.
- **The wrong host for your provider.** Outlook uses `smtp.office365.com`, Yahoo `smtp.mail.yahoo.com`, iCloud `smtp.mail.me.com`, all on port 587, per the same page. For anything else, use your provider’s own SMTP details.
- **SMTP access off at the provider.** The docs note that some providers need SMTP access switched on before it works.

**Fix:** correct the details, then use **Test Email** on the automation page to send a sample with its attachment. The full Gmail walkthrough is in [Gmail SMTP for Shopify invoice emails](/blog/gmail-smtp-shopify-invoice-emails).

## 5. Automation isn’t switched on

Saving SMTP details doesn’t start sending. The [email automation steps](https://docs.gstproindia.com/docs/email-automation-with-smtp-send-via-gst-pro-f1fd0f96-2276-4146-8784-e0bbdeafa9c0) have you enable **Send from My Own Email** on the **Automation** page, then set the subject and body.

**Check:** open **Automation** and confirm the option is on. Then send a test.

## 6. The email arrived, from an address the customer didn’t expect

- With **Send via GST Pro**, emails come from GST Pro’s default sender address, not yours, so customers may not recognise it. Move to SMTP to send from your own address.
- With SMTP, the sender is the **From Email** and **From Name** you enter, per GST Pro’s [email FAQ](https://docs.gstproindia.com/docs/email-faq-dbd1e84b-4078-418e-bb06-ebf9373d2bd9). Whichever method you use, replies go to your Shopify store’s sender email.
- Automatic emails always go to the customer’s address on the order. If **you** want a copy, click **Customize** next to the document in **Automation** and add your address under CC or BCC, as GST Pro’s [automatic email guide](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0) describes.

## 7. The invoice link is missing from Shopify’s confirmation email

If you use **Add link to Shopify**, the invoice link lives inside Shopify’s **Order confirmation** template. The [snippet steps](https://docs.gstproindia.com/docs/send-invoice-via-shopify-confirmation-email-a5cee1f8-9509-402d-9a32-ea0f2c2d7179) are exact about where it goes.

**Check:**

1. In Shopify admin, go to **Settings → Notifications → Customer notifications** and open **Order confirmation**.
2. Click **Edit code** and find the snippet you copied from **GST Pro → Email → Send via Shopify → Invoice → Generate Snippet**.
3. It must sit just above `{% endcapture %}`, the line before `<!DOCTYPE html>`.

If the snippet isn’t there, for example after someone edited or reverted the template, paste it back, save, and use **Preview → Send test email**. The link only appears in confirmation emails sent after the snippet is in place.

## 8. The Flow workflow didn’t run

If you send through Shopify Flow, the GST Pro docs list these common issues:

- **Wrong recipient variable.** Use `{{order.email}}` in **Send To Email** to reach the customer.
- **No PDF.** Turn on **Include PDF attachment**.
- **Workflow not running.** Check the workflow is turned on.
- **Draft orders failing.** Set the draft order ID to `{{draftOrder.id}}`.

Shopify’s [guide to managing workflows](https://help.shopify.com/en/manual/shopify-flow/manage) says each run is logged and a past run can be retried. Flow is a free app on the Basic, Grow, Advanced and Plus plans, per Shopify.

## Does automation send invoices for old orders?

GST Pro’s docs don’t cover this. Flow triggers like **Order created** fire when the event happens, so don’t count on old orders being emailed when you switch automation on. Test with a new order and send older invoices by hand.

## How to resend the invoice for one order

- **Preview & send.** GST Pro’s [credit notes page](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443) describes **Preview & send** on an order, where you choose which document to email. Emailing needs Startup or above.
- **Download and share.** Download the invoice PDF from the order and send it by email or WhatsApp yourself. This works on every plan for orders within your limit.

Orders from earlier months can always be reprinted, and that doesn’t count against your limit.

If the order has no email address at all, see [how to add one](/blog/shopify-orders-without-email).

For the limit itself, including how to catch up on paused orders, see [GST Pro invoices stopped by the monthly order limit](/blog/gst-pro-monthly-order-limit).

## FAQ

### Why is the GST invoice not going to the customer automatically?

The usual causes are the Free plan, crossing this month’s order limit, or SMTP details that don’t work. Check them in that order, then send a test email.

### Emails were working, now they stopped. What changed?

Most often you’ve passed your plan’s monthly order limit, which pauses automatic emails for the orders beyond it. A changed Gmail app password is the next thing to check.

### Can invoices come from my own email ID?

Yes, with SMTP on the Startup plan or above. Send via GST Pro uses GST Pro’s default sender address instead.

### Will turning on automation send invoices for old orders?

GST Pro’s docs don’t say it does. Send older invoices by hand with Preview & send, or download and share the PDF.

### How do I get a copy of every invoice email myself?

Add your address in CC or BCC. In a Flow workflow, add it to the CC/BCC field of the Send document action.
