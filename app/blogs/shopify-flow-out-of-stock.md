---
title: "Shopify Flow Out of Stock: Hide and Restock Products"
description: "Use Shopify Flow out of stock triggers to hide sold-out products, republish them when they’re back in stock, and get a low-stock alert before a variant runs out."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Inventory", "Out of Stock", "Automation", "Merchandising"]
keywords: ["shopify flow out of stock", "shopify hide out of stock products", "shopify flow inventory", "shopify flow back in stock"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-flow-out-of-stock.webp"
    alt: "Poster-style cover for Shopify Flow Out of Stock: Hide and Restock Products"
---

A Shopify Flow out of stock workflow hides a product when it sells out and brings it back when you restock, so shoppers don’t land on items they can’t buy. This guide builds three workflows step by step: hide a sold-out product, republish it when it’s back in stock, and email your team when a variant runs low. Each one uses the exact triggers and actions from Shopify’s reference pages.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Her seasonal scents sell out fast. Shoppers keep finding sold-out candles in collections, and she only notices a scent is running low when it has already hit zero.

## Before you start

- **Turn on inventory tracking.** The **Product variant out of stock** and **Product variant back in stock** triggers only start workflows for products with the **Inventory tracked** setting activated ([out of stock trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-out-of-stock)).
- **Know how to create a workflow.** Go to **Apps > Flow**, click **Create workflow**, then **Select a trigger** ([create a workflow](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow)).
- **Know where templates live.** Flow’s template library has inventory and merchandising templates, including “Publish and unpublish products based on inventory level”, which covers the first two workflows below ([workflow examples](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)). For more, see [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates).

## How Shopify Flow out of stock triggers work

Three triggers cover stock changes. All three can be caused by an order, a manual inventory change, or an app that changes inventory.

| Trigger | When it starts a workflow |
| --- | --- |
| **Product variant out of stock** | A variant’s inventory drops from 1 or more to 0 or less ([reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-out-of-stock)) |
| **Product variant back in stock** | A variant’s inventory rises from 0 or less to 1 or more ([reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-back-in-stock)) |
| **Product variant inventory quantity changed** | Any inventory change on a variant; it was previously called **Inventory quantity changed** ([reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/product-variant-inventory-quantity-changed)) |

Each trigger works on a single **variant**, but actions such as **Unpublish product** act on the whole **product**. That’s the main thing to plan for when a product has several sizes or scents.

## Workflow 1: hide a product when it sells out

**Product variant out of stock** → **Condition** (all variants out of stock) → **Unpublish product**

1. In Flow, click **Create workflow**, then **Select a trigger** and choose **Product variant out of stock**.
2. Click **+** > **Condition**. If products have several variants, check the product’s variants with the **All of** list operator, so the condition is true only when every variant’s inventory quantity is 0 or less ([conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions)).
3. On the **True** branch, click **+** > **Action** and choose **Unpublish product**. In **Publication**, select the sales channel(s) to hide the product from, such as your online store ([Unpublish product](https://help.shopify.com/en/manual/shopify-flow/reference/actions/unpublish-product)). The product ID is set by the trigger and can’t be changed.
4. Name the workflow, test it (see below), then click **Turn on workflow**.

Other options on the same trigger: **Add product tags** (for example `sold-out`) to control what your storefront shows ([Add product tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-product-tags)), or **Update product status** to archive the product ([Update product status](https://help.shopify.com/en/manual/shopify-flow/reference/actions/update-product-status)).

## Workflow 2: republish when it’s back in stock

**Product variant back in stock** → **Condition** (optional) → **Publish product**

1. Create a workflow and choose **Product variant back in stock**.
2. Optional: add a **Condition** so only products you hid are republished, for example that the product’s tags include `sold-out` if you tagged them in Workflow 1.
3. Add the **Publish product** action and pick the same sales channel you unpublished from ([Publish product](https://help.shopify.com/en/manual/shopify-flow/reference/actions/publish-product)).
4. If you tagged products, add **Remove product tags** to clear `sold-out`.
5. Test and turn on the workflow.

Because this trigger fires for any single variant, the product reappears as soon as one scent has stock again.

## Workflow 3: get a low-stock alert

**Product variant inventory quantity changed** → **Condition** (crossed your threshold) → **Send internal email**

1. Create a workflow and choose **Product variant inventory quantity changed**. It provides `product`, `productVariant` and `inventoryQuantityPrior`.
2. Add a **Condition** that checks the quantity both after and before the change. If you check only the current quantity, the email goes out on every order until you restock ([workflow examples](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)). For a threshold of 5, set **Product variant inventory quantity** to less than or equal to 5 and **Product variant inventory quantity prior** to greater than 5.
3. Add **Send internal email**. Enter staff addresses in **Email address** (separate several with commas), a **Subject**, and a **Message**. Use **Add variable** to include data, such as `Please reorder {{ product.title }}` ([Send internal email](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email); [variables](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/variables)).
4. Test and turn on the workflow.

![The Send internal email action panel in Shopify Flow, with Email address, Subject and Message fields and Add variable links](/blog/shopify-apps/shopify-flow-out-of-stock-1.webp)

*Image: Shopify Help Center.*

Prefer chat? **Send Slack message** works with any trigger once you connect Slack and add the FlowBot to the channel ([Send Slack message](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/send-slack-message)). Connecting accounts needs the **Manage connections and secrets** permission ([staff permissions](https://help.shopify.com/en/manual/shopify-flow/getting-started/staff-permissions)).

For the email side (supplier reorder emails, staff alerts and wording), see [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers).

## Test before you turn it on

To test, change a variant’s inventory from more than 0 to 0 (out of stock), from 0 to 1 or more (back in stock), or by any amount (quantity changed). You can also test in the editor with **Test your workflow**, which uses real store data but doesn’t change your store ([test a workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow)). If a run doesn’t do what you expected, see [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting).

## Mistakes to avoid

- **Untracked inventory.** The out of stock and back in stock triggers need **Inventory tracked**. By contrast, **Product variant inventory quantity changed** starts even when tracking is off.
- **Hiding a product when one variant sells out.** Without an **All of** check, one sold-out scent hides the whole candle.
- **Creating a loop with Update product status.** It updates the product, which fires product-update triggers. Don’t pair it with triggers such as **Product status updated**; add a condition, like checking the product isn’t already archived ([known limitations](https://help.shopify.com/en/manual/shopify-flow/reference/actions/update-product-status)).
- **Expecting draft orders to count.** Draft orders don’t affect available inventory until they’re converted to orders.
- **Ignoring locations.** For one location, use `productVariant / inventoryItem / inventoryLevels / available` and check the location name or ID.
- **Heavy logic on a busy trigger.** **Product variant inventory quantity changed** runs on every inventory change, which multiplies any inefficiency. Keep data lookups small, or put a condition and **Wait** step before heavy steps ([optimize](https://help.shopify.com/en/manual/shopify-flow/create/optimize)).
- **Variables in the recipient field.** **Send internal email** can’t use variables in **Email address**, so it’s for staff, not customers.

Flow handles the back office. For what shoppers see, pair it with a storefront widget: [Show a Low Stock Alert on Shopify Product Pages](/blog/shopify-low-stock-alert) and [Set Up Back-in-Stock Alerts on Shopify](/blog/shopify-back-in-stock-alerts-setup).

Maya’s Shopify Flow out of stock setup ended up as three workflows: sold-out candles leave the online store only when every scent is gone, they return when any scent is restocked, and she gets an email when a scent drops to 5.

To act before you hit zero, see [stopping a discount at low stock](/blog/shopify-stop-discount-low-stock).

To reorder from suppliers inside Shopify, see [native purchase orders](/blog/shopify-purchase-orders).

## FAQ

### Can Shopify Flow hide out of stock products automatically?

Yes. Use **Product variant out of stock** with the **Unpublish product** action, and add an **All of** condition if products have several variants.

### Why didn’t my out of stock workflow run?

Check that the product has **Inventory tracked** on, and that inventory actually went from 1 or more to 0 or less.

### How do I stop low-stock emails on every order?

Check both **Product variant inventory quantity** and **Product variant inventory quantity prior**, so the email sends only when stock first crosses your threshold.

### Can Flow email customers when a product is back in stock?

**Send internal email** is for staff. Flow’s examples include a Shopify Messaging template for emailing waitlisted customers; see [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide).

**Related:** [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders) · [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
