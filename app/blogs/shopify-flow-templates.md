---
title: "Shopify Flow Templates and Workflow Examples to Start With"
description: "Shopify Flow templates explained: where the library lives, how to install one, eight workflow examples built from Shopify’s docs, and how to test before turning on."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Automation", "Workflow Templates", "Shopify Admin"]
keywords: ["shopify flow templates", "shopify flow examples", "shopify flow workflow ideas", "shopify automation examples"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-flow-templates.webp"
    alt: "Poster-style cover for Shopify Flow Templates and Workflow Examples to Start With"
---

Shopify Flow templates give you a first automation without starting from a blank canvas. Each one is a pre-made workflow with a trigger, conditions and actions already wired up. This guide shows where the library lives, how to install a template, eight workflow examples from Shopify’s own docs, and how to adapt one safely.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. She installed Flow weeks ago and never built anything. A blank canvas felt like too much, and she wasn’t sure which jobs were worth automating first.

## Where Shopify Flow templates live

A template is “a pre-made workflow created by Shopify that you can customize and use” ([create a workflow](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#create-workflow-using-template)). The template library holds hundreds of examples, grouped into categories such as B2B, buyer experience, customers, error monitoring, fulfillment, inventory and merch, loyalty, orders, promotion and risk ([workflow examples](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)).

You can search the library by describing what you want to automate.

Two requirements to know up front:

- **Apps.** Many templates use triggers and actions from apps. To use one, that app’s [connector](https://help.shopify.com/en/manual/shopify-flow/reference/connectors) must be installed.
- **Plans.** Flow is free on the Basic, Grow, Advanced and Plus plans, but the **Send HTTP request** action is limited to Grow, Advanced and Plus ([Shopify Flow](https://help.shopify.com/en/manual/shopify-flow)).

## How to install a template

From [Shopify’s steps](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#create-workflow-using-template):

1. From your Shopify admin, go to **Apps** > **Flow**.
2. Click **Create workflow**.
3. Click **Browse templates**, then select a template.
4. Review it to check that it meets your needs.
5. Click **Install**.
6. Edit the template as needed.
7. Optional: click the workflow name to change its title.
8. Optional: [test your workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow) with a test trigger event.
9. Click **Turn on workflow**.

## 8 Shopify Flow examples to start with

Values in quotes are yours to change.

### 1. Tag orders paid with a gift card

**Order paid** → at least one payment gateway is a gift card → **Add order tags**.

From the “Tag orders paid with gift card” template ([Add order tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags)). **Order paid** only fires when payment status changes to paid, not for partly paid or authorized-only orders ([Order paid](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-paid)).

### 2. Tag customers eligible for an education discount

**Customer created** → customer email **Includes** “.edu” → **Add customer tags** “edu”.

From the “Tag customers eligible for educational discount based on email address” template ([Customer created](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-created)). Editing an existing profile doesn’t fire this trigger; only new profiles do.

### 3. Tag orders that contain a tagged product

**Order created** → **At least one of** order line items.product.tags is equal to “gift-set” → **Add order tags** “contains-gift-set”.

The **At least one of** list operator is Shopify’s own example for this ([conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions#list-operators)).

### 4. Get notified about very large orders

**Order created** → item quantity is over a threshold you set → **Send internal email** to your team.

From the “Get notified about irregularly large order quantities” template ([workflow examples](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)). **Send internal email** goes to staff; to email customers, see [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide).

### 5. Get a low-stock alert once, not on every sale

**Product variant inventory quantity changed** → quantity now below your threshold, and **Product variant inventory quantity prior** at or above it → **Send internal email**.

Shopify’s docs stress checking the amounts before and after the change. If you only check the current amount, the email goes out on every order until you restock ([inventory and merch workflows](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)). The template is “Get notified when product inventory is low”.

### 6. Hide products that sell out

**Product variant out of stock** → all variants are out of stock at all locations → **Unpublish product**.

From the “Check if a single variant or all product variants are out of stock at all locations” and “Publish and unpublish products based on inventory level” templates ([Unpublish product](https://help.shopify.com/en/manual/shopify-flow/reference/actions/unpublish-product)). The trigger only works when **Inventory tracked** is on ([Product variant out of stock](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-out-of-stock)). The full setup is in [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock).

### 7. Flag high-risk orders for review

**Order risk analyzed** → risk level is high → **Add order tags** and **Send internal email**.

Shopify suggests tagging high-risk orders and notifying staff ([risk workflows](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples)). The trigger uses Shopify’s own fraud analysis, not third-party risk results, and it doesn’t run straight after the order is created ([Order risk analyzed](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-risk-analyzed)).

### 8. Tag late orders and send a daily summary

**Scheduled time** (every day) → **Get order data** for unfulfilled orders older than two days → **For each loop (iterate)** with **Add order tags** “Late order”, plus **Count**, **Sum** and **Send internal email**.

This one has no condition step: the filter sits in **Get order data**. It’s the “Tag and send a daily summary of late fulfillments” template and Shopify’s worked example of scheduled workflows ([advanced workflows](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/advanced-workflows)).

![A Flow workflow: Scheduled time, Get order data, a For each loop adding a Late order tag, then Count, Sum and Send internal email](/blog/shopify-apps/shopify-flow-templates-1.webp)

*Image: Shopify Help Center.*

Apps can add their own actions too. Two of our own apps, GST Pro and Pixi Order Printer, add a **Send document** action to Flow; see [Automate GST Invoices with Shopify Flow and GST Pro](/blog/shopify-flow-gst-invoice-automation) and [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document).

## How to adapt a template safely

Templates come with placeholder data. Before you turn one on, Shopify says to replace it with your own values ([create a workflow](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#create-workflow-using-template)):

1. **Check every tag.** Make sure the tags a template adds are the ones you use. Order and product tags are case sensitive; customer tags aren’t ([Add order tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags), [Add customer tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-customer-tags)).
2. **Change recipients.** Swap in your own email addresses for any message step.
3. **Swap apps you don’t want.** You might be able to replace a Slack step with an email step.
4. **Update the note.** If the template has an **About this workflow** note, rewrite it for your store ([add a note](https://help.shopify.com/en/manual/shopify-flow/manage/manage#add-note)).
5. **Test it.** At the trigger, click **Test your workflow**, then record live events or create a simulated event from real store data. Tests don’t send messages or change store data, and a test run stops at the first action that would make a change ([testing a workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow)).
6. **Review the results.** Click each condition or action and open the **Test results** tab. Check the AND/OR logic, list operators and the order of steps.
7. **Turn it on.** Click **Turn on workflow**.

Add an error template alongside your first workflows. “Get a Shopify alert when workflow run errors are detected” runs **Workflow error occurred** → **Send Shopify alert for errors** ([Workflow error occurred](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/workflow-error-occurred)). More on that in [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting).

## Mistakes to avoid

- **Turning on a template before installing its app.** App triggers and actions need the connector installed.
- **Using Order created for data that arrives later.** Some order fields, such as risk levels, UTM parameters and fulfillments, are filled in asynchronously. Shopify suggests a later trigger, such as **Order risk analyzed** ([considerations](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow)).
- **Expecting order workflows to catch draft orders.** Flow treats orders and draft orders separately, until a draft is converted.
- **Tag conditions on heavily tagged records.** Tag conditions might not work when an order, product or customer has more than 250 tags.
- **Missing permissions.** To turn a workflow on, staff need the store and app permissions for everything it touches, not just Flow access ([staff permissions](https://help.shopify.com/en/manual/shopify-flow/getting-started/staff-permissions)).

Maya started with three templates: the low-stock alert, the sold-out hide, and the error alert. She tested each with a past order or a stock change before turning it on.

To run a workflow on orders placed before you built it, see [running Flow on past orders](/blog/shopify-flow-past-orders).

## FAQ

### Are Shopify Flow templates free?

Templates come with Flow, which is free on the Basic, Grow, Advanced and Plus plans. Templates that use an app need that app’s connector installed.

### Can I edit a template after I install it?

Yes. After you click **Install**, it opens in the workflow editor like any other workflow, so you can change the trigger details, conditions, actions and title.

### Do templates run as soon as I install them?

No. Edit and test the template first, then click **Turn on workflow**.

### Can I test a template without changing my store?

Yes. Use **Test your workflow** at the trigger. Tests use real store data but don’t take actions or change anything.

**Related:** [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app) · [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
