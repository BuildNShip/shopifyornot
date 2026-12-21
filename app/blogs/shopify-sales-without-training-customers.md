---
title: "Run Shopify Sales Without Training Customers to Wait"
description: "Avoid discount fatigue on Shopify: read your own reports for signs customers wait for sales, use offers that don’t cut list price, and plan fewer sales a year."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Retention", "Store Economics"]
keywords: ["discount fatigue", "shopify sale frequency", "alternatives to discounts shopify", "protect full price sales"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-sales-without-training-customers.webp"
    alt: "Poster-style cover: “Stop training shoppers to wait” beside a year chart with four planned sale months"
---

Discount fatigue is what happens when sales come often enough that customers start planning around them. If a shopper has seen your products at 25% off every few weeks, it’s reasonable for them to wait for the next one rather than pay full price today.

You don’t have to stop running sales to avoid that. You need to know whether it’s already happening in your store, have offers that add value without cutting the list price, and run fewer sales on a calendar you decide in advance. This playbook covers all three.

**Shopify documentation checked December 10, 2026.** Report names and definitions come from Shopify’s [sales reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) and [customer reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports) documentation.

## Are customers waiting for your sales? Check your own data

Don’t guess. Three checks in Shopify’s reports tell you more than any general rule.

### 1. How much of your revenue is discounted

Shopify’s [sales report documentation](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) defines **Gross sales** as product price times quantity, before discounts, and **Discounts** as line item discounts plus each order’s share of order-level discounts. Divide discounts by gross sales for each month of the past year.

If that share keeps rising outside your planned sales, discounting is becoming part of your normal price.

### 2. Which codes carry your orders

The **Sales by discount codes** report groups sales by discount name or code and shows orders and total sales for each. Compare the orders on your discounts with your total orders for the same period. A store where most orders use some discount, even small ones, has a different problem from one with a single big sale a year.

One caution from Shopify’s docs: with combinable discounts, the same order can appear once for each discount applied. Don’t add the rows together and call it a count of orders.

### 3. Whether repeat buyers only buy on sale

Shopify’s [customer reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports) include a **Returning customers** report (customers with two or more orders) and **New vs returning customers**. The sales reports also include **Sales by customer name**.

Take a sample of returning customers and look at their orders. If many of them only order during sales or with a code, that’s the clearest sign in your data that they’ve learned to wait. If you want a list to work from, a customer segment using `number_of_orders > 1`, from Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments), gives you repeat buyers.

## Alternatives to discounts that keep the list price

The point of these offers is that the price on the product page doesn’t move. The customer gets something extra for buying, not a lower price for waiting. Check each against your margin with our [discount break-even guide](/blog/shopify-discount-break-even-math).

| Offer | What it changes | Native Shopify option |
| --- | --- | --- |
| Gift with purchase | Adds an item | Buy X get Y discount |
| Bundle | Prices a set, not a single item | Shopify Bundles app |
| Spend-more tiers | Rewards bigger orders | Theme or app |
| Free-shipping threshold | Removes a cost above a spend | Shipping discount or rates |
| Store credit or points | Rewards the next order | Store credit; points need an app |
| Early access | Limits who gets the sale | Code eligible for a customer segment |

### Gift with purchase

Shopify’s [Buy X get Y documentation](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) lets you make the “get” item free and set a minimum purchase amount. It also says the free item is never added to the cart automatically, so the customer has to add it. Tell them clearly, or they won’t get it.

Hype’s apps are third-party; we don’t build them or have any tie to their developer. Hype Discounts’ docs describe a Gift with Purchase campaign with an **Auto-add to cart** option. Our [free gift with purchase guide](/blog/shopify-free-gift-with-purchase) covers it as one option.

### Bundles

Shopify’s [Shopify Bundles documentation](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) describes a free first-party app, available on all plans, for fixed bundles and multipacks. A bundle can be priced below the sum of its parts while each single product keeps its price. Read [when to use bundles](/blog/when-to-use-shopify-bundles) before building one.

### Spend-more tiers and free shipping

Tiers reward a bigger order rather than a lower price per item. Our guides to [tiered “spend more, save more” discounts](/blog/shopify-tiered-discount-spend-more-save-more) and the [free-shipping threshold](/blog/shopify-free-shipping-threshold) cover the setup and the margin check.

### Store credit and loyalty points

Credit and points reward the next order, which gives a reason to come back without changing today’s price. Shopify’s [store credit documentation](https://help.shopify.com/en/manual/customers/store-credit) says you can issue credit from a customer’s profile, set an expiry per issuance or none, and that store credit isn’t available with legacy customer accounts. Shopify also says to check local laws before setting expiry dates. For points programs, see our [loyalty program setup guide](/blog/shopify-loyalty-program-setup-guide) and [store credit vs gift card](/blog/shopify-store-credit-vs-gift-card).

### Early access for a segment

Instead of a public sale, give a segment, such as repeat customers, a code that only they can use. Shopify’s [amount off discount guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) lets you set eligibility to customer segments, with an end date. Our guide to [discount code leaks](/blog/shopify-discount-code-leaks) covers the limits that keep it private.

## A simple yearly calendar with fewer sales

Plan the year before it starts, so each sale has a reason and an end. This example is illustrative; replace the months with your own seasons.

| When | What | Price on product pages |
| --- | --- | --- |
| January | Clearance of slow stock only (see our [January sale plan](/blog/shopify-january-sale-plan)) | Marked down on one collection |
| Spring | Gift with purchase above a spend | Unchanged |
| Mid-year | Early access for repeat customers, then a short public sale | Discounted for a set window |
| Early autumn | Bundle launch | Unchanged; bundle priced as a set |
| Black Friday | Your main sale (see our [BFCM playbook](/blog/shopify-black-friday-sale-guide)) | Discounted for a set window |
| Between them | Loyalty points, store credit, free-shipping goal | Unchanged |

That’s two public price cuts a year, with value-add offers in between. The reasoning: if most of the year is full price and the sales are predictable and short, there’s less to gain from waiting.

Write the start and end date for each sale before it goes live, and set the end date on the discount itself. Shopify’s guide notes that a code with no end date doesn’t expire.

## Mistakes to avoid

- **Reacting to a slow week with a code.** Unplanned sales are the ones customers learn to wait for.
- **Leaving sale codes active.** Set end dates and check the Discounts list after each sale.
- **Counting report rows as orders.** Combinable discounts can list the same order more than once.
- **Forgetting the gift has a cost.** A free item costs you its product cost and any extra shipping.
- **Assuming the free item is added automatically.** With Shopify’s Buy X get Y, it isn’t.

For dates to choose from, see the [2027 sale calendar](/blog/shopify-sale-calendar-2027).

For requests to match another store, see [a price match policy to copy](/blog/shopify-price-match-policy).

## FAQ

### How do I know if my customers are waiting for sales?

Check discounts as a share of gross sales by month, and look at whether your returning customers mostly order with a code or during sales.

### How many sales a year should a Shopify store run?

There’s no right number. Plan a small number with clear reasons and end dates, and use value-add offers in between.

### What are alternatives to discounts on Shopify?

Gifts with purchase, bundles, spend-more tiers, free-shipping thresholds, store credit or points, and early access for a customer segment.

### Does Shopify add free gifts to the cart automatically?

Not with its Buy X get Y discount. Shopify says the “get” item is never added automatically, so the customer adds it.

### Can store credit expire on Shopify?

Yes, if you set an expiry when you issue it. Shopify sets expiry per issuance and says to check local laws first.

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
