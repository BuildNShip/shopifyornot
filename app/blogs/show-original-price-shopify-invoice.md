---
title: "Show the Original Price and Savings on a Shopify Invoice"
description: "Show the compare at price on a Shopify invoice with a “You saved” line, or fix one that prints the wrong price. Which field is which, with Pixi code to copy."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoice Template", "Compare-at Price", "Discounts"]
keywords: ["show compare at price on invoice", "shopify invoice original price", "you saved on invoice shopify", "invoice shows wrong price shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/show-original-price-shopify-invoice.webp"
    alt: "Poster reading “Was $40, now $30” beside a checklist: original – $40; paid – $30; saved – $10; test – one order"
---

To show the compare at price on an invoice, your template has to read it from the product’s variant and print it beside the price the customer paid. It’s a separate number from the order’s own prices, and that’s also why some invoices show the wrong one.

There’s a catch. The variant holds today’s compare-at price, so an old invoice can change when you print it again. If you only want to show a discount code or automatic discount, use the order’s own prices, which don’t have that problem.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name against Shopify’s API reference, but haven’t run this code on a live store. Test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha put a candle on sale: compare-at price ₹800, price ₹600. A regular customer bought two with a 10% code and paid ₹1,080.

The invoice said ₹600 each, with ₹120 off at the bottom. “I thought these were ₹800 candles,” the customer wrote. Nisha wanted the invoice to say what the product page had said, and to show the full saving.

## Which price is which?

Four different prices can end up on an invoice. This is Nisha’s order:

| Price | Shopify field | Per candle | Saved on the order? |
| --- | --- | --- | --- |
| “Was” price | `variant.compareAtPrice` | ₹800 | No, it’s the variant’s value now |
| Product’s price today | `variant.price` | ₹600 | No, it’s the variant’s value now |
| Price at the time of the order, before discounts | `originalUnitPriceSet` | ₹600 | Yes |
| Price after every discount | `discountedUnitPriceAfterAllDiscountsSet` | ₹540 | Yes |

The first two belong to the [product variant](https://shopify.dev/docs/api/admin-graphql/latest/objects/ProductVariant). The last two belong to the [order’s line item](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem).

Notice that `originalUnitPriceSet` isn’t the “original price” on your sale tag. It means the price before discounts, and Shopify doesn’t treat a sale price as a discount. Only the sale price [is shown at checkout](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing).

There’s one more field, `discountedUnitPriceSet`, which leaves out order-level and code discounts. If that’s what you’re missing, read [discounts not showing on invoice lines](/blog/pixi-discount-not-showing-on-invoice-line).

## If the invoice shows the wrong price

| What you see | Likely cause | Print instead |
| --- | --- | --- |
| ₹800, but the customer paid less | The template prints the compare-at price as the price | `originalUnitPriceSet` |
| Old invoices change when you change a price | The template prints `variant.price` | `originalUnitPriceSet` |
| ₹600, but the customer paid ₹540 | The price is before discounts | `discountedUnitPriceAfterAllDiscountsSet` |
| The “was” price is blank | The variant has no compare-at price now, or the variant was deleted | Nothing. Hide the line |

If the order was edited after checkout, the cause may be different. See [wrong totals after an order edit](/blog/invoice-wrong-after-editing-shopify-order).

## Should you show the “was” price at all?

It helps retail customers who buy in a sale and compare the invoice with the product page. Leave it out when:

- **It’s a wholesale invoice.** The buyer needs the price they agreed, and a third number adds questions.
- **The invoice is in another currency.** Shopify gives `compareAtPrice` in your store’s own currency. Printed beside a price in dollars or euros, it would be nonsense.
- **You change sale prices often.** Reprints won’t match the first copy.
- **The “was” price isn’t one you really charged.** Rules on price claims differ by country, so ask before you put one on a document.

## Show the compare at price on the invoice in Pixi

Look in the **Customize template** panel first. Our docs don’t list a compare-at setting, so you’ll probably need one of these. Both count as code changes, and printing a template with code changes needs the **Plus** plan. On lower plans [the template stops printing](/blog/pixi-template-stopped-printing-after-edit).

### Option 1: ask Pixi AI

1. In Pixi, open **Templates**, click your invoice, then **Customize → Modify with AI**.
2. Paste: *“On each line, show the variant’s compareAtPrice struck through when it’s higher than the price the customer paid. Print discountedUnitPriceAfterAllDiscountsSet as the price paid. Under the item name add ‘You saved’ with the difference times the quantity. Hide both when there’s no compare-at price.”*
3. Preview a sale order and a full-price order, then save.

### Option 2: edit the query and Liquid

1. Open the template, click **Customize**, then **Code editor → Query**. Copy the query somewhere safe.
2. Inside the line items, add any of these that aren’t there:

```graphql
quantity
originalUnitPriceSet { presentmentMoney { amount } }
discountedUnitPriceAfterAllDiscountsSet { presentmentMoney { amount } }
variant { compareAtPrice }
```

If your query already has a `variant { ... }` part, put `compareAtPrice` inside that one.

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, find the loop that prints your products. Where the unit price prints, use:

```liquid
{% assign was = item.variant.compareAtPrice | plus: 0 %}
{% assign paid = item.discountedUnitPriceAfterAllDiscountsSet.presentmentMoney.amount | plus: 0 %}

{% if was > paid %}
  <s>{{ was }}</s>
{% endif %}
{{ paid }}

{% if was > paid %}
  {% assign saved = was | minus: paid | times: item.quantity %}
  <div>You saved {{ saved }}</div>
{% endif %}
```

5. Preview, then save.

Your loop may use another name instead of `item`, so match it. Add the money formatting your template already uses, such as [`money_format`](https://pixi.rldocs.com/docs/currency-95ace6f1-125b-4af4-8e28-79c1626c236f), to each amount. The `plus: 0` part turns the price from text into a number, so that the comparison works.

If you edit or refund orders, use `currentQuantity` in place of `quantity`, in the query and in the Liquid.

### Check the maths

For Nisha’s order the line should read:

| Part | Working | Amount |
| --- | --- | --- |
| Was | ₹800 × 2 | ₹1,600 |
| Paid | ₹540 × 2 | ₹1,080 |
| **You saved** | ₹260 × 2 | **₹520** |

Of that ₹520, ₹400 is the sale price and ₹120 is the code.

Two things to watch:

- **Don’t subtract it twice.** “You saved” is information. If your lines now show the price after discounts, a **Discount** row above the total has to go, or be marked as already included.
- **Rounding.** Shopify calls the discounted unit price approximate. With three items and an odd discount, the unit price times the quantity can be slightly off.

## A safer version: show only the discount

Want an invoice that never changes on a reprint? Leave out the variant and compare the order’s own two prices:

```liquid
{% assign before = item.originalUnitPriceSet.presentmentMoney.amount | plus: 0 %}
{% assign paid = item.discountedUnitPriceAfterAllDiscountsSet.presentmentMoney.amount | plus: 0 %}
{% if before > paid %}<s>{{ before }}</s>{% endif %} {{ paid }}
```

Nisha’s line would read ₹600 struck through, then ₹540. It works in the customer’s currency too, but says nothing about the ₹800.

## Where Shopify does keep the old compare-at price

The order’s line item has no compare-at field in the API. But the order export does. Its **Lineitem compare-at price** column holds [the compare-at price from when the order was placed](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders), even if you change the product later. It can be empty for some orders, such as those using fixed market prices.

So for a question about last year’s sale, look in the export instead of reprinting the invoice.

**No app?** Shopify’s own [invoice templates](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) list `compare_at_price` on the variant, and `original_price` and `final_price` on the line item. `final_price` includes line-level discounts, so check how a whole-order code prints.

**Selling in India?** From January 1, 2027, [amended e-commerce rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759) define the “prior price” in an announced sale as the lowest price you offered in the previous 30 days. Check that your compare-at price fits before you print it. On a GST invoice the “was” price is often the MRP, and the discount affects how the taxable value reads. Use [showing MRP and discount on a GST invoice](/blog/mrp-discount-on-gst-invoice) instead.

## How Nisha handles it now

Nisha used the full version on her retail invoice. The two-candle order now reads ₹800 struck through, ₹540, “You saved ₹520”.

She also changed when the PDF goes out. It’s emailed on the day of the order, while the sale price is still on the product, and that emailed copy is the one she files. When the sale ended she cleared the compare-at price, and a test reprint showed no saving at all, just as expected.

## FAQ

### Why doesn’t my invoice show the compare-at price?

It isn’t part of the order’s prices. The template has to ask for the variant’s `compareAtPrice` and print it.

### Why does my invoice show the compare-at price as the price?

The template is printing the wrong field. Replace it with `originalUnitPriceSet`, or with `discountedUnitPriceAfterAllDiscountsSet` for the price after all discounts.

### Will old invoices change if I change the compare-at price?

If you print them again, yes, because the template reads the current value. PDFs you’ve already sent or saved don’t change.

### Can I show savings from a discount code only?

Yes. Compare `originalUnitPriceSet` with `discountedUnitPriceAfterAllDiscountsSet`. Both are saved with the order.

**Related:** [Discount Not Showing on Invoice Line Items?](/blog/pixi-discount-not-showing-on-invoice-line) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Invoice Totals Wrong After Editing a Shopify Order?](/blog/invoice-wrong-after-editing-shopify-order) · [Show MRP and Discount on a GST Invoice](/blog/mrp-discount-on-gst-invoice)
