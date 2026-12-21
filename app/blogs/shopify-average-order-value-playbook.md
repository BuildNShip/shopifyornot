---
title: "How to Raise Average Order Value on Shopify"
description: "Read Shopify AOV the right way, pair it with margin and conversion, then pick one lever: product page, cart, checkout or after purchase. With a decision table."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Upsells", "Store Economics"]
keywords: ["increase average order value shopify", "shopify aov", "shopify upsell strategy", "raise order value"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-average-order-value-playbook.webp"
    alt: "Poster-style cover: “Bigger orders, same shoppers” beside where order value grows: product page, cart, checkout on Plus, and after purchase"
---

To increase average order value on Shopify, you need three things before any app: a clear reading of the number, a margin check, and one lever chosen for where your shoppers actually hesitate. Most AOV advice skips straight to the lever.

This guide is the hub for our store playbooks on discounts, bundles and upsells. It covers how Shopify calculates AOV, why the number can mislead you, the five places you can act, and how to run one test at a time.

**Shopify documentation checked December 10, 2026.** Definitions come from Shopify’s [sales reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) and [order reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/order-reports) documentation.

## How does Shopify calculate average order value?

Shopify has an **Average order value over time** report in its sales reports. The Help Center defines AOV as gross sales minus discounts, divided by the number of orders, with adjustments excluded from both. Gross sales there means product price times quantity, before taxes, shipping, discounts and sales reversals.

So Shopify’s AOV:

- **excludes** shipping and taxes,
- **is reduced by** discounts,
- **is not reduced by** returns, because sales reversals sit outside gross sales and adjustments are excluded.

Two related numbers help. The **Orders over time** report in the [order reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/order-reports) includes **Average units ordered**, the average number of product units per order. And the **Items bought together** report shows the product combinations customers most often buy in one order, counting processed orders only, not carts.

If AOV rises, check which one moved: more units per order, or pricier units.

## Why AOV alone can mislead

AOV is a ratio, so it can rise while the business gets worse.

- **A discount can raise AOV and cut profit.** A “spend $100, save $15” offer may push baskets past $100 while giving away more than the extra items earn. Run the numbers in our [discount break-even guide](/blog/shopify-discount-break-even-math).
- **Fewer small orders raise AOV too.** If a high free-shipping threshold scares off small baskets, AOV goes up and total orders go down.
- **Product mix shifts it.** A month with more sales of a pricey item lifts AOV without any change you made.

Pair AOV with two other numbers every time: conversion rate, and gross profit. Shopify’s [profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports), such as **Gross profit by product** and **Profit margin by order**, only report profit for items that had a cost per item recorded when they sold. Add costs to your products first, or those reports stay empty.

A simple check: gross profit per session. If AOV rose but gross profit per visitor didn’t, the change didn’t help.

## The five levers, by where they act

Every AOV tactic works at one point in the shopping journey. Choose the point first, then the tactic.

### 1. Product page: quantity breaks and bundles

This is where the shopper decides how much to buy.

- **Quantity breaks** reward buying more of the same item. Shopify’s [Buy X get Y discount](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) can require a minimum quantity of items. For tiered pricing shown on the page, see [volume and quantity discounts](/blog/shopify-volume-quantity-discounts).
- **Bundles** group items that go together. [Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) is a free first-party app, available on all plans, for fixed bundles and multipacks. Read [when to use bundles](/blog/when-to-use-shopify-bundles) before building one.
- **Complementary products.** The Shopify Search & Discovery app lets you pick up to 10 [complementary products](https://help.shopify.com/en/manual/online-store/search-and-discovery/product-recommendations) per product, shown on product pages in compatible themes.

### 2. Cart: goals, recommendations and gifts

The cart is where shoppers check the total, so a visible goal works here.

- **Free-shipping goals.** Shopify has [free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types). Set the threshold with our [free-shipping threshold guide](/blog/shopify-free-shipping-threshold).
- **Spend-more tiers.** An [amount off discount](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) can carry a minimum purchase amount, which counts product prices only. See [spend more, save more](/blog/shopify-tiered-discount-spend-more-save-more).
- **Free gifts.** A Buy X get Y discount can make the “get” item free, but customers must add it to the cart themselves. Our [free gift with purchase guide](/blog/shopify-free-gift-with-purchase) covers the options.
- **In-cart recommendations.** See [cart upsells and free gifts](/blog/shopify-cart-upsells-free-gifts).

### 3. Checkout: Shopify Plus only

According to Shopify’s [checkout extensibility documentation](https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility), apps that customize the information, shipping and payment pages are available on Shopify Plus only. If you’re not on Plus, skip this lever. If you are, read our [checkout upsell guide](/blog/shopify-checkout-upsell).

### 4. After purchase: post-purchase page

Shopify’s developer docs describe a [post-purchase page](https://shopify.dev/docs/apps/build/checkout/product-offers/post-purchase) that appears after the order is confirmed and before the Thank you page. It has limits worth knowing:

- It isn’t shown for wallet or installment payments, such as Apple Pay, Google Pay, Klarna or Affirm, or for purchases made with a gift card or any non-credit-card method.
- Orders must come through the Online Store sales channel.
- A customer can accept at most three post-purchase offers per checkout.

Automatic discounts created in the Shopify admin don’t apply on the post-purchase page, according to the [automatic discounts documentation](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts). See our [post-purchase upsell guide](/blog/shopify-post-purchase-upsell).

### 5. After purchase: Thank you page

Apps that customize the Thank you and Order status pages are available on Basic and higher, per the [checkout extensibility documentation](https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility). An offer here is a soft ask after the order is done. See the [thank-you page upsell guide](/blog/shopify-thank-you-page-upsell).

## Which lever should you try first?

| If your store looks like this | Try this first | Why |
| --- | --- | --- |
| Consumables people reorder (coffee, skincare refills) | Quantity breaks on the product page | The customer already wants more of the same item |
| Items that are used together | A fixed bundle, or complementary products | Check **Items bought together** for real pairs |
| Typical basket just under your shipping cost break point | A free-shipping goal in the cart | The extra item can pay for the shipping |
| Many single-item orders of a low-priced product | A spend-more tier or free gift in the cart | Gives a reason to add a second item |
| Customers pay mostly by card on the Online Store | A post-purchase offer | Wallet and installment payments won’t see it |
| You’re on Shopify Plus with a busy checkout | A checkout upsell | Only Plus can add apps to those checkout pages |
| Discounts already eat most of your margin | Bundles or gifts, not more % off | Read the [break-even math](/blog/shopify-discount-break-even-math) first |

If you can’t decide between two, our guide to [prioritizing conversion work](/blog/prioritize-shopify-conversion-work) helps rank them.

## Where tools fit

Shopify’s own features cover a lot: discounts, Shopify Bundles and Search & Discovery. Apps add things like tiered quantity displays, cart drawers with progress bars, and post-purchase offers. We’ve written guides for the Hype apps: [Hype Discounts](/blog/hype-discounts-review), [Hype Bundles](/blog/hype-bundles-review), [Hype Cart Drawer](/blog/hype-cart-drawer-review) and [Hype Upsell](/blog/hype-upsell-review). Hype’s apps are third-party; we don’t build them or have any tie to their developer. Use whatever fits your store.

## Run one test at a time

Changing three things in one week makes the result unreadable. A simple routine:

1. **Write down the baseline.** Pull AOV, average units ordered, conversion rate and gross profit for the last four weeks, from the same reports you’ll use later.
2. **Change one thing.** One lever, one offer, one placement.
3. **Set a fixed window.** Pick the end date before you start, and avoid sale periods that distort everything.
4. **Judge on profit, not AOV.** Compare gross profit per session and conversion rate, not just basket size.
5. **Check discount use.** The **Sales by discount codes** report groups sales by discount name, so you can see what the offer cost.
6. **Keep, change or drop it.** Then pick the next lever.

## Mistakes to avoid

- **Reading AOV without margin.** A bigger basket built on deeper discounts can earn less.
- **Stacking offers at every stage.** The same item offered on the product page, cart and post-purchase page wears shoppers out. Our [discount stacking guide](/blog/shopify-discount-stacking) shows the worst-case basket.
- **Skipping cost per item.** Without it, Shopify’s profit reports can’t tell you whether a test worked.
- **Building for Plus features on another plan.** Checkout page apps need Plus.

To set up the recommendations themselves, see [Shopify Product Recommendations: Related and Complementary](/blog/shopify-product-recommendations).

For the price itself, see [how to raise prices on Shopify](/blog/shopify-raise-prices-without-losing-customers). For the wording of offers, see [upsell vs cross-sell](/blog/shopify-upsell-vs-cross-sell).

## FAQ

### Does Shopify’s AOV include shipping and taxes?

No. Shopify calculates AOV from gross sales minus discounts, and gross sales is before taxes and shipping.

### Where do I find AOV in Shopify?

In the **Average order value over time** sales report. The **Orders over time** report also includes it, alongside average units ordered.

### Can I run upsells without Shopify Plus?

Yes. Product page, cart, post-purchase and Thank you page offers don’t need Plus. Only apps on the information, shipping and payment pages of checkout do.

### Do free gifts raise AOV?

They can, when the gift needs a minimum spend. Count the gift’s cost against the margin on the extra items.

### How long should an AOV test run?

Long enough to cover your normal weekly pattern, with an end date set in advance. Avoid running it across a sale.

## The playbooks

- [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math)
- [Plan a January Sale on Shopify Without Losing Margin](/blog/shopify-january-sale-plan)
- [Where to Put Upsells in Your Shopify Store](/blog/shopify-upsell-placement-strategy)
- [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks)
- [Run Shopify Sales Without Training Customers to Wait](/blog/shopify-sales-without-training-customers)
- [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing)
- [Which Products Should You Bundle on Shopify?](/blog/shopify-what-products-to-bundle)
- [Bundle, Quantity Break or BOGO: Which Offer Fits?](/blog/shopify-bundle-vs-quantity-break-vs-bogo)
- [Cart Add-Ons That Close the Free-Shipping Gap](/blog/shopify-cart-add-ons-free-shipping-gap)
- [Abandoned Cart vs Abandoned Checkout on Shopify](/blog/shopify-abandoned-cart-vs-checkout)
- [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits)
