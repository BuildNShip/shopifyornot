---
title: "Custom Options Missing From Your Shopify Invoice?"
description: "Engraving, size or gift text missing from your invoice? See where Shopify saves custom options, and how to print line item properties on an invoice or packing slip."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Line Item Properties", "Invoices", "Packing Slips", "Liquid"]
keywords: ["line item properties on invoice", "shopify custom options on invoice", "engraving text missing on invoice", "shopify product options packing slip"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-custom-options-on-invoice.webp"
    alt: "Poster reading “Options not shown?” beside a checklist: engraving – Sam; gift note – added; saved on – the line item; template – show them"
---

Custom options such as engraving text are saved on the order as line item properties, and an invoice shows them only if its template asks for them. To get line item properties on an invoice, add them to the template’s order data and print them under each product.

The text isn’t lost. If you can see it on the order in Shopify admin, a template can print it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name in the code against Shopify’s API reference. Loop names differ between templates, so test on your own order before you rely on it.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha added a personalised candle to her store. Shoppers type a name for the label and choose a lid colour.

The first week, Arjun packed two of the candles with blank labels. The packing slip said “Personalised candle × 1” and nothing else. The name was on the order page in Shopify, but he packs from paper. The customer’s invoice didn’t mention the name either.

## Where custom options are saved

Shopify calls them **line item properties**: a name and a value attached to one product line. “Engraving: Meera” is one property. Shopify says these choices are [saved with the product in the cart and on the order](https://help.shopify.com/en/manual/products/variants/add-variants), and show on the order details page.

Product options apps often save choices this way too, but not every app does. So check a real order before you edit a template:

| What you see on the order | What it is | How to print it |
| --- | --- | --- |
| Text under the product, such as “Engraving: Meera” | Line item property | The steps below |
| “Red / Large” as part of the product | Variant | Most templates print it with the product name |
| Text in the order’s notes or additional details | Order note or order attribute | Print it once for the order, not on each line |
| A separate line such as “Engraving fee” | A separate product or charge | It should print as its own line |
| Nothing at all | The choice wasn’t saved | Fix the product page or the options app first |

The last row matters. Shopify warns that products added in other ways, such as a quick-add button, POS or a draft order, [might not include the properties](https://help.shopify.com/en/manual/products/variants/add-variants). No template can print a choice that never reached the order.

## Do you need an app for this?

Maybe not. Shopify can [print invoices and packing slips from the admin](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents), and its templates can read properties too:

- For packing slips, Shopify lists [`line_item.properties`](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference) as a variable.
- For invoices, its [variable reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) lists `properties` on each line item.

You edit those templates in **Settings → Shipping and delivery**, in the **Documents** section. If you’re happy with Shopify’s own documents, start there. The code below is for Pixi and won’t work in Shopify’s templates, because the field names are different.

## Show line item properties on an invoice in Pixi

Pixi’s docs don’t list a no-code setting for line item properties. Look through the **Customize template** panel first, in case your design has one. If it doesn’t, there are two ways. Both count as code changes, so printing the template needs the **Plus** plan.

### Option 1: ask Pixi AI

1. In Pixi, open **Templates**, click your template, then **Customize**.
2. Click **Modify with AI**.
3. Ask: *“Under each product name, show the line item’s custom attributes as ‘name: value’ on separate lines. Skip any whose name starts with an underscore and any that are empty.”*
4. Check the preview with an order that has custom options, then save.

### Option 2: edit the query and Liquid

1. Open the template, click **Customize**, then **Code editor → Query**.
2. Find the line items. Next to fields such as `title` and `quantity`, add:

```graphql
customAttributes {
  key
  value
}
```

3. Check that the icon next to the **Query** tab turns green. That means the query is valid.
4. Open the **Liquid** tab. Find the loop that prints your products, and paste this under the product name:

```liquid
{% for attr in item.customAttributes %}
  {% assign first_character = attr.key | slice: 0 %}
  {% if first_character != "_" and attr.value != blank %}
    <div>{{ attr.key | escape }}: {{ attr.value | escape }}</div>
  {% endif %}
{% endfor %}
```

5. If your loop uses another name instead of `item`, change it in the first line.
6. Preview an order with options and one without. Then save.

`customAttributes` is Shopify’s API name for these properties: [a list of attributes on the line item](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem), each with a [key and a value](https://shopify.dev/docs/api/admin-graphql/latest/objects/Attribute). The `escape` filter prints whatever the shopper typed as plain text.

Do the same on your packing slip template. Each template has its own query.

## Why some names start with an underscore

You may see entries such as `_design_id` on the order page. A property that starts with `_` is a [private property](https://shopify.dev/docs/api/ajax/reference/cart#private-properties-and-attributes). Shopify hides it at checkout but shows it to you in the admin. Apps use them for their own references.

That’s why the code skips them. If your packer needs one of them, print it by name on the packing slip only:

```liquid
{% for attr in item.customAttributes %}
  {% if attr.key == "_design_id" %}
    <div>Design: {{ attr.value | escape }}</div>
  {% endif %}
{% endfor %}
```

## Uploaded photos and long text

If shoppers can upload a file, the value is often a long web address. It can push your columns out of shape. On the invoice, print something short instead, such as “Photo supplied: yes”, and keep the link for your team.

For long gift messages, put the text on its own line below the product, not in a narrow column.

## What if the option costs extra?

Shopify says line item properties [don’t change the price](https://help.shopify.com/en/manual/products/variants/add-variants) or have their own SKU. So if your options app charges for engraving, the money is recorded somewhere else on the order. It could be a separate product line, or a higher price on the same line.

Open one of these orders and look. If there’s a separate line, leave it on the invoice, since hiding it would make the lines add up to less than the total. On a packing slip, you may want to hide it, because there’s nothing to pack.

## How Nisha handles it now

Nisha added the code to her packing slip and invoice, then printed three orders: one with a name, one with an empty name field, and one plain candle. Only the first showed the extra line.

She also made the name field required on the product page. Now, when she adds a new option, she places a test order and prints the slip before the product goes live.

For notes rather than options, see [order notes not showing on your invoice](/blog/order-notes-not-showing-shopify-invoice).

## FAQ

### Why does the engraving show on the order but not on the invoice?

The template doesn’t ask for it. Add `customAttributes` to the template’s query and print it in the product loop.

### Can I show custom options without the Plus plan?

Pixi’s query and Liquid edits, and Pixi AI, all need Plus to print. If you’re on another plan, check the Customize panel for a setting, or use Shopify’s own packing slip and invoice templates.

### Do line item properties show in Shopify’s order emails?

Not by default. Shopify says its [default templates don’t display them](https://help.shopify.com/en/manual/products/variants/add-variants), and that you can edit the email template to add them.

### Can I show only one option, such as the gift message?

Yes. Compare `attr.key` with the exact name, as in the `_design_id` example. Capital letters and spaces must match.

### Are line item properties the same as metafields?

No. A property is what this shopper chose for this order. A metafield is a detail you store on the product, such as wax type. See [showing metafields on invoices](/blog/pixi-show-metafields-on-invoice).

**Related:** [Show Shopify Metafields on Invoices With Pixi](/blog/pixi-show-metafields-on-invoice) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Items Missing From a Large Shopify Order’s Invoice?](/blog/shopify-invoice-missing-items-large-orders)
