---
title: "GST Invoice Still Using the Old Template?"
description: "GST invoice template not updating after you changed it? Check which template is Selected, whether you saved, the Code Editor switch, and the PDFs already sent."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Troubleshooting", "Email Automation"]
keywords: ["gst invoice template not updating", "change gst invoice template", "invoice showing old template", "gst invoice link private"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-still-old-template.webp"
    alt: "Poster reading “Still the old template?” beside a checklist: active – selected; edits – per template; downloads – use active; sent PDFs – don't change"
---

If your GST invoice template is not updating, you’ve most likely edited a template that isn’t the active one, or the change wasn’t saved. In [GST Pro](https://apps.shopify.com/gst-invoice-pro), only the template marked **Selected** is used for printing, downloads and emails, and PDFs you’ve already sent never change. Here’s how to find which of these you’ve hit.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru store selling kurtas, T-shirts and bed linen. She rebranded in November: new logo, new colors and a cleaner invoice design. She spent an evening on the new template, and the preview looked right.

The next morning’s invoices went out in the old design. She opened the invoice email a customer had received the week before, and that was the old one too. She can’t tell whether the edit failed or she’s looking at the wrong file.

## Why is the GST invoice template not updating?

| What you see | Cause | Fix |
| --- | --- | --- |
| Every invoice uses the old design | The new template isn’t **Selected** | Click **Select** on it |
| The design is right, but your edits are missing | The edits weren’t saved, or they’re on another template | Redo them on the active one and click **Save** |
| AI or code edits are missing | The **Code Editor** switch is off | Turn it back on |
| Invoices are new, but credit notes are old | Each document type has its own template | Edit the **Refund** tab too |
| The PDF in an old email is unchanged | Sent PDFs don’t update | Send the invoice again |
| Only the ZIP export looks old | The export has its own template choice | Pick the template in the export window |
| The address, GSTIN or HSN is old | These aren’t stored in the template | Change them in **Settings** or **Products & HSN** |

## How to make the new template the active one

GST Pro’s [template guide](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e) says every document of a type, “whether printed, downloaded or emailed”, uses the active template.

1. In GST Pro, go to **Templates**.
2. Open the tab for the document: **Invoice**, **Packing Slip**, **Draft Order** or **Refund**.
3. Look at the template at the top. It’s the active one, marked **Selected**.
4. If that isn’t your new design, find yours below it and click **Select**.
5. Click **Customize** on it and confirm your edits are there.
6. Print or download one order to check.

**Preview & Personalize** is the usual trap. It opens a template with your own data, so you can see it and edit it, but it’s **Select** that makes it active.

### Edits stay with the template you made them on

Changes are kept per template. If you customized one design and then switched to another, the second starts with its own settings. Your notes, hidden columns and colors don’t follow you. They aren’t lost, though: switch back and they’re still there.

So pick the design first, then customize it.

### Check the Code Editor switch

This one affects edits made with GST Pro AI or in code. The [no-code customization guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) says the **Code Editor** switch takes effect the moment you flip it, without clicking **Save**. While it’s off, documents print from the original design, so your AI and code edits disappear from them. Turn it on and they return.

Don’t click **Reset** to try to fix this. It returns the template to the original design, discards your changes and can’t be undone.

### If you recently moved to GST Pro 2.0

The earlier version (V1) and the current one have different templates. After you turn on **Enable GST Pro 2.0**, open **Templates**, check which one is selected, and compare a printed invoice with one from before the switch. If your old layout changes aren’t there, make them again on the new template. [GST Pro V1 vs V2](/blog/gst-pro-v1-vs-v2) explains how to tell which version you’re on.

## Do automatic emails use the new template?

Yes, from the next email onward. There’s no separate template to choose under **Automation**. The invoice is created with whichever template is active at the time.

What you can edit under **Automation** is the email itself: its subject, message and whether the PDF is attached. Changing that text doesn’t touch the invoice design, and changing the design doesn’t touch the email. See [how to send GST invoices to customers](/blog/gst-pro-send-invoices-customers) for both.

### What happens to invoices already sent

| How the customer got it | After you change the template |
| --- | --- |
| PDF attached to an email | Stays exactly as it was sent |
| PDF you downloaded | Stays as it was |
| Download link in an email | Opens a fresh PDF with the current template |
| Reprint of an older order | Uses the current template |

The link behavior is documented on GST Pro’s [invoice link page](https://docs.gstproindia.com/docs/add-an-invoice-link-to-shopify-emails-a5cee1f8-9509-402d-9a32-ea0f2c2d7179): the PDF is generated at the moment someone opens it. It reflects later edits to the order, too.

You don’t need to resend old invoices because of a new logo. Resend one only if the details on it were wrong.

## Are GST invoice links private?

No. GST Pro’s docs say an invoice link needs no sign-in, and that anyone who has an order’s link can open that document. You can’t add a password to the link or make it expire.

That’s fine for a link in the customer’s own order email. It’s less comfortable if people forward those emails, because an invoice shows a name, address and phone number. If you’d prefer not to use links:

1. In GST Pro, go to **Automation** and open your sending method: **Send via GST Pro** or **Send from my own Email**.
2. Click **Customize** next to **Invoice**.
3. Turn on **Attach PDF to email**.
4. Delete `{{link}}` from the message if it’s there, and click **Save**.
5. If you pasted an invoice link into Shopify’s order confirmation, remove that snippet under **Settings → Notifications** in Shopify.

Shopify’s own emails can’t carry attachments, so the PDF has to go out in GST Pro’s email. These emails need the Startup plan or above. An attachment can be forwarded as well, but it isn’t a web address that keeps working. Avoid posting invoice links in group chats or public replies either way.

Customers can also download invoices from [a button in their account](/blog/shopify-invoice-download-button-customer-accounts), which they reach by signing in.

## How Ananya handles it now

Her new design was under **Preview & Personalize**, customized and saved, but the old template was still marked **Selected**. She clicked **Select**, printed one order and saw the new logo. Then she opened the **Refund** and **Packing Slip** tabs, because both still had the old colors.

She left last week’s emailed invoices alone. The details on them were correct, and only the look had changed. She also switched her invoice email from a link to an attachment.

For the next change she follows a short routine: select, customize, save, then download one invoice and one credit note. She no longer trusts the preview alone, since a preview shows a template whether or not it’s the active one.

If only the logo is missing, see [logo not showing on your GST invoice](/blog/gst-invoice-logo-not-showing).

## FAQ

### Why does my invoice look right in the preview but not when printed?

The preview can show a template that isn’t active, or edits you haven’t saved. Click **Save**, check that the template is marked **Selected**, and print again.

### Will changing the template change my old invoices?

PDFs you’ve already sent or downloaded don’t change. If you print or download an old order again, it uses the current template.

### Can I use different templates for different orders?

Not when printing from **Orders**: each document type prints with its active template. A [bulk ZIP export](/blog/bulk-download-gst-invoices-zip) lets you pick a template for each document type in that export.

### Why are my credit notes still in the old design?

Credit notes use the template on the **Refund** tab. Select and customize that one separately.

### Can I make a GST invoice link expire?

No. Send the invoice as an attachment if you don’t want a link in circulation.

**Related:** [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [GST Pro V1 vs V2: What Changed and Where It Moved](/blog/gst-pro-v1-vs-v2) · [How to Edit Your GST Invoice Template with GST Pro AI](/blog/gst-pro-ai-invoice-template) · [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page)
