---
title: "Shopify Order Alerts for Staff and Suppliers"
description: "Part 9 of our Shopify Flow email series: send Shopify email alerts to staff and suppliers with FlowSend, from pick lists and fraud alerts to low-stock emails."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Alerts", "Tutorial"]
keywords: ["shopify email alerts", "shopify flow internal email", "shopify low stock email", "shopify supplier order email", "FlowSend Send Internal Alert"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-order-alert-emails-staff-suppliers.webp"
    alt: "Poster-style cover: “The right person hears first” in navy beside alerts routed to the packer, the supplier and the owner."
---

Shopify email alerts keep the people behind your store, like packers, suppliers and whoever watches for fraud, in step with what customers order. Shopify Flow has a built-in internal email, but its recipients are fixed and it sends from your store’s sender address. This part covers FlowSend’s **Send Internal Alert** action and the team and supplier emails the docs describe.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 9 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 8](/blog/shopify-review-request-email-flow), Leah set up a review request that goes out 14 days after fulfillment and stops if the order is refunded.

Theo, her part-time packer, works from a printout Leah makes each morning, and orders that come in later wait until she remembers. On the supply side, she usually notices a wallet style is running low only when it’s nearly gone, and the tannery needs notice to set hides aside.

She decided to email Theo a pick list for each new order and send the tannery a heads-up when stock runs low.

## Why it matters

Internal emails are small, but they’re what keep orders moving. A pick list that arrives with the order, or a restock note that goes out before a product sells out, saves a day here and there without anyone having to remember.

## When to use it

- **The email goes to you or your team:** **Send Internal Alert**, covered here.
- **The email goes to a supplier,** or anyone whose address depends on the order: a FlowSend email action with a variable recipient, covered here.
- **The email goes to the customer:** **Send Transactional Email** ([part 2](/blog/flowsend-install-send-first-email)).
- **You want to know when an email fails:** the **Email Failed** trigger ([part 13](/blog/shopify-email-backup-smtp-failover)).

## Shopify Flow internal email vs FlowSend

According to the FlowSend docs, which quote Shopify’s reference, Flow’s built-in **Send internal email** can’t use variables in the recipient field and is best used for staff.

| | Flow: Send internal email | FlowSend |
| --- | --- | --- |
| **Recipients** | Fixed addresses only | Fixed addresses or Liquid variables |
| **Sent from** | Your store’s sender address (may show “via shopifyemail.com”) | Your own SMTP or domain |
| **Templates** | Basic message | Rich, Visual or HTML editor with Liquid |
| **Attachments** | No | Yes |
| **Delivery logs** | No | Yes |

**Send Internal Alert** emails the shop owner or your team, for order alerts, stock warnings and more.

## Team and supplier alerts the docs describe

FlowSend pairs common Flow triggers with these emails:

| Shopify Flow trigger | Email to send | FlowSend recipe |
| --- | --- | --- |
| **Order created** | Pick list to the warehouse, location or 3PL that ships it | Warehouse and staff alerts |
| **Order risk analyzed** | Fraud alert to your team | High-risk order alerts |
| **Inventory quantity changed** | Restock request to the supplier | Low-stock supplier emails |
| **Order paid** | Each supplier gets only their line items and the ship-to address | Supplier order emails |

The ready-made team alert Flow templates are **New order**, **New draft order**, **Low inventory** and **Return requested**. Find them in **Shopify Flow › Templates** by searching for FlowSend, or on the FlowSend dashboard.

## How to send a new order pick list to your warehouse

1. Create a template in FlowSend under **Email Templates**. Loop over the items with `{% for item in order.lineItems %}` and print `{{ item.title }}` and `{{ item.quantity }}`.
2. In Shopify Flow, create a workflow on **Order created**, or start from the **New order** template.
3. Add conditions if only some orders should go to this person, for example by location.
4. Add **Send Internal Alert** and choose your template and recipients.
5. Turn the workflow on and check **Email Delivery Logs** after the next order.

FlowSend’s warehouse recipe includes a fuller pick list with SKU, variant, quantity and shipping method. Check the **Variables** tab in the template editor for the fields your trigger provides.

## How to send a Shopify low stock email to a supplier

1. Create the restock email template in FlowSend.
2. In Shopify Flow, create a workflow on **Inventory quantity changed**, or start from the **Low inventory** template.
3. Add a condition for the stock level that should set it off.
4. Add a FlowSend email action. Put the supplier’s address in **To**: a fixed address for one supplier, or an address stored in a metafield, inserted with Flow’s **Add variable** picker.
5. Turn the workflow on.

## Shopify supplier order emails

For stores with several suppliers, FlowSend’s supplier recipe sends each one only their line items when an order is paid. Its loop filters by vendor:

```liquid
{% for item in order.lineItems %}
  {% if item.vendor == supplier %}
    <p>{{ item.title }} × {{ item.quantity }}</p>
  {% endif %}
{% endfor %}
```

Here `supplier` stands for the vendor name each email is meant for. The FlowSend pages we checked show the `item.vendor` condition but not the rest of the recipe, so follow the recipe for the full set-up.

## High-risk orders and returns

- **Fraud alerts:** start on **Order risk analyzed** and send your team an alert before the order ships.
- **Returns:** the **Return requested** template tells your team when a customer asks to send something back.

## Good to know

- **To, CC, BCC and Reply-To accept fixed addresses or Liquid variables,** so one workflow can email the customer, your warehouse and a supplier.
- **Each email sent counts as one action** toward your plan, including internal ones.
- **FlowSend also has templates for keeping email running:** **Alert when an email fails**, **Alert when the usage limit is near** and **Auto-retry failed emails**. Parts [13](/blog/shopify-email-backup-smtp-failover) and [14](/blog/shopify-email-not-sending-troubleshooting) cover them.
- **Every alert appears in the delivery logs** with its recipient and status.

## How Leah uses it now

Theo now gets a pick list from the **New order** template for every order, and the tannery gets an email when any wallet or belt drops below Leah’s restock level. Her Mexican customers were next: many prefer Spanish, which is part 10.

To hide sold-out products and bring them back automatically, see [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock).

If each supplier should ship only its own items, see [splitting an order by vendor](/blog/split-shopify-order-by-vendor).

For the packing table, see [printing one pick list for several orders](/blog/shopify-pick-list).

## FAQ

### Can Shopify Flow send internal emails?

Yes. Flow’s built-in **Send internal email** sends to fixed staff addresses. FlowSend’s **Send Internal Alert** also emails your team, from your own domain, with templates and delivery logs.

### How do I get a Shopify email alert when stock is low?

Start a Flow workflow on **Inventory quantity changed**, add a condition for your stock level and add a FlowSend email, or use the ready-made **Low inventory** template.

### Can Shopify email my supplier when an order is placed?

With FlowSend, yes. FlowSend’s supplier recipe runs on **Order paid** and sends each supplier only their line items and the ship-to address.

### Can I send a Shopify fraud alert email to my team?

Yes. Start a workflow on **Order risk analyzed** and send an alert to your team, as in FlowSend’s high-risk order recipe.

**Next:** [Send Shopify Emails in Your Customer’s Language](/blog/shopify-email-customer-language).
