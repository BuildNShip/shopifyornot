---
title: "Run a Shopify Flow on Past Orders"
description: "Run a Shopify Flow on past orders: start a workflow manually on up to 50 selected orders, or use Scheduled time with Get order data to work through older orders."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Automation", "Orders", "Tags"]
keywords: ["shopify flow past orders", "run shopify flow manually", "shopify flow get order data", "shopify flow scheduled time"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-flow-past-orders.webp"
    alt: "Poster reading “Flow on old orders” beside a checklist: manual run – 50 orders; get order data – 100 per run; 640 orders – 7 runs; test first – 1 order"
---

Yes, you can run a Shopify Flow on past orders, in two ways. Select up to 50 orders in your admin and choose **Run Flow automation**, or build a workflow with the **Scheduled time** trigger and **Get order data** to find older orders by a search query and act on up to 100 per run.

A normal workflow waits for its trigger, such as **Order created**, so an order placed before you turned the workflow on doesn’t go through it. Shopify’s [manual run page](https://help.shopify.com/en/manual/shopify-flow/manage/manual) says running a workflow manually lets you use it “even if the event that triggers the workflow has already occurred.”

Shopify Flow is a free app made by Shopify. We don’t build it; this guide is based on the [Shopify Help Center](https://help.shopify.com/en/manual/shopify-flow).

**Steps checked against the Shopify Help Center and shopify.dev on December 22, 2026.**

## Shopify Flow past orders: which method fits

| | Manual run | Scheduled time + Get order data |
| --- | --- | --- |
| How you pick orders | You select them in **Orders** | A search query picks them |
| Orders per go | Up to 50 | Up to 100 per run |
| Trigger the workflow needs | **Order created**, **Order paid** or **Order deleted** | **Scheduled time** |
| Repeats on its own | No | Yes, as often as every 10 minutes |
| Best for | A short list you can see, like last week’s orders | Hundreds of orders that match a rule |

## A Dublin bike parts shop with a year of old orders

*Tom is a fictional composite, not a real client: we made him up to show a problem many Shopify stores run into.*

Tom sells bike parts from Dublin. In December he built a workflow that tags fulfilled orders `service-reminder`, so a spring email can go to everyone who bought brake pads or chains. It works for new orders. But 640 orders from earlier in the year never ran through it, and those are the customers he most wants to reach.

## Method 1: run the workflow on selected orders

Use this when you can pick the orders yourself. From Shopify’s [manual run page](https://help.shopify.com/en/manual/shopify-flow/manage/manual):

1. Make sure the workflow uses an **Order created**, **Order paid** or **Order deleted** trigger, and that it’s turned on.
2. For one order, open it and click **More actions** > **Run Flow automation**.
3. For several, select up to 50 orders in **Orders**, click **...** > **Apps** > **Run Flow automation**.
4. Pick the workflow and run it.

Workflows with a **Scheduled time** or **Order updated** trigger don’t appear in this list. The bulk action can’t run on every order in your store at once, so for more than a few pages of orders, use method 2.

This is also how you’d re-send documents for older orders. If your workflow uses Pixi’s **Send document** action with an **Order created** trigger, as in [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document), a manual run sends it for the orders you select. We build Pixi; Shopify’s steps above work the same with any app’s action.

## Method 2: Scheduled time with Get order data

The **Scheduled time** trigger carries no order, so you fetch orders yourself:

1. In Flow, click **Create workflow** and choose **Scheduled time**. Set a start date and time. Shopify’s [Scheduled time page](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/scheduled-time) says the smallest repeat interval is 10 minutes.
2. Add **Get order data**. Choose a **Sort data by** option, set **Maximum number of orders** (100 is the most), and enter a query in **Shopify API search query string**.
3. Add **For each loop (iterate)** over `getOrderData`.
4. Connect **Add order tags** to **Repeat for each item**, with the tag you want.
5. Turn on the workflow.

Shopify’s [For each page](https://help.shopify.com/en/manual/shopify-flow/reference/actions/for-each) uses this exact pattern as its example: a weekly workflow gets orders and tags each one. You can’t put a **Wait**, another **Get data** action or **Run code** after **Repeat for each item**.

### The query for Tom’s orders

The query uses Shopify’s [orders query filters](https://shopify.dev/docs/api/admin-graphql/latest/queries/orders) and [search syntax](https://shopify.dev/docs/api/usage/search-syntax):

```
created_at:<'2026-12-01' AND fulfillment_status:fulfilled AND tag_not:service-reminder
```

- `created_at:<'2026-12-01'` keeps orders created before December 1.
- `fulfillment_status:fulfilled` keeps orders that shipped.
- `tag_not:service-reminder` skips orders already tagged.

That last filter is what lets you go past 100 orders. Each run tags up to 100 orders, so the next run’s query doesn’t find them again and picks up the next batch. Set a repeat rule every 10 minutes with an end rule, such as **After number of occurrences**.

### How many runs you need

[Get order data](https://help.shopify.com/en/manual/shopify-flow/reference/actions/get-order-data) returns up to 100 orders per run:

| Old orders | Runs at 100 each | Time from first to last run, every 10 minutes |
| --- | --- | --- |
| 45 | 1 | Single run |
| 640 | 7 | 60 minutes |
| 2,300 | 23 | 3 hours 40 minutes |

Set **After number of occurrences** to the number of runs, plus one spare to catch anything missed. Once every order is tagged, extra runs should find nothing to tag.

## Test it on one order first

Shopify’s Get order data page warns that when a query fails, the API often returns all results instead of none. A typo in the query could tag every order in your store. Before the full run:

1. Set **Maximum number of orders** to 1.
2. Set the schedule to run once, with no repeat rule.
3. After it runs, search your orders for the tag. Exactly one old order should have it, and it should match your query. Our [Flow troubleshooting guide](/blog/shopify-flow-troubleshooting) shows where to read the run.
4. Set the maximum back to 100 and add the repeat rule.

We haven’t run this workflow on a live store, so treat the query as a starting point and check the run details after the first real batch.

## Emailing customers from old orders

Flow’s **Send internal email** action can’t email customers. Shopify’s [Send internal email page](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email) says you can’t use variables in the address, so it’s meant for staff. To reach customers, tag the orders first, then:

- Use the tag to build a segment or export for your email tool.
- Or use an app action in Flow that can email customers. Our [Flow email guide](/blog/shopify-flow-send-email-guide) covers the options.

Tom ran the tagging workflow once on a single order, then let it repeat seven times plus one. All 640 orders now carry `service-reminder`, ready for his spring email.

## FAQ

### Why didn’t my new workflow run on existing orders?

Triggers like **Order created** start a run when the event happens. Orders placed before you turned the workflow on need a manual run or a scheduled workflow.

### Can I run a workflow on all my orders at once?

Not with the bulk action, which allows up to 50 orders. Use **Scheduled time** with **Get order data** and a `tag_not` filter to work through them 100 at a time.

### Does a manual run work with an Order fulfilled trigger?

No. Shopify lists only **Order created**, **Order paid** and **Order deleted** for manual runs on orders. Switch the trigger, and check fulfillment with a condition instead.

**Related:** [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders) · [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting)
