---
title: "Manage Shopify Emails With ChatGPT or Claude"
description: "Part 12 of our Shopify Flow email series: connect ChatGPT, Claude or Gemini to FlowSend over MCP, pick safe permissions, check History and use Shopify Sidekick."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "AI", "Tutorial"]
keywords: ["shopify chatgpt email", "connect claude to shopify", "shopify sidekick email", "shopify mcp server email", "FlowSend MCP server"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-email-ai-assistant-mcp.webp"
    alt: "Poster-style cover: “Ask your AI about your emails” in burgundy beside a chat asking how many emails were sent this month."
---

A Shopify ChatGPT email setup helps when you want answers about your store and your emails without clicking through five screens. FlowSend has its own MCP server, so ChatGPT, Claude, Gemini and other assistants can read your store data, edit email templates and send emails, within permissions you choose. This part walks through connecting one, setting it up safely, and where Shopify Sidekick fits.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 12 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 11](/blog/shopify-bulk-email-tagged-customers), Leah sent a win-back check-in to the boutiques tagged Wholesale.

Her questions about the store tend to come up in the evening, away from the admin: which bags are low on stock, which emails bounced this week, which customers haven’t ordered in a while. She already uses ChatGPT for drafting product descriptions.

She decided to connect ChatGPT to FlowSend, with permission to read store data and edit templates, but to leave **Send email** off until she trusts how it works.

## Why it matters

The assistant talks to FlowSend directly. You can check how many emails you’ve sent, see what failed, change a template in plain words, or schedule a send. The docs say no code is needed, and nothing is shared until you finish the connection steps: installing FlowSend doesn’t connect an assistant by itself.

## When to use it

- **Quick questions about orders, customers, stock and email activity:** an assistant over MCP, covered here.
- **Building or editing a template inside the Shopify admin:** Shopify Sidekick (below).
- **Emails that should go out on their own every time something happens:** a Flow workflow, not an assistant ([part 2](/blog/flowsend-install-send-first-email)).
- **Sending to a whole tagged group:** Send Bulk Email ([part 11](/blog/shopify-bulk-email-tagged-customers)), since an assistant can send to at most 25 people per request.

## How to connect ChatGPT or Claude to Shopify emails

The docs describe three steps:

1. In FlowSend, open **Settings › AI access** and click **Copy URL**. The link is:

   ```
   https://mcp.flowsend.co/mcp
   ```

2. In your assistant, add a custom connector and paste the link:
   - **ChatGPT:** **Settings › Apps & Connectors › Create**.
   - **Claude:** **Settings › Connectors › Add custom connector**.
   - **Gemini and others:** look for Connectors, Integrations or MCP servers in the settings.
3. Sign in to your Shopify store when asked, tick the permissions you want, and approve.

Then start a new chat and ask a simple question, such as how many emails you’ve sent this month.

## Choose what it can do

You pick from four permissions when you connect:

| Permission | What the assistant can do |
| --- | --- |
| **View store data** | Read customers, orders, products, sales, abandoned checkouts, templates and email activity |
| **Edit templates** | Create, change, copy, rename and turn templates on or off |
| **Send email** | Send, schedule, cancel and retry emails. Every email counts toward your plan |
| **Delete templates** | Remove templates for good |

The FAQ adds a useful warning: sends happen as soon as you ask, so ask for a test to yourself first.

## Which assistants each plan allows

AI access is included in every plan. The plan sets which assistants can connect and how many connections each can have:

| Plan | Assistants you can connect | Connections |
| --- | --- | --- |
| **Professional** | ChatGPT | 3 |
| **Advanced** | ChatGPT, Claude and Gemini | 5 each |
| **Enterprise** | Any assistant, including Grok and Perplexity | Unlimited |

If you move to a smaller plan, extra connections stay saved but pause until you upgrade. Sending through an assistant also needs a working mail connection.

## Manage connections and check History

Every connected assistant is listed under **Settings › AI access › Connected assistants**. Click **Open** to rename the connection, change its permissions (for example, turn off **Send email**) or remove it. Removing disconnects the assistant straight away and frees a slot. Uninstalling FlowSend removes every connection.

The **History** tab in **Settings › AI access** shows every action an assistant took, which assistant took it and when.

## What you can ask

These examples are adapted from FlowSend’s “What you can ask” page:

- **With View store data:** “Which customers haven’t ordered in 90 days?” “What’s low on stock?” “Which emails bounced this week, and is my mail connection working?”
- **With Edit templates:** “Copy the shipping confirmation from the library and make it warmer.” “Replace the old website link in every template.” “Preview my order confirmation and check it for problems.”
- **With Send email:** “Send me a test of the win-back email.” “Schedule it for Friday at 9am.” The docs say scheduling works up to 30 days ahead.

## What it can’t do

According to the docs, an assistant can’t:

- change your plan, billing or mail password;
- edit or delete customers, orders or products (it only reads them);
- send to more than 25 people in one request;
- send without a working mail connection.

If it can’t find FlowSend, start a new chat and check the connector is turned on there. “Not available on your plan” means the assistant or connection isn’t in your plan.

## Shopify Sidekick and FlowSend

FlowSend also works with Shopify Sidekick inside your Shopify admin. Ask it to create or edit a FlowSend template and it builds the email in the FlowSend editor. Nothing is saved until you review it and select **Save**. You can also ask Sidekick about delivery logs, your queue, usage or SMTP health in plain English.

![Shopify Sidekick panel open beside the FlowSend dashboard in the Shopify admin](/blog/flowsend/sidekick.webp)

*Image: FlowSend App Store listing.*

## How Leah uses it now

Leah connected ChatGPT, the assistant every plan includes, with **View store data** and **Edit templates** only. She checks the **History** tab now and then to see what it changed. Asking about her mail connection made her think about what happens if Google Workspace ever stops sending, which is part 13.

## FAQ

### Can ChatGPT send emails from my Shopify store?

Yes, if you connect it to FlowSend over MCP and allow **Send email**. It can send to up to 25 people per request, and every email counts toward your plan.

### How do I connect Claude to Shopify?

Copy the URL from FlowSend’s **Settings › AI access**, then in Claude go to **Settings › Connectors › Add custom connector**, paste it, sign in to your store and approve. Claude needs FlowSend’s Advanced or Enterprise plan.

### Can an AI assistant change my Shopify orders?

No. The docs say it only reads orders, customers and products, and can’t change your plan, billing or mail password.

### Can Shopify Sidekick write my emails?

Sidekick can create or edit a FlowSend template in the editor, and nothing is saved until you review it and select **Save**.

### How do I see what the assistant did?

Open the **History** tab in **Settings › AI access**. It lists every action, which assistant took it and when.

**Next:** [Backup SMTP for Shopify Emails That Must Arrive](/blog/shopify-email-backup-smtp-failover).
