---
title: "Add Bank Details and Terms to Your GST Invoice"
description: "Put bank details on a GST invoice in GST Pro without code, add short payment and return terms, show them only on unpaid orders, and keep it to one page."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "B2B", "Payment Terms"]
keywords: ["bank details on gst invoice", "terms and conditions on gst invoice", "payment terms gst invoice", "subject to jurisdiction invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/bank-details-terms-gst-invoice.webp"
    alt: "Poster reading “Bank details and terms” beside a checklist: account – show it; IFSC – show it; due date – show it; terms – keep short"
---

To print bank details on GST invoices in GST Pro, open your invoice template, go to **Notes → Notes**, type them into **Custom Note** and save. Payment terms, a returns line and a jurisdiction line can go in the same box. None of these is required by GST law, so add only what helps the buyer pay you.

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) and [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sells bed linen to four guest houses on 15-day credit. After every invoice, someone emails to ask where to send the money. She pastes her account number into the reply each time, and once missed a digit.

She wants it on the invoice, plus a line on returns. But most of her orders are prepaid kurtas, and those customers shouldn’t get a page that seems to ask for payment.

## Does a GST invoice need bank details or terms?

No. Rule 46 lists what a tax invoice must contain, and none of these is on the list:

| Line | Required by Rule 46? | Worth adding? |
| --- | --- | --- |
| Bank account and IFSC | No | Yes, for buyers who pay later |
| Payment terms or due date | No | Yes, for credit sales |
| Returns policy | No | One line, or a link |
| “Subject to Bengaluru jurisdiction” | No | Ask a lawyer whether it helps you |
| “E. & O. E.” | No | Optional |

What the rule does ask for, such as GSTINs, HSN codes, taxable value and tax, must stay. Our [GST invoice format guide](/blog/gst-invoice-format) has the full list.

Terms printed on an invoice arrive **after** the buyer has ordered. If a term matters, agree it earlier, in your quote, your website policy or an email. Don’t rely on small print they see only with the parcel.

## Put bank details on your GST invoice without code

1. In GST Pro, go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the active template.
3. Open **Notes → Notes**.
4. Give the note a title, such as “Bank details and terms”.
5. Type the text into **Custom Note**.
6. Check the preview with a B2B order and a retail order.
7. Click **Save**.

These names come from the default **Bold** template. If yours looks different, type “note” into **Search settings**.

It’s free text, so check every digit against a cancelled cheque or your bank app. Here’s a layout you can copy:

> **Account name:** as registered with your bank
> **Account number:** your account number
> **IFSC:** your branch code
> **Payment reference:** the invoice number
> **Terms:** Due 15 days from the invoice date. Return unused goods within 7 days of delivery.

Use the account name your bank holds. If it differs from the business name on the invoice, tell buyers in advance, or their accounts team may hold the payment.

### Show a due date and PO number too

Under **Overview → Invoice Details** you can also show **due date**, **PO number** and **payment gateway**. A due date only means something if the order has payment terms in Shopify. Set those on the draft order, as in [net 30 invoices on Shopify](/blog/shopify-net-30-invoice), then check that it prints on one of those orders.

## Show bank details only when money is due

The custom note prints on **every** invoice that uses the template. GST Pro uses [one active template per document type](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e), so you can’t simply assign a second one to B2B orders. A condition inside the template does the job instead.

First, remove the bank details from the custom note, or they’ll print twice. Then turn on **Code Editor** at the top of the editor and leave it on. While it’s off, your invoices print from the original design.

### Ask GST Pro AI

On a paid plan, open the **AI** tab and describe it:

> Under the totals, add a bordered box titled “Bank details” with these lines: [your lines]. Show it only when the order has an outstanding balance. Print nothing when the balance is zero.

Check the preview, then click **Save**. AI changes aren’t saved on their own. More prompts are in our [GST Pro AI guide](/blog/gst-pro-ai-invoice-template).

### Or paste a small block

In the **Code Editor** tab, stay on **Liquid** and paste this after the totals table:

```liquid
{% if tax.totals.totalOutstanding > 0 %}
  <div style="border: 1px solid #000; padding: 8px; margin-top: 12px;">
    <strong>Bank details</strong><br>
    Account name: YOUR ACCOUNT NAME<br>
    Account number: YOUR ACCOUNT NUMBER<br>
    IFSC: YOUR IFSC<br>
    Reference: {{ invoiceNumber }}<br>
    Amount due: {{ tax.totals.totalOutstanding | money }}
  </div>
{% endif %}
```

`tax.totals.totalOutstanding` is what Shopify shows as [still owed](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb), and `invoiceNumber` prints the invoice number. We haven’t run this on your template, so **test it on one unpaid and one paid order first**.

**Do you take COD?** A COD order has a balance too, so the box would appear on it. If you don’t want that, tag your credit orders and ask GST Pro AI to show the box only for that tag.

## Put them on estimates as well

If buyers pay before you ship, they need the account number on the quote. Estimates have [their own template](https://docs.gstproindia.com/docs/estimates-for-draft-orders-45f4cf6b-96cc-4dde-8397-7fbe4e21141a) under **Templates → Draft Order**. Add the note there separately, with a line such as “We dispatch once payment is received”.

An estimate isn’t a tax invoice. See [proformas and draft orders](/blog/gst-invoice-draft-orders-proforma).

## Is a UPI QR code better?

Often, for smaller amounts. The buyer scans it, and the amount and invoice number are already filled in, so there’s no account number to mistype. Large companies tend to pay by bank transfer, so keep the account details for them. You can print both. Our [UPI QR guide](/blog/upi-qr-code-gst-invoice-shopify) has the steps, including a version that asks only for the balance.

## Keep it to one page

Long terms are a common reason an invoice runs onto a second sheet.

- Keep it to four or five short lines.
- Put the full policy on your website and print its address.
- Test with your longest regular order.

If it still spills over, see [fitting a GST invoice on one page](/blog/gst-invoice-two-pages-one-page).

## Warn buyers about “our bank details have changed”

Printing your account number creates a new risk. A scammer can copy your invoice, swap the account number and email it to your buyer. Three habits help:

1. **Say it on the invoice:** “We don’t change bank details by email. If you get such a message, call us first.”
2. **Tell buyers to call a number they already have**, not the one in the suspicious email.
3. **Limit who can edit your templates**, and look at the printed account number once a month.

If money has already gone to the wrong account, contact the bank and report it on [1930 or cybercrime.gov.in](https://cybercrime.gov.in/) straight away. For fake emails aimed at you, see [spotting phishing](/blog/shopify-phishing-emails-fake-apps).

## How Ananya handles it now

She took the bank details out of the note and used the conditional box. Guest house invoices now show the account, the amount due and the invoice number as the reference. Prepaid kurta invoices show nothing extra. She has turned off COD, so she didn’t need the tag.

Her returns policy went from eleven lines to one, with the website address.

When a guest house pays, she marks the order as paid. A copy printed after that has no bank box on it.

## FAQ

### Are bank details mandatory on a GST invoice?

No. Rule 46 doesn’t list them. They only help buyers who pay after getting the invoice.

### Will bank details appear on invoices I’ve already sent?

No. PDFs you’ve sent don’t change. If you print or send an older order again, it uses the new template.

### Can I show bank details only on B2B invoices?

Yes, with a condition in the template. Showing them only when a balance is due is the simplest one, and GST Pro AI can write it for you.

### Should I write “Subject to Bengaluru jurisdiction”?

GST law doesn’t ask for it. Whether it protects you depends on what the buyer agreed to, so ask a lawyer.

**Related:** [How to Add a UPI QR Code to Shopify GST Invoices](/blog/upi-qr-code-gst-invoice-shopify) · [Show Paid, Partly Paid or COD on a GST Invoice](/blog/payment-status-on-gst-invoice) · [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page) · [How to Edit Your GST Invoice Template with GST Pro AI](/blog/gst-pro-ai-invoice-template)
