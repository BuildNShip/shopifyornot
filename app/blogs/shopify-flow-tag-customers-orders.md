---
title: "Shopify Flow Tags: Auto-Tag Customers and Orders"
description: "Use Shopify Flow tags to auto-tag high-value orders, VIP and segment customers, remove old tags, and use tags in other workflows, with steps from Shopify’s docs."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Automation", "Customer Tags", "Order Tags", "Customer Segments"]
keywords: ["shopify flow tags", "shopify auto tag customers", "shopify auto tag orders", "shopify flow add customer tags"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-flow-tag-customers-orders.webp"
    alt: "Poster-style cover for Shopify Flow Tags: Auto-Tag Customers and Orders"
---

Shopify Flow tags let your store label orders, customers and products automatically: when an order comes in or a customer changes, Flow adds or removes a tag you can filter and act on later. This guide builds four workflows step by step: tagging high-value orders and VIP customers, tagging customers who join a segment, removing tags, and using those tags in other workflows.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. She wants to spot big orders at a glance, mark her best customers as VIPs, and stop tagging people by hand after every sale.

## Before you start

- **Install Flow.** It’s free on the Basic, Grow, Advanced and Plus plans ([Shopify Flow](https://help.shopify.com/en/manual/shopify-flow)).
- **Check permissions.** Staff need **Flow automations** > **View, create, and delete automations** to open a workflow. To turn on a workflow that uses **Add customer tags**, they also need a **Customers** permission that allows changes, such as **Create and edit** ([staff permissions](https://help.shopify.com/en/manual/shopify-flow/getting-started/staff-permissions)).

## How Shopify Flow tags work

Flow has separate tag actions for each record type, including **Add order tags**, **Add customer tags**, **Add product tags**, **Remove order tags**, **Remove customer tags** and **Remove product tags** ([actions](https://help.shopify.com/en/manual/shopify-flow/reference/actions)). Each one tags the record that started the workflow through a hidden ID field you can’t change.

A few details from the reference pages:

- **Case.** Order and product tags are case sensitive. Customer tags aren’t ([Add order tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags), [Add customer tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-customer-tags)).
- **Several tags at once.** Type them with commas, such as `vip,high-value`, in **Search or add tags**. Flow adds them as separate tags.
- **Order triggers reach the customer.** **Add customer tags** works with order triggers such as **Order created** and **Order paid**, because customers are linked to orders.

## 1. Tag high-value orders and VIP customers

**Order created** → order total is at least your threshold → **Add order tags**.

Follow Shopify’s [create a workflow steps](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#create-new-workflow):

1. From your Shopify admin, go to **Apps** > **Flow** and click **Create workflow**.
2. Click **Select a trigger** and choose **Order created**. It fires when a customer places an order, or when a draft order is marked as paid and converted ([Order created](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-created)).
3. Click **+** > **Condition**. Add the variable `order.totalPriceSet.shopMoney.amount`, choose **Greater than or equal to**, and enter your threshold. Maya uses 150.
4. On **True**, click **+** > **Action**, choose **Add order tags**, and enter `high-value`.
5. Click the workflow name and call it “Tag high-value orders”.
6. [Test it](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow): click **Test your workflow** at the trigger, then **+ Add event** > **Create event**, and pick an existing order. Open the condition’s **Test results** tab to confirm the path.
7. Click **Turn on workflow**.

To tag the customer as well, add **Add customer tags** with `VIP` on the same **True** branch. To avoid re-tagging, add a second criterion with **AND**: **None of** `order / customer / tags` is equal to `VIP`. Shopify’s own editor example shows this exact setup:

![The Flow condition panel: order total greater than or equal to 500, AND none of the customer tags equal VIP, leading to Add customer tags](/blog/shopify-apps/shopify-flow-tag-customers-orders-1.webp)

*Image: Shopify Help Center.*

Use **None of** with **Equal to**, not **Not equal to**. Shopify calls that double negative a common mistake that makes the condition invalid ([conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions#list-operators)).

### Spend tiers in one workflow

You can chain conditions down the **False** branch to tag different tiers. Flow checks them in order and stops at the first match, so put the highest tier first ([ordering conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions)).

![A Flow workflow from Order created through three conditions that add Gold, Silver or Bronze customer tags by order amount](/blog/shopify-apps/shopify-flow-tag-customers-orders-2.webp)

*Image: Shopify Help Center.*

The library also has “Organize customers by lifetime spend tiers” and “Organize customers by order count tiers” templates. See [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates).

## 2. Tag customers who join a segment

**Customer joined segment** → no condition needed → **Add customer tags**.

The **Customer joined segment** trigger starts a workflow when a customer joins a [segment](https://help.shopify.com/en/manual/customers/customer-segmentation/create-customer-segments) you select. It works with **Add customer tags**, **Remove customer tags**, customer metafield actions and **Update customer note** ([Customer joined segment](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-joined-segment)).

1. In **Customers**, create the segment first, such as a repeat-buyer segment.
2. In Flow, click **Create workflow** and choose **Customer joined segment**.
3. Select your segment.
4. Click **+** > **Action**, choose **Add customer tags**, and enter `repeat-buyer`.
5. Name it, test it, and click **Turn on workflow**.

To test this trigger, Shopify suggests adding or importing customers, then creating a segment that targets them. Shopify’s “Welcome VIP customers” and “Win back customers” templates use this trigger too.

## 3. Remove tags automatically

Tags go stale. Maya tags lapsed customers `win-back`, and wants that tag gone when they buy again.

**Order created** → **At least one of** `order / customer / tags` is equal to `win-back` → **Remove customer tags** `win-back`.

**Remove customer tags** works with **Order created**, **Order paid**, **Customer created** and other customer and order triggers ([Remove customer tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/remove-customer-tags)). Like adding, removing customer tags isn’t case sensitive.

For products, the “Remove new product tag 90 days after the product was created” template starts from **Scheduled time**. Every day, it gets up to 100 products created more than 90 days ago that still have the “new” tag, and removes it ([Scheduled time](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/scheduled-time)).

## 4. Use tags in other workflows

Tags become inputs for later steps:

- **Conditions.** With **Order created**, the customer’s tags are `order.customer.tags`, the order’s own tags are `order.tags`, and product tags are `order.lineItems.product.tags`. Pick the right one ([how conditions work](https://help.shopify.com/en/manual/shopify-flow/getting-started/understanding-conditions)).
- **Holds.** The “Hold order and add order tag when a customer has a certain tag” template checks new orders for a customer tag such as high risk, then holds the order and adds an order tag ([Add order tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags)).
- **Tag-based triggers.** **Customer tags added** starts a workflow when tags are added, and can run **Send internal email** or **Update customer note** ([Customer tags added](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-tags-added)).
- **Emails to tagged customers.** See [Email Tagged Shopify Customers in Bulk From Flow](/blog/shopify-bulk-email-tagged-customers). Form signups can be tagged too: [Shopify Forms With Flow: Tag, Notify and Translate](/blog/shopify-forms-flow-automation).

## Mistakes to avoid

- **Adding customer tags in a Customer tags added workflow.** It makes the workflow run forever and can get your workflows throttled.
- **Tagging an order with no customer.** Orders created in the admin can have no customer, and **Add customer tags** then fails. Add a condition first: `order / customer / id` is **Not empty and exists** ([troubleshooting](https://help.shopify.com/en/manual/shopify-flow/create/troubleshoot)).
- **Tags that vanish.** If Flow says it added a tag but you can’t see it, another app or a staff member probably overwrote it. Ask the app how to avoid that, or add a **Wait** step before tagging.
- **Very heavily tagged records.** Conditions on tags might not work with more than 250 tags on an order, product or customer ([considerations](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow)).
- **Mismatched case on order tags.** `VIP` and `vip` are different order tags.

Maya now has three workflows: high-value order tags with a VIP customer tag, a `repeat-buyer` tag from a segment, and the `win-back` cleanup.

One use for this: [limiting an automatic discount to one per customer](/blog/shopify-automatic-discount-once-per-customer).

A useful one to build next: [tagging possible duplicate orders](/blog/shopify-duplicate-orders).

## FAQ

### How do I automatically tag customers in Shopify?

Use Flow with a customer or order trigger, such as **Customer created**, **Order created** or **Customer joined segment**, then the **Add customer tags** action.

### Can Shopify Flow tag orders over a certain amount?

Yes. Use **Order created**, a condition on `order.totalPriceSet.shopMoney.amount`, and **Add order tags**.

### Can Flow remove tags as well as add them?

Yes. **Remove customer tags**, **Remove order tags** and **Remove product tags** work the same way as the add actions.

### Why did my Flow tag disappear?

Usually another app or staff member overwrote it after Flow ran. Shopify suggests asking the app, or adding a **Wait** step before tagging.

**Related:** [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions) · [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates) · [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
