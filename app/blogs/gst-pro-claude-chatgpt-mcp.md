---
title: "Edit GST Pro Templates from Claude or ChatGPT"
description: "Part 16 of our GST Pro series: connect Claude or ChatGPT to GST Pro’s MCP server, approve it with Shopify, edit V2 invoice templates safely, and manage or revoke access."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "MCP", "AI", "Invoice Template", "Tutorial"]
keywords: ["GST Pro MCP", "connect Claude to Shopify invoice", "ChatGPT Shopify invoice template", "GST invoice MCP server"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-claude-chatgpt-mcp.webp"
    alt: "Poster-style cover: “Claude and ChatGPT” beside rows: connect with OAuth, edit a private draft, save when you say"
---

If you already spend your day in Claude or ChatGPT, you can edit your GST Pro invoice templates from that chat. GST Pro, the app we build, runs a hosted MCP server (Model Context Protocol, the open standard AI assistants use to talk to apps). You connect it once with your Shopify login, and the assistant can list your templates, read them, edit a private draft, render a preview and save. It needs a paid GST Pro plan, MCP switched on for your store, and a V2 template.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 16 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

Claude is made by Anthropic and ChatGPT by OpenAI. Neither is ours, and we have no tie to either company. We describe them here only as far as GST Pro’s own docs do.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru D2C apparel brand sells to consumers on Shopify and to a handful of boutique buyers on credit. The boutiques keep asking where to send payment, so the founder wants bank details printed under the totals on the invoice. She already uses Claude for product copy and would rather ask there than learn Liquid.

What we do in a case like this: first make sure the invoice template is a V2 template, since MCP can’t touch V1. Then connect the assistant, approve it for this one store, and ask for a preview before any save. Once it looks right on a real B2B order, we tell the assistant to save.

## Why it matters, and what to keep on the invoice

The connector changes how you edit a template, not what a GST invoice must contain. Whatever you ask the assistant to change, keep the particulars [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires. These include your name, address and GSTIN, a serial number unique for the financial year, the date, HSN codes, the tax charged, and your signature or digital signature.

A prompt like “make it cleaner, remove anything unnecessary” is how a required field disappears. Be specific about what to add or move, and read the preview before you say save. For the no-AI ways to change fields, see [how to customize your GST invoice template](/blog/gst-pro-customize-invoice-template).

## Before you start

- **A paid GST Pro plan.** The docs say MCP “requires a paid GST Pro plan”. Paid plans start at Startup (300 orders a month).
- **A V2 template.** V1 templates can’t be read or edited through MCP.
- **An assistant that supports remote MCP servers with OAuth.** The docs name Claude (custom connectors) and ChatGPT (custom apps in developer mode). For ChatGPT, your workspace must allow custom apps.
- **Your store domain**, for example your-store.myshopify.com, and a Shopify login for that store.

The connector uses your assistant’s own AI subscription. It doesn’t use GST Pro AI credits.

## Step 1: Copy your server URL

1. In GST Pro, go to **Settings → Integrations → MCP for Claude**. Or open a template, go to the **AI** tab of the template editor, and click the **MCP** button.
2. In the **Connect your AI assistant** dialog, check that MCP shows **Enabled**. If it doesn’t, click **Enable**.
3. Click **Copy URL** next to **MCP server URL**.

## Step 2: Add the connector in your assistant

GST Pro’s docs describe this step in one line per assistant:

- **Claude:** open Claude’s connector settings, add a custom connector, paste the server URL and choose OAuth.
- **ChatGPT:** in ChatGPT’s developer mode, create a custom app with the server URL and OAuth authentication. Your ChatGPT workspace must allow custom apps.
- **Other MCP clients:** add a remote MCP server with the URL and select OAuth. The docs note that most clients discover the login endpoints automatically.

## Step 3: Approve the connection with Shopify

The first time the assistant connects:

1. A **Connect GST Pro** page opens. Enter your store domain and click **Continue to Shopify**.
2. Sign in to Shopify if asked.
3. GST Pro shows **Allow Claude to access GST Pro?** (or your assistant’s name), with the store it will access and what it can do:
   - read template files and settings, validate queries and render previews using sample or store order data;
   - edit and save V2 templates.
4. Click **Allow connection**, then **Return to assistant**.

Check the store name on that screen before you allow it, especially if you manage more than one store. Only approve apps you recognize.

## What you can ask for

Ask in plain language. The docs give examples like these:

- “List my GST Pro templates and tell me which one is the default invoice.”
- “Open my invoice template and add a bank details block under the totals.”
- “Show me a preview of the packing slip on order #1042.”
- “Change the accent colour to #0B5FFF and save.”

Behind the scenes, the assistant uses GST Pro’s tools to inspect the template, search and read files, look up GST Pro’s Liquid and schema reference, validate the Liquid and the order query, capture a PNG preview, make precise edits and save.

A habit we’d suggest: ask for a preview first, and say “don’t save yet”. Only ask it to save once you’ve read the preview.

## How edits stay safe

- **Private draft.** The assistant works on a draft copied from the saved template. Drafts expire after 24 hours.
- **Browser edits aren’t included.** Unsaved changes sitting in GST Pro’s template editor in your browser aren’t part of the draft. Save or discard them first so you know which version the assistant is editing.
- **Nothing goes live until save.** Your live template changes only when the assistant calls save. Saving re-validates all template files and refuses to overwrite a template that changed in the meantime.
- **Preview-only requests are discarded.** If you only ask for a preview, or tell it not to save, the draft is thrown away.
- **Read-only order data.** The order data query is read-only. The connector can’t change orders, customers or settings.

## Managing connections

Everything sits under **Settings → Integrations → MCP for Claude**:

- **Connected apps** lists each approved assistant with its callback origin and permissions. Click **Disconnect** to revoke one.
- The **Disable** toggle switches MCP off for the whole store. Existing connections stop working straight away.
- If you used the earlier npm connector with an API key, it keeps working until you click **Revoke previous key** under **Previous npm connection**. Once you’ve moved to the URL connector, revoke the key.

Access tokens last one hour and refresh on their own. A connection expires only after 30 days without use. An assistant you use regularly stays connected until you disconnect it, so review **Connected apps** when a staff member or agency leaves.

## Limits and what it doesn’t do

- **120 tool calls per minute** per store.
- **4 preview captures per draft.**
- **Customer data in previews.** A preview on a real order can show that customer’s details. Use sample data when you share screenshots.
- **Asset sources.** Previews load assets only from Shopify’s CDN, Google Fonts and GST Pro’s own storage.
- **Templates only.** It can’t change orders, customers, settings, HSN codes or tax rates.
- **No V1 templates.** See the fix in the table below.

## Error messages

| Message | What to do |
| --- | --- |
| GST Pro MCP is disabled for this store. | Click **Enable** in the **Connect your AI assistant** dialog. |
| MCP access requires a paid plan. | Upgrade under **Plans and Pricing**. |
| V2 template not found. MCP cannot edit V1 templates. | Open the template in GST Pro, turn on **Code Editor** to create a V2 copy, then try again. |
| This connection does not have permission for that operation. | Disconnect and reconnect, approving edit access. |
| The saved template changed. Begin a fresh edit to avoid overwriting it. | Ask the assistant to start a new edit. Someone saved the template elsewhere in the meantime. |
| The hosted connector is not configured yet. | Contact GST Pro support. |

## MCP or GST Pro AI?

If you’d rather stay inside GST Pro, the **AI** tab in the template editor does the same kind of editing with a live preview. It uses GST Pro AI credits, and every paid plan includes a monthly allowance. Full details are on the [Connect Claude or ChatGPT to GST Pro (MCP)](https://docs.gstproindia.com/docs/connect-claude-or-chatgpt-to-gst-pro-mcp-e0488749-9ab3-4cbc-bb03-9f952116639f) docs page.

## FAQ

### Does connecting Claude or ChatGPT use GST Pro AI credits?

No. The connector uses your assistant’s own AI subscription, not GST Pro AI credits.

### Which GST Pro plan do I need for MCP?

A paid plan, with MCP switched on for your store. On the Free plan you’ll see “MCP access requires a paid plan.”

### Can the assistant change my orders or tax settings?

No. The order data query is read-only, and the connector can’t change orders, customers or settings. It edits V2 templates only.

### Will the assistant change my live invoice without asking?

Your live template changes only when the assistant saves. If you ask only for a preview, or tell it not to save, the draft is discarded. Saving is refused if the template changed elsewhere in the meantime.

### How do I remove an assistant’s access?

Go to **Settings → Integrations → MCP for Claude** and click **Disconnect** next to it under **Connected apps**. To switch MCP off for the whole store, use **Disable**.

**Back to the start:** [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).
