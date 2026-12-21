---
title: "Set Order Minimums and Purchase Limits on Shopify"
description: "Shopify minimum order and purchase limits explained: the add-to-cart limit, B2B quantity rules, checkout rules and discount minimums, with which plans can use each."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Checkout", "Discounts", "B2B", "Store Economics"]
keywords: ["shopify minimum order", "shopify limit quantity per customer", "shopify maximum order quantity", "minimum order value shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-order-minimums-purchase-limits.webp"
    alt: "Poster-style cover: “Set limits that hold” beside a $25 minimum order, a maximum of 2 per order, a case of 6, and a note to say it before checkout"
---

A Shopify minimum order or purchase limit sounds like one setting, but Shopify spreads it across several features: a store-wide add-to-cart limit, quantity rules for B2B catalogs, checkout rules from apps, and minimum requirements on discounts. Each covers a different case, and some only limit a discount, not the order.

This playbook starts with why you’d set a limit, then what Shopify supports natively, which plans can use it, and what needs an app or theme code.

**Shopify documentation checked December 10, 2026.** Facts below come from Shopify’s [add-to-cart limit](https://help.shopify.com/en/manual/checkout-settings/add-to-cart-limit), [checkout customization](https://help.shopify.com/en/manual/checkout-settings/checkout-customization), [B2B quantity rules](https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing), [B2B features by plan](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) and [amount off discount](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) pages, and the [Cart and Checkout Validation Function API](https://shopify.dev/docs/api/functions/latest/cart-and-checkout-validation).

## Why set an order minimum or a purchase limit?

There are three common reasons, and each points to a different tool:

| Goal | What you want to limit | Usual tool |
| --- | --- | --- |
| Small orders lose money | Order value | Checkout rule, or pricing shipping to cover it |
| Resellers clear out a drop or sale | Units per product, per order or per customer | Add-to-cart limit or checkout rule |
| Wholesale buyers must buy in cases | Units per product, in multiples | B2B quantity rules |

A limit set for the wrong reason frustrates normal customers and doesn’t stop the people you were worried about.

## Is a small order actually losing money?

This example is illustrative. A store has a 50% product margin, and each order carries $8 of costs that don’t change with order size: packing, plus the part of shipping the customer doesn’t pay.

| Order subtotal | Gross profit (50%) | Per-order costs | Contribution |
| --- | --- | --- | --- |
| $12 | $6.00 | $8.00 | −$2.00 |
| $16 | $8.00 | $8.00 | $0.00 |
| $25 | $12.50 | $8.00 | $4.50 |
| $40 | $20.00 | $8.00 | $12.00 |

Here orders under $16 lose money. That’s the floor for any minimum order value. Run the same table with your margin and per-order costs; our [discount break-even guide](/blog/shopify-discount-break-even-math) uses the same idea for discounts.

## How do you limit quantity per order on Shopify?

Shopify has a built-in **Add-to-cart limit**. According to Shopify’s [add-to-cart limit page](https://help.shopify.com/en/manual/checkout-settings/add-to-cart-limit), it caps how many of each product a customer can add to the cart in one order, and the cap applies to each variant independently. It’s on by default, and you change it in **Settings → Checkout → Advanced preferences → Add-to-cart limit**.

Worth knowing:

- It’s one number for the whole store, not per product.
- With fewer than 250 sales, Shopify suggests a default of 50; with more, it suggests a limit based on your order data.
- It doesn’t apply to POS carts, draft orders, B2B catalog products with their own quantity rules, customers logged in with a B2B profile, products without inventory tracking, or products set to continue selling when out of stock.
- Shopify warns that a limit set too low can hurt sales.

So it’s a safety net against extreme quantities, not a tool for “two per customer on this drop”.

## Can you set a minimum or maximum per product?

For B2B, yes. Shopify’s [quantity rules](https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing) let you set a **minimum**, **maximum** and **increment** per product or variant in a B2B catalog, plus volume pricing with up to 10 price breaks per product. Shopify’s [B2B features by plan](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) lists quantity rules and quantity price breaks on Basic, Grow, Advanced and Plus. Shopify [B2B](https://help.shopify.com/en/manual/b2b) isn’t available on Starter or Retail.

Two details from the docs: customers can’t combine variants to meet a minimum (5 gray and 5 blue hats don’t meet a 10-hat minimum), and your theme should show the minimum on the product page.

These rules are set in B2B catalogs. For limits on ordinary retail customers, you need a checkout rule.

## What are Shopify checkout rules?

Checkout rules come from apps that support cart and checkout validation. Shopify’s [checkout customization page](https://help.shopify.com/en/manual/checkout-settings/checkout-customization) says they can enforce rules at checkout, such as limiting product quantities, and that you manage them in **Settings → Checkout**, where you can add, activate, deactivate or delete them.

Who can use them:

- **Public apps built with Shopify Functions** (from the Shopify App Store) are available on the **Basic plan or higher**.
- **Custom apps built with Shopify Functions** are **Shopify Plus only**.

Shopify’s developer docs for the [Cart and Checkout Validation Function API](https://shopify.dev/docs/api/functions/latest/cart-and-checkout-validation) list use cases including order minimums and maximums for B2B locations and quantity limits during a flash sale. They also say validation errors always block checkout, the rules apply to express checkouts such as Shop Pay, Apple Pay and Google Pay, and a store can have up to 25 validation functions active.

Two settings to check:

- **Block checkout if app experiences a problem.** By default, if the rule fails to run, checkout continues without it. Turn this on if you’d rather stop the order.
- **Draft orders.** Shopify says validation rules also apply to draft orders by default, but you can override them on a draft before completing it.

“One per customer, ever” across separate orders is harder than one per order. Shopify doesn’t offer it as a native setting, so it depends on what your checkout rule app supports.

## Does a discount minimum stop small orders?

No. A minimum on a discount only limits the discount. Shopify’s [amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) offer **Minimum purchase amount** or **Minimum quantity of items** to qualify, and a limit of one use per customer. A shopper below the minimum can still check out, just without the discount.

That’s still useful. If small orders only lose money when discounted, a discount minimum is the right fix. Our [discount stacking guide](/blog/shopify-discount-stacking) covers what happens when discounts combine.

## Minimum order value, free-shipping threshold or small-order fee?

They solve the same problem in different ways:

| Option | What the shopper sees | Native in Shopify? |
| --- | --- | --- |
| Minimum order value | Can’t check out below it | Needs a checkout rule app |
| Free-shipping threshold | Pays shipping below it | Yes, on [shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) |
| Higher shipping on small orders | Pays more shipping below an amount | Yes, with order amount rate tiers |
| A separate small-order fee line | A fee at checkout | Needs an app or customization |

A hard minimum turns away the order. A threshold or tiered shipping lets the shopper choose. Our guide to [choosing a free-shipping threshold](/blog/shopify-free-shipping-threshold) covers the margin math, and [cart add-ons that close the free-shipping gap](/blog/shopify-cart-add-ons-free-shipping-gap) help shoppers get there.

If you tier shipping, Shopify’s [shipping rates page](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) advises leaving the highest tier’s maximum empty. Otherwise an order above it gets no rate and a shipping error at checkout.

## How should you tell customers about limits?

Say it before checkout. A rule the shopper only meets on the payment step feels like an error.

1. Show quantity limits near the quantity picker.
2. Show a minimum order value in the cart, with the amount still needed.
3. Put the rule in your shipping or FAQ page, with the reason (“so everyone gets a chance at this drop”).
4. Test a cart that breaks each rule and read the message as a customer would.

If shoppers start leaving at checkout after you add a limit, our guide to [abandoned cart vs abandoned checkout](/blog/shopify-abandoned-cart-vs-checkout) explains what you can see and measure.

## Mistakes to avoid

- **Using a discount minimum to stop small orders.** It only limits the discount.
- **Relying on the add-to-cart limit for drops.** It’s one store-wide number and skips several cart types.
- **Leaving “block checkout on app problem” off for a hard rule.** A failed rule otherwise lets the order through.
- **Setting a minimum without the math.** Find the order size where you break even first.
- **Hiding limits until checkout.** Show them on the product page and cart.

For how discounts affect that total, see [minimum spend before or after discounts](/blog/shopify-minimum-spend-before-after-discount).

For a limit on the saving itself, see [20% off, up to $50](/blog/shopify-maximum-discount-amount-cap).

## FAQ

### Can I set a minimum order amount on Shopify without an app?

Not as a hard block for retail customers. You can use a free-shipping threshold or tiered shipping rates natively; a hard minimum needs a checkout rule app.

### How do I limit quantity per customer on Shopify?

Per order, use the add-to-cart limit or a checkout rule app. Across separate orders, it depends on what a checkout rule app supports.

### Do checkout rules need Shopify Plus?

Not for public apps from the Shopify App Store, which work on Basic and higher. Custom apps built with Shopify Functions need Plus.

### Are B2B quantity rules only on Plus?

No. Shopify lists quantity rules and price breaks on Basic, Grow, Advanced and Plus.

### Does a discount minimum stop small orders?

No. It only decides whether the discount applies.

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
