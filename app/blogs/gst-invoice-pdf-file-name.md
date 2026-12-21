---
title: "Name GST Invoice PDFs by Invoice Number, Not Order Number"
description: "Change the invoice PDF file name in GST Pro so every download, ZIP and email attachment carries the GST invoice number, plus a naming scheme for your CA’s folder."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Numbers", "Record Keeping", "Shopify India"]
keywords: ["invoice pdf file name", "gst invoice file name format", "rename invoice pdf shopify", "invoice folder for ca"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-pdf-file-name.webp"
    alt: "Poster reading “Name your invoice PDFs” beside a checklist: invoice – INV-1450-invoice; credit note – INV-1450-credit-note; setting – file name format; then – save"
---

To put the invoice number in your invoice PDF file name, go to **Settings → Invoice number & formatting → PDF file name** in GST Pro and use `{{invoice_number}}-{{doc_type}}`. That’s also the starting format. So if your files still show the order number, either the format was changed or your invoice number *is* the order number.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) names the files it creates. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [PDF file name guide](https://docs.gstproindia.com/docs/set-pdf-file-names-f5448d6b-4eb4-44f5-b094-0ae314f58a54) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s CA was checking Saanjh Cotton Co.’s November figures and asked for invoice SCC/26-27/0412. The folder she had shared held 380 files, named 2811-Invoice.pdf, 2812-Invoice.pdf and so on. Those are Shopify order numbers. To find one invoice, he had to open files until the number inside matched. He asked for a folder where the name of the file is the number on the invoice.

## Why does the file show the order number?

| What you see | Why | Fix |
| --- | --- | --- |
| `1450-Invoice.pdf` | The format uses `{{order_number}}` | Change the file name format, below |
| The Shopify number, even with `{{invoice_number}}` | Your invoice numbers follow your order numbers | Set up [custom invoice numbers](/blog/gst-pro-invoice-numbers) first |
| Right in downloads, wrong in emails | The email has its own attachment name | See the email section below |
| Older files are still wrong | They were made before the change | Download them again |

The second row is easy to miss. GST Pro starts with **Same as order numbers**, so the two are identical until you choose **Custom invoice numbers**. If you’ve already invoiced this year, ask your CA before you switch. Changing the series changes the number on every order in that financial year.

## Change the invoice PDF file name

1. In GST Pro, go to **Settings → Invoice number & formatting**.
2. Scroll to **PDF file name**.
3. In **File name format**, type your text and click the chips under **Add a detail** to insert order details.
4. Check the preview under the chips. If a credit note or duplicate copy would be named differently, it shows those too.
5. Click **Save**.

The format covers every PDF GST Pro makes: single downloads, [bulk ZIP files](/blog/bulk-download-gst-invoices-zip) and email attachments.

### The details you can add

| Placeholder | Gives you |
| --- | --- |
| `{{invoice_number}}` | INV-1450 |
| `{{order_number}}` | 1450 |
| `{{customer_name}}` | Asha-Rao |
| `{{fy}}` or `{{fy_short}}` | 2026-27 or 26-27 |
| `{{doc_type}}` | Invoice, Credit-Note, Packing-Slip, Estimate, E-Way-Bill |
| `{{copy}}` | Duplicate or Triplicate (empty for the original) |
| `{{date}}` | The order date, such as 12-11-2026 |
| `{{shop_name}}` | Your store’s name |

Use double braces. A single brace such as `{order_number}` isn’t accepted, and neither is a placeholder that isn’t on the list.

## Rules that keep names clean

- **Slashes become dashes.** Invoice SCC/26-27/0412 becomes SCC-26-27-0412 in the file name. Spaces and other symbols change the same way. The number printed on the invoice stays as it was.
- **Keep a number in the name.** Without the invoice or order number, two orders can get the same name. GST Pro shows a reminder under the preview.
- **Keep `{{doc_type}}`.** Otherwise an invoice and its credit note get the same name. There’s a reminder for this too.
- **Names stop at 120 characters.** Put the invoice number first, so a long customer name is what gets cut.
- **The format can’t be empty.** To go back to the start, enter `{{invoice_number}}-{{doc_type}}`.

## A naming scheme for your CA’s folder

Pick the format by how the files will be searched.

| Who uses the files | Format | Example |
| --- | --- | --- |
| Your CA, by invoice | `{{invoice_number}}-{{doc_type}}` | SCC-26-27-0412-Invoice.pdf |
| Your packing team, by order | `{{order_number}}-{{doc_type}}` | 2811-Invoice.pdf |
| Both | `{{invoice_number}}-{{order_number}}-{{doc_type}}` | SCC-26-27-0412-2811-Invoice.pdf |
| B2B accounts, by buyer | `{{invoice_number}}-{{customer_name}}-{{doc_type}}` | SCC-26-27-0412-Asha-Rao-Invoice.pdf |

For most stores, the third one saves the most messages. Your CA finds the invoice, and you can still look up the Shopify order.

Three habits help:

1. **Pad your numbers.** Set **Minimum invoice digits** to 4 so 0099 comes before 0100 when files are sorted by name.
2. **Don’t start with the date.** `{{date}}` puts the day first, so 01-12 would sort above 30-11. It’s also the order date, which may not be the date your CA is looking for.
3. **Use folders for periods.** Make one folder for each financial year, then one for each month, and leave the period out of long file names.

A tidy tree looks like this:

```
2026-27
  2026-11 November
    Invoices
    Credit notes
    Reports
```

The ZIP export gives you a separate file for each document type, which fits this layout. Credit notes cover refunds made in the period, so an October sale refunded in November belongs in November’s folder.

## Email attachments can have their own name

The setting above is the default. An email can replace it.

**Automatic invoice emails.** Go to **Automation**, open the card for your sending method and click **Customize** next to the document. With **Attach PDF to email** on, **Attachment file name** gives you two choices:

- **Use the PDF file name from Settings**, which keeps everything consistent.
- **Use a different name for this email**, which lets you build a name for that email only.

Each document has its own email, so check the credit note too.

**Shopify Flow.** The **Send document** action has an optional **PDF attachment filename** field. Whatever you enter there replaces the name from Settings for that email. The docs’ example uses `{{order.name}}`, which is the order number. If your Flow attachments show order numbers, look here first.

A customer may prefer a friendlier name, such as your store’s name plus the invoice number. A business buyer’s accounts team usually wants the invoice number.

## Do old files change?

No. A new format applies to files made after you save it. Files already on your computer or in a customer’s inbox keep their old names.

To rename a past month, change the format and run the [ZIP export](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926) again. A fresh PDF uses your current template and the order as it stands today, so it may not match the file the customer received. Keep the old folder until your CA has checked the new one.

## How long to keep them

[Section 36 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html) asks registered businesses to keep their accounts and records for 72 months from the due date of the annual return for that year. It’s longer if there’s an appeal or investigation. That’s a good reason to have names that make sense without the app or the person who set it up. Ask your CA which records to keep in your case, and store a second copy somewhere else.

## How Ananya handles it now

Her format had been changed to the order number when the packing team asked for it. She switched it to `{{invoice_number}}-{{order_number}}-{{doc_type}}`, checked the preview and ran November again. Invoice SCC/26-27/0412 is now SCC-26-27-0412-2811-Invoice.pdf. Her CA finds it by typing 0412.

She also found an old Flow that still named attachments by order, and cleared that field. On the 1st of each month she exports the last month and files it in two folders. The naming hasn’t come up again.

## FAQ

### How do I change the invoice PDF name in GST Pro?

Go to **Settings → Invoice number & formatting**, scroll to **PDF file name**, edit **File name format** and click **Save**.

### Can the file name include a slash like my invoice number?

No. Slashes and spaces become dashes in the file name. The invoice itself still prints the number with its slashes.

### Can I add the customer’s name or GSTIN to the file name?

The customer’s name, yes, with `{{customer_name}}`. GSTIN isn’t on the list of details you can add.

### Why do my credit notes replace my invoices in the folder?

They have the same name. Add `{{doc_type}}` to the format, so one ends in Invoice and the other in Credit-Note.

### Does the file name matter for GST?

Rule 46 covers what’s on the invoice, not what the file is called. A clear name just makes records easier to find when someone asks.

**Related:** [Bulk Download GST Invoices as a ZIP From Shopify](/blog/bulk-download-gst-invoices-zip) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [How to Send GST Invoices to Shopify Customers](/blog/gst-pro-send-invoices-customers) · [Invoice Still Shows the Shopify Order Number? Fix It](/blog/custom-invoice-number-not-showing)
