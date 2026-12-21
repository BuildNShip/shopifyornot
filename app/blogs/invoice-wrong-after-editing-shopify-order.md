---
title: "Invoice Totals Wrong After Editing a Shopify Order?"
description: "Shopify invoice after an order edit showing old totals or removed items? Shopify stores original and current numbers. See which to print and how to fix it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Order Editing", "Invoices", "GraphQL", "Troubleshooting"]
keywords: ["shopify invoice after order edit", "invoice total wrong after editing order", "removed item still on invoice shopify", "currentTotalPriceSet"]
readingTime: "8 min read"
cover:
    url: "/blog/invoice-wrong-after-editing-shopify-order.webp"
    alt: "Poster reading “Edited order wrong total?” beside a checklist: original – 3 items; edited – 2 items; template – use current; old PDF – send again"
---

If your Shopify invoice after order edits shows the wrong total, the template is probably printing the order’s original numbers instead of its current ones. Shopify keeps both. Switch the template to the current quantity, current subtotal and current total, then send the customer a new PDF.

If the PDF was made before the edit, there may be nothing wrong with the template. That file is simply an old copy.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name against Shopify’s API reference, but haven’t run this code on a live store. Test it on one edited order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer paid for three rose candles and a brass holder, ₹2,300 in all. An hour later they asked to swap the holder for two lavender candles. Nisha edited the order. The new total was ₹2,700, so the customer owed ₹400.

She printed the invoice for the box. The brass holder was still there with a quantity of 0, the lavender candles were listed, and the total didn’t match the lines. The customer asked, fairly, which number to pay.

## First, check three things

1. **When was the PDF made?** If it was downloaded or emailed before the edit, print it again and compare.
2. **Did you finish the edit?** Shopify saves an edit only after you click **Update order**.
3. **Is the order itself right?** Compare the lines and total on the order page in Shopify admin. Shopify warns that [discounts on an order don’t automatically update](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products) in every case, and that [shipping rates aren’t recalculated](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations). If the order is wrong, fix that before you touch a template.

If the order is right and a fresh invoice is wrong, the template needs a change.

## Original numbers and current numbers

Shopify’s [Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) and [LineItem](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) data keeps two sets of values:

| What you want to print | Before returns | Now |
| --- | --- | --- |
| Units of one product | `quantity` (includes removed and refunded units) | `currentQuantity` (leaves them out) |
| Subtotal | `subtotalPriceSet` | `currentSubtotalPriceSet` |
| Discounts | `totalDiscountsSet` | `currentTotalDiscountsSet` |
| Tax | `totalTaxSet`, `taxLines` | `currentTotalTaxSet`, `currentTaxLines` |
| Shipping | `shippingLine` | `currentShippingPriceSet` |
| Order total | `totalPriceSet` | `currentTotalPriceSet` |

There’s also `originalTotalPriceSet`, the total at the moment the order was created. Shopify suggests comparing it with the current total after edits, returns or refunds.

The trouble starts when a template mixes the two columns: current lines with an old total, or old lines with a current total. Pick one column and use it for the whole invoice. For an invoice after an edit, that’s nearly always the right-hand one.

Two more fields tell you about money still to move:

- `totalOutstandingSet` is the amount not yet settled. Above zero, the customer owes you. Below zero, you owe them.
- `totalRefundedSet` is what you’ve already refunded.

## Match what you see to the cause

| On the invoice | Likely cause |
| --- | --- |
| Removed item still listed at its old quantity | The line prints `quantity` |
| Removed item listed at 0 | The line prints `currentQuantity`, but nothing skips the zero lines |
| Lines right, total old | The total uses `totalPriceSet` or `originalTotalPriceSet` |
| Everything right, but no balance shown | The template never prints `totalOutstandingSet` |
| Line total too high after some units were removed | The line prints a total that includes removed units, such as `originalTotalSet` |

That last one is easy to miss. `originalTotalSet` is the line’s total when the order was created. `discountedTotalSet` also includes refunded and removed units.

## Fix a Shopify invoice after order edits in Pixi

Both ways below count as code changes, so printing the template needs Pixi’s **Plus** plan. On other plans, a template with code changes [stops printing](/blog/pixi-template-stopped-printing-after-edit). Not on Plus? Try a different **Final Order** design with your edited order in **Preview**, and see whether it already shows the right numbers.

### Option 1: ask Pixi AI

1. Open **Templates**, click your invoice, then **Customize → Modify with AI**.
2. Ask: *“Use current values after order edits. Print each line’s currentQuantity and skip lines where it’s 0. Use currentSubtotalPriceSet, currentTotalDiscountsSet, currentShippingPriceSet, currentTotalTaxSet and currentTotalPriceSet for the totals. If totalOutstandingSet is above 0, show it as Balance due.”*
3. Preview an edited order and a normal one, then save.

### Option 2: edit the query and Liquid

1. Open the template, click **Customize**, then **Code editor → Query**. Copy the whole query somewhere safe first.
2. At the order level, add the current totals:

```graphql
currentSubtotalPriceSet { presentmentMoney { amount } }
currentTotalDiscountsSet { presentmentMoney { amount } }
currentShippingPriceSet { presentmentMoney { amount } }
currentTotalTaxSet { presentmentMoney { amount } }
currentTotalPriceSet { presentmentMoney { amount } }
totalOutstandingSet { presentmentMoney { amount } }
```

3. Inside the line items, add `currentQuantity`, and `originalUnitPriceSet { presentmentMoney { amount } }` if it isn’t there.
4. Check that the icon next to the **Query** tab turns green.
5. In the **Liquid** tab, find the loop that prints your products. Skip removed lines and use the current quantity:

```liquid
{% if item.currentQuantity > 0 %}
  <tr>
    <td>{{ item.title }}</td>
    <td>{{ item.currentQuantity }}</td>
    <td>{{ item.originalUnitPriceSet.presentmentMoney.amount | times: item.currentQuantity }}</td>
  </tr>
{% endif %}
```

6. Swap the old totals for the current ones, and add the balance:

```liquid
<p>Total: {{ order.currentTotalPriceSet.presentmentMoney.amount }}</p>
{% assign balance = order.totalOutstandingSet.presentmentMoney.amount | plus: 0 %}
{% if balance > 0 %}
  <p>Balance due: {{ balance }}</p>
{% endif %}
```

7. Preview, then save.

Your loop may use another name instead of `item`. Add the same money formatting your template already uses, such as [Pixi’s `money_format` filter](https://pixi.rldocs.com/docs/currency-95ace6f1-125b-4af4-8e28-79c1626c236f).

The line total above is before discounts, so keep the discount row. If you’d rather show discounted prices on each line, read [discounts missing from invoice lines](/blog/pixi-discount-not-showing-on-invoice-line) first. Mixing the two counts a discount twice.

## Add it up once by hand

For Nisha’s order, with tax included in prices and no shipping charge, a correct invoice looks like this:

| Line | Qty | Total |
| --- | --- | --- |
| Rose candle, ₹500 | 3 | ₹1,500 |
| Lavender candle, ₹600 | 2 | ₹1,200 |
| **Total** | | **₹2,700** |
| Paid | | ₹2,300 |
| **Balance due** | | **₹400** |

Do this for one of your own edited orders. Then try one with a discount code and one with a partial refund, because those are where numbers drift apart.

Shopify’s written description of `currentSubtotalPriceSet` mentions taxes, though the name says subtotal. So compare that number with the subtotal on the order page before you rely on it.

## Send the new copy, and collect or refund

An emailed PDF never changes. After an edit:

- **Send the invoice again** with [quick send](/blog/pixi-quick-send-invoice-shopify-admin) or your own email, and tell the customer it replaces the earlier one.
- **If the customer owes money,** Shopify can [send them an invoice with a link to checkout](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products), or you can record a payment you’ve taken. Your PDF only shows the balance.
- **If you owe money,** issue the refund. Shopify is clear that editing the order doesn’t complete it.

## Can you just replace the old invoice?

For a simple order summary, yes. For a tax invoice, it depends on your country. Many tax systems want a credit note or debit note when the value changes after an invoice was issued, not a quiet replacement under the same number.

Ask your accountant what to do for increases and for decreases, and write it down for your team. In India, start with [editing an order after the GST invoice](/blog/edit-shopify-order-after-gst-invoice).

## How Nisha handles it now

Nisha changed the template with Pixi AI and previewed the swapped order. The brass holder was gone, the total was ₹2,700 and the last line read “Balance due: ₹400”. She sent it along with Shopify’s payment link.

She now keeps that order as a test and previews it whenever the template changes. And she edits before the invoice goes out when she can: a swap caught in the first hour is much less work than two versions of an invoice.

If only the shipping line is off, see [shipping doubled or wrong on an invoice](/blog/shipping-wrong-on-shopify-invoice).

Editing because the customer ordered twice? See [combining two orders into one invoice](/blog/combine-shopify-orders-one-invoice).

## FAQ

### Why is a removed item still on my Shopify invoice?

The removed item stays in the order’s history. A template that prints `quantity`, or doesn’t skip lines with a `currentQuantity` of 0, will still show it.

### What’s the difference between totalPriceSet and currentTotalPriceSet?

Shopify describes `totalPriceSet` as the order total before returns, and `currentTotalPriceSet` as the total after them. For what the order is worth now, use the current one.

### Does the invoice I already emailed update after an edit?

No. A PDF is a file, so the customer still has the first version. Send a new one.

### How do I show what the customer still owes?

Print `totalOutstandingSet` when it’s above zero. If it’s below zero, you owe the customer a refund.

### Should refunds appear on the invoice too?

That depends on your accountant. Many stores send a separate refund document. Pixi has refund designs under **Final Order**.

**Related:** [Edited a Shopify Order After the GST Invoice?](/blog/edit-shopify-order-after-gst-invoice) · [Items Missing From a Large Shopify Order’s Invoice?](/blog/shopify-invoice-missing-items-large-orders) · [Discount Not Showing on Invoice Line Items?](/blog/pixi-discount-not-showing-on-invoice-line) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates)
