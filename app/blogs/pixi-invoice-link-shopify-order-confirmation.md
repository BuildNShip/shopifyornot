---
title: "Add an Invoice Link to Shopify Order Confirmation"
description: "Part 6 of our Pixi series: add an invoice PDF link to Shopify’s order confirmation email with Pixi’s Send via Shopify snippet, so customers get just one email."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Email", "Shopify Notifications", "Tutorial"]
keywords: ["Pixi Order Printer Send via Shopify", "Shopify order confirmation invoice link", "add invoice to Shopify order confirmation email", "Shopify invoice download link"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-invoice-link-shopify-order-confirmation.webp"
    alt: "Poster-style cover: an order confirmation email with a Download invoice button"
---

Your customer already gets an order confirmation email from Shopify. Sending a second email just to deliver the invoice can feel like clutter, and some customers never open it. Pixi Order Printer, the app we build, can put a download link for the invoice PDF straight into the email Shopify already sends.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 6 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In the last chapter, Nisha connected her own Gmail address so invoice emails from her candle shop came from her, not from an app. It worked, but a regular customer replied to one of them with a fair point: “I got two emails for one order. Which one do I keep?”

Nisha looked at her own inbox the way a customer would. The order confirmation from Shopify, then a few minutes later a separate invoice email. For a ₹600 candle order, that felt like a lot. Her retail customers mostly wanted the invoice “just in case”, not as a separate message.

She decided retail customers would get one email: Shopify’s order confirmation, with a link to download the invoice PDF. The separate invoice email could stay for wholesale buyers who actually file it.

## Why it matters

Every extra email is one more thing for a customer to sort, and one more chance of landing in spam. When the invoice link sits inside the order confirmation, the customer finds it in the email they already expect and are most likely to keep.

It also means less for you to maintain. You don’t write a second message, and you rely on Shopify’s notification for delivery.

## When to use it

- **Retail orders** where most customers want the invoice available, not pushed at them.
- **Stores that want fewer emails** per order.
- **You want the PDF attached, not linked?** Use a separate email instead: see [email invoices automatically](/blog/pixi-email-invoices-automatically) and [send from your own Gmail address](/blog/pixi-gmail-smtp-setup).
- **You need to resend one invoice on request?** Use [quick send](/blog/pixi-quick-send-invoice-shopify-admin).

## Plan requirements

Send via Shopify is available on the **Pro** plan and above. Draft order templates and templates set as the POS default need the **Plus** plan.

## Step 1: Create the link in Pixi

1. Click **Email** in the Pixi sidebar, then **Create new automation**.
2. Under **Select Sender**, choose **Send via Shopify**.

3. Pick the **Order Type** (**Final Order** or **Draft Order**) and the **Order template** to link to.
4. Set the **Link text**, for example “Download PDF version”, and, if you like, a **Font Color**.
5. In the **Link code snippet** card, click **Copy Snippet**.

Pick the template you want customers to download. For most stores that is the invoice you built in [part 2](/blog/pixi-create-invoice-template).

## Step 2: Paste it into the Shopify notification

1. In Shopify, go to **Settings → Notifications → Customer notifications → Order confirmation**.

   ![Shopify’s Customer notifications page with Order confirmation highlighted.](/blog/pixi/shopify-email-0.webp)

2. Click **Edit code**.
3. Paste the snippet where you want the link to appear. In Shopify’s default template, a good place is just before `{% endcapture %}`, around line 54.

   ![Shopify’s order confirmation code editor with the Pixi snippet pasted in.](/blog/pixi/shopify-email-1.webp)

4. Click **Save**.
5. Click **Preview** to check the link.

   ![A preview of Shopify’s order confirmation email with the invoice download link.](/blog/pixi/shopify-email-2.webp)

Every order confirmation email now includes a link with your link text that opens the order’s PDF.

## Tips

- **Copy the original code first.** Before you edit the notification template, paste its current code somewhere safe so you can put it back if something looks wrong.
- **If you’ve customised the email**, line numbers may not match. Look for `{% endcapture %}` rather than counting lines.
- **Write link text customers understand.** “Download your invoice (PDF)” tells them what they’ll get.
- **Preview before you rely on it.** The Preview button in Shopify shows where the link sits in the email.

## How Nisha uses it now

Retail customers get one email per order, and the invoice is a click away inside it. Nisha kept a separate email automation for wholesale buyers. A week later, a boutique asked her to resend an invoice from last month, which led to the next chapter.

Offering the download in customer accounts too? Here’s [what to check when the download invoice button doesn’t work](/blog/pixi-download-invoice-button-not-working).

## FAQ

### How do I add an invoice link to Shopify’s order confirmation email?

Create a Send via Shopify automation in Pixi, copy the link snippet, and paste it into Settings → Notifications → Order confirmation → Edit code in Shopify.

### Where should I paste the Pixi snippet in the order confirmation template?

Wherever you want the link to appear. In Shopify’s default template, just before `{% endcapture %}`, around line 54, works well.

### Which Pixi plan do I need for Send via Shopify?

The Pro plan and above. Draft order templates and templates set as the POS default need the Plus plan.

### Does Send via Shopify attach the PDF to the email?

No. It adds a link to the PDF in Shopify’s own email. To attach the PDF, use Send via Pixi or Send via SMTP Configuration.

### Can I change the link text and colour?

Yes. Set the Link text and an optional Font Color when you create the automation, before you copy the snippet.

**Next:** [Resend an invoice from Shopify admin](/blog/pixi-quick-send-invoice-shopify-admin).
