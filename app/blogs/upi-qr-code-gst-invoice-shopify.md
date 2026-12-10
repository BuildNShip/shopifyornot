---
title: "How to Add a UPI QR Code to Shopify GST Invoices"
description: "Put a dynamic UPI QR code on Shopify GST invoices so B2B buyers can scan and pay the exact amount. How UPI payment links work and how to set one up in GST Pro."
date: "2026-12-02"
updated: "2026-12-10"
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

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A wholesale supplier sells to retailers on 15-day credit. Payments arrive by bank transfer with vague references, and matching them to invoices takes hours each week.

What we do in a case like this: create a separate B2B template with a dynamic UPI QR code that carries the amount and the invoice number in the note. We test it by scanning it and paying a small amount, and keep it off the consumer template, where orders are already paid at checkout.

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

A simple dynamic link for a GST Pro template looks like this:

```text
upi://pay?pa=yourbusiness@yourbank&pn=Your%20Business&am={{order.current_total_price}}&cu=INR&tn=Invoice%20{{order.invoice_number}}
```

The parts in `{{ }}` are Liquid variables that GST Pro fills in for each order. Replace `pa` and `pn` with your own details. Spaces in the name are written as `%20`.

Merchant UPI codes from your bank can carry more fields, such as a merchant code and a GST breakdown. GST Pro’s documentation has a full example that includes the CGST, SGST, or IGST split and your GSTIN, using variables such as `{{order.o_total_tax}}` and `{{order.store_gst_number}}`. That format follows NPCI’s merchant QR specification; your bank can confirm which fields it supports.

The full example also sets an expiry date on the QR code: by default, 4 days after the order. The `QRexpire` part of the link adds `345600` seconds (4 days) to the order date. If your buyers pay on credit terms, raise that number to match, for example `1296000` for 15 days, or the code may expire before the invoice is due. GST Pro’s docs only show the 4-day value, so scan a test invoice after changing it.

## Set it up in GST Pro

1. Go to **Templates → Customize → Overview**.

   ![GST Pro’s Customize template menu with Overview highlighted, beside a preview of the invoice.](/blog/gst-pro/set-up-tracking-details-1.webp)

2. Turn on **Show QR code**.
3. Enter a **QR title**, such as “Scan to pay with UPI”.
4. Paste your link into **QR content**.
5. Save, and open an order’s invoice to see the code.

This is an advanced feature. If your bank gave you a merchant UPI ID and you want the full merchant format, contact GST Pro support and we will help build the link.

## Test before you send it

1. Open an invoice and scan the code with your own UPI app.
2. Check the payee name, the amount, and the note.
3. Pay a small test order and confirm it arrives in the right account.

A wrong UPI ID sends money to someone else, so this step is not optional.

## Things to keep in mind

- **Use it for B2B or pay-later orders.** Orders already paid at checkout do not need a payment QR, and it can confuse customers into paying twice. Consider a separate template for B2B.
- **Amounts in the code should match the invoice total.** GST Pro builds the invoice fresh each time you print, download, or send it, so an edited order shows the new amount next time. A PDF you already downloaded or sent keeps the old amount, so send the invoice again.
- **Large businesses have a separate QR rule.** Businesses with aggregate turnover above ₹500 crore must show a dynamic QR code on B2C invoices. That rule does not apply to most Shopify stores, but if it applies to you, talk to your CA about the format.

## FAQ

### Can I add a UPI QR code to a Shopify invoice?

Yes. In GST Pro, turn on Show QR code in the template and enter a UPI payment link.

### Will the QR code fill in the amount?

Yes, if you use a dynamic link with the amount variable, such as `am={{order.current_total_price}}`.

### Is a UPI QR code on invoices mandatory?

Only for businesses above ₹500 crore turnover, on B2C invoices. For others it is optional.

### What should the UPI link contain?

At least your UPI ID (`pa`), name (`pn`), amount (`am`), and currency (`cu=INR`), plus a note with the invoice number.

**Back to:** [Customize your GST invoice template](/blog/gst-pro-customize-invoice-template).
