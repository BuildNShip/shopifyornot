---
title: "Invoice Tax Total Doesn’t Match? Check Shipping Tax"
description: "Invoice tax breakdown short of the order’s tax? Shipping tax is often missing. See where Shopify keeps it, a worked example, and Pixi code that adds it back."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Tax", "Shipping", "Invoice Template", "Australia"]
keywords: ["invoice tax breakdown shipping tax", "invoice tax total wrong shopify", "tax on shipping invoice", "gst on shipping invoice australia"]
readingTime: "7 min read"
cover:
    url: "/blog/invoice-tax-breakdown-shipping-tax.webp"
    alt: "Poster reading “Tax total short?” beside a checklist: products – $15.71; shipping – $1.36; order – $17.07; 1-cent gap – rounding"
---

If your invoice tax breakdown comes up short of the tax on the Shopify order, the missing piece is usually shipping tax. Shopify keeps shipping tax on each shipping line, separate from the tax on products, so a template that adds up product tax alone leaves it out.

A gap of a cent or two is a different problem: rounding. This guide shows how to tell them apart and how to fix the template.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the [Shopify Help Center](https://help.shopify.com/en/manual/taxes/shipping-tax) and shopify.dev on December 22, 2026.** We checked each field name against Shopify’s API reference, but haven’t run this code on a live store. Test it on one order first.

## Why the tax rows don’t add up to the order

*Daniel is a fictional composite, not a real client: we made him up to show a mismatch many Shopify stores run into.*

Daniel sells camping lanterns and headlamps from Melbourne. His prices include GST. His invoice lists the GST on each product and a GST total at the bottom.

His bookkeeper noticed the invoice GST was always a little lower than Shopify’s. The gap was exactly the tax on the delivery charge.

## Does Shopify charge tax on shipping?

In many places, yes, whatever your settings say. Shopify’s [shipping tax page](https://help.shopify.com/en/manual/taxes/shipping-tax) says the **Charge tax on shipping rates** setting affects only countries and regions where tax isn’t calculated automatically. In Australia, Canada, the EU, New Zealand, Norway, Switzerland, the UK and the US, shipping is taxed where applicable regardless of that setting.

Elsewhere, the setting under **Settings → Taxes and duties → Global settings** decides.

If your store includes tax in prices, Shopify’s setting is called **Include sales tax in product price and shipping rate**. So the shipping price on the order already contains its tax, just as product prices do.

## Where Shopify keeps each part of the tax

| Field | What Shopify says it holds |
| --- | --- |
| [`currentTaxLines`](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) on the order | Tax lines applied to **line items**, after returns, totalled for each rate and title |
| `taxLines` on each [shipping line](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShippingLine) | The tax on that shipping charge |
| `taxLines` on each [line item](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) | The tax on that product line, including refunded and removed quantities |
| `taxesIncluded` on the order | Whether prices already include tax |
| [`priceSet`](https://shopify.dev/docs/api/admin-graphql/latest/objects/TaxLine) on a tax line | The tax amount, after discounts |

The trap is in the first row: order-level tax lines cover line items, and so, by Shopify’s description, does `currentTotalTaxSet`. Shipping tax lives on the shipping line, so fetch it from there.

## A worked example

Daniel’s order, with prices that include tax. The example uses a 10% rate, as in [Shopify’s own tax-included example](https://help.shopify.com/en/manual/taxes/include-exclude-taxes). Use the rate shown on your own order’s tax lines.

Shopify’s formula for the tax inside a price is: tax = (rate × price) ÷ (1 + rate). At 10%, that’s the price × 10 ÷ 110.

| Line | Price incl. tax | Tax inside |
| --- | --- | --- |
| Lantern × 1 | $89.95 | $8.18 |
| Headlamp × 2 | $69.90 | $6.35 |
| Batteries × 1 | $12.99 | $1.18 |
| **Products** | **$172.84** | **$15.71** |
| Shipping | $14.95 | $1.36 |
| **Order** | **$187.79** | **$17.07** |

An invoice that only adds up product tax prints $15.71. The order says $17.07. The $1.36 gap is the shipping tax.

### And the one-cent gap?

Look at the headlamps. Worked out on the whole line, $69.90 × 10 ÷ 110 is $6.35. Worked out on one headlamp and then doubled, it’s $3.18 × 2 = $6.36.

| How the template works it out | Product tax | Order tax |
| --- | --- | --- |
| Per line | $15.71 | $17.07 |
| Per unit, then multiplied | $15.72 | $17.08 |

Shopify’s help pages don’t say whether it rounds per unit, per line or per order. So don’t make the template recalculate tax from prices at all. Print the tax amounts Shopify stored on the order, and the totals will match what Shopify charged.

## Diagnose your gap in one minute

Open the order in Shopify admin and compare its tax with the invoice:

| Gap | Likely cause | Fix |
| --- | --- | --- |
| Exactly the shipping tax | Template reads product tax only | Add shipping tax lines (below) |
| One or two cents | Template recalculates tax from prices | Print Shopify’s tax amounts |
| Tax counted twice | Template adds tax on top of tax-inclusive prices | See [shipping wrong on an invoice](/blog/shipping-wrong-on-shopify-invoice) |
| Refunded items still taxed | Template uses tax before returns | Use the current fields, as in [invoices wrong after an edit](/blog/invoice-wrong-after-editing-shopify-order) |

If some products in the order aren’t taxable, the shipping tax may be smaller than the full rate. Shopify’s shipping tax page describes proportional methods for that, so don’t treat a lower shipping tax as an error on its own.

## Add shipping tax to the invoice tax breakdown in Pixi

First check the **Customize template** panel for a tax setting, or preview another **Final Order** design. If neither shows shipping tax, change the code, which needs Pixi’s **Plus** plan for printing.

**With Pixi AI**, open **Customize → Modify with AI** and ask: *“In the tax summary, show each tax line from the order’s currentTaxLines as tax on items, then add the taxLines from every shipping line that isn’t removed as tax on shipping, and show the sum of both as total tax. Use Shopify’s amounts; don’t recalculate tax from prices.”*

**By hand:**

1. Open the template, click **Customize**, then **Code editor → Query**, and copy the query somewhere safe.
2. Add these at the order level. If `shippingLines` is already there, add the `taxLines` part inside it instead of a second copy:

```graphql
taxesIncluded
currentTaxLines {
  title
  ratePercentage
  priceSet { presentmentMoney { amount } }
}
shippingLines(first: 10) {
  nodes {
    title
    isRemoved
    taxLines {
      title
      ratePercentage
      priceSet { presentmentMoney { amount } }
    }
  }
}
```

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, replace the current tax summary rows with:

```liquid
{%- comment -%} Tax on products: one row per rate, as Shopify totals it {%- endcomment -%}
{%- assign item_tax = 0 -%}
{%- for tax in order.currentTaxLines -%}
  {%- assign amount = tax.priceSet.presentmentMoney.amount | plus: 0 -%}
  {%- assign item_tax = item_tax | plus: amount -%}
  <tr><td>{{ tax.title }} {{ tax.ratePercentage }}% on items</td><td>{{ amount }}</td></tr>
{%- endfor -%}

{%- comment -%} Tax on shipping: added up from every shipping line still on the order {%- endcomment -%}
{%- assign ship_tax = 0 -%}
{%- for line in order.shippingLines.nodes -%}
  {%- unless line.isRemoved -%}
    {%- for tax in line.taxLines -%}
      {%- assign ship_tax = ship_tax | plus: tax.priceSet.presentmentMoney.amount -%}
    {%- endfor -%}
  {%- endunless -%}
{%- endfor -%}
{%- if ship_tax > 0 -%}
  <tr><td>Tax on shipping</td><td>{{ ship_tax | round: 2 }}</td></tr>
{%- endif -%}

{%- comment -%} The total of both; round to remove tiny decimal leftovers {%- endcomment -%}
<tr>
  <td>Total tax{% if order.taxesIncluded %} (included in prices){% endif %}</td>
  <td>{{ item_tax | plus: ship_tax | round: 2 }}</td>
</tr>
```

5. Add your template’s money formatting, preview a real order, then save.

With tax-inclusive prices, keep the “included” wording, and don’t add the tax total to the grand total again.

One limit: Shopify describes `currentTaxLines` as after returns, but the shipping line’s tax lines carry no such note. If you refund shipping, check that order by hand.

## Test four orders

Try paid shipping, free shipping (the shipping row should disappear), a product bought in quantity two, and an order with a refunded item. Each time, the invoice’s total tax should match the Shopify order page to the cent.

## What Daniel’s invoices show now

His tax summary now has three rows: GST on items, GST on shipping and total GST. His test order matched the order page at $17.07.

**Related:** [Shipping Doubled or Wrong on a Shopify Invoice](/blog/shipping-wrong-on-shopify-invoice) · [Invoice Totals Wrong After Editing a Shopify Order?](/blog/invoice-wrong-after-editing-shopify-order) · [Discount Not Showing on Invoice Line Items?](/blog/pixi-discount-not-showing-on-invoice-line) · [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi)
