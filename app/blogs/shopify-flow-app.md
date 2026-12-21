---
title: "Shopify Flow Review: Free Automation for Shopify Stores"
description: "An independent Shopify Flow review: what the free automation app does, plans and staff permissions, triggers, conditions, actions, templates, limits and a verdict."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Automation", "App Review", "Shopify Apps"]
keywords: ["shopify flow", "shopify flow app", "shopify automation", "what is shopify flow"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-flow-app.webp"
    alt: "Poster-style cover for Shopify Flow Review: Free Automation for Shopify Stores"
---

Shopify Flow is Shopify’s own automation app. It watches your store for events, checks the rules you set, and then does the work for you, such as tagging an order or emailing your team. This review covers what it does, who can use it, templates and apps, advanced features, and the limits the docs spell out, then gives a verdict.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Checked against the Shopify Help Center and the [Shopify Flow App Store listing](https://apps.shopify.com/flow) on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Every morning she scrolls through new orders to tag big spenders, flags Canadian orders for her packer, and checks which scents have sold out. On busy days, things slip.

## What Shopify Flow is

The [Shopify Flow overview](https://help.shopify.com/en/manual/shopify-flow) calls it an ecommerce automation platform. Flow “monitors your store for events” and lets you build a sequence of actions that run in response, both inside your store and across your apps.

You build a **workflow** in a drag-and-drop editor from three kinds of steps ([getting started](https://help.shopify.com/en/manual/shopify-flow/getting-started)):

1. **Triggers** are events that start a workflow.
2. **Conditions** decide how the workflow should proceed, based on your store’s data.
3. **Actions** are what the workflow does, such as changing your store or sending a notification.

In Shopify’s own example, **Order created** starts the workflow, a condition checks for an order of $500 or more, and **Add customer tags** tags the customer `VIP`.

The App Store listing says Flow launched on September 18, 2017, and works with Shopify Admin, Asana, Email, Google Sheets, Klaviyo, Slack and Trello.

## Shopify Flow price and plans

Shopify Flow is free to install from the [Shopify App Store](https://apps.shopify.com/flow). Per the [plan requirement note](https://help.shopify.com/en/manual/shopify-flow), it’s available on the Basic, Grow, Advanced and Plus plans. Most features work on every plan, with these exceptions:

| Feature | Plans |
| --- | --- |
| **Send HTTP request** action | Grow, Advanced and Plus |
| Tasks created by custom partner apps | Plus |
| Copying workflows to another store in your organization | Plus ([manage workflows](https://help.shopify.com/en/manual/shopify-flow/manage/manage)) |

Usage limits also differ by plan, because Flow is governed by the API limits that come with each plan.

## Staff permissions

Staff need permission to open Flow at all ([staff permissions](https://help.shopify.com/en/manual/shopify-flow/getting-started/staff-permissions)). In role settings, workflows are called “automations,” and the **Flow automations** category has two permissions:

- **View, create, and delete automations** opens Flow and lets staff build, edit, import, export and delete workflows.
- **Manage connections and secrets** opens the Flow **Settings** page, where accounts such as Google Sheets or Slack are connected and secrets are stored.

To turn a workflow on, staff also need the store and app permissions covering whatever it reads or changes. Someone who can view customers but not edit them can build an **Add customer tags** workflow, but can’t turn it on.

## How a Shopify Flow workflow works

![The Shopify Flow workflow editor with a condition step open in the configuration panel](/blog/shopify-apps/shopify-flow-app-1.webp)

*Image: Shopify Help Center.*

You click **Create workflow**, pick a trigger, add a condition, and add an action on its **True** path ([create a workflow](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow)). Selecting a step opens its configuration panel on the left ([workflow editor](https://help.shopify.com/en/manual/shopify-flow/create/workflow-editor)).

A few rules shape every workflow:

- **One trigger per workflow**, but any number of conditions and actions after it.
- **The trigger decides your data.** A workflow that starts with **Customer created** has customer data, so an **Add order tags** action after it fails with a missing data error ([actions](https://help.shopify.com/en/manual/shopify-flow/reference/actions)).
- **Conditions branch.** Each condition has a **True** and a **False** path, and you can combine criteria with **AND** or **OR** ([conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions)).
- **No merging branches.** Each step can have only one preceding step.

There are more than 80 triggers in the [triggers reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers), covering orders, customers, products, inventory, fulfillment, returns, subscriptions and B2B companies, plus **Scheduled time** for workflows that run on a timetable. The [actions reference](https://help.shopify.com/en/manual/shopify-flow/reference/actions) lists more than 100 actions, from **Add order tags** and **Hold fulfillment order** to **Unpublish product** and **Send internal email**. We explain how to choose them in [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions).

## Templates, connectors and apps

**Create workflow** > **Browse templates** opens Shopify’s template library, and the [workflow examples page](https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples) says it holds hundreds of examples. Templates come with placeholder data, so check tags, email addresses and any apps they use before you turn them on.

**Connectors** are actions Flow provides for third-party services, such as **Send Slack message** and **Add row to spreadsheet** for Google Sheets ([connectors](https://help.shopify.com/en/manual/shopify-flow/reference/connectors)). There’s also **Generate text**, which sends a prompt to OpenAI using your own API key. Many apps also add their own triggers and actions; the [apps that work with Shopify Flow](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/apps) page lists them. To use an app’s trigger or action, the app must be installed. Our own apps, GST Pro and Pixi, each add a **Send document** action to Flow; we cover them in [Automate GST Invoices with Shopify Flow and GST Pro](/blog/shopify-flow-gst-invoice-automation) and [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document).

You can also describe a workflow to [Sidekick](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#sidekick) and review the draft it builds; it needs a desktop device and might miss business-specific logic.

## Advanced features, in brief

The [advanced concepts](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts) pages cover the tools for bigger jobs:

- **Variables and Liquid.** Fields with **Add a variable** accept Liquid, such as `{{ order.name }}`, along with `if` statements, loops and filters ([variables](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/variables)).
- **Schedules, Get data and loops.** **Scheduled time** starts a workflow on a timetable, **Get data** actions fetch lists such as orders, and **For each loop (iterate)** acts on each item.
- **Wait.** Pauses a workflow for up to 91 days in total ([Wait](https://help.shopify.com/en/manual/shopify-flow/reference/actions/wait)).
- **Run code.** Runs JavaScript on workflow data. It can’t import modules or call `fetch`, and it’s limited to 5 seconds and 10MB of memory ([Run code](https://help.shopify.com/en/manual/shopify-flow/reference/actions/run-code)).
- **Send HTTP request.** Sends a request to an external URL, with secrets for tokens, on Grow, Advanced and Plus plans ([Send HTTP request](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-http-request)).

## Testing and monitoring

You can test a workflow before turning it on. A test uses real store data but stops at the first action that would change something ([test a workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow)). Once live, every run appears under **Recent runs**, failed runs can be retried after you fix the cause, and a **Workflow error occurred** trigger can alert you to failures. We cover all of it in [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting).

## Limits and gotchas from the docs

- **Runs are kept for 14 days** ([monitoring](https://help.shopify.com/en/manual/shopify-flow/manage/monitor)).
- **No set completion time.** Workflows run as soon as possible, but the docs say there’s no defined length of time to complete ([considerations](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow#considerations)).
- **Some order data arrives late.** Fields such as fulfillments, UTM parameters and risk levels might not be filled in when an **Order created** workflow runs. For risk, Shopify suggests **Order risk analyzed** instead.
- **Orders and draft orders are separate.** Order triggers and actions don’t touch draft orders until they’re converted.
- **Tag conditions can break past 250 tags** on an order, product or customer.
- **List caps.** **Get data** actions return up to 100 items, and **For each loop (iterate)** fails on lists over 1,000 items.
- **Loops can run forever.** Using **Add customer tags** in a workflow that starts with **Customer tags added** makes it run endlessly ([Customer tags added](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-tags-added)).
- **Internal email only reaches staff.** **Send internal email** can’t use variables for the recipient, so it suits staff alerts, not customer emails ([Send internal email](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email)). For customers, see [How to Send Emails From Shopify Flow to Customers](/blog/shopify-flow-send-email-guide).
- **Uninstalling Flow deactivates your workflows** ([manage connections](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/manage-connections)).

## Who Shopify Flow suits

Flow fits any store that repeats the same admin task: tagging orders and customers, holding risky orders, hiding sold-out products, or pinging staff when something needs a human. Because it’s free on the Basic, Grow, Advanced and Plus plans and built into the admin, it’s the obvious first place to automate before paying for anything else. It also earns a spot in our [Must Have Shopify Apps for a New Store, by Job](/blog/must-have-shopify-apps).

It’s a harder fit if you want to email customers straight from a workflow, need external API calls on the Basic plan, or don’t want to learn how its data paths work. Variable names follow Shopify’s API, such as `order.customer.tags`.

## Shopify Flow review verdict

For a free app, Shopify Flow covers a lot: a large set of triggers and actions, a template library, connectors, and code and HTTP steps for harder jobs. The trade-offs are in the docs: plan-gated HTTP requests, a 14-day run history, list caps, and data that isn’t always ready the moment an order is created. Start with a template, test it, and build from there.

Maya installed Flow, rebuilt Shopify’s `VIP` example to tag customers who spend $500 or more in one order, and added a second workflow that tags Canadian orders for her packer. Her morning order check now starts with tags that are already there.

## All our Shopify Flow guides

2. [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions): how each step type works, with one workflow built end to end.
3. [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates): installing templates and adapting them safely.
4. [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders): tagging high-value orders and repeat customers.
5. [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock): hiding sold-out products and bringing them back.
6. [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting): testing, run logs, retries and error alerts.

## FAQ

### Is Shopify Flow free?

Yes. Shopify Flow is a free app on the Basic, Grow, Advanced and Plus plans. Some features, such as **Send HTTP request**, need a higher plan.

### What is Shopify Flow used for?

It automates store tasks. A trigger such as **Order created** starts a workflow, conditions check the data, and actions such as **Add order tags** or **Send internal email** do the work.

### Can Shopify Flow email customers?

Not with **Send internal email**, which can’t use a variable for the recipient and is meant for staff. Shopify points to marketing automations for customer emails.

### Can staff use Shopify Flow?

Yes, with the **View, create, and delete automations** permission. To turn on a workflow, they also need the store and app permissions that the workflow uses.

**Related:** [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions) · [Shopify Flow Templates and Workflow Examples to Start With](/blog/shopify-flow-templates) · [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
