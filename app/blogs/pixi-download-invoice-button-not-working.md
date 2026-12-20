---
title: "Download Invoice Button Not Working on Shopify?"
description: "Download invoice button on Shopify missing, or showing Shop not found or invoice unavailable? Check customer accounts, your Pixi plan and the template ID."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Customer Accounts", "Troubleshooting"]
keywords: ["download invoice button shopify", "shopify customer account invoice download", "pixi shop not found", "invoice unavailable shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/pixi-download-invoice-button-not-working.webp"
    alt: "Poster reading “Invoice button 404?” beside a checklist: accounts – new version; plan – plus; template id – filled in?; test – as a customer"
---

If the download invoice button on Shopify opens a “Shop not found” page or says the invoice is unavailable, the template ID is probably missing from the button’s settings. If the button doesn’t show at all, check that your store uses Shopify’s current customer accounts and that your Pixi plan includes it.

This post covers the customer-facing download button in [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer): what it needs, how to fix each error, and what to give customers while you sort it out.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Pixi app listing and the [Shopify Help Center](https://help.shopify.com/en/manual/customers/customer-accounts) on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha added a download button to her candle shop’s order pages so customers could fetch their own invoices. She saw the button in Shopify’s editor, saved, and moved on.

Two days later a customer wrote that the button opened a “Shop not found” page. Nisha’s first thought was that her domain had broken. The shop was fine, and so was the order. She had added the button but left one box in its settings empty.

## What the download invoice button on Shopify needs

Three things have to be in place. Check them in this order:

| Requirement | Where to check | What goes wrong without it |
| --- | --- | --- |
| Shopify’s current customer accounts | Shopify **Settings → Customer accounts** | No button in the customer’s account, because legacy accounts aren’t supported |
| Pixi’s **Plus** plan | Your plan in Pixi | The download feature isn’t included |
| A template ID in the button’s settings | The block’s settings in Shopify’s checkout and accounts editor | “Shop not found” (a 404) or “invoice unavailable” |

The [Pixi listing](https://apps.shopify.com/pixi-order-printer) shows “Thank You & Order Status PDF downloads” under the Plus plan.

## Fix 1: “Shop not found” or “invoice unavailable”

The message sounds like a store problem, but it usually means the button doesn’t know which document to open. Each Pixi template has its own ID, and the button needs one.

First, [copy the template ID](https://pixi.rldocs.com/docs/get-template-id-8e27a708-f1cb-418d-8d5b-16e10cd7d58a):

1. In Pixi, open **Templates**.
2. Click the invoice template customers should download.
3. Open **More Action** in the top-right corner and choose **Copy template ID**.

Then add it to the button:

1. In Shopify admin, go to **Settings → Checkout**.
2. In the **Configurations** section, click **Edit** next to the configuration your store uses.
3. Open the page that has the button, such as the order status page.
4. Click the Pixi block to open its settings.
5. Paste the template ID into its field. Check for a stray space at either end.
6. Click **Save**.

If the button is on more than one page, open the block on each page. Filling in one doesn’t mean the other is set.

Use the ID of a **Final Order** template. Draft Order templates hold estimates, not invoices for placed orders. And if you’ve since replaced the template the button was using, copy the new template’s ID.

## Fix 2: the button doesn’t show in customer accounts

Start with the account version. Shopify says [legacy customer accounts are deprecated](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade), and Pixi’s button doesn’t support them.

1. Go to **Settings → Customer accounts** in Shopify admin.
2. Look for a banner saying you’re using legacy customer accounts. If it’s there, you need to upgrade first.
3. Read Shopify’s upgrade guide before you switch. Changes made to the old account pages, such as edited theme templates, need to be recreated.

Shopify says you can go back within 30 days of upgrading. Don’t rush it on a busy sale day just for an invoice button.

Already on the current version? Then check that the block was really added:

1. Go to **Settings → Checkout** and click **Edit** next to your configuration.
2. Open the **Apps** sidebar.
3. Find Pixi’s download block. Shopify shows a tick (✓) next to a block that’s already on a page.
4. If it isn’t there, click **⊕** next to the block and choose the page in **Add to**.
5. Fill in the template ID, then click **Save**.

Shopify’s guide to [adding app blocks](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-apps) has the same steps for mobile. It also notes a limit of three apps in each area of a page, which matters if you already have several there.

If you keep more than one configuration, make sure you edited the published one, not a draft.

## Fix 3: it worked, then it stopped

Think about what changed just before:

- **You moved to a lower Pixi plan.** The button needs Plus.
- **You deleted or replaced the template.** Paste in the ID of the template you use now.
- **You edited the template’s code.** Printing templates with code changes also needs Plus. See [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit).
- **You published a different checkout and accounts configuration.** The button may only be in the old one.

## Can customers see each other’s invoices?

No. Customers can download invoices only for their own orders.

Shopify protects the order pages too. After a while, the order status page asks the customer to log in, or to confirm their order number with the email or phone they used at checkout. Until they do, or if a friend opens a shared link, [only limited order details are shown](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages).

So if a customer says the page has no button, ask them to sign in with the email they used for the order, then look again.

## Test it like a customer

Seeing the button in the editor doesn’t prove the download works. The editor shows a preview, not a real customer’s order.

1. Place a test order with an email address you can open.
2. Click the button on the page after checkout, if you added it there.
3. Sign in to the store as that customer and open the order.
4. Click the button again. Check that the PDF opens and shows the right order.
5. Repeat on your phone.

## If you can’t use the button yet

You may still be on legacy accounts, or on a lower Pixi plan. Customers can still get their invoices:

| Option | Pixi plan | Good for |
| --- | --- | --- |
| [A download link in Shopify’s order confirmation](/blog/pixi-invoice-link-shopify-order-confirmation) | Pro and above | One email per order, no account needed |
| [A separate email with the PDF attached](/blog/pixi-email-invoices-automatically) | Pro with your own SMTP, or Plus | Buyers who file every invoice |
| [Quick send from the order](/blog/pixi-quick-send-invoice-shopify-admin) | Pro with your own SMTP, or Plus | One customer asking for one invoice |

The email link is worth keeping even after the button works. Many customers look in their inbox before they think of signing in.

## How Nisha handles it now

Nisha copied her invoice template’s ID from Pixi and opened the button’s settings on the order page. The field was empty. She pasted the ID, saved, and did the same on the thank you page. Then she placed a small test order and downloaded the PDF on her phone.

She quick-sent the invoice to the customer who had written in. Now, when she switches to a new template, updating the button is on her list.

## FAQ

### Why does the download invoice button say “Shop not found”?

The template ID is usually missing from the button’s settings. Copy it in Pixi from **Templates → your template → More Action → Copy template ID**, and paste it into the block in Shopify’s checkout and accounts editor.

### Does the button work with legacy customer accounts?

No. You need Shopify’s current customer accounts. On legacy accounts, add a download link to the order confirmation email instead.

### Which Pixi plan has the invoice download button?

The **Plus** plan. The link in Shopify’s own order emails works on **Pro** and above.

### Can a customer download someone else’s invoice?

No. Customers can download invoices for their own orders only.

### Can I change which invoice design customers download?

Yes. Copy the ID of the other template and paste it into the button’s settings in place of the old one. Then test with a real order.

**Related:** [Add an Invoice Link to Shopify Order Confirmation](/blog/pixi-invoice-link-shopify-order-confirmation) · [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically) · [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit) · [Receipt vs Invoice on Shopify: Which to Send](/blog/receipt-vs-invoice-shopify)
