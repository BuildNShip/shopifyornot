---
title: "Email Invoices with Shopify Flow and Pixi"
description: "Part 8 of our Pixi series: use Shopify Flow and Pixi’s Send document action to email invoices by rule, such as B2B orders to a buyer’s accounts team."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Shopify Flow", "Email", "B2B", "Tutorial"]
keywords: ["Pixi Order Printer Shopify Flow", "Shopify Flow send invoice", "Pixi Send document action", "email B2B invoices Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-shopify-flow-send-document.webp"
    alt: "Poster-style cover: a Shopify Flow from order fulfilled to Pixi PDF to customer email"
---

Some invoices need to go somewhere specific: a wholesale buyer’s accounts inbox, a second address, or only for orders that match a rule. A single email automation for every order can’t make that call. Pixi Order Printer, the app we build, adds a Send document action to Shopify Flow, so your own workflows decide who gets which document and when.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 8 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha had got good at resending invoices by hand. Too good: almost every wholesale order ended with a boutique asking her to forward the invoice to their accounts team.

Her wholesale customers were already tagged **B2B** in Shopify. Retail customers were happy with the link in their order confirmation. What she needed was a rule: when a B2B order is paid, email the invoice to the customer and copy in the accounts address.

She already had Shopify Flow installed for stock alerts, so she added Pixi’s Send document action to a new workflow.

## Why it matters

Rules are where manual work quietly piles up. If you remember to copy the accounts team on most wholesale invoices but miss one, the buyer chases you, and payment can slip. A workflow does the same thing every time, and only for the orders that match.

Flow also lets you combine conditions Pixi’s own automations don’t cover, such as customer tags, order value, product category or location.

## When to use it

- **Different documents or recipients for different orders**, such as B2B buyers.
- **Sending on events like Order paid** with extra conditions.
- **Draft order quotes** sent when a draft order is created: see [draft order estimates](/blog/pixi-draft-order-estimates).
- **Same email for every order?** A plain [email automation](/blog/pixi-email-invoices-automatically) is simpler.
- **A one-off resend?** Use [quick send](/blog/pixi-quick-send-invoice-shopify-admin).

## Stop the same invoice going out twice

If you already have a Pixi [email automation](https://pixi.rldocs.com/docs/pixi-email-automation-6c3991a7-102b-42c4-8499-025ffa4e43bf) set to **Send automatically on trigger event** for every order, your B2B buyers will get two emails: one from it and one from Flow. To let Flow decide who gets what:

1. Open the automation in Pixi’s **Email** page.
2. Change **When to send email?** to **I’ll send manually**, and save. You can still use it for [quick send](/blog/pixi-quick-send-invoice-shopify-admin).
3. In Flow, send the B2B template to tagged orders. If other orders still need an email, give the condition’s other path a Send document action with your standard template.

Test with one tagged and one untagged order before you rely on it.

## Plan requirements

Sending from Pixi’s email address needs the **Plus** plan or above. Sending through your own SMTP server (the **Sent via SMTP** option) needs the **Pro** plan or above. Draft order templates need the **Plus** plan.

To send from your own address, [enable SMTP in Pixi](/blog/pixi-gmail-smtp-setup) first.

## Step 1: Get the template ID

The Send document action needs the ID of the Pixi template to attach.

1. In Pixi, open **Templates** and click the template you want.

   ![Pixi’s templates list with a template selected.](/blog/pixi/get-template-id-0.webp)

2. In the template’s page, open **More Action** in the top-right corner and choose **Copy template ID**.

   ![A Pixi template page with the More Action menu open and Copy template ID.](/blog/pixi/get-template-id-1.webp)

The template ID is copied to your clipboard. For draft order triggers, use the ID of a draft order template.

## Step 2: Set up the workflow

1. Install the Shopify Flow app if you haven’t already, and open it.
2. Click **Create workflow**.

   ![Shopify Flow’s Workflows page with the Create workflow button.](/blog/pixi/flow-integration-0.webp)

3. Select a trigger, such as **Order created**, **Order paid** or **Draft order created**. You can search for it.

   ![Shopify Flow’s trigger list with a search for the trigger.](/blog/pixi/flow-integration-2.webp)

4. Optionally, click **+** to add a condition, such as order value, customer tags, product category or location.
5. Click **+** to add an action.

   ![A Shopify Flow workflow with the + button to add an action after the trigger.](/blog/pixi/flow-integration-3.webp)

6. Search for **Pixi Order Printer** and open it.

   ![Shopify Flow’s action search showing Pixi Order Printer.](/blog/pixi/flow-integration-4.webp)

7. Choose the **Send document** action.

   ![Pixi Order Printer’s Send document action in Shopify Flow.](/blog/pixi/flow-integration-5.webp)

For Nisha’s rule, the trigger is **Order paid** and the condition checks that the customer tags include “B2B”.

## Step 3: Fill in the Send document action

Each field accepts typed text or Flow variables (use **Add variable** next to the field).

![The Send document form in Shopify Flow with the Template ID field and the Sent via SMTP option.](/blog/pixi/flow-integration-6.webp)

| Field | What to enter |
| --- | --- |
| **Send to email** | The recipient. To email the customer, use `{{order.email}}`. |
| **CC recipients / BCC recipients** | Optional extra recipients. |
| **Reply-To email** | Optional. Where replies should go. Leave blank to use the sender’s address. |
| **Email subject** | For example, `Your invoice for order {{order.name}}`. |
| **Email message** | The email body. |
| **Template ID** | The ID of the Pixi template to attach. For draft order triggers, use a draft order template. |
| **PDF attachment filename** | Optional. A custom name for the attached PDF. |
| **Sent via SMTP** | Tick to send from your own email address using the SMTP settings in Pixi. Untick to send from a Pixi email address. |
| **Draft order ID** | Only for draft order triggers. Enter `{{draftOrder.id}}`. |

When you’re done, click **Turn on workflow**.

![A Shopify Flow workflow with the Send document action filled in and the Turn on workflow button.](/blog/pixi/flow-integration-8.webp)

For Nisha, **Send to email** is `{{order.email}}`, **CC recipients** is the boutique’s accounts address, and **Sent via SMTP** is ticked so the email comes from her Gmail.

## Troubleshooting

- **Draft order trigger, wrong document?** Check the Template ID belongs to a draft order template and that **Draft order ID** is `{{draftOrder.id}}`.
- **Sent via SMTP ticked but nothing arrives?** SMTP has to be enabled in Pixi settings first.
- **Not sure what Flow can do?** Shopify’s own Flow guide and Flow reference cover triggers and conditions.

To copy in everyone at a B2B company, see [emailing invoices to every company contact](/blog/pixi-email-invoice-b2b-company-contacts).

## How Nisha uses it now

Every paid B2B order now emails the invoice to the buyer, with their accounts team copied in, without Nisha touching it. Retail stays on the order confirmation link. Next, she turned to the packing table, where weekend market orders were piling up faster than Arjun could print them.

You can also use this to [send invoices in your customer’s language](/blog/shopify-invoice-translation-by-country).

To pick a template by order type, see [wholesale and retail invoice templates](/blog/wholesale-retail-invoice-templates-shopify).

To send documents for older orders, see [running a Shopify Flow on past orders](/blog/shopify-flow-past-orders).

## FAQ

### How do I send invoices with Shopify Flow?

Create a workflow with a trigger such as Order paid, add the Pixi Order Printer Send document action, enter the template ID and recipient, then turn the workflow on.

### Where do I find a Pixi template ID?

Open the template in Pixi, then More Action → Copy template ID in the top-right corner.

### How do I email invoices only to B2B customers on Shopify?

In Flow, add a condition on customer tags (for example “B2B”) before the Pixi Send document action.

### Can Shopify Flow send draft order estimates with Pixi?

Yes. Use the Draft order created trigger, a draft order template’s ID, and `{{draftOrder.id}}` in the Draft order ID field. Draft order templates need the Plus plan.

### Can Flow send from my own email address?

Yes. Tick Sent via SMTP after enabling SMTP in Pixi settings. This needs the Pro plan or above.

**Next:** [Auto-print Shopify orders on a Star printer](/blog/pixi-star-printer-auto-print-orders).
