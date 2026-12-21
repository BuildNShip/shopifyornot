---
title: "How to Add a UPI QR Code to Shopify GST Invoices"
description: "Put a dynamic UPI QR code on Shopify GST invoices so B2B buyers can scan and pay the exact amount. How UPI payment links work and how to set one up in GST Pro."
date: "2026-12-02"
updated: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["UPI", "QR Code", "B2B", "GST Pro", "Invoices"]
keywords: ["GST Pro invoice UPI QR", "Shopify UPI QR code invoice", "dynamic UPI QR invoice"]
readingTime: "6 min read"
cover:
    url: "/blog/upi-qr-code-gst-invoice-shopify.webp"
    alt: "Poster-style cover: a UPI QR code on an invoice with Scan to pay"
---

B2B buyers often pay after receiving the invoice, by bank transfer. A UPI QR code printed on the invoice cuts that to one step: they scan it, the amount fills in, and they pay. No typing account numbers, no wrong amounts.

We build GST Pro, the GST invoice app for Shopify India, which can print a dynamic UPI QR code on each invoice. This guide explains how the code works and how to set it up.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against [GST Pro’s UPI QR guide](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb) on December 21, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A wholesale supplier sells to retailers on 15-day credit. Payments arrive by bank transfer with vague references, and matching them to invoices takes hours each week.

What we do in a case like this: add a dynamic UPI QR code that carries the amount and the invoice number in the note, inside a condition that prints it only when money is still due. We test it by scanning it and paying a small amount, and check that orders already paid at checkout show no code.

## Static and dynamic UPI QR codes

| Type | What it contains | Best for |
| --- | --- | --- |
| **Static** | Your UPI ID only. The payer types the amount. | A shop counter |
| **Dynamic** | Your UPI ID plus the amount and reference for this invoice | Invoices |

On an invoice you want dynamic. The amount and invoice number are already in the code, so payments arrive matched to the right invoice.

## How a UPI payment link works

A UPI QR code is a payment link in the form `upi://pay?` followed by parameters. The common ones are:

| Parameter | Meaning |
| --- | --- |
| `pa` | Payee UPI ID, such as `business@bank` |
| `pn` | Payee name |
| `am` | Amount |
| `cu` | Currency, `INR` |
| `tn` | Note shown to the payer, such as the invoice number |

For an order of ₹1,298 with invoice number INV/26-27/0042, the finished link looks like this:

```text
upi://pay?pa=yourname@bank&pn=Your%20Business%20Name&cu=INR&am=1298&tn=INV%2F26-27%2F0042
```

GST Pro fills in the amount and the invoice number for each order. You supply the UPI ID and the name.

## Set it up in GST Pro

The **QR Code** setting under **Customize → Overview** can’t hold a payment link on the current version. It links to the order page, invoice number, order name or tracking link. A UPI code goes into the template itself.

Go to **Templates → Invoice → Customize** and turn on **Code Editor** at the top. Leave it on, because while it’s off your invoices print without the QR code. Then pick one of two ways.

### Option 1: Ask GST Pro AI

1. Open the **AI** tab.
2. Send a request like this, with your own details:

   > Add a UPI payment QR code under the totals. UPI ID: yourname@bank. Payee name: Your Business Name. Use the order’s current total as the amount and the invoice number as the note. Add the heading “Scan to pay with UPI”.

3. Check the preview, scan the code, then click **Save**.

### Option 2: Paste the code

1. Open the **Code Editor** tab and stay on **Liquid**.
2. Paste this where you want the code, such as just after the totals table:

```liquid
{% assign upi_note = invoiceNumber | url_encode %}
{% assign upi_link = 'upi://pay?pa=yourname@bank&pn=Your%20Business%20Name&cu=INR&am=' | append: tax.totals.totalPrice | append: '&tn=' | append: upi_note %}
<div style="text-align: center; margin-top: 12px;">
  <p class="heading-size">Scan to pay with UPI</p>
  <img src="{{ upi_link | qr }}" width="120" height="120" alt="UPI payment QR code">
</div>
```

3. Replace `yourname@bank` with your UPI ID and `Your%20Business%20Name` with your payee name. Write each space as `%20`.
4. Check the preview, then click **Save**.

### Ask for the balance only

If a buyer may have paid part of the order, use `tax.totals.totalOutstanding` in place of `tax.totals.totalPrice`. To hide the code once nothing is owed, put `{% if tax.totals.totalOutstanding > 0 %}` on the line above the block and `{% endif %}` on the line below it.

### Merchant UPI codes from your bank

Banks that issue B2B merchant codes may expect more: the GST split, the invoice date, an expiry time and your GSTIN. [GST Pro’s guide](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb) has a full example. It sets the code to expire four days after the order date, through the number `345600` (seconds). If your buyers pay on credit, raise it to match, for example `1296000` for 15 days. Confirm the format with your bank first.

### On the earlier version of GST Pro

If your menu shows **Products** instead of **Products & HSN**, you’re on the earlier version. There, turn on **Show QR code** under **Templates → Customize → Overview** and paste the UPI link into **QR content**. The steps and variables are in the [V1 guide](https://docs.gstproindia.com/docs/upi-qr-codes-in-gst-invoices-v1-3a68e93e-b3dc-4cd0-9c2b-5db4ac7bd3ed).

## Test before you send it

1. Open an invoice and scan the code with your own UPI app.
2. Check the payee name, the amount, and the note.
3. Pay a small test order and confirm it arrives in the right account.

A wrong UPI ID sends money to someone else, so this step is not optional.

## Things to keep in mind

- **Use it for B2B or pay-later orders.** Orders already paid at checkout do not need a payment QR, and it can confuse customers into paying twice. GST Pro uses [one active template per document type](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e), so show the code with a condition, such as only when a balance is due.
- **Amounts in the code should match the invoice total.** GST Pro builds the invoice fresh each time you print, download, or send it, so an edited order shows the new amount next time. A PDF you already downloaded or sent keeps the old amount, so send the invoice again.
- **Large businesses have a separate QR rule.** Businesses with aggregate turnover above ₹500 crore must show a dynamic QR code on B2C invoices. That rule does not apply to most Shopify stores, but if it applies to you, talk to your CA about the format.

For the ₹500 crore rule in full, see [dynamic QR codes on B2C invoices](/blog/dynamic-qr-code-b2c-invoice-gst).

For buyers who pay by bank transfer, see [bank details and terms on a GST invoice](/blog/bank-details-terms-gst-invoice).

## FAQ

### Can I add a UPI QR code to a Shopify invoice?

Yes. In GST Pro, ask GST Pro AI to add one to the template, or paste the code into the **Code Editor**.

### Will the QR code fill in the amount?

Yes, if you use a dynamic code. GST Pro fills in the order’s current total, or the balance due, for each invoice.

### Is a UPI QR code on invoices mandatory?

Only for businesses above ₹500 crore turnover, on B2C invoices. For others it is optional.

### What should the UPI link contain?

At least your UPI ID (`pa`), name (`pn`), amount (`am`), and currency (`cu=INR`), plus a note with the invoice number.

**Back to:** [Customize your GST invoice template](/blog/gst-pro-customize-invoice-template).
