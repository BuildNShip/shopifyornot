---
title: "Shipping Doubled or Wrong on a Shopify Invoice"
description: "Shipping wrong on a Shopify invoice? Find out why it prints twice, ignores a discount or adds tax again, which Shopify field to use, and how to fix the template."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Shipping", "Invoice Template", "Tax"]
keywords: ["shipping wrong on shopify invoice", "shipping charged twice on invoice", "free shipping showing on invoice", "shipping tax on invoice shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shipping-wrong-on-shopify-invoice.webp"
    alt: "Poster reading “Shipping prints wrong?” beside a checklist: order page – $8; invoice – $16; lines – count them; fix – right field"
---

When shipping is wrong on a Shopify invoice but right on the order page, the template is printing the wrong shipping field, or printing two of them. Compare the invoice with the order first. If the order is right, switch the template to the shipping price after discounts and refunds, and print it once.

If the order page shows the same number, the template is fine and the charge itself needs a look.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name against Shopify’s API reference, but haven’t run this code on a live store. Test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer bought two candles that were in stock and a holder on pre-order. Checkout split them into two shipments, at ₹80 and ₹60, for ₹140 in all.

Her invoice had three shipping rows: ₹80, ₹60, and then “Shipping ₹140”. The total was right, but the customer added up the page and wrote: “Why have I paid ₹280 for delivery?”

## First, compare with the order page

Open the order in Shopify admin and write down four things: each shipping method, the shipping discount, the tax, and anything refunded. Then find your problem here.

| On the invoice | Likely cause | What to do |
| --- | --- | --- |
| Two shipping rows with different names | The order has two shipping charges | It may be correct. Check the sum |
| The same amount twice | The template prints each shipping method and a shipping total | Keep one |
| An old method still shows after an edit | The template asks for removed shipping lines | Skip the removed ones |
| Full price, though shipping was discounted or free | The template prints the price before discounts | Use the discounted price |
| “Free”, though the customer paid something | The template prints “Free” whenever there’s a discount | Print the amount, not a word |
| Shipping still there after you refunded it | The template prints the price before refunds | Use the current price |
| Tax looks added twice | Shipping already includes tax | See the tax section |

## Why an order can have two shipping charges

Two rows aren’t always a mistake. Shopify’s checkout [splits an order into several shipments](https://help.shopify.com/en/manual/checkout-settings/split-shipping) when it has pre-orders, subscriptions, or products from different locations or shipping profiles. The customer picks a method for each, and in some cases the prices are added together.

You can also cause it yourself. Shopify [doesn’t recalculate shipping when you edit an order](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations), but you can add a custom shipping charge.

If you didn’t want customers to pay twice, fix your shipping profiles. No template can.

## Which shipping field should the invoice print?

| Field | What Shopify says it holds |
| --- | --- |
| [`shippingLines`](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) | Each shipping method on the order |
| `shippingLine` | One summary of all shipping costs |
| `currentShippingPriceSet` | Shipping now, after refunds and discounts |
| [`originalPriceSet`](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShippingLine) | One method’s price, before discounts |
| `discountedPriceSet` | One method’s price after discounts, including free shipping |
| `currentDiscountedPriceSet` | One method’s price after discounts and refunds |
| `isRemoved` | Whether this shipping line was removed |

`shippingLines` is the list and `shippingLine` is the summary. Print one or the other, never both.

Be careful with `totalShippingPriceSet` too. Despite the name, Shopify’s description talks about costs returned to the customer. Use `currentShippingPriceSet`.

Removed lines are left out by default. They only come back if the query says `includeRemovals: true`, so look for those words if an old method won’t go away.

## Discounted and free shipping

For free shipping, `originalPriceSet` still says ₹80 while `discountedPriceSet` says 0.

Partly discounted shipping goes wrong the other way. Say shipping is ₹150 and a discount takes ₹100 off. The customer paid ₹50. A template that prints “Free” for any shipping discount hides that ₹50, and the lines no longer add up.

Sometimes the full price is right, though. A free shipping discount can [exclude rates over a certain amount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping). If the customer chose a method above your limit, they did pay for it.

## Shipping tax: is it already inside?

Look at `taxesIncluded` on the order. When it’s true, Shopify says the shipping price fields include tax. When it’s false, they’re before tax.

Here’s an example with a tax rate of 18% and prices that include tax:

| | Price charged | Tax inside | Before tax |
| --- | --- | --- | --- |
| Candles | ₹1,180 | ₹180 | ₹1,000 |
| Shipping | ₹118 | ₹18 | ₹100 |
| **Total** | **₹1,298** | **₹198** | **₹1,100** |

To find the tax inside a price, multiply by the rate and divide by 100 plus the rate: 118 × 18 ÷ 118 = 18.

A correct invoice shows ₹1,100 plus ₹198, or ₹1,298 “including ₹198 tax”. The mistake is ₹1,298 plus ₹198, which gives ₹1,496.

Two more things to check:

- **Shipping tax missing.** Each shipping line has its own `taxLines`. Shopify describes the order’s `taxLines` as covering line items, so compare your tax rows with `totalTaxSet`, the order’s total tax.
- **An odd rate on shipping.** In the UK and EU, an order with products at different VAT rates gets [a weighted average rate on shipping](https://help.shopify.com/en/manual/taxes/shipping-tax).

In India, start with [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## Fix shipping on a Shopify invoice in Pixi

First look for a shipping setting in the **Customize template** panel, or preview the order with another **Final Order** design. If neither helps, use one of these. Both are code changes, so printing needs the **Plus** plan.

### Option 1: ask Pixi AI

Open the template, click **Customize → Modify with AI**, and paste:

*“Show one row for each shipping line that isn’t removed, with its title and currentDiscountedPriceSet. If the order has more than one, don’t add another shipping total under them. If the amount is 0, print Free. Never use originalPriceSet as the charge.”*

### Option 2: edit the query and Liquid

1. Open the template, click **Customize**, then **Code editor → Query**. Copy the query somewhere safe.
2. At the order level, add what’s missing:

```graphql
taxesIncluded
currentShippingPriceSet { presentmentMoney { amount } }
shippingLines(first: 10) {
  nodes {
    title
    isRemoved
    originalPriceSet { presentmentMoney { amount } }
    currentDiscountedPriceSet { presentmentMoney { amount } }
  }
}
```

If `shippingLines` is already in the query, add the fields inside it. Don’t add it twice.

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, delete every row that prints shipping now, and add one block:

```liquid
{% for line in order.shippingLines.nodes %}
  {% unless line.isRemoved %}
    {% assign ship = line.currentDiscountedPriceSet.presentmentMoney.amount | plus: 0 %}
    <tr>
      <td>Shipping: {{ line.title }}</td>
      <td>{% if ship > 0 %}{{ ship }}{% else %}Free{% endif %}</td>
    </tr>
  {% endunless %}
{% endfor %}
```

5. Add your template’s own money formatting, preview, then save.

Prefer a single row? Skip the loop and print `order.currentShippingPriceSet.presentmentMoney.amount` once.

A fully refunded charge also comes out as 0, so this code would call it “Free”. If you refund shipping often, print the 0 instead.

Use these with the order’s current subtotal and total, as explained in [invoices that are wrong after an order edit](/blog/invoice-wrong-after-editing-shopify-order).

## Test these five orders

1. Paid shipping, nothing special
2. Free shipping
3. Partly discounted shipping
4. Two shipments
5. Refunded shipping

Add up each page by hand: products, minus discounts, plus shipping, plus tax if it isn’t included. It should match the current total in Shopify.

## How Nisha handles it now

Nisha deleted the extra total and kept the two named rows, ₹80 and ₹60. She sent the customer a new copy with one line: “You paid ₹140 in all, for two parcels.”

She keeps that split order as a test for template changes. She also gave her pre-order rate a clearer name.

If the tax total is short by the shipping tax, see [adding shipping tax to the invoice breakdown](/blog/invoice-tax-breakdown-shipping-tax).

## FAQ

### Why does shipping appear twice on my Shopify invoice?

Either the order has two shipping charges, or the template prints the methods and their total. Check the order page to see which.

### Why does my invoice show shipping when the customer got it free?

The template is printing the price before discounts. Use `discountedPriceSet` or `currentDiscountedPriceSet` instead of `originalPriceSet`.

### Is tax included in the shipping price?

If `taxesIncluded` is true on the order, yes. Then show the tax as “included”, and don’t add it to the total again.

### Can I correct shipping on an invoice I’ve already sent?

Fix the template, then send a new copy and say it replaces the first. If it’s a tax invoice, ask your accountant whether you need a credit note instead.

**Related:** [Invoice Totals Wrong After Editing a Shopify Order?](/blog/invoice-wrong-after-editing-shopify-order) · [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [Free Shipping Discount Not Applying? Check These](/blog/shopify-free-shipping-discount-not-working) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates)
