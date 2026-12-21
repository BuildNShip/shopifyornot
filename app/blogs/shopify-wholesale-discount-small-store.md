---
title: "Give Wholesale Customers a Discount on Shopify"
description: "Three ways to set up a Shopify wholesale discount in a small store: a tagged-customer discount, draft orders, or a B2B catalog. With minimums and price math."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Wholesale", "B2B", "Discounts", "Draft Orders"]
keywords: ["shopify wholesale discount", "wholesale pricing shopify", "shopify discount for wholesale customers", "shopify b2b catalog basic plan"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-wholesale-discount-small-store.webp"
    alt: "Poster reading “Wholesale prices” beside a checklist: a few shops – tag them; one-off deal – draft order; regulars – B2B catalog; minimum – 12 bags"
---

The simplest Shopify wholesale discount is a percentage off for customers you’ve tagged as wholesale, with a minimum number of items. If you have more than a few buyers, use a B2B catalog instead. It’s included on the Basic, Grow, Advanced and Plus plans, and it shows each buyer their own prices.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

A bookstore asked Dana Whitfield if it could sell Ridgeline Roasters coffee on its counter. She said yes, 40% off, and typed the prices into a draft order. A gift shop and a hotel asked next, and got 35% and 30%.

Six months on, she had six shops on four different discounts. The gift shop had just asked for four bags. After the box and postage, she’d make about $12.

## Pick your route

| | Tagged-customer discount | Draft orders | B2B catalog |
| --- | --- | --- | --- |
| Best for | A few shops, one percentage | One-off or custom deals | Regular buyers |
| Who builds the order | The shop | You | The shop |
| Price on product pages | Retail price | None; you send an invoice | Wholesale price, once signed in |
| Different price per product | Needs several discounts | Yes, by hand | Yes, fixed prices or price breaks |
| Order rules | Minimum items or spend for the discount | Whatever you agree | Minimum, maximum and multiples per variant |
| Net terms | No | Yes, with payment terms | Yes |

Not sure? Start with draft orders, and move to a catalog when typing them becomes a chore.

## Work out the wholesale price first

A shop that wants to double its money needs your price at half of retail. Check whether you can afford that before you agree.

This example is illustrative: a $24 bag costs $9 to make, and each wholesale box costs $14 to pack and ship.

| Discount | Price per bag | Profit per bag | 4-bag order after shipping | 12-bag order after shipping |
| --- | --- | --- | --- | --- |
| 25% | $18.00 | $9.00 | $22.00 | $94.00 |
| 30% | $16.80 | $7.80 | $17.20 | $79.60 |
| 40% | $14.40 | $5.40 | $7.60 | $50.80 |
| 50% | $12.00 | $3.00 | −$2.00 | $22.00 |

The order size matters as much as the percentage.

### Set the minimum from the profit you want

**Minimum items = (profit you want + cost per order) ÷ profit per item**

If Dana wants $40 from each order:

| Discount | Sum | Minimum |
| --- | --- | --- |
| 25% | $54 ÷ $9.00 | 6 bags |
| 30% | $54 ÷ $7.80 | 7 bags |
| 40% | $54 ÷ $5.40 | 10 bags |
| 50% | $54 ÷ $3.00 | 18 bags |

Then round up to a full box.

## Route 1: a discount for tagged customers

**First, make the group:**

1. Go to **Customers**, open each shop’s profile and add the tag `wholesale`. Use the email address they order with.
2. Create a [customer segment](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments) with this filter:

```
customer_tags CONTAINS 'wholesale'
```

**Then make the discount:**

1. Go to **Discounts > Create discount** and choose **Amount off products**.
2. Choose **Automatic discount**, so there’s no code to pass around.
3. Enter the percentage, and pick the products or collections you sell wholesale.
4. Choose **Minimum quantity of items** and enter your minimum. Only the products you picked count.
5. Under **Eligibility**, choose **Customer segments** and add yours.
6. Leave **Combinations** unticked and click **Save**.

Know the limits:

- **The minimum controls the discount, not the order.** A shop can still buy two bags at retail.
- **Shops see retail prices** until the discount applies in the cart.
- **They must use the right email.** Someone who checks out with a different address isn’t in the segment.
- **One discount, one percentage.** Each extra rate uses another of your [25 automatic discounts](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts).

With combinations off, a shop that also qualifies for a public sale gets the better offer, not both.

## Route 2: draft orders

Use these when the deal is a one-off, or when you want to approve each order.

1. Go to **Orders > Drafts** and create an order.
2. Add the customer and products.
3. Click a product’s price to add [a custom discount](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/discounts) to that line. For one rate on everything, click **Add discount** under **Payment** and choose a custom order discount.
4. Add shipping and send the invoice.

Automatic discounts don’t join a draft by themselves. If you tick **Apply all eligible automatic discounts**, check your public sale didn’t join too.

## Route 3: a B2B catalog

Shopify’s [B2B features by plan](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) page lists companies, catalogs, quantity rules, price breaks and net terms on every plan from Basic up. Starter and Retail don’t have B2B.

The main difference for a small store: Basic, Grow and Advanced allow **3 active catalog assignments** to B2B markets. That’s room for three price lists, such as shops, cafés and hotels. Plus has no limit.

1. In **Customers > Companies**, add each shop as a company with its location and contact.
2. Create a B2B market with those company locations in it.
3. Go to **Markets > Catalogs** and click [**Create catalog**](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs).
4. Click **Add a market** and choose your B2B market.
5. Under **Price adjustment**, choose **Decrease** and enter the percentage.
6. Exclude products you don’t sell wholesale, set the status to **Active**, and save.
7. For minimums, open **Manage > Manage products and pricing** and add **Quantity rules** or **Volume pricing**.

Two details to plan for:

- **Rules count per variant.** With a [minimum of 6](https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing), a shop needs 6 of the same coffee and grind. Three of one and three of another don’t qualify. If you want mixed boxes, keep the minimum low and say so in your terms.
- **Buyers must sign in** to see their prices, and your store needs the current customer accounts, not legacy ones.

## Keep public sales away from wholesale prices

Shopify’s discounts [come off catalog prices](https://help.shopify.com/en/manual/b2b/catalogs/discounts) and reach company buyers by default. A bag at 30% off is $16.80. Add a public 15% sale and it’s $14.28, so your $7.80 profit becomes $5.28.

See [how to keep retail discounts off B2B customers](/blog/shopify-exclude-b2b-from-discounts). Check free shipping too: a $75 threshold is easy for a wholesale order to pass.

## Approve new wholesale buyers

Shopify Forms can take [company account requests](https://help.shopify.com/en/manual/b2b/companies-and-customers/company-account-requests). Each one creates a company marked **Ordering not approved** until you say yes. For the other routes, a normal contact form works. Ask for:

- Business name, address and website
- Contact name, email and phone
- Where they’ll sell your products
- Which products, and how many a month
- Resale certificate or tax ID, if they want to buy without sales tax

**On tax:** a wholesale discount doesn’t turn off sales tax. Shopify lets you set [a customer or a company location](https://help.shopify.com/en/manual/taxes/tax-overrides) to **Don’t collect tax**. Do that only after you have the paperwork. The rules vary by state, so ask your accountant or state tax office what to collect and how long to keep it.

### Terms to copy

> Wholesale prices are 30% below retail. Minimum order: 12 bags, mixed as you like. Shipping is charged at cost. Payment is due when you order. Retail sales and codes don’t apply to wholesale orders. Damaged items: tell us within 7 days, with a photo.

## How Dana handles it now

Dana set one rate: 30% off, 12 bags minimum. She told all six shops, gave the two on better deals 60 days’ notice, and offered the bookstore a price break at 24 bags.

The regulars are now companies with one catalog, and they order for themselves. She still uses a draft for anything unusual.

## FAQ

### Do I need Shopify Plus for wholesale?

No. B2B is on Basic, Grow, Advanced and Plus. Plus adds unlimited catalog assignments, catalogs assigned directly to a company, deposits and partial payments.

### Can wholesale customers see their prices on my product pages?

With a B2B catalog, yes, once they sign in. With a segment discount or draft orders, product pages show the retail price.

### Should I use a wholesale discount code?

An automatic discount for a segment is safer, because there’s nothing to share. If you prefer a code, limit it to the same segment.

### Can I set a minimum order for wholesale only?

Catalog quantity rules set a minimum per variant for B2B buyers. For more options, see [order minimums and purchase limits](/blog/shopify-order-minimums-purchase-limits).

**Related:** [Keep Retail Discounts Off Your B2B Customers](/blog/shopify-exclude-b2b-from-discounts) · [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits) · [Different Invoice Templates for Wholesale and Retail Orders](/blog/wholesale-retail-invoice-templates-shopify) · [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts)
