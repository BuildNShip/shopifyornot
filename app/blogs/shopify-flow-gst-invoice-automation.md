---
title: "Automate GST Invoices with Shopify Flow and GST Pro"
description: "Use Shopify Flow to send GST invoices, estimates, credit notes, and packing slips automatically. Setup steps and five workflows we would build first."
date: "2026-12-03"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Shopify Flow", "Automation", "GST Pro", "Invoices"]
keywords: ["GST Pro invoice Shopify Flow", "Shopify Flow invoice", "automate GST invoice Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-flow-gst-invoice-automation.webp"
    alt: "Poster-style cover: a Shopify Flow from order paid to GST invoice to customer email"
---

Shopify Flow is Shopify’s free automation app: when something happens in your store, it checks conditions and runs actions. GST Pro, the app we build, adds a **Send document** action to Flow, so invoices and other documents go to the right people without anyone opening the order.

This needs GST Pro’s Startup plan or higher.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A brand with a wholesale arm creates draft orders for retailers, then sends quotes and invoices by hand from a shared inbox. Its accounts team learns about B2B orders only when someone forwards them.

What we do in a case like this: build two workflows. Draft order created sends the retailer an estimate PDF. Order paid, for customers tagged “B2B”, sends the invoice to the buyer with the accounts team in BCC. Both are tested with our own email first, and we check that GST Pro’s automatic email is not sending a duplicate.

## How a workflow is built

Every Flow workflow has three parts, described in [Shopify’s Flow guide](https://help.shopify.com/en/manual/shopify-flow):

| Part | Example |
| --- | --- |
| **Trigger** | Order paid |
| **Condition** (optional) | Customer has the tag “B2B” |
| **Action** | GST Pro: send the invoice to the customer and accounts team |

## Step-by-step setup

1. Install **Shopify Flow** from the App Store if you have not, and open it.
2. Click **Create workflow**.

   ![Shopify Flow’s Workflows page with the Create workflow button.](/blog/gst-pro/flow-integration-0.webp)

3. **Choose a trigger**, such as **Order created**, **Order paid**, or **Draft order created**. Use the search bar to find it.

   ![Shopify Flow’s trigger list filtered to Order created.](/blog/gst-pro/flow-integration-2.webp)

4. **Add conditions** if you want to filter, with the **+** button. Common filters: order value, customer tags, product type, shipping location.
5. **Add the action:** click **+**, search for **GST Pro**, and choose **Send document**.

   ![Shopify Flow’s action search showing GST Pro’s Send document action.](/blog/gst-pro/flow-integration-5.webp)

6. **Fill in the form:**
   - **Document type:** type one of `invoice`, `estimate`, `credit-note`, or `packing-slip`, exactly as written.
   - **Send to email:** use `{{order.email}}` to send to the customer on the order. To send to several people, separate the addresses with commas.
   - **Email subject** and **Email body.** Tick **Email body contains HTML** to format the body with HTML.
   - **CC** and **BCC** recipients.
   - **Include PDF attachment**, and a **custom file name** for the PDF.
   - For draft-order triggers, set **Draft order ID** to `{{draftOrder.id}}`.
7. Click **Turn on workflow**.

   ![A GST Pro Send document workflow in Shopify Flow, with the Turn on workflow button at the top right.](/blog/gst-pro/flow-integration-11.webp)

You can use Flow variables in the email fields, such as the customer’s name or order number, so each email is personal.

## Five workflows we would build first

### 1. B2B invoice to the buyer and your accounts team

- **Trigger:** Order paid
- **Condition:** customer tags include “B2B”
- **Action:** send the invoice to the customer, BCC your accounts inbox, with the PDF attached

Business buyers need the invoice for their books, and your team gets a copy without searching.

### 2. Estimate for wholesale quotes

- **Trigger:** Draft order created
- **Action:** send an estimate with the PDF, Draft order ID set to `{{draftOrder.id}}`

Wholesale buyers get a formal quote the moment your team creates the draft order.

### 3. Credit note on refund

- **Trigger:** Refund created
- **Action:** send the `credit-note` document to the customer

The customer gets a record of the refund. If that is all you need, you can skip Flow: GST Pro’s email automation has a refund document option that sends the credit note automatically when a refund is created (Startup plan and above). Credit notes matter for GST: they reduce your tax liability and must be declared on time, under [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html).

### 4. Packing slip to the warehouse

- **Trigger:** Order paid
- **Condition:** shipping location is a particular warehouse
- **Action:** send the packing slip to that warehouse’s email

Useful when a third-party warehouse fulfils some orders.

### 5. High-value orders to the owner

- **Trigger:** Order paid
- **Condition:** order total above an amount you choose, such as ₹50,000
- **Action:** send the invoice to the owner

Above ₹50,000, goods movements may also need an e-way bill under [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html), so an alert on large orders is a useful prompt. On the current version of GST Pro (V2), you can then generate the e-way bill from the order on GST Pro’s **Orders** page. See [e-way bills with GST Pro](/blog/gst-pro-e-way-bill-shopify).

## Before you turn it on

- **Test with your own email** first, in place of the customer’s.
- **Avoid doubles.** If GST Pro already emails every invoice automatically, a Flow invoice email will send a second one. Use Flow for documents and recipients the automatic email does not cover.
- **Name workflows clearly**, such as “B2B invoice → buyer + accounts”, so the team knows what each does.

For more workflows beyond invoices, see [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates).

To send your packing team their own copy, see [emailing packing slips to your warehouse automatically](/blog/email-packing-slips-warehouse-shopify).

For a copy to your CA, see [sending invoices to your accountant automatically](/blog/send-shopify-invoices-to-accountant).

## FAQ

### Can Shopify Flow send GST invoices?

Yes, with GST Pro’s Send document action, on GST Pro’s Startup plan and above.

### Which documents can GST Pro send through Flow?

Invoices, estimates, credit notes, and packing slips. In the Document type field, type `invoice`, `estimate`, `credit-note`, or `packing-slip`.

### How do I send an estimate for a draft order?

Use the Draft order created trigger and set the Draft order ID field to `{{draftOrder.id}}`.

### Can I attach the invoice as a PDF?

Yes. Tick Include PDF attachment, and optionally set a file name.

**Back to:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
