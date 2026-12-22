---
title: "Discount Not Showing on Invoice Line Items?"
description: "Discount not showing on your Shopify invoice line items, or the line still prints the original price? Here’s how Shopify stores discounts and how to fix it."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Discounts", "Invoice Template", "Draft Orders"]
keywords: ["discount not showing on invoice shopify", "line item discount invoice", "discounted price on invoice", "draft order discount invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/pixi-discount-not-showing-on-invoice-line.webp"
    alt: "Poster-style cover: “Where’s the line discount?” beside a $40 item with an $8 line discount, a $32 paid price and an invoice still showing $40"
---

A customer paid less than the invoice suggests. The total at the bottom is right, but the line item still prints the original price, and the discount doesn’t even show on the line item level. Your customer, or their accountant, wants to see the discounted price they actually paid for each product.

This isn’t a bug in the invoice. It comes from how Shopify stores discounts. Some discounts belong to a line, others belong to the whole order, and an invoice template shows whichever fields it was built to show. In [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), you can change that.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 11, 2026.** Shopify fields checked against the [GraphQL Admin API reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) and the [Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha ran a weekend promotion: 10% off the whole order with a code. A wholesale buyer ordered six items and asked for an invoice that showed the price per item after the discount, because their bookkeeping matches each line to a product cost.

Nisha’s invoice showed the full price on every line and one discount row above the total. The numbers added up, but not the way the buyer needed them.

A week later she sent a quote from a draft order with a custom discount on one product. The draft template didn’t reflect the discount on that line either.

## Why the line shows the original price

Shopify records discounts in two places.

- **Line-level discounts** target specific products, such as “20% off this product” or a custom discount you add to one line.
- **Order-level discounts** apply to the whole order, such as “10% off everything” or a fixed amount off the order.

Shopify also records how each discount’s value lands on the lines. In the API, a discount application has an **allocation method**: `ACROSS` means “the value is spread across all entitled lines”, and `EACH` means “the value is applied onto every entitled line”. The actual amount that lands on each line is a **discount allocation**, which Shopify describes as “the actual amount discounted on a line item or shipping line”.

So a 10% order discount does reach every line. The question is which price field the template prints.

## The Shopify fields that matter

Every order line in Shopify’s GraphQL Admin API has several price fields. These are the ones that explain most “wrong price” invoices. Descriptions are paraphrased from the `LineItem` reference.

| Field | What it holds |
| --- | --- |
| `originalUnitPriceSet` | Unit price when the order was created, without discounts |
| `discountedUnitPriceSet` | Approximate unit price with line-level discounts, but not order-level or code-based discounts |
| `discountedUnitPriceAfterAllDiscountsSet` | Approximate unit price after all discounts, as the name says |
| `originalTotalSet` | Line total without discounts |
| `discountedTotalSet` | Line total with discounts, but not order-level discounts (code-based discounts only if you ask for them) |
| `totalDiscountSet` | Total discount on the line, not including order-level discounts |
| `discountAllocations` | Each discount allocated to the line, with its amount |

At the order level, `totalDiscountsSet` is the total discounted on the order, line-level and order-level together. `cartDiscountAmountSet` covers only discounts applied to the entire order.

This table is the whole answer to most of these questions:

- **“Line item still prints the original price”**: the template uses `originalUnitPriceSet`, which never includes discounts.
- **“Discounted price doesn’t include my code”**: the template uses `discountedUnitPriceSet`, which leaves out order-level and code-based discounts. A sitewide discount code is exactly that.
- **“Need the discounted price the customer is paying”**: use `discountedUnitPriceAfterAllDiscountsSet`. Shopify calls it an approximate unit price, so check it against the total.

### Draft orders

Draft orders work the same way, with their own fields. Shopify’s Help Center says you can add a custom amount off discount to the whole draft order, or to individual line items.

On a draft order line, `appliedDiscount` is the custom discount, `originalUnitPriceSet` is “the price without any discounts applied”, and `discountedTotalSet` is “the total price with discounts applied”. There’s also `approximateDiscountedUnitPriceSet`, which is the discounted total divided by quantity. It doesn’t include discounts applied to the entire draft order.

So if your draft template doesn’t reflect the discount, check whether you discounted a line or the whole draft. A whole-draft discount won’t appear in the per-line fields. For setting up estimates, see [our draft order guide](/blog/pixi-draft-order-estimates).

## How to show the discount on each line in Pixi

Pixi templates are written in Liquid, rendered with LiquidJS, using order data from a GraphQL query you can see in the template’s code editor. The docs say the query “can pull any order data Shopify exposes”. That means every field in the table above is reachable.

Both ways of changing this need the **Plus** plan. Pixi AI needs Plus, and AI changes, like Query and Liquid edits, count as code changes. On lower plans, a template with code changes stops printing. More on that in [our post on templates that stop printing](/blog/pixi-template-stopped-printing-after-edit).

### Option 1: Ask Pixi AI

1. Open **Templates**, click your invoice template, then **Customize**.
2. Click the **Modify with AI** tab.
3. Type a clear request, for example: *“Show the discounted unit price the customer paid on each line, after all discounts, and the discount amount per line. Keep the original price as a smaller struck-through number.”*
4. Check the result in the preview with an order that has an order-level discount code, and one with a product discount.
5. Save when it’s right, or use **Undo** to revert the last AI change.

Say “after all discounts” if you want order-level codes included. Our [Pixi AI guide](/blog/pixi-ai-template-editor) covers credits and prompts.

### Option 2: Edit the Query and Liquid yourself

1. Open the template, click **Customize**, then **Code editor → Query**.
2. Inside the line items, add the field you need, such as `discountedUnitPriceAfterAllDiscountsSet` with its `presentmentMoney { amount }`. The icon next to the Query tab turns green when the query is valid.
3. In the **Liquid** tab, print it inside the line-item loop, where the template prints the price today.

The loop variable’s name depends on the template, so read the existing loop before you add anything. The [Liquid and schema guide](/blog/pixi-liquid-schema-custom-templates) walks through how a template’s code is laid out, and the [metafields guide](/blog/pixi-show-metafields-on-invoice) shows the same query-then-Liquid pattern.

Test with a real order before you rely on it. Totals with order-level discounts, tax and refunds can behave differently from simple ones.

## How Nisha uses it now

Nisha moved to Plus and asked Pixi AI to show the price after all discounts on each line, with the original price struck through. She tested it with the wholesale buyer’s order and with a draft that had a line discount. Both invoices now show what the customer actually paid per item, and the totals still match.

If the order was edited after checkout, see [invoice totals wrong after an order edit](/blog/invoice-wrong-after-editing-shopify-order).

Related fixes: [show the original price and savings](/blog/show-original-price-shopify-invoice) and [hide the discount code](/blog/hide-discount-code-shopify-invoice).

Tax total off by a little? See [shipping tax and rounding on invoices](/blog/invoice-tax-breakdown-shipping-tax).

## FAQ

### Why does my invoice show the original price instead of the discounted price?

The template is printing the original unit price, which never includes discounts. Change it to a discounted price field with Pixi AI or a code edit on the Plus plan.

### Why doesn’t my discount code show on the line items?

A discount code on the whole order is an order-level discount. Fields like `discountedUnitPriceSet` leave it out, so use `discountedUnitPriceAfterAllDiscountsSet` instead.

### How do I show the discounted price the customer is paying for each item?

Ask Pixi AI to “show the discounted unit price after all discounts on each line”, or add `discountedUnitPriceAfterAllDiscountsSet` to the query. Both need the Plus plan to print.

### Why doesn’t my draft order template reflect the discount?

Check whether the discount is on a line or on the whole draft. Per-line draft fields don’t include a discount applied to the entire draft order.

### Will showing line discounts change my invoice totals?

No. It changes which fields the template prints, not the order data from Shopify. Test with a few real orders to make sure the lines add up the way you expect.
