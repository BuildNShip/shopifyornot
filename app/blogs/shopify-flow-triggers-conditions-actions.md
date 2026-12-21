---
title: "Shopify Flow Triggers, Conditions and Actions Explained"
description: "Shopify Flow triggers, conditions and actions explained: common triggers, AND/OR and list checks, key actions, Wait, For each, variables and a first workflow."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Automation", "Triggers", "Conditions", "Actions"]
keywords: ["shopify flow triggers", "shopify flow conditions", "shopify flow actions", "shopify flow variables"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-flow-triggers-conditions-actions.webp"
    alt: "Poster-style cover for Shopify Flow Triggers, Conditions and Actions Explained"
---

Shopify Flow triggers, conditions and actions are the three building blocks of every workflow. A trigger starts it, conditions decide which path it takes, and actions do the work. This guide explains each, with tables of common triggers and actions, then builds one complete workflow.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Her packer handles Canadian orders differently, so Maya checks each order’s shipping country and tags it by hand.

## How Shopify Flow triggers work

A trigger is the event that starts a workflow, and each workflow has only one ([how triggers work](https://help.shopify.com/en/manual/shopify-flow/getting-started/understanding-triggers)). When choosing one, check three things:

- **Event or schedule.** Most triggers fire on a store event. **Scheduled time** runs on a timetable but brings no data, so pair it with a **Get data** action.
- **The exact definition.** Triggers are literal: **Order transaction created** fires on payment events such as a refund, not when an order is placed.
- **The data it provides.** The trigger decides which data and actions are available, and some isn’t ready yet: an **Order created** workflow reading `order.fulfillmentOrders` might fail.

From the [triggers reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers):

| Trigger | Starts a workflow when |
| --- | --- |
| [**Order created**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-created) | An order is placed, or a draft order is marked as paid and converted |
| [**Order paid**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-paid) | An order’s payment status changes to paid (not partially paid) |
| [**Order fulfilled**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-fulfilled) | Fulfillment of line items succeeds; it can run more than once per order |
| [**Order risk analyzed**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-risk-analyzed) | Shopify’s fraud analysis of an order is complete |
| [**Customer created**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-created) | A new customer places an order, or staff create a customer profile |
| [**Customer joined segment**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-joined-segment) | A customer joins the segment you select |
| [**Customer tags added**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-tags-added) | One or more tags are added to a customer |
| [**Product variant inventory quantity changed**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/product-variant-inventory-quantity-changed) | Inventory changes for a variant |
| [**Product variant out of stock**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-out-of-stock) | A variant’s inventory drops from 1 or more to 0 or less |
| [**Scheduled time**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/scheduled-time) | A time and date you set, with optional repeats |

## How Shopify Flow conditions work

A condition has a **True** path and a **False** path. If neither leads anywhere, the run stops there ([how conditions work](https://help.shopify.com/en/manual/shopify-flow/getting-started/understanding-conditions)). You build each one from three parts:

- **A variable**, the data to check, written in API dot notation such as `order.shippingAddress.country`.
- **A logical operator**, such as **Equal to** (the default), **Greater than**, **Starts with** or **Empty or does not exist**.
- **A value** to compare against, such as `Canada`. String comparisons aren’t case sensitive ([conditions reference](https://help.shopify.com/en/manual/shopify-flow/reference/conditions)).

**AND and OR.** One condition can hold several criteria. **AND** is true only when every criterion is true; **OR** is true when any one is.

**Checking lists.** Some data is a list, such as the products in an order or a customer’s tags. For lists, Flow adds **At least one of**, **None of** or **All of**. To check whether an order contains a `presale` product, the docs use **At least one of** on `order / lineItems / product / tags`. For “not tagged,” use **None of** with **Equal to**; Shopify calls **None of** with **Not equal to** “hard to understand and invalid.”

## How Shopify Flow actions work

Actions are what Flow does once a condition is met, or straight after the trigger ([how actions work](https://help.shopify.com/en/manual/shopify-flow/getting-started/understanding-actions)).

From the [actions reference](https://help.shopify.com/en/manual/shopify-flow/reference/actions):

| Action | What it does |
| --- | --- |
| [**Add order tags**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags) | Tags the order that triggered the workflow |
| [**Add customer tags**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-customer-tags) | Tags the customer that triggered the workflow |
| [**Remove customer tags**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/remove-customer-tags) | Removes tags from that customer |
| [**Add product tags**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-product-tags) | Tags the product that triggered the workflow |
| [**Update order note**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/update-order-note) | Updates the notes on the order |
| [**Hold fulfillment order**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/hold-fulfillment) | Puts the order’s fulfillment on hold |
| [**Unpublish product**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/unpublish-product) | Removes the product from the sales channels you select |
| [**Send internal email**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email) | Emails fixed addresses, so it suits staff |
| [**Send Slack message**](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/send-slack-message) | Posts to a Slack channel once Slack is connected |
| [**Log output**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/log-output) | Writes text to the run log for debugging |

Actions need the right data: **Customer created** followed by **Add order tags** fails with a missing data error, because that trigger provides customer data, not order data.

To email customers rather than staff, see [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide).

## Wait and For each

**Wait** pauses everything after it, for up to 91 days in total ([Wait](https://help.shopify.com/en/manual/shopify-flow/reference/actions/wait)). When the wait ends, Flow refreshes the store data, so a condition after it sees the current values. Data from a **Get data**, **Sum** or **Count** step before the wait isn’t available after it.

**For each loop (iterate)** runs steps on every item in a list, such as an order’s line items or the results of a **Get data** action ([For each](https://help.shopify.com/en/manual/shopify-flow/reference/actions/for-each)). Steps under **Repeat for each item** run first, then the **After last item** branch. Lists can’t exceed 1,000 items, and **Wait**, **Get data** and **Run code** can’t follow **Repeat for each item**.

## Shopify Flow variables, briefly

Variables are placeholders that fill in real values when the workflow runs ([Liquid variables](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/variables)). In action fields, **Add a variable** inserts Liquid such as `{{ order.name }}`. Flow uses camel case (`product.createdAt`), unlike theme Liquid (`product.created_at`). For worked examples in emails, see [Liquid Variables in Shopify Flow Emails](/blog/shopify-email-liquid-variables).

## The workflow editor and preview data

In the editor, steps run top to bottom, and selecting one opens its configuration panel ([workflow editor](https://help.shopify.com/en/manual/shopify-flow/create/workflow-editor)). A step with missing settings shows a **Review** banner, and the workflow won’t turn on until it’s fixed.

![The Add a variable dialog for an Order created workflow, showing the order and shop datasets](/blog/shopify-apps/shopify-flow-triggers-conditions-actions-2.webp)

*Image: Shopify Help Center.*

To see real values while you build, use sample data ([preview data](https://help.shopify.com/en/manual/shopify-flow/create/preview-data)):

1. Click **Add a variable** in an action, or **Add criteria** in a condition.
2. Click **Configure sample data**.
3. Click **Refresh events** to fetch recent events, or **Start listening for live events** and cause the event yourself.
4. Choose an event and click **Use this trigger event**.

Sample data shows only the first item in a list, and can’t fetch recent events for some triggers, such as **Scheduled time**.

## Build your first workflow: tag Canadian orders

The workflow: **Order created** → condition `order.shippingAddress.country` **Equal to** `Canada` → **Add order tags** `ship-canada`. Shopify’s own example below adds an order-total check with **AND**; ours uses the country alone.

![A Flow condition checking order total and shipping country, from Shopify’s AND example](/blog/shopify-apps/shopify-flow-triggers-conditions-actions-1.webp)

*Image: Shopify Help Center.*

Steps from [creating a workflow](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#create-new-workflow):

1. From your Shopify admin, go to **Apps** > **Flow** and click **Create workflow**.
2. Click **Select a trigger** and choose **Order created**.
3. Click **+**, then **Condition**. Add the variable `order.shippingAddress.country`, keep **Equal to**, and enter `Canada`.
4. On the **True** path, click **+** > **Action** and choose **Add order tags**. Enter `ship-canada`. Tags are case sensitive, so match the tag your team uses ([Add order tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags)).
5. Leave **False** empty, so other orders end there.
6. Click the trigger’s **Test your workflow** to try it on an order event ([test a workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow)). Tests don’t change your store.
7. Click **New Workflow** to name it, then click **Turn on workflow**.

## Mistakes to avoid

- **Picking the wrong tags.** With **Order created**, `order.tags` are the order’s tags, `order.customer.tags` the customer’s, and `order.lineItems.product.tags` the products’.
- **Endless loops.** Don’t use **Add customer tags** in a workflow that starts with **Customer tags added**; it runs forever and can get your workflows throttled.
- **Empty lists with AND/OR.** With no data, an **AND** condition is evaluated as true and an **OR** condition as false.
- **Too many tags.** Conditions on tags might not work past 250 tags on an order, product or customer.

## FAQ

### How many triggers can a Shopify Flow workflow have?

One, followed by any number of conditions and actions.

### What is the difference between Order created and Order paid?

**Order created** fires when an order is placed. **Order paid** fires when its payment status changes to paid, and not for partially paid or authorized-only orders.

### Can a Shopify Flow condition check several things at once?

Yes. Join criteria with **AND** or **OR**, and use list operators such as **At least one of** for lists.

### Why can’t I find a variable in a condition?

The trigger controls which variables appear. If the data isn’t in the trigger’s dataset, add a **Get data** action or choose a different trigger.

**Related:** [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app) · [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
