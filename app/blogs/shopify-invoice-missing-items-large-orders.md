---
title: "Items Missing From a Large Shopify Order’s Invoice?"
description: "Invoice missing line items on a big Shopify order, but the total is right? The template may ask for too few items. How to check the number and raise it safely."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "GraphQL", "Wholesale", "Troubleshooting"]
keywords: ["invoice missing line items", "shopify invoice not showing all items", "shopify lineitems first 250", "large order invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-invoice-missing-items-large-orders.webp"
    alt: "Poster reading “Big order items missing?” beside a checklist: total – right; lines – missing; check – items requested; fix – ask for more"
---

If an invoice is missing line items on a big order but the total is correct, the template probably asked Shopify for fewer items than the order has. Open the template’s query, find the number next to `lineItems`, and raise it.

Small orders look fine because they fit under that number. The problem appears only when an order goes past it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A gift shop chain placed its Diwali order with Nisha: 64 different candles and holders in one go. Their buyer checked the delivery against the invoice and wrote back that 14 products were in the boxes but not on the bill.

Nisha added up the lines. They came to less than the total at the bottom. The total was right and matched Shopify. Fourteen lines just weren’t printed.

The number was the clue. Exactly 50 products had printed, in a template that had been edited months ago.

## First, find the pattern

Compare the invoice with the order in Shopify admin, then use this table.

| What you see | Likely cause | Go to |
| --- | --- | --- |
| Printed lines stop at a round number (10, 20, 50). Total is right | The query asks for a fixed number of items | Raise the number in the query |
| Same, but the query number is high enough | The Liquid loop has its own limit | Check the Liquid too |
| One or two items missing, not the last ones | A rule in the template hides them, or they were removed from the order | Removed or hidden items |
| Rows cut off at the bottom of a page | A page layout problem | Page breaks |
| Items missing from a printed POS receipt | Shopify’s own limit | The FAQ |

Count **lines**, not units. An order for 200 of one candle is a single line and prints fine.

## Why an invoice can be missing line items

Templates like Pixi’s get order data through a [GraphQL query you can edit](https://pixi.rldocs.com/docs/welcome-to-pixi-ea83d6f6-401e-440c-91d7-a67a4efeac44). Shopify returns lists in pages, so a query has to say [how many results it wants](https://shopify.dev/docs/api/usage/pagination-graphql). It looks like this:

```graphql
lineItems(first: 50) {
  nodes {
    title
    quantity
  }
}
```

`first: 50` means “give me the first 50 lines”. If the order has 64, Shopify sends 50. There’s no error, because the query got what it asked for.

The total is still right because it isn’t added up from those lines. It’s a separate field on the order.

## Raise the number in the query

Editing the query is a code change, so printing the template needs Pixi’s **Plus** plan. On lower plans, a template with code changes [stops printing](/blog/pixi-template-stopped-printing-after-edit), and email automations that use it are paused. If you’re not on Plus, don’t edit your live template. Try a fresh design first, as described below.

1. In Pixi, open **Templates**, click the invoice, then **Customize**.
2. Go to **Code editor → Query**.
3. Copy the whole query into a text file, so you can go back.
4. Find `lineItems(`. Note the number after `first:`.
5. Change it to a number above your largest order. If your biggest order has 64 lines, 100 gives you room.
6. Check that the icon next to the **Query** tab turns green.
7. Preview the large order, then save.

Your query may use `edges { node { … } }` instead of `nodes`. That’s fine. Only the number needs to change.

### Why not just type 250?

250 is the [most Shopify returns in one page](https://shopify.dev/docs/api/usage/pagination-graphql), so it’s the upper end. But bigger isn’t always better.

Shopify gives each query a cost, based partly on the numbers you ask for. A single query [can’t cost more than 1,000 points](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits). A query that asks for 250 items, and for lists of metafields or taxes inside each one, may go over. Pick a number that fits your real orders, and test it.

### Check the Liquid too

The query fetches the items, and the Liquid prints them. In the **Liquid** tab, find the loop over the line items. A `limit` cuts it short:

```liquid
{% for item in items limit: 20 %}
```

Remove `limit: 20` if you want every line. Your loop will have its own variable names.

### Not on the Plus plan?

Create a new template from a different **Final Order** design and preview the same large order. If all the lines print, use that design and set it up in the **Customize** panel only. Then update the template in any email automation or Flow workflow that used the old one.

You can also print the order with [Shopify’s own invoice template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents). Count the lines before you send it.

## Removed or hidden items

Sometimes the invoice and the query are both right, and the order changed.

- **The item was removed.** Shopify keeps two numbers for each line. [`quantity`](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) includes refunded and removed units, and `currentQuantity` leaves them out. A template may skip lines whose current quantity is zero, or print a removed item that the customer no longer has. Decide which you want on an invoice.
- **A rule hides it.** Look for an `{% if … %}` inside the loop. A template that skips items without a SKU also drops custom items added to a draft order.
- **The item was added later.** An invoice you downloaded before the order was edited is an old copy. Print it again.

## Page breaks on long invoices

A 64-line invoice runs over several pages. If a row is sliced in half between two pages, the item is there but hard to read. This standard CSS asks the printer to keep each row in one piece:

```css
tr {
  break-inside: avoid;
}
```

It works only if your items are in a table, and it’s a code change too. Preview your longest order, then download the PDF and look at the end of every page. Our docs don’t cover page breaks, so treat this as something to test.

## Very large orders

There’s a ceiling above the template. For B2B, Shopify says orders and draft orders [have a maximum of 500 line items](https://help.shopify.com/en/manual/b2b/getting-started/considerations). One page of the query stops at 250.

So for an order with more than 250 lines, raising the number isn’t enough. A simple answer is to plan two orders before anything is placed, such as one per product range or per delivery. Each gets its own complete invoice, and packing is easier too.

If the order already exists, talk to your accountant before you split it. It may already have been invoiced.

## How Nisha handles it now

Nisha changed the number from 50 to 120, previewed the order and counted 64 lines. She sent the chain a complete copy with a short apology.

Then she checked her packing slip, because each template has its own query. It had the same number. Now she keeps that 64-line order as her test: whenever a template changes, she previews it and counts the lines before saving.

If totals are wrong because the order was edited, see [fixing invoices after an order edit](/blog/invoice-wrong-after-editing-shopify-order).

## FAQ

### Why is the invoice total right if items are missing?

The total comes from the order itself. The lines come from a list in the query. The list can be cut short while the total stays correct.

### What’s the most items one query can return?

250 per page. That’s Shopify’s limit, not the app’s.

### Does this affect packing slips?

It can. Each template has its own query, so check packing slips, refund documents and estimates separately. A missing line on a packing slip can mean a missing item in the box.

### Why does my printed POS receipt stop at 50 items?

Shopify’s printed POS receipts [show at most 50 line items](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/receipt-management/managing-receipts). It says the totals stay correct, and suggests an email or text receipt for the full list.

### Should I resend invoices that were missing lines?

Yes, if the customer uses them for accounts or to check a delivery. If they’re tax invoices, ask your accountant how to replace them.

**Related:** [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Custom Options Missing From Your Shopify Invoice?](/blog/shopify-custom-options-on-invoice) · [Discount Not Showing on Invoice Line Items?](/blog/pixi-discount-not-showing-on-invoice-line)
