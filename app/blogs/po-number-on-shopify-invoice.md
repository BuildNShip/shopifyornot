---
title: "Add a PO Number to a Shopify B2B Invoice"
description: "Buyer won’t pay without a PO number on the bill? Where Shopify saves it for B2B and draft orders, and how to print the PO number on a Shopify invoice in Pixi."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "B2B", "PO Number", "Invoices", "Wholesale"]
keywords: ["po number on shopify invoice", "shopify purchase order number", "shopify b2b po number", "add po number to invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/po-number-on-shopify-invoice.webp"
    alt: "Poster reading “PO number on invoices” beside a checklist: buyer – adds PO; order – stores it; template – prints it; old orders – check notes"
---

To put a PO number on a Shopify invoice, save it in the order’s **PO number** field, then add that field to your invoice template. Shopify’s field for it is `poNumber` on the order, and in Pixi you add it to the template’s query and print it near the order number.

Many invoices miss it because the number was typed somewhere else, such as the order note, or because the template never asked for it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked the field name against Shopify’s API reference. Test on your own template before you send it to a buyer.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A corporate gifting company ordered 200 candles from Nisha and entered PO 7741 at checkout. She emailed the invoice the same day.

Two weeks later the payment still hadn’t come. Their accounts team had parked the invoice, because their system matches each bill to a purchase order and this one had no PO number on it. The number was sitting on the order in Shopify the whole time.

## What’s a PO number, and why do buyers need it?

PO stands for purchase order. It’s the buyer’s own reference for the purchase, not yours. Their accounts team uses it to match your invoice to something they approved.

So don’t confuse the three numbers on the page:

| Number | Whose is it? | Example |
| --- | --- | --- |
| Order number | Yours, from Shopify | #1052 |
| Invoice number | Yours. In Pixi, it’s the Shopify order number | #1052 |
| PO number | The buyer’s | 7741 |

## Where the PO number is saved in Shopify

**B2B checkout.** When a buyer orders for their company on your store, they [have the option to enter a purchase order number](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts). It’s optional, so some buyers will skip it.

**Draft orders.** If the buyer emails you a PO, create a draft for their company. In the **PO number** section, click the icon, [enter the number and click **Done**](https://help.shopify.com/en/manual/b2b/checkout-and-orders/draft-orders).

**Orders already placed.** Shopify’s list of B2B features says you can [add PO numbers to an order or a draft order from your admin](https://help.shopify.com/en/manual/b2b/getting-started/features). Open the order and look for the PO number on the order details page.

All of these fill the same field, which Shopify’s API calls [`poNumber`](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order).

**Everywhere else.** On a store without B2B companies, the number often ends up in one of these:

- the order note, if you ask buyers to type it in the cart
- a cart attribute, if your theme has a “PO number” box
- an order metafield, if you set one up
- an order tag that your team adds

These are different places. A template that prints `poNumber` won’t find a number typed in a note.

## Do you need an app for this?

Not always. Shopify’s own [printed invoice templates](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) can use the PO number as well. Its [variable reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) lists `po_number` as an order attribute, written as `order.po_number`. If you only print invoices from the admin, add it there.

Use Pixi if you want your own design, or a PDF emailed to the buyer.

## Print the PO number on a Shopify invoice in Pixi

Look through the **Customize template** panel first, in case your design has a PO number setting. Our docs don’t list one, so you may need one of the two options below. Both are code changes, and printing a template with code changes needs the **Plus** plan.

### Option 1: ask Pixi AI

1. In Pixi, open **Templates**, click your invoice, then **Customize**.
2. Click **Modify with AI**.
3. Ask: *“Add the order’s PO number under the order number, labelled ‘PO number’. Hide the line when there’s no PO number.”*
4. Preview an order that has a PO number and one that doesn’t, then save.

### Option 2: edit the query and Liquid

1. Open the template, click **Customize**, then **Code editor → Query**.
2. Find the order’s own fields, such as `name`. Add `poNumber` next to them, outside `lineItems`:

```graphql
name
poNumber
```

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, find where the order number prints. Add this below it:

```liquid
{% if order.poNumber != blank %}
  <div>PO number: {{ order.poNumber | escape }}</div>
{% endif %}
```

5. Preview, then save.

Look at how your template prints the order number. If it uses another name instead of `order`, use the same name here. The `if` line hides the label on retail orders.

### For quotes and draft orders

Draft orders have their own [`poNumber` field](https://shopify.dev/docs/api/admin-graphql/latest/objects/DraftOrder), and Pixi’s estimates use separate **Draft Order** templates. Make the same change there if buyers want the number on the quote. Printing draft orders also needs Plus.

## Without code: use an order metafield

If you’re not on Plus, you can print the number from an order metafield instead. Most Pixi templates have an **Order Metafields** setting, and it isn’t a code change.

1. In Shopify, go to **Settings → Metafields and metaobjects → Orders** and add a single-line text field called “PO number”.
2. Open the order and fill it in.
3. In Pixi, open the template, click **Customize**, find **Order Metafields** and click **Add Metafield**.
4. Pick the PO number field and check the preview.

The downside is that you type the number yourself, even if the buyer already entered it at checkout. For a few wholesale orders a month, that’s fine.

## Older orders and invoices already sent

Adding the field to the template changes what you print from now on. For an old order:

1. Add the PO number to the order in Shopify.
2. Print or email the invoice again. See [resending an invoice](/blog/pixi-quick-send-invoice-shopify-admin).
3. Tell the buyer it’s the same invoice with their reference added, so they don’t pay twice.

If it’s a tax invoice, check with your accountant whether you can reissue it or should send the PO number in an email instead.

**Using GST Pro for GST invoices in India?** The PO number has its own toggle there. See [order notes, tags and custom fields on GST invoices](/blog/gst-pro-order-notes-tags-invoice).

## How Nisha handles it now

Nisha added the PO number to her template, printed the order again and sent it with “PO 7741” in the subject line. The accounts team could match it.

She changed one habit too. Before she accepts a corporate order, she asks: “Do you need a PO number on the bill?” If the answer is yes and the field is empty, she adds the number before the invoice goes out.

To show it only on wholesale orders, see [wholesale and retail templates](/blog/wholesale-retail-invoice-templates-shopify).

Ordering stock from your own suppliers instead? See [Shopify purchase orders](/blog/shopify-purchase-orders).

## FAQ

### Can customers enter a PO number at Shopify checkout?

B2B customers can. When they’re logged in and buying for their company, checkout gives them the option to enter one. It isn’t required.

### Why is the PO number on the order but not on the invoice?

The template doesn’t include it. Add `poNumber` to the query and print it in the Liquid, or ask Pixi AI to do it.

### My buyer typed the PO number in the order note. What now?

Copy it into the order’s PO number field in Shopify admin. That’s better than printing the whole note, which may have other things in it.

### Can I put the PO number in the invoice email’s subject?

If you send invoices with Shopify Flow, try `{{order.poNumber}}` in the **Email subject** field. Flow can use [nearly any order data](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/variables) from Shopify’s API. Test it, because it will be empty on orders without one.

### Is a PO number the same as an invoice number?

No. The buyer creates the PO number before they order. You create the invoice when you bill them.

**Related:** [Email B2B Invoices to Every Company Contact on Shopify](/blog/pixi-email-invoice-b2b-company-contacts) · [Show Shopify Metafields on Invoices With Pixi](/blog/pixi-show-metafields-on-invoice) · [Net 30 Invoices on Shopify: Due Dates and Deposits](/blog/shopify-net-30-invoice) · [Shopify Invoice Number vs Order Number: Can They Differ?](/blog/shopify-invoice-number-vs-order-number)
