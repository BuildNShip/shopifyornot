---
title: "Email Tagged Shopify Customers in Bulk From Flow"
description: "Part 11 of our Shopify Flow email series: email tagged Shopify customers in bulk with FlowSend’s Send Bulk Email action and its VIP and wholesale templates."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Customer Tags", "Tutorial"]
keywords: ["shopify email customers with tag", "shopify bulk email", "shopify vip customer email", "shopify wholesale win-back email", "FlowSend Send Bulk Email"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bulk-email-tagged-customers.webp"
    alt: "Poster-style cover: “One tag, many inboxes” in purple beside VIP, Wholesale and Newsletter customer tags."
---

If you want to email Shopify customers with a tag, such as VIP or Wholesale, Shopify Flow’s built-in email action won’t help: its recipients are fixed staff addresses. FlowSend adds a Send Bulk Email action and three ready-made Flow templates for tagged customer groups. This part covers what they do, what each send costs against your plan, and where the docs draw the line on marketing.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 11 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 10](/blog/shopify-email-customer-language), Leah added Spanish translations so her Mexican customers get their emails in Spanish.

A few of the boutiques tagged Wholesale haven’t reordered since spring. Leah used to write to each one by hand from her inbox, and she always meant to do it more often than she did.

She decided to start from FlowSend’s wholesale win-back Flow template, so every tagged boutique gets its own copy of a short check-in from her Google Workspace address.

## Why it matters

Customer tags already sort Leah’s buyers into groups. What she lacked was a way to send one email to everyone in a group without copying addresses into a mail client. FlowSend’s docs describe Send Bulk Email as sending the same email to many recipients, with each one getting their own copy, so no boutique sees another’s address.

## When to use it

- **One message to a tagged group,** such as VIPs or wholesale buyers: Send Bulk Email, covered here.
- **One email per order to the customer on that order:** Send Transactional Email ([part 2](/blog/flowsend-install-send-first-email)).
- **A follow-up some days after an event:** Send Delayed Email ([part 8](/blog/shopify-review-request-email-flow)).
- **An alert to Theo, a supplier or your team:** Send Internal Alert ([part 9](/blog/shopify-order-alert-emails-staff-suppliers)).
- **Promotions and newsletters to people who haven’t subscribed:** not this. See “Good to know” below.

## How to email Shopify customers with a tag

FlowSend lists three ready-made Flow templates under **Customer groups**:

| Flow template | What it’s for |
| --- | --- |
| **Bulk email to VIP-tagged customers** | One email to customers tagged VIP |
| **Scheduled email to Newsletter-tagged customers** | A scheduled email to customers tagged Newsletter |
| **Win-back email to Wholesale-tagged customers** | A win-back email to customers tagged Wholesale |

To turn one on:

1. Open **Shopify Flow › Templates** and search for **FlowSend**, or pick the template from the FlowSend dashboard.
2. Choose the customer group template you want.
3. Open the FlowSend action and pick the email template, or type the content into the action. Every FlowSend action accepts either, with Liquid variables from the workflow.
4. Check the trigger, conditions and recipients the Flow template sets up. The docs don’t list them in detail, so read them in Flow before you go live.
5. Turn the workflow on.

The docs say each Flow template turns on a complete workflow in a few clicks.

### Build your own instead

You can also add **Send Bulk Email** to a workflow you build yourself. Search for FlowSend when you add an action in Shopify Flow. According to FlowSend’s docs, any Flow trigger can send a FlowSend email, including a customer tag being added, and Flow conditions on customer tags, order total, sales channel or location decide who gets which email.

Shopify Flow also has a **Scheduled time** trigger, which FlowSend’s docs suggest for production and delay updates on made-to-order orders. A scheduled send to a tagged group follows the same idea.

### Write the email once

Start from one of the 40+ emails in **Email Templates › Library**, or create your own ([part 5](/blog/shopify-custom-order-confirmation-email)). Liquid keeps each copy personal. A safe greeting looks like this:

```liquid
<p>Hi {{ customer.firstName | default: "there" }},</p>
```

The exact variables depend on the trigger, so check the **Variables** tab in the template editor ([part 6](/blog/shopify-email-liquid-variables)). If the template has translations, each customer gets their own language ([part 10](/blog/shopify-email-customer-language)).

## Each email counts as one action

FlowSend’s docs are plain about this: each email sent counts as one action toward your plan, and one action is one email sent by the FlowSend action in a workflow. A bulk send to 40 tagged customers is 40 actions, not one.

Two Flow pieces help you keep an eye on it:

- The **Usage Limit Reached** trigger fires when a send is refused because your plan’s email limit was reached.
- The **Alert when the usage limit is near** Flow template warns you before that.

## Good to know

- **FlowSend isn’t a marketing platform.** Its FAQ says transactional and operational emails, such as order updates, invoices and account notices, go to the customer on the order whatever their marketing status. For discounts and newsletters, it says to send only to subscribed customers. For those, compare the [email marketing apps for Shopify](/blog/best-email-marketing-apps-shopify).
- **Shopify’s Send marketing email action is different.** The docs say it only reaches customers subscribed to email marketing, because it’s for promotions.
- **Tags aren’t consent.** A Newsletter tag is just a label you or an app added. Check your own email-marketing obligations before you send anything promotional.
- **Every copy is logged.** Each email appears in **Email Delivery Logs** with its recipient, subject, status and time ([part 14](/blog/shopify-email-not-sending-troubleshooting)).

## How Leah uses it now

Leah turned on the wholesale win-back template and kept the email to a short, personal check-in from her with no discount, since the boutiques buy from her as business customers. She reads the delivery logs after each send to confirm every boutique got its copy. Next, she wanted a quicker way to ask questions about her store and her emails, which is part 12.

To set the tags up automatically first, see [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders).

List still in a spreadsheet? See [importing customers with a CSV](/blog/shopify-import-customers-csv).

To bring back people who stopped ordering, see [win-back discounts](/blog/shopify-win-back-discount).

## FAQ

### Can I email all Shopify customers with a specific tag?

With FlowSend, yes. Its Flow templates cover VIP, Newsletter and Wholesale tags, and you can add **Send Bulk Email** to your own workflow with Flow conditions on customer tags.

### Does Shopify Flow have a bulk email action?

Flow’s built-in **Send internal email** only goes to fixed staff addresses. FlowSend adds **Send Bulk Email**, which sends the same email to many recipients, each with their own copy.

### Does a bulk email count as one email on my plan?

No. FlowSend counts each email sent as one action, so a send to 40 customers uses 40.

### Can I send newsletters with FlowSend?

The docs say FlowSend isn’t a marketing platform, and that discounts and newsletters should go only to subscribed customers.

### How do I send a VIP customer email on Shopify?

Turn on FlowSend’s **Bulk email to VIP-tagged customers** Flow template from **Shopify Flow › Templates**, pick your email template, check the workflow and turn it on.

**Next:** [Manage Shopify Emails With ChatGPT or Claude](/blog/shopify-email-ai-assistant-mcp).
