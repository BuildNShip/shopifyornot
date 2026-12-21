---
title: "Show Shopify Metafields on Invoices With Pixi"
description: "Part 12 of our Pixi series: show product, variant and order metafields on Shopify invoices and packing slips, the no-code way or by editing the GraphQL query."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Metafields", "GraphQL", "Tutorial"]
keywords: ["Pixi Order Printer metafields", "Shopify metafields on invoice", "show metafields packing slip", "Shopify metaobject invoice"]
readingTime: "4 min read"
cover:
    url: "/blog/pixi-show-metafields-on-invoice.webp"
    alt: "Poster-style cover: 'The details buyers ask for' in olive beside a Pixi invoice template being customised."
---

Your products carry details that matter to customers, like materials, sizes or care notes, but your invoice only shows a title, quantity and price. Shopify stores those details in metafields. Pixi Order Printer, the app we build, can put them on your invoices and packing slips.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 12 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

In [part 11](/blog/pixi-ai-template-editor), Nisha used Pixi AI to make her invoice match her brand. Now the content needed the same attention. Her boutique buyers kept asking the same two questions about each candle: how long does it burn, and what wax is it made of?

Nisha already stores both in Shopify metafields, so they show on her product pages. She wanted them on the wholesale invoice and on the packing slip Arjun packs from, so buyers had the answer on paper.

## Why it matters

Metafields hold extra information about products, variants and orders, such as dimensions or materials. If that information only lives on your product page, it is missing from the documents people keep: the invoice a buyer files, or the slip a packer checks against.

Putting it on the document answers questions before they are asked, and helps your team pick the right variant.

## When to use it

- **Use the easy way** when your template has metafield settings in the Customize template panel. No code is needed.
- **Use the query edit** when the template has no metafield settings, or you need full control over what is fetched and how it shows.
- **Use metaobject references** when the metafield points to metaobjects, such as a list of materials.
- If you are building a template’s settings from scratch, see [part 15](/blog/pixi-liquid-schema-custom-templates).

## The easy way: Add Metafield

Most templates have **Product Metafields**, **Variant Metafields** and **Order Metafields** settings in the **Customize template** panel.

1. Open the template in Pixi and click **Customize**.
2. Find the metafield setting you need.
3. Click **Add Metafield** and pick the metafield.

It appears on the document. No code needed.

## The advanced way: edit the query

Editing the query counts as a code change, so printing the template needs the **Plus** plan.

1. Open the template, click **Customize**, then **Code editor** → **Query**.
2. Inside the line items’ `product { ... }` or `variant { ... }`, add the metafield with a name of your choice. The Pixi docs use `dimensions`:

```graphql
dimensions: metafield(namespace: "custom", key: "dimensions") {
  value
  type
}
```

3. Check the icon next to the **Query** tab. It turns green when the query is valid.
4. In the **Liquid** tab, show it inside the line-item loop:

```liquid
{% if item.product.dimensions %}
  <strong>Dimensions:</strong> {{ item.product.dimensions.value }}
{% endif %}
```

Use `item.variant.<name>` for variant metafields. The loop variable (`item` here) depends on the template.

For Nisha, the same pattern works with her own namespace and key, for example a `burn_time` name pointing at her burn time metafield.

## Metaobject references

For a metafield that points to metaobjects, fetch `references` (several) or `reference` (one). The docs example:

```graphql
medium: metafield(namespace: "custom", key: "painting-medium") {
  value
  references(first: 10) {
    nodes {
      ... on Metaobject {
        handle
        displayName
      }
    }
  }
}
```

Then list them in Liquid:

```liquid
{% if item.product.medium %}
  <strong>Medium:</strong>
  {% for medium in item.product.medium.references.nodes %}
    {{ medium.displayName }}{% unless forloop.last %}, {% endunless %}
  {% endfor %}
{% endif %}
```

## Tips

- **Start with the easy way.** If Add Metafield is in the panel, you avoid a code change and the Plus requirement that comes with it.
- **Match the namespace and key exactly** to the metafield definition in Shopify.
- **Watch the Query tab icon.** If it isn’t green, fix the query before moving to the Liquid tab.

## How Nisha uses it now

Nisha’s invoice template had metafield settings, so she added burn time and wax type with Add Metafield and didn’t touch any code. Boutique buyers now see both on every invoice, and Arjun sees them on his slip. Her next request came from Arjun himself: he wanted something he could scan.

Choices from a product-options app aren’t metafields. See [showing custom options on a Shopify invoice](/blog/shopify-custom-options-on-invoice).

## FAQ

### How do I show metafields on a Shopify invoice?

In Pixi Order Printer, open the template, click Customize and use Add Metafield under Product, Variant or Order Metafields. No code is needed.

### Can I show variant metafields on a packing slip?

Yes. Use the Variant Metafields setting, or add the metafield inside `variant { ... }` in the **Query** tab and show it with `item.variant.<name>` in the **Liquid** tab.

### Does editing the GraphQL query need a paid plan in Pixi?

Editing the query counts as a code change, so printing the template needs the Plus plan.

### How do I show metaobject references on an invoice?

Fetch `references` (several) or `reference` (one) in the query, then loop over the nodes in Liquid to show fields like `displayName`.

### Why isn’t my metafield showing on the document?

Check that the query icon is green, the namespace and key match, and you used the right loop variable for your template.

**Next:** [Add Barcodes and QR Codes to Shopify Invoices](/blog/pixi-barcode-qr-code-shopify-invoice).
