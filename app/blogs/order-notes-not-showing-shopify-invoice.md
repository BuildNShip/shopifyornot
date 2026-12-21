---
title: "Order Notes Not Showing on Your Shopify Invoice?"
description: "Order notes not showing on Shopify invoice PDFs? Find out which kind of note you have, where Shopify keeps it, and how to print it without sharing staff remarks."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Order Notes", "Invoices", "Packing Slips", "Liquid"]
keywords: ["order notes not showing on shopify invoice", "shopify order note packing slip", "shopify cart attributes invoice", "print customer note shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/order-notes-not-showing-shopify-invoice.webp"
    alt: "Poster reading “Where did the note go?” beside a checklist: order note – can print; cart fields – can print; item text – can print; staff comments – never"
---

Order notes not showing on Shopify invoice pages usually means the template doesn’t ask for them, or the text is saved as something other than an order note. Shopify has five places that people call a “note”, and each one prints differently.

Open the order in Shopify admin and see where the text is. Then use the table below to pick the right fix.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer wrote “Please leave with the security guard, I’m away till Friday” in the cart. Arjun packed from the printed invoice, which said nothing about it. The courier found nobody home, and the parcel came back.

So Nisha decided to print every note. Then she read through a month of them. One said “Refunded twice before, be careful”. That was hers, and it was one click away from being printed for the customer to read.

## Which “note” do you have?

| What people call it | Where you see it in Shopify | Who writes it | Can a template print it? |
| --- | --- | --- | --- |
| Order note | **Notes** section of the order | Customer in the cart, or your staff | Yes |
| Cart attribute, such as “Delivery date: Friday” | On the order’s page, as a name and a value | Customer in the cart | Yes |
| Line item property, such as “Engraving: Meera” | Under one product on the order | Customer on the product page | Yes |
| Customer note | **Customer Note** on the customer’s profile | Your staff | In Pixi, yes, but don’t |
| Timeline comment | **Timeline** at the bottom of the order | Your staff | Not on the invoice; keep it internal |

The first row causes the most trouble, because customers and staff share one box. Shopify lets staff with the right permission [add to or edit the same note](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details).

## The note isn’t on the order at all

If you can’t find the text on the order, fix the store first.

**Turn on the cart note.** Shopify says any of its free themes can have [order notes](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-order-notes):

1. Open your theme in the theme editor and choose **Cart** from the page menu at the top.
2. Click **Sections**, then **Subtotal** under **Template**.
3. Tick **Enable cart note** and click **Save**.

Other themes may put this somewhere else or call it something different. If you use a slide-out cart, check that the box shows there too.

**Watch for shoppers who skip the cart.** Someone who taps **Buy it now** goes to checkout from the product page and never sees a box on your cart page. Shopify also says accelerated checkout buttons [don’t support cart attributes](https://help.shopify.com/en/manual/online-store/dynamic-checkout/compatibility). If a detail is essential, ask for it on the product page.

## Order notes not showing on Shopify invoice: fix it in Pixi

Open the template, click **Customize** and look for a note setting in the **Customize template** panel. Settings vary by design, and Pixi’s docs don’t list one for order notes. A box for your own footer or terms text is a different thing: it prints the same words on every invoice.

With no setting, printing the note is a code change, so the template needs Pixi’s **Plus** plan to print.

### Print the order note

1. Go to **Code editor → Query**. Next to order fields such as `name`, add `note` if it isn’t there.
2. Check that the icon next to **Query** is green.
3. In the **Liquid** tab, paste this where you want the note:

```liquid
{% if order.note != blank %}
  <div>
    <strong>Order note:</strong><br>
    {{ order.note | escape | newline_to_br }}
  </div>
{% endif %}
```

4. Preview one order with a note and one without, then save.

`escape` prints whatever was typed as plain text, and `newline_to_br` keeps the line breaks. The `if` check hides the heading when there’s no note.

**Using a draft order template?** On a draft order, the API field is called [`note2`](https://shopify.dev/docs/api/admin-graphql/latest/objects/DraftOrder), not `note`.

### Print a cart attribute

Add this to the query at the order level:

```graphql
customAttributes {
  key
  value
}
```

Then print only the one you want, by its exact name:

```liquid
{% for attr in order.customAttributes %}
  {% if attr.key == "Delivery date" and attr.value != blank %}
    <div>{{ attr.key | escape }}: {{ attr.value | escape }}</div>
  {% endif %}
{% endfor %}
```

Don’t print the whole list. Apps can save their own references here. Shopify hides attributes that [start with two underscores](https://shopify.dev/docs/api/ajax/reference/cart) from shoppers, but you still see them on the order.

### Print a line item property

Properties have the same field name, `customAttributes`, but it goes inside the line items, not at the order level. If you put it in the wrong place, you’ll get a blank. The full steps are in [custom options missing from your invoice](/blog/shopify-custom-options-on-invoice).

### Or ask Pixi AI

Click **Modify with AI** and type: *“Show the order note above the item table with the heading ‘Order note’. Hide it when the order has no note.”* Check the preview, then save. Pixi AI needs Plus too.

## Print it with Shopify’s own templates

If you only need the note at the packing table, you may not need an app.

1. Go to **Settings → Shipping and delivery**.
2. In **Documents**, open your [packing slip template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips).
3. Look for `order.note` in the code. If it isn’t there, add this:

```liquid
{% if order.note != blank %}
  <p><strong>Note:</strong> {{ order.note | escape }}</p>
{% endif %}
```

4. Click **Preview**, choose an order with a note, then click **Save**.

Shopify’s [packing slip variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference) include `order.note` and `line_item.properties`, but not cart attributes. Its [invoice variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) also list `order.attributes`.

## It prints on the packing slip but not the invoice

That’s because they’re separate templates. Adding the note to one does nothing to the other. In Pixi, each has its own query as well.

You may want to leave it that way:

| Kind of note | Packing slip | Invoice |
| --- | --- | --- |
| Delivery instruction | Yes | Not needed |
| Gift message | On a gift slip | No |
| PO number or cost centre | Not needed | Yes |
| Staff remark | No | No |

For a gift message, see [sending a slip without prices](/blog/shopify-gift-invoice-without-prices). A PO number has its own field on some orders, covered in [adding a PO number to an invoice](/blog/po-number-on-shopify-invoice).

## Keep staff remarks off the paper

Once your template prints the order note, treat that box as public. Move private remarks to one of these:

- **Timeline comments**, for something about this order. Shopify says only [you and other staff members](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details) can read them.
- **Customer Note**, for something about the person. It’s on their profile, and [customers can’t see it](https://help.shopify.com/en/manual/customers/manage-customers).

The customer note is also called `note` in the API, on the customer instead of the order. So check your code: `order.note` is the order’s note, and `order.customer.note` is your private one. Never print the second on anything that leaves the building.

Before you turn this on, read your last 30 order notes. If staff remarks are in there, move them first. Otherwise they’ll show up the next time someone prints an old order.

## Test it on one order

1. Add a product to your cart, type “TEST NOTE” in the note box and check out.
2. Open the order and find the text in **Notes**.
3. Add a timeline comment that says “PRIVATE TEST”.
4. Print the invoice and the packing slip.
5. “TEST NOTE” should be only where you want it, and “PRIVATE TEST” nowhere.

## How Nisha handles it now

Delivery instructions print in a box at the top of the packing slip, where Arjun looks first. The invoice shows no notes at all.

Nisha moved her private remarks to timeline comments and told her team one rule: *if you wouldn’t say it to the customer, don’t type it in Notes.* The “security guard” customer’s next order arrived first time.

For gift notes, see [adding a gift message box](/blog/shopify-cart-gift-message).

## FAQ

### Can customers see order notes in Shopify?

They wrote some of them, so don’t assume the box is private. Anything your invoice, slip or email template prints from it, they’ll see.

### Why does the note show on one order but not another?

The second order may have no order note. The text could be a cart attribute, or the shopper may have skipped the cart page.

### Can I print timeline comments on an invoice?

Not with these templates, and they’re meant for staff. Copy the part you want to share into the order note.

### How do I show notes on a GST invoice?

See [order notes, tags and custom fields on GST invoices](/blog/gst-pro-order-notes-tags-invoice) for the steps in GST Pro.

**Related:** [Custom Options Missing From Your Shopify Invoice?](/blog/shopify-custom-options-on-invoice) · [Gift Orders on Shopify: Send a Slip Without Prices](/blog/shopify-gift-invoice-without-prices) · [Show Shopify Metafields on Invoices With Pixi](/blog/pixi-show-metafields-on-invoice) · [Liquid Code Showing on Your Shopify Invoice? Fix It](/blog/liquid-code-showing-on-shopify-invoice)
