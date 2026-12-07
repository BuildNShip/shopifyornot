---
title: "How to Test a Shopify Bundle Before Launch"
description: "The pre-launch rehearsal we would run on a Shopify bundle: mobile product page, low-stock inventory, discounts, mixed carts, fulfillment, and a return."
date: "2026-11-05"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Bundles", "Inventory", "Fulfillment"]
readingTime: "4 min read"
cover:
    url: "/blog/test-shopify-bundle-before-launch.webp"
    alt: "Poster-style cover: bundle checks for price, inventory, discounts and fulfillment"
---

A bundle touches more of a store than a normal product does: several SKUs, shared stock, a discount, and a pack that someone has to assemble. Before promoting one, we would run it through the same path a customer and the warehouse will use, and write down the expected result next to the actual result at every step.

The written record matters. “It seemed fine” is not a launch decision. A list of steps with expected and actual results is.

## The four checks in one end-to-end rehearsal

### 1. The mobile product page

Open the bundle on a phone. Check that a buyer can identify every item in it, each available variation, and the total price. If we cannot tell what is in the box from the phone screen, a customer cannot either.

### 2. Inventory when a component runs low

Put one component close to running out and look at the bundle’s displayed availability. For Shopify bundles, the available stock and the required quantity of each tracked component determine how many complete bundles you can sell. Shopify excludes components whose inventory is untracked or set to continue selling when out of stock. Both rules are in [Shopify’s bundle eligibility and inventory documentation](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations).

That second rule is easy to miss. If a component is set to continue selling when out of stock, it will not hold the bundle back, so check that setting on every component.

### 3. Discounts and shipping

Try the actual launch code, not a placeholder. Then build one mixed cart with the bundle plus standalone products. Check the item totals and the shipping price in both carts.

### 4. Operations and returns

Ask the fulfillment team to tell you what ships, using only the order record. Then rehearse a return for one eligible item.

Exchanges need their own plan. Shopify says bundles cannot be used in an exchange, even for an identical bundle, as its [returns and exchange considerations](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations) explain. Write a separate support path for customers who ask for one, before the first request arrives.

## What we record for each test

| What we record | Why |
| --- | --- |
| The test cart and the discount used | So the test can be repeated exactly. |
| The destination address | Shipping results depend on it. |
| The expected fulfillment result | So the warehouse’s answer can be marked right or wrong. |
| What actually happened | This is the launch decision. |

## What blocks a launch

We hold the launch if any of these is true:

- A buyer can order stock that is not available.
- The warehouse cannot identify a component from the order.
- The customer sees a different shipping charge from the one the page promised.

Everything else can be fixed after launch. These three create refunds and support tickets from the first order.

If your setup fails a workflow you need, take that exact failing test to app vendors. Our [bundle app evaluation guide](/blog/choose-shopify-bundle-app) explains how.

## FAQs

### Should I test bundles and individual items in the same cart?

Yes. Mixed carts expose differences in shipping or promotions that an all-bundle cart will not reveal.

### What if a component also sells separately?

Check the bundle again after that component’s stock changes, and record what shoppers see when it becomes unavailable.

### Can a customer exchange a Shopify bundle?

No. Shopify says bundles cannot be used in an exchange, even for an identical bundle. Plan a separate support path.

### When should I repeat the test?

Repeat it after any change to the bundle contents, the offer, shipping profiles, the fulfillment workflow, or the returns policy.
