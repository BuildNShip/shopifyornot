---
title: "Move From Shopify Order Printer to Another App"
description: "Need a Shopify Order Printer alternative? The legacy app stops on January 6, 2027. When Shopify’s free templates are enough, and how to move to Pixi safely."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Order Printer", "Invoice Template", "Migration"]
keywords: ["shopify order printer alternative", "shopify order printer discontinued", "legacy order printer app", "move order printer templates"]
readingTime: "7 min read"
cover:
    url: "/blog/switch-shopify-order-printer-to-pixi.webp"
    alt: "Poster reading “Order printer move” beside a checklist: list – your templates; rebuild – one by one; run both – one week; then – switch"
---

You may not need a Shopify Order Printer alternative at all: Shopify now prints invoices, packing slips and pick lists from its own admin, without an app. Move to an app when you want PDFs emailed automatically, a design you can edit without code, or printed quotes from draft orders.

There’s also a deadline. The **legacy Order Printer app stops working on January 6, 2027**, [says Shopify](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/order-printer), and it will be removed from every store that has it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the app we move to in this post. We’ll also say when you should stay with Shopify’s free option.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Before she used Pixi for everything, Nisha kept Shopify’s old Order Printer for two templates: a packing slip and an invoice a friend had coded years ago. Then she read that the app was going away.

Her worry was the invoice, with a table that someone else had coded. Would it copy across, or was she starting again in the middle of the holiday rush?

## First, check which Order Printer you have

Shopify made two apps with almost the same name. Neither can be installed today.

| | Legacy Order Printer | Shopify Order Printer |
| --- | --- | --- |
| Still works after January 6, 2027? | No | Yes, if it’s already installed |
| New installs | Closed | Closed |
| If you uninstall it | It’s being removed anyway | [You can’t reinstall it](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/shopify-order-printer) |
| Your templates | Copied to Shopify’s admin if you used the app in the last 90 days | Stay in the app |

So if you have the newer one, there’s no rush. Don’t uninstall it until its replacement works.

If you have the legacy app, look in **Settings → Shipping and delivery → Documents** for the copies. Shopify asks you to test each one before January 6, and to contact its support by January 15 if one is missing or prints wrong. Once a template is copied, later edits in the old app don’t carry over.

## The free Shopify Order Printer alternative: is it enough?

For many stores, yes. [Order document templates](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders) are part of the admin.

| What you need | Shopify’s templates | Pixi |
| --- | --- | --- |
| Print invoices and packing slips | Yes, up to 1,500 documents at once | Yes |
| Pick list for many orders | Yes, set up without code | Pick slip per order |
| Change the invoice design | HTML, CSS and Liquid | Settings panel; code on Plus |
| Fonts and images from other sites | Don’t print; upload them to Shopify | Google Fonts supported in template settings |
| Print a draft order | No, it must become an order first | Yes, on Plus |
| Email a PDF automatically | Not described in Shopify’s guide | Yes, Pro or above |
| Send by rule with Shopify Flow | Not described | Yes, Pro or above |
| Auto-print as orders arrive | Not described | Yes, on a Star mC-Print3 printer |

**Stay with Shopify if** you print slips for the box, your copied templates look right, and customers rarely ask for an invoice.

**Move to an app if** customers or wholesale buyers want PDFs by email, you send quotes, or nobody on your team can edit code.

## How to move your templates to Pixi

### 1. List what you have

Note what each template is for and who receives it, and drop any you no longer use. For the rest, save:

- a PDF of a real order printed with the old template
- the template’s code, pasted into a text file
- any logo or image it uses

Do this before January 6 if you’re on the legacy app.

### 2. Start from a design, not from the old code

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, which has invoice, refund, packing slip, return form and gift form designs.
3. Pick the closest design, then click **Proceed with Selected**.
4. Add your logo, colors, labels and tax details in the **Customize template** panel.

The same page has **Migrate from other apps** and **Import template** for a .zip file. Pixi’s [docs](https://pixi.rldocs.com/docs/create-a-template-29f63531-660e-4a15-a608-cebc4092326f) don’t list which apps it can migrate from, so open it and see whether yours is offered. Either way, compare the result with your saved PDF. Our guide to [creating an invoice template](/blog/pixi-create-invoice-template) covers the panel in detail.

### 3. Don’t paste the old Liquid in

Both use Liquid, but the names behind it are different. Shopify’s templates use [their own variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference). Pixi’s come from a GraphQL query, so they follow Shopify’s [API names](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order).

| Detail | Order Printer | API name used in a Pixi query |
| --- | --- | --- |
| Order number | `order.name` | `name` |
| Order date | `order.created_at` | `processedAt` |
| Billing address | `order.billing_address` | `billingAddress` |
| Order total | `order.total_price` | `totalPriceSet` |
| Still to pay | `order.total_outstanding` | `totalOutstandingSet` |
| PO number | `order.po_number` | `poNumber` |
| Price after line discount | `line_item.final_price` | `discountedUnitPriceSet` |

Amounts change shape too. In Pixi the order total is written as `{{ order.totalPriceSet.presentmentMoney.amount }}`, as [its currency guide shows](https://pixi.rldocs.com/docs/currency-95ace6f1-125b-4af4-8e28-79c1626c236f), where the old app used a `money` filter.

You only need this for custom lines the ready-made design doesn’t cover. Editing code or the query in Pixi needs the **Plus** plan to print.

### 4. Set up the emails

In Pixi, open **Email**, click **Create new automation**, and choose a sender, a template and a trigger. Send the first ones to your own address. See [emailing Shopify invoices automatically](/blog/pixi-email-invoices-automatically).

### 5. Add draft orders if you quote

Choose **Draft Order** when you create a template to get estimate designs. Printing them needs Plus. See [sending quotes from draft orders](/blog/pixi-draft-order-estimates).

## Run both for a week

Keep the old template available while you use the new one. Print these five orders both ways and compare them line by line:

1. a normal order with one item
2. an order with a discount code
3. an order with a refund or a removed item
4. an order with a long address and an order note
5. your biggest order

Pay attention to the refunded one. Even Shopify’s two apps [treat refunded items differently](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/order-printer/troubleshooting-migration), so don’t assume a third template will match.

## Checklist before you remove the old app

- [ ] Every template you still use has a replacement
- [ ] Your business name, address and tax number are correct on the new invoice
- [ ] Totals, tax and discounts match on all five test orders
- [ ] Your packer has printed from the new setup
- [ ] Invoice emails arrive, and only once
- [ ] Old code and sample PDFs are saved somewhere outside the app

Your invoices keep the same order numbers after the move, because they come from the order in Shopify.

If you’re in India and need GST invoices, use an app built for GST. See [switching GST invoice apps](/blog/switch-gst-invoice-app-shopify).

## How Nisha handles it now

Nisha found both of her old templates in Shopify’s **Documents** section. The packing slip printed correctly, so she left it there as a backup. The coded invoice came through with its logo missing, since the image lived on another website.

She didn’t repair it. She picked a Pixi design, typed in her details and matched it against five old PDFs. The discount order showed that her old invoice had never listed the discount by name, and the new one does. Now she saves a sample PDF whenever she changes a template.

Before you switch, [back up your existing invoices](/blog/back-up-shopify-invoices).

If old code prints as text, see [Liquid code showing on your invoice](/blog/liquid-code-showing-on-shopify-invoice).

## FAQ

### Is Shopify Order Printer discontinued?

The legacy Order Printer app stops working on January 6, 2027. The newer Shopify Order Printer app keeps working where it’s installed, but new installs are closed.

### What is the free alternative to Shopify Order Printer?

Shopify’s own order document templates. You’ll find them in **Settings → Shipping and delivery**, and they print invoices, packing slips and pick lists without an app.

### Will my Order Printer templates move to Pixi automatically?

Don’t count on it. Pixi has a **Migrate from other apps** option, but plan to rebuild from a ready-made design and compare it with an old PDF.

### Can I use my old Liquid code in another app?

Rarely without changes. Apps name order details differently, so an old variable may print nothing. Use your old code as a list of what to include.

**Related:** [Pixi Order Printer for Shopify: The Complete Guide](/blog/pixi-order-printer-shopify-guide) · [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template) · [How to Email Shopify Invoices Automatically with Pixi](/blog/pixi-email-invoices-automatically) · [Receipt vs Invoice on Shopify: Which to Send](/blog/receipt-vs-invoice-shopify)
