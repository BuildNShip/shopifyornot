---
title: "Manage Shopify Size Charts With Claude or ChatGPT"
description: "Part 12 of our Shopify size chart series: connect Claude, ChatGPT or Cursor to Jotly and create, update and assign Shopify size charts by chatting with AI."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "AI Assistant", "Tutorial"]
keywords: ["shopify size chart ai", "connect claude to shopify", "chatgpt shopify app", "Jotly AI assistant MCP"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-ai-assistant.webp"
    alt: "Poster-style cover: “Ask your AI to build it” in maroon beside a chat asking for a hoodie size chart, answered by Jotly."
---

A Shopify size chart AI assistant lets you create, update and assign size charts by typing a request instead of clicking through the app. Jotly connects to Claude, ChatGPT and Cursor through MCP, so you can ask for a new chart, change many charts at once, or find out why one isn’t showing.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 12 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 11](/blog/shopify-size-chart-translation), Nora translated her size charts and button text into French and Spanish.

Ezra keeps the product sheets, and every few weeks he flags small changes: a new hoodie size, a corrected waist measurement, a new tag that needs the leggings chart. Some changes touched several charts at once.

Nora already pays for Claude, so she decided to connect it to Jotly for herself. Ezra uses ChatGPT, so he would connect his own account.

## Why it matters

Jotly describes MCP as the way assistants like ChatGPT, Claude and Cursor connect to the apps you use. Once connected, the assistant can work on your size charts, which helps most with changes that would mean opening chart after chart.

## When to use it

- **You make the same change across many charts:** an assistant can do it in one request, covered here.
- **You’re setting up assignment rules for the first time:** learn them in the app first ([part 8](/blog/shopify-size-chart-by-collection-tag)).
- **A chart isn’t showing on your store:** you can ask the assistant, or work through the checks in [part 2](/blog/jotly-install-first-size-chart).
- **You want usage numbers:** the assistant can read your size chart analytics, covered in [part 13](/blog/shopify-size-chart-analytics).

**Plan note:** Connecting an AI assistant is on the Enterprise plan. According to Jotly’s pricing page (December 2026), that’s $24.99 a month. Claude also needs a paid Claude plan (Pro, Max, Team or Enterprise) to add a custom connector.

## What you can ask a Shopify size chart AI assistant

| Task | Example from Jotly’s docs |
| --- | --- |
| **Create a size guide** | “Create a size guide for men’s t-shirts with sizes S to XL” |
| **Update a chart** | “Turn off unit conversion in my jeans size guide” |
| **Assign a chart** | “Show the shirts size guide on all products with the tag summer” |
| **Change many charts** | “Add a how to measure section to all my size guides” |
| **Fix display problems** | “Why is my size guide not showing on my store?” |
| **See performance** | “How did my size charts do in the last 30 days?” |

Ask in your own words. Everything follows your plan and the same rules as making the change in the app.

## How to connect Claude to Jotly

Keep Jotly open in one tab and claude.ai in another. The docs say it takes about 2 minutes.

1. In Claude, click your **profile name** (bottom left), then **Settings**.
2. Click **Connectors**, then **Add** and **Add custom connector**.
3. Enter the name **Jotly Size Guides** and paste `https://sizechart.jotlyapps.com/api/mcp`, then click **Continue**. You can also copy both from **AI Assistants** › **Connect** next to Claude in Jotly.
4. Keep the defaults, **Sign in now** and **Register automatically**, and click **Add**.
5. Click **Connect**. A Jotly page opens asking for your **store domain** and a **connect code**.
6. In Jotly, open **AI Assistants**, click **Connect** next to Claude, scroll to **Approve access** and click **Generate connect code**.
7. Paste both into the **Store domain** and **Connect code** fields and click **Allow access**.
8. Optional: click **Custom** on the connector and choose **Always allow**, so Claude doesn’t ask before each action.

Refresh **AI Assistants** in Jotly, and Claude appears under **Connected**.

## How to connect ChatGPT to Jotly

1. Open `https://chatgpt.com/plugins`, click **Add** (top right), then **Add custom MCP server**.
2. Enter **Jotly Size Guides** as the **Name**, keep **Server URL**, paste the same URL, keep **Authentication** on **OAuth**, tick the checkbox and click **Continue**.
3. Click **Continue** on the confirmation. A Jotly page asks for your store domain and connect code.
4. In Jotly, open **AI Assistants**, click **Connect** next to ChatGPT and click **Generate connect code**.
5. Paste both and click **Allow access**.

## How to connect Cursor to Jotly

Cursor must be installed and stay open throughout. In Jotly, open **AI Assistants**, click **Connect** next to Cursor and click **Add to Cursor**. In Cursor, click **Install**, then **Authenticate**. Generate a connect code on the same Jotly page, paste it with your store domain, click **Allow access**, then click **Open Cursor** when your browser asks. Don’t skip that last prompt.

## Jotly AI vs the AI assistant

Jotly has two kinds of AI, and its AI page separates them:

| | Jotly AI | AI assistant (MCP) |
| --- | --- | --- |
| **Where it works** | Inside the size chart builder | In ChatGPT, Claude or Cursor |
| **Scope** | One block at a time: tables, text, tabs and fit scales | Many size guides across your store, from a chat |
| **Usage** | A monthly allowance of AI uses that resets each billing period | Enterprise plan |

Use Jotly AI for a quick edit while you’re in a chart, such as sorting sizes or rewording a fit note ([part 7](/blog/shopify-size-chart-images-tabs-scale)). Use the assistant when a change touches many charts at once.

## Safety rules Jotly builds in

| Rule | What it means |
| --- | --- |
| **No deleting** | Assistants can create and update size guides, never delete one; deleting is only in the Jotly app |
| **Drafts by default** | A chart the assistant creates is saved as a draft unless you ask for it to go live |
| **One-time codes** | A connect code works once and expires after 10 minutes |
| **One store** | A connection only sees the store you approved it for |
| **30-day connections** | Click **Renew** in **AI Assistants** after 30 days; no new set-up needed |
| **Per-person access** | Each teammate connects their own account, and each connection shows who connected it |

According to Jotly’s AI assistant page, the assistant can’t see your customers or orders. It works with your size charts, the product details needed to assign them, and your size chart analytics.

## Good to know

- **To remove access,** open **AI Assistants**, open the assistant under **Connected** and click **Disconnect**.
- **Codex:** the App Store listing also lists Codex; Jotly’s website and guides name Claude, ChatGPT and Cursor.
- **Code not accepted:** check that the store domain matches the one in Jotly, then generate a new code.
- **Claude:** no **Connectors**? Update the desktop app or use claude.ai. Not using Jotly? Switch **Jotly Size Guides** on in the chat’s tools menu. Missing a new feature? Start a new chat.
- **ChatGPT:** an error when adding the server? Check the URL for extra spaces and that **Authentication** is **OAuth**. Select **Jotly Size Guides** for the chat, and refresh the connection for new features.
- **Cursor:** if **Add to Cursor** does nothing, open Cursor first. If it still needs authentication, click **Authenticate** and repeat with a new code. Use **Agent** mode; Jotly tools aren’t available in Ask mode.

## How Nora uses it now

Nora connected Claude, and Ezra connected ChatGPT with his own account, so each connection shows who made it. When Ezra flags a change, one of them asks for it in a chat and checks the chart in Jotly before making any new chart live. Next, Nora wanted to see whether shoppers were opening the charts at all.

## FAQ

### Can I manage Shopify size charts with ChatGPT or Claude?

Yes, with Jotly on the Enterprise plan. Connect ChatGPT, Claude or Cursor, then ask in your own words.

### Do I need a paid Claude plan?

Yes. Adding a custom connector in Claude needs Pro, Max, Team or Enterprise.

### Can the assistant delete my size charts?

No. It can create and update size guides, but deleting is only possible in the Jotly app.

### Do new charts go live straight away?

No. The assistant saves new charts as drafts unless you ask for them to go live.

### How long does a connection last?

30 days. Then click **Renew** in **AI Assistants**; you don’t need to set anything up again.

**Next:** [Track Size Chart Views in GA4 and Meta Pixel](/blog/shopify-size-chart-analytics).
