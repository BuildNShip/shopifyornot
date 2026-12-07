---
title: "Add an Invoice Download Button to Shopify Accounts"
description: "Let customers download GST invoices from their Shopify account order page. Setup for new and legacy customer accounts, and why it cuts support requests."
date: "2026-12-04"
updated: "2026-12-07"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Customer Accounts", "Invoices", "GST Pro", "Shopify"]
keywords: ["GST Pro invoice download", "Shopify customer account invoice download", "Shopify download invoice button"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-invoice-download-button-customer-accounts.webp"
    alt: "A laptop showing a download arrow beside a desk file holder with a printed invoice."
---

“Can you send me the invoice again?” is one of the most common support emails an Indian store gets, usually at month-end when a business buyer is closing their books. A download button on the customer’s order page answers it before they ask.

GST Pro, the app we build, adds a **Download GST Invoice** button to Shopify customer accounts. This guide covers both kinds of account.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 7, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## New or legacy customer accounts?

Shopify has two customer account systems:

| | New customer accounts | Legacy customer accounts |
| --- | --- | --- |
| Sign in | One-time code by email, no password | Email and password |
| Order pages | Built by Shopify | Built by your theme |

Check which you use under **Settings → Customer accounts** in Shopify admin. The steps for the button are almost the same.

## New customer accounts

1. Go to **Settings → Customer accounts** and make sure new customer accounts are on.

   ![Shopify’s customer accounts settings with Customer accounts (recommended) selected.](/blog/gst-pro/adding-download-invoice-button-in-new-customer-page-0.webp)

2. Go to **Settings → Checkout** and click **Customize** under configurations.
3. In the editor, open **App embeds**.
4. Search for **GST Pro** and add the **Download GST Invoice** button.

   ![Shopify’s checkout editor with GST Pro’s Download GST Invoice block being added to Orders and Order status.](/blog/gst-pro/adding-download-invoice-button-in-new-customer-page-2.webp)

5. Change the button label if you want, such as “Download tax invoice”.

   ![The Download GST Invoice block settings with a button label field, and the button on an order page.](/blog/gst-pro/adding-download-invoice-button-in-new-customer-page-3.webp)

6. Save.

## Legacy customer accounts

1. Make sure legacy customer accounts are on in Shopify’s settings.

   ![Shopify’s customer accounts settings with Legacy selected.](/blog/gst-pro/adding-download-invoice-button-in-legacy-customer-accounts-0.webp)

2. Go to **Settings → Checkout** and click **Customize** under configurations.
3. Open **App embeds**, search for **GST Pro**, and add the **Download GST Invoice** button.
4. Set the label and save.

## Test it

1. Place a test order with an email you can check.
2. Sign in to the store as that customer.
3. Open the order from the account page.
4. Click the button and check the invoice downloads with the right details.

## Why it is worth the five minutes

- **Fewer support emails.** Customers help themselves.
- **Always the current version.** If you correct an invoice, the download shows the corrected one, while an old email attachment does not.
- **Works for every order.** Including orders placed before you set up invoice emails.

## Combine it with emails

The button complements emailed invoices rather than replacing them. A common setup is:

- the invoice link in Shopify’s order confirmation, so customers have it at once;
- the download button for later.

See [sending GST invoices](/blog/gst-pro-send-invoices-customers) for the other options.

## FAQ

### Can customers download invoices from their Shopify account?

Yes. Add GST Pro’s Download GST Invoice button through App embeds in the checkout and accounts editor.

### Does it work with legacy customer accounts?

Yes. The setup is the same once legacy accounts are on.

### Can I change the button text?

Yes, when you add the button in App embeds.

### Will customers see corrected invoices?

Yes. The button downloads the current invoice.

**Back to:** [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers).
