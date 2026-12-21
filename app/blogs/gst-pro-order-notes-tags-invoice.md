---
title: "Order Notes, Tags and Custom Fields on GST Invoices"
description: "Print the Shopify order note, order tags, cart custom fields and order metafields on your GST invoice in GST Pro, with GST Pro AI or a few lines of Liquid."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Liquid", "Metafields"]
keywords: ["order notes on gst invoice", "order tags invoice shopify", "custom fields invoice", "metafields gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-order-notes-tags-invoice.webp"
    alt: "Poster-style cover: “Notes and tags on the invoice” beside the Liquid fields order.note, order.tags and order.attributes added in the invoice template"
---

A wholesale buyer wants their PO number on the bill. A customer left a gift message in the order note. Your cart collects a delivery date. It’s all on the Shopify order, none of it on the GST invoice. Here’s how to get each onto the invoice in [GST Pro](https://apps.shopify.com/gst-invoice-pro), without code or with a few lines of Liquid.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s Liquid order reference](https://shopify.dev/docs/api/liquid/objects/order) and [Shopify’s order details help page](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details) on December 11, 2026.**

## First, where each detail lives in Shopify

| What you call it | Where it is in Shopify | Liquid name |
| --- | --- | --- |
| **Order note** | The **Notes** section of the order. Customers can add one if order notes are on in your store; staff can add or edit it | `order.note` |
| **Order tags** | The **Tags** section of the order, added by you, staff or apps | `order.tags` |
| **Custom fields** from the cart (delivery date, PO number, gift message) | Collected on the cart as cart attributes and saved on the order | `order.attributes` |
| **Order metafields** | Custom data defined for orders under **Settings → Metafields and metaobjects** | `order.metafields` |

Shopify’s help page says staff need the **Manage order information** permission to add or edit notes.

Two things you don’t need to add by hand: the customer’s **GSTIN and company name**. GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-the-invoice-template-and-its-fields-299e5335-11b6-4d9e-911e-47fae415c4fa) says it reads them from the order or the customer record, including the `gstin_number` and `company_name` cart fields from its [custom cart fields snippet](https://docs.gstproindia.com/docs/custom-code-embed-b2b-fields-8572366d-84db-4916-93a2-16dbaf470894). See [collecting GSTIN for B2B orders](/blog/gst-pro-collect-gstin-b2b).

## Which route, on which plan

GST Pro’s template editor gives you three ways to change an invoice:

| Route | Best for | Plan |
| --- | --- | --- |
| **Customize panel** | Toggles, labels and fixed text | Every plan (templates are on Free); settings depend on the template |
| **GST Pro AI** | Describing the change in plain language | Paid plans (Startup and above), V2 templates |
| **Code Editor** | Writing the Liquid yourself | GST Pro’s docs don’t tie it to a plan |

Plan details are on GST Pro’s [plans page](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98). Open the editor from **Templates**: pick **Invoice**, then click **Customize** on your template.

## Route 1: check the Customize panel

Use **Search settings** at the top of the panel and type “note”, “tag” or “metafield”. Settings vary by template.

**The order note has its own setting.** GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) lists **Order Notes** in the **Notes** section, which prints the note the customer left at checkout. Turn it on, check the preview with an order that has a note, then click **Save**. It applies to every order, so check that staff don’t write private remarks there. The docs don’t list a setting for tags.

The PO number has one too. GST Pro’s [Purchases guide](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826) says the template editor has a **Show PO Number** toggle under **Order Information**. It prints the PO number captured on the Shopify order. Try it before writing any code.

Don’t confuse two similar-sounding settings. The **custom note** and **footer note** in the Customize panel are fixed text you type once, such as a licence number or terms. They print the same on every invoice. They don’t pull in the customer’s order note. **Order Notes** does that.

Product and variant metafields are different: some templates have boxes for them under **Line items**. That’s covered step by step in [showing Shopify metafields on GST invoices](/blog/show-metafields-shopify-gst-invoice).

## Route 2: ask GST Pro AI

This is the quickest route if you’re on a paid plan. Per GST Pro’s [AI guide](https://docs.gstproindia.com/docs/edit-invoice-templates-with-gst-pro-ai-77e92962-1c90-451c-9517-7deae5ca3ac8):

1. Go to **Templates** and click **Edit** on your invoice template.
2. If you haven’t customised it yet, turn on **Code Editor**.
3. Click the **AI** tab and describe the change.

Prompts that work well are specific about the field and the place. For example:

- *Show the order note below the billing address, with the heading “Customer note”. Hide it when the order has no note.*
- *Print the order tag that starts with “PO-” next to the invoice number, labelled “PO number”.*
- *Add the cart attributes “Delivery date” and “Gift message” under the shipping address.*

The live preview renders the change on a real order, so pick one that actually has a note, tags or the field you asked for. Nothing is saved until you click **Save**.

GST Pro AI edits the template’s Liquid **and its order data query**, the list of order fields the template loads. That matters here, because a field the query doesn’t load can’t print. Simple changes cost around 5 of the 500 monthly credits paid plans include. More in [editing invoices with GST Pro AI](/blog/gst-pro-ai-invoice-template).

## Route 3: write the Liquid yourself

GST Pro templates are written in Liquid. In its [Liquid reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb), `order` is “the Shopify order” (`draftOrder` for draft orders). The field names below are from Shopify’s own Liquid order object.

**The order note.** Shopify returns nothing when an order has no note, so wrap it in a check:

```liquid
{% if order.note %}
  <p><strong>Note:</strong> {{ order.note }}</p>
{% endif %}
```

**Order tags.** `order.tags` is a list, returned in alphabetical order. To print all of them:

```liquid
{{ order.tags | join: ", " }}
```

If you keep the PO number in an order tag instead, such as `PO-4471`, print only that kind of tag:

```liquid
{% for tag in order.tags %}
  {% if tag contains "PO-" %}<p>PO number: {{ tag | remove: "PO-" }}</p>{% endif %}
{% endfor %}
```

**Custom fields from the cart.** This loop is the one in Shopify’s reference:

```liquid
{% for attribute in order.attributes %}
  <p><strong>{{ attribute.first }}:</strong> {{ attribute.last }}</p>
{% endfor %}
```

It prints every attribute, which may include ones you don’t want customers to see, such as GSTIN verification fields GST Pro’s [cart verification](https://docs.gstproindia.com/docs/verify-customer-gstins-on-the-cart-page-91bc337c-ea5a-4a01-b945-e2d1c81882a8) stores on the order. Print only the names you need with `{% if attribute.first == "Delivery date" %}`.

**Order metafields.** GST Pro has three filters for metafields: `metafield_value`, `metafield_label` and `metafield_has_value`. Its docs don’t show their exact arguments, so for order metafields ask GST Pro AI to write that part.

### If a field prints blank

Turn on the **Code Editor** and you’ll see three tabs: **Liquid**, **Query** and **Schema**. GST Pro’s docs don’t list which order fields the default query loads, or whether its names match Shopify’s Liquid names exactly. If your note or tags come out empty on an order that has them, the query probably isn’t loading that field. Ask GST Pro AI to add it to the query, or contact GST Pro support.

Keep everything in one file: `include`, `render` and `layout` aren’t supported. **Reset** in the Code Editor restores the original template and can’t be undone.

## When it shows up

Changes apply after you click **Save**. From then on, every invoice uses the new template the next time it’s printed, downloaded or sent, including older orders. PDFs already downloaded or sent don’t change.

GST Pro’s docs also say it builds the invoice fresh each time you print, download or send it. So if you edit an order’s note or tags later, the next printout shows the current ones.

## A word on what customers see

Notes and tags are often written for your team (“fraud check”, “VIP”), and on the invoice the customer sees them too. Print only the tags you mean to share, like a PO number, and keep internal remarks in the order’s timeline comments, which Shopify says aren’t visible to customers.

*If you use Pixi instead, see [showing metafields on Pixi invoices](/blog/pixi-show-metafields-on-invoice).*

If SKUs are the part that’s missing, see [why a SKU doesn’t show on an invoice](/blog/sku-not-showing-shopify-invoice).

## FAQ

### How do I show the order note on my GST invoice?

In the template’s **Notes** section, turn on **Order Notes**. If your template doesn’t have it, ask GST Pro AI to show the order note, or add `{{ order.note }}` in the Code Editor inside an `{% if order.note %}` check. Preview it on an order that has a note.

### Can I print only one tag, like the PO number?

Yes. First try the **Show PO Number** toggle under **Order Information** in the template editor. If your PO number lives in a tag, loop through `order.tags` and print only the tag that starts with your prefix, or ask GST Pro AI to do it.

### Custom field from the cart page not showing on invoice?

Cart fields are saved on the order as attributes. Print them from `order.attributes`, and make sure the fields sit inside the cart form so they reach the order.

### Why does my note print blank even though the order has one?

The template’s order data query may not load that field. Ask GST Pro AI to add it, or contact GST Pro support.

### Is the custom note setting the same as the order note?

No. The custom note in the Customize panel is fixed text that prints on every invoice. The order note is what the customer or your staff wrote on that order.
