---
title: "Send Every Shopify Invoice to Your Accountant Automatically"
description: "Automatically send Shopify invoices to your accountant as PDFs: set up a BCC, a second email or a Flow workflow, include refunds, and check nothing is missing."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Accounting", "Shopify Flow", "Email"]
keywords: ["automatically send shopify invoices to accountant", "email shopify invoices to accountant", "shopify invoice bcc", "shopify invoices to quickbooks"]
readingTime: "8 min read"
cover:
    url: "/blog/send-shopify-invoices-to-accountant.webp"
    alt: "Poster reading “Invoices to accountant” beside a checklist: order – paid; PDF – made; email – sent; month end – count"
---

To automatically send Shopify invoices to accountants or bookkeepers, use an invoice app that emails the PDF, and put their address in BCC or set up a second email just for them. Shopify can tell a fixed address about each new order, but that’s a notification, not an invoice file.

Before you build it, ask your accountant one question: do you want the documents, or the numbers? If it’s the numbers, a data sync is a better answer than hundreds of PDFs.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post uses.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the GST Pro documentation, the Shopify Help Center and QuickBooks’ help pages on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

On the last day of each month, Nisha’s accountant asks for the invoices. Nisha opens orders one by one, saves the PDFs, zips them and sends them. In October she missed four. In November she sent a folder with two copies of the same wholesale invoice, one of them from before the order was edited.

She wants each invoice to reach the accountant when it’s made, with refunds included, and a quick way to prove that none are missing.

## PDFs or a data sync?

| Your accountant wants to… | Send |
| --- | --- |
| Check tax details on the actual document | PDFs by email |
| Keep a copy of every invoice for the records | PDFs by email |
| Post sales, fees and payouts to the books | A sync from Shopify to the accounting software |
| Check monthly totals | An order export |

You can do both. QuickBooks, for example, has [its own Shopify connector](https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-integrations/use-shopify-connector-app-quickbooks/L39NK2Bhe_US_en_US) that brings in sales, refunds, fees and payouts. The PDFs then serve as backup, and nobody retypes them.

### Careful with “email your receipts here” inboxes

Many accounting tools give you an address for forwarding paperwork. Check what it’s for first. QuickBooks’ [email forwarding](https://quickbooks.intuit.com/learn-support/en-us/help-article/accounts-payable/email-receipts-bills-quickbooks-online/L7r2LAQ7C_US_en_US) is for expense receipts and bills, meaning money you spend. You then match each one or turn it into an expense, so your own sales invoices don’t belong there.

It also accepts mail only from an address a QuickBooks user signs in with, so emails from an app’s address wouldn’t qualify.

The safe choice is a normal mailbox, such as an “invoices” address on your domain that you and your accountant can both open.

## Automatically send Shopify invoices to your accountant: three ways

| Method | Best for | Pixi plan |
| --- | --- | --- |
| **BCC on the customer’s email** | You already email every invoice | Same as that email |
| **A second automation to a fixed address** | Every order, with its own trigger and subject | **Pro** with your own email, **Plus** with Pixi’s |
| **Shopify Flow** | Only some orders, or extra conditions | **Pro** with your own email, **Plus** with Pixi’s |

Pick one. Two at once means two copies of everything.

### Option 1: BCC the accountant

1. In Pixi, open **Email** and open the automation that sends your invoices.
2. Put the mailbox address in **BCC**. Customers can’t see it there. In **CC**, they can.
3. Save.

This is the quickest way, and it’s the same email the customer gets. It covers only the orders that automation covers.

If you use **Send via Shopify**, there’s no separate email to copy. That option adds a download link to Shopify’s own notification.

### Option 2: a second automation

1. In Pixi, open **Email** and click **Create new automation**.
2. Choose **Send via SMTP Configuration** or **Send via Pixi**.
3. Choose **Final Order** and your invoice template.
4. Under **Select Receiver**, choose **Specific Email** and enter the mailbox.
5. Under **When to send email?**, choose **Send automatically on trigger event** and pick the event.
6. Put the order or invoice number in **Subject** and **Attachment name**, using the variables on the right.
7. Save.

Your accountant’s copy no longer depends on what you send customers. The [email automation guide](/blog/pixi-email-invoices-automatically) shows each screen.

### Option 3: Shopify Flow

Use this when a rule decides, for example only wholesale orders.

1. In Shopify Flow, click **Create workflow** and choose a trigger.
2. Add a condition if you need one.
3. Add **Pixi Order Printer → Send document**.
4. In **Send to email**, type the mailbox address. Don’t use `{{order.email}}`, which is the customer.
5. Fill in the subject, the message and the **Template ID**.
6. Set **PDF attachment filename** to `Invoice-{{order.name}}`.
7. Click **Turn on workflow**.

Our [Flow and Pixi walkthrough](/blog/pixi-shopify-flow-send-document) shows where to find the template ID.

## Order created or Order paid?

The wrong trigger is how invoices go missing without anyone noticing.

- **Order created** runs when a customer places an order, or [when a draft order becomes one](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-created). Unpaid and cash on delivery orders are included.
- **Order paid** runs when the order is fully paid. It [doesn’t run for partly paid orders](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-paid), or for payments that are authorized but not captured. A wholesale order on 30-day terms arrives a month later.

Ask your accountant which date they book a sale on, then use the trigger that matches when you issue the invoice.

## Don’t forget refunds and edits

**Refunds.** An invoice alone overstates your sales if the customer sent half of it back.

1. Create a refund document in Pixi. **Final Order** templates include refund designs.
2. In Flow, start a workflow with [**Refund created**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/refund-created), which runs for full and partial refunds.
3. Add **Send document** with the refund template’s ID and the same mailbox.
4. Test it on one small refund. Pixi’s docs don’t show this trigger, so check that the document is right before you rely on it.

**Edits.** The emailed PDF doesn’t change when you edit an order. Send the new version from the order with [**More actions → Send mail**](https://pixi.rldocs.com/docs/email-quick-send-9ea4e759-8205-4802-abd9-627cc92ae2d6), and tell your accountant which one counts.

## Test it, then check it every month

**Before you rely on it:**

1. Use your own address first.
2. Place one test order. Expect one email with one PDF that opens.
3. Check the number, the total and the tax against the order.
4. Switch to the real mailbox.

**Once a month, about five minutes:**

1. In Shopify, [export the month’s orders](/blog/export-shopify-orders-excel) by date.
2. Count the different order numbers, not the rows. An order with three products takes three rows.
3. Count that month’s invoice emails in the mailbox.
4. If they differ, look for the missing numbers and send those by hand.

Say Shopify shows 212 orders and the mailbox has 209 invoices. The three gaps might be unpaid orders, if you chose **Order paid**. Write down why, so nobody asks again.

## If you sell in India

GST invoices usually come from a GST app. In [GST Pro](https://apps.shopify.com/gst-invoice-pro), which we also build, there are two ways:

- **BCC on the automatic email.** In **Automation**, click **Customize** next to **Invoice** and add your CA’s address. Orders [without a customer email are skipped](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0), so your CA won’t get those.
- **A Flow workflow.** Use [**Send document**](https://docs.gstproindia.com/docs/send-documents-with-shopify-flow-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) with document type `invoice` and your CA’s address in **Send to email**. Make another with `credit-note` for refunds.

Both need the Startup plan or above. Our [GST Pro Flow guide](/blog/shopify-flow-gst-invoice-automation) has the steps. For filing, most CAs also want the GSTR-1 report, not only the PDFs.

## How Nisha handles it now

Nisha’s accountant wanted the documents, so she skipped the sync. She made a shared “invoices” mailbox and a second Pixi automation that sends to it when an order is created. Refunds go there through Flow.

On the first of the month she counts orders against emails. Last month she was one short: a wholesale order she had edited and forgotten to resend. It took two minutes to fix, and the month-end zip file is gone.

## FAQ

### Can Shopify send invoices to my accountant by itself?

Not as a PDF for each order. Shopify’s **Staff notifications** can email [any address about new orders](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications), but that’s an alert. You need an app to attach your invoice.

### Should I use CC or BCC?

BCC. With CC, every customer sees your accountant’s address and can reply to it.

### Can I send past invoices the same way?

Not in bulk. An automation works on new events. For old orders, print them to PDF by month. See [backing up Shopify invoices](/blog/back-up-shopify-invoices).

### Can I send them straight to QuickBooks or Xero?

Check what the forwarding address is for. QuickBooks’ is for expenses and bills. For sales, use a Shopify connection instead of forwarded PDFs.

### Is it safe to email invoices?

They contain names, addresses and order details. Use one shared mailbox with two-step sign-in, and remove people who stop working with you.

**Related:** [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document) · [Back Up Shopify Invoices: What to Save and How Long](/blog/back-up-shopify-invoices) · [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically) · [Export Shopify Orders to Excel Without Broken Rows](/blog/export-shopify-orders-excel)
