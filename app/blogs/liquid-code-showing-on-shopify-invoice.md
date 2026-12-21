---
title: "Liquid Code Showing on Your Shopify Invoice? Fix It"
description: "Liquid code showing on invoice PDFs, or a blank where the order number should be? Find the line that broke, fix the variable name, and get a clean Shopify invoice."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Liquid", "Invoice Template", "Troubleshooting"]
keywords: ["liquid code showing on invoice", "shopify invoice shows order.name", "shopify invoice liquid error", "shopify invoice variable blank"]
readingTime: "7 min read"
cover:
    url: "/blog/liquid-code-showing-on-shopify-invoice.webp"
    alt: "Poster reading “Code on your invoice?” beside a checklist: field name – check; closing tag – check; quotes – straight; test – one order"
---

If you see Liquid code showing on invoice pages, such as `{{ order.name }}`, that text was never run as code. It’s usually sitting in a plain text setting, or its brackets are broken. If you see a blank gap instead, the code did run, but the name inside it doesn’t match anything in that app.

Work out which one you have before you change anything.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers. The checks for Shopify’s own templates are here too.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center, shopify.dev and the LiquidJS documentation on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha wanted a friendly line at the bottom of her invoice: “Questions about order #1042? Just reply to this email.” She typed it into the footer setting with `{{ order.name }}` where the number should go.

A yoga studio that buys her candles sent back a screenshot. The footer said `Questions about order {{ order.name }}?`, brackets and all. While fixing it, she pasted in a shipping line from her old Order Printer template too. That one printed nothing.

## Match what you see to the cause

| What prints | Likely cause | Where to look |
| --- | --- | --- |
| `{{ order.name }}` exactly as typed | Code typed into a text setting, or into the order itself | Customize panel, product title, order note |
| `{ { order.name } }` or `{ order.name }` | Broken or missing brackets | The Liquid code |
| An empty space | A name the template doesn’t know, or an order without that detail | The name, then the query |
| An error, or the template won’t save | A missing closing tag or a curly quote | The last block you edited |
| A long raw date or a price with no symbol | The right field without a filter | The filter after the pipe |

## Liquid code showing on the invoice as plain text

Liquid only runs inside the template’s code. Check these places in order.

**1. A text setting.** In Pixi’s **Customize template** panel, settings such as a footer hold a piece of text, and the template prints that text. The [schema docs](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd) don’t say that Liquid typed into a setting is run, so treat those boxes as words only. Take the code out of the setting and put it in the template instead.

**2. The order’s own data.** If someone typed brackets into a product title or an order note, a template can print them as they are. Open the order in Shopify and look.

**3. Broken brackets.** An output needs two curly brackets on each side, with nothing between them. A tag needs `{%` and `%}`. Code copied from a document or chat can pick up a space or hidden formatting in the middle. Delete the line and type it by hand.

**4. A `raw` block.** Anything between `{% raw %}` and `{% endraw %}` is [printed without being run](https://liquidjs.com/tags/raw.html). Remove those two tags if someone left them around your code.

## Nothing prints: the name is wrong

Pixi uses [LiquidJS](https://pixi.rldocs.com/docs/liquid-overview-3c69be8e-4313-4f24-b514-a456e53c1a03). By default, LiquidJS prints an [empty string for a name it doesn’t know](https://liquidjs.com/tutorials/options.html). It doesn’t warn you. So a wrong name looks just like a missing detail.

The usual reason is code pasted from another tool. Shopify’s templates have [their own variable names](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference). A Pixi template gets its data from a GraphQL query, so its names follow [Shopify’s API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order).

| Detail | Shopify template | API field to look for in Pixi’s query |
| --- | --- | --- |
| Order number | `order.name` | `name` (the same) |
| Order note | `order.note` | `note` (the same) |
| Delivery address | `order.shipping_address` | `shippingAddress` |
| State code | `province_code` | `provinceCode` |
| Customer’s first name | `customer.first_name` | `firstName`, inside `customer` |
| Cart fields | `order.attributes` | `customAttributes` |
| Custom options on a product | `line_item.properties` | `customAttributes`, inside the line item |
| PO number | `order.po_number` | `poNumber` |

For totals, dates and line prices, see the table in [moving from Order Printer](/blog/switch-shopify-order-printer-to-pixi). Capital letters matter: `shippingaddress` isn’t `shippingAddress`.

### The name is right but it’s still blank

In Pixi, the query has to ask for a field before Liquid can print it.

1. Open the template and click **Customize**, then **Code editor → Query**.
2. Look for the field. If it isn’t there, add it at the right level. An order detail goes beside other order fields, not inside the products.
3. Check that the icon next to **Query** is green. That means the [query is valid](https://pixi.rldocs.com/docs/access-product-variant-metafields-26d63ffa-960e-42ce-b4b9-565d68d7578b).
4. Go to the **Liquid** tab and print it.

For product details, check the loop name as well. If your template says `{% for item in ... %}`, use `item.title`. If it says `line`, use `line.title`. Pixi’s docs note that this name depends on the template.

## The code gives an error or won’t save

Two small things cause most of these.

**A missing closing tag.** Every `{% if %}` needs an `{% endif %}`, and every `{% for %}` needs an `{% endfor %}`. Here’s a complete block to compare with yours:

```liquid
{% if order.note != blank %}
  <p>Note: {{ order.note | escape }}</p>
{% endif %}
```

**Curly quotes.** Word processors turn `"PAID"` into “PAID”. Liquid needs the straight kind. Replace them by typing over them in the code editor.

In Shopify’s own templates, [you can’t save while there’s a Liquid error](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips), so at least the broken version never reaches a customer.

## Find the bad line in five minutes

1. Preview an order that has the detail. A blank note on an order with no note proves nothing.
2. Copy the Liquid, Query and Schema into a text file, so you can come back to this point.
3. Remove the last thing you added and preview again. If the invoice is fine, that’s your culprit.
4. Put a plain test line in its place: `<p>TEST {{ order.name }}</p>`. If the order number prints, the spot is fine and your pasted code is the problem.
5. Add your code back one line at a time.

Prefer not to touch code? Click [**Modify with AI**](https://pixi.rldocs.com/docs/how-to-use-the-ai-template-editor-aa7ec063-6a45-4c5c-a371-3d990afea09c) and say what’s wrong: *“The footer prints the text order.name in brackets. Show the real order number there instead.”* **Undo** reverts the last AI change.

Code edits and AI changes both need Pixi’s **Plus** plan to print. On a lower plan, a template with code changes [stops printing](/blog/pixi-template-stopped-printing-after-edit). In that case, take the code out of the text setting and write a line that works for every order, such as “Your order number is at the top of this page.”

## Get back to a working copy

- **In Shopify’s templates:** open the template and click [**Revert to default**](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates). It replaces everything you changed and can’t be undone, so save the code first. Next time, click **Duplicate** and edit the copy.
- **In Pixi:** paste back the code you saved. If you have no copy, create a new template from the same design and set it up again. The docs don’t describe a reset button.

If automatic emails use the old template, choose the new one in each automation.

## How Nisha handles it now

Nisha emptied the footer setting and put the line in the template’s code, where the order number prints properly. The pasted shipping line used `shipping_address`, so she changed it to `shippingAddress` and it appeared.

She keeps a text file with the last working version of each template. After any edit she previews two orders, one with a note and one without, before a customer sees it.

## FAQ

### Why does my invoice show curly brackets instead of the order number?

The code is somewhere it isn’t run, often a text setting, or its brackets are broken. Move it into the template’s code.

### Can I use Shopify’s Liquid variables in Pixi?

Only where the names match, such as `order.name`. Most multi-word names are written differently, like `shippingAddress`.

### Why is a field blank on some orders only?

Those orders probably don’t have it. Wrap the line in an `if` check so the label disappears too.

### Does the money filter work in Pixi?

Pixi’s [currency guide](https://pixi.rldocs.com/docs/currency-95ace6f1-125b-4af4-8e28-79c1626c236f) uses `money_format` in its example. LiquidJS skips filters it doesn’t know by default, so a wrong filter can leave a bare number.

**Related:** [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Move From Shopify Order Printer to Another App](/blog/switch-shopify-order-printer-to-pixi) · [Customize Shopify Invoices With Pixi AI](/blog/pixi-ai-template-editor)
