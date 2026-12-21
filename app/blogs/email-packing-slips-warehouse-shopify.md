---
title: "Email Packing Slips to Your Warehouse Automatically"
description: "Email a packing slip automatically on Shopify: a Flow workflow that sends your warehouse the slip and invoice, while the customer gets only the invoice."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Shopify Flow", "Packing Slips", "Fulfillment"]
keywords: ["email packing slip automatically shopify", "send packing slip to warehouse shopify", "shopify flow packing slip", "shopify warehouse order email"]
readingTime: "7 min read"
cover:
    url: "/blog/email-packing-slips-warehouse-shopify.webp"
    alt: "Poster reading “Packing slip to warehouse” beside a checklist: trigger – order created; warehouse – packing slip; customer – invoice only; tool – Shopify flow"
---

To email a packing slip automatically on Shopify, build a Shopify Flow workflow that starts on **Order created** and sends the document to your warehouse’s address. Shopify Flow’s own email action can’t do it alone, because it sends only a subject and a message. You need an app that adds a document action, such as [GST Pro](https://apps.shopify.com/gst-invoice-pro).

This guide sets up automatic packing slip emails so the warehouse gets the packing slip and the invoice, and the customer gets only the invoice.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/docs/send-documents-with-shopify-flow-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) and the Shopify Help Center on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. moved her bed linen to a small warehouse outside Bengaluru. The two people who pack there don’t have Shopify logins. Every evening she downloads the day’s packing slips and invoices, attaches them to an email, and sends it.

One Friday she forgot. Eleven orders went out on Monday. She wants each order’s papers to reach the warehouse on their own, without customers getting a stray packing slip.

## Do you need the slip, or just an alert?

If the warehouse only needs to know that an order came in, Shopify does that for free.

**Shopify’s staff notification.** In Shopify admin, go to **Settings → Notifications → Staff notifications** and click **Add recipient**. You can choose a staff member or enter [any email address](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications). That address then gets the **New order** email, and you can edit the email’s code to add a link or the order note.

**Shopify Flow’s internal email.** Flow has a **Send internal email** action, which adds conditions. For example, you could email the warehouse only when an order contains bed linen. [Shopify lists its fields](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email) as the address, subject and message, so there’s no PDF. Our post on [order alerts for staff and suppliers](/blog/shopify-order-alert-emails-staff-suppliers) goes further.

| | New order notification | Flow internal email | Flow + GST Pro |
| --- | --- | --- | --- |
| Reaches someone without a login | Yes | Yes | Yes |
| Only for certain orders | Limited | Yes | Yes |
| Packing slip as a PDF | No | No | Yes |
| GST invoice as a PDF | No | No | Yes |
| Cost | Included | Flow is free | GST Pro Startup plan or above |

If your packers can log in to Shopify, they can also print slips themselves from the **Orders** page. Then you don’t need emails at all.

## Don’t use the packing slip switch for this

GST Pro’s **Automation** page has a **Packaging slips** switch, and it looks like the answer. It isn’t. Automatic emails go [to the email address on the order](https://docs.gstproindia.com/docs/send-invoices-automatically-by-email-f1fd0f96-2276-4146-8784-e0bbdeafa9c0), so the customer would get the slip. It’s also sent when the order is fulfilled, which is after your warehouse has packed it.

So split the work:

- **Customer:** automatic invoice email from **Automation**, with **Packaging slips** switched off.
- **Warehouse:** a Flow workflow with a fixed address.

## Email a packing slip automatically with Shopify Flow

You need Shopify Flow, which is free, and GST Pro’s Startup plan or above.

1. In Shopify Flow, click **Create workflow**.
2. Choose the **Order created** trigger. Use **Order paid** instead if the warehouse shouldn’t start until the money is in. Cash on delivery orders aren’t paid at that point, so stay with **Order created** if you sell COD.
3. Add a condition if you need one (see below).
4. Click **+**, search for **GST Pro** and choose **Send document**.
5. Fill in the fields for the packing slip.
6. Add a second **Send document** action after it for the invoice.
7. Test it with your own address, then click **Turn on workflow**.

Each action takes one document type, so two documents mean two actions and two emails.

| Field | First action | Second action |
| --- | --- | --- |
| **Document type** | `packing-slip` | `invoice` |
| **Send to email** | Your warehouse’s address | Your warehouse’s address |
| **Email subject** | `Pack: {{order.name}}` | `Invoice for the box: {{order.name}}` |
| **Email body** | Your packing note | “Print one copy and put it in the box.” |
| **Include PDF attachment** | Ticked | Ticked |
| **PDF attachment filename** | `Packing-Slip-{{order.name}}` | `Invoice-{{order.name}}` |

Three details matter here:

- **Type the document type exactly.** The accepted values are `invoice`, `estimate`, `credit-note` and `packing-slip`.
- **Don’t use `{{order.email}}`.** That variable is the customer’s address. Type the warehouse’s address instead.
- **Several people?** Separate the addresses with commas, or use **CC**.

## Send only the orders that warehouse packs

If one place packs everything, skip the condition. Otherwise, add one between the trigger and the actions.

GST Pro’s guide lists common ones: order total, customer tag, shipping country, and product type or vendor. For Ananya, “any product type is Bed Linen” does the job.

Selling from two warehouses? You can make one branch for each, with its own address. Run a few past orders through the test first. A mixed order, with a kurta from one place and a duvet from the other, will match both branches. The slip lists the order’s items, and GST Pro’s guide doesn’t describe a separate slip for each shipment. Shopify’s own packing slips do [print one per shipment](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents), so use those for split orders.

## Test before you turn it on

1. In the workflow, click **Test your workflow** on the trigger.
2. Click **+ Add event → Create event** and pick a recent order.
3. Check that the condition passes for a bed linen order and fails for a kurta.

Shopify says [a test doesn’t send anything](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow). So put your own address in both actions, turn the workflow on, place one test order, and open both PDFs. Then switch to the warehouse’s address.

While you’re there, look at the slip itself. [GST Pro’s packing slip](https://docs.gstproindia.com/docs/print-and-download-gst-invoices-8ca44619-71b4-40ff-ac88-cf6726f2364f) lists items without tax details. You can change its layout under **Templates**, for example to use larger text for a [4x6 label printer](/blog/gst-invoice-4x6-thermal-label).

## What to know before you rely on it

- **It’s one email per order, per document.** At 20 orders a day, that’s 40 emails. If the warehouse prefers one stack, [bulk print](/blog/bulk-print-gst-invoices-shopify) once a day and send a single file instead.
- **The PDF is a snapshot.** If you edit or cancel an order later, the emailed copy doesn’t change. Agree how you’ll tell the warehouse. A second workflow on **Order canceled** with Flow’s internal email works well.
- **Order limits apply.** GST Pro’s plans cover a set number of orders a month. Automatic emails pause for orders beyond the limit, so pick a plan that covers your busiest month.
- **Personal details travel with it.** An invoice carries the customer’s name and address. Use a shared warehouse inbox you control, and remove people who leave.

## How Ananya handles it now

Ananya built one workflow: **Order created**, product type is Bed Linen, then two **Send document** actions to the warehouse’s shared inbox. She left **Invoice** on and **Packaging slips** off under **Automation**, so customers still get their invoice and nothing else.

Her test order showed one gap. Orders she edited after a customer’s call reached the warehouse with the old quantity. Now she adds a rule: if she changes an order, she sends the new slip herself and writes “REPLACES” in the message. The evening email is gone.

To set up the slip itself, see [packing slips in GST Pro](/blog/gst-pro-packing-slips), or [a pick list for many orders](/blog/shopify-pick-list).

To cut wrong picks, see [product images on packing slips](/blog/product-images-shopify-packing-slip).

## FAQ

### Can Shopify email a packing slip automatically?

Not as a PDF with its own notifications or Flow’s internal email. Those send text. An app with a document action for Shopify Flow can attach the slip.

### Can I send the packing slip to the warehouse and not the customer?

Yes. Use a Flow workflow with the warehouse’s address typed in **Send to email**. Keep **Packaging slips** switched off in GST Pro’s **Automation**, because those emails go to the customer.

### Can one email include both the invoice and the packing slip?

Each **Send document** action takes one document type, so plan for two emails. Similar subject lines keep them together in the inbox.

### Which GST Pro plan do I need?

Startup or above. The Shopify Flow action isn’t on the Free plan.

### Does this work for cash on delivery orders?

Yes, if you use the **Order created** trigger. **Order paid** runs only once the payment is recorded.

**Related:** [Automate GST Invoices with Shopify Flow and GST Pro](/blog/shopify-flow-gst-invoice-automation) · [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [How to Send GST Invoices to Shopify Customers](/blog/gst-pro-send-invoices-customers)
