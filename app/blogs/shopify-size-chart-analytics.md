---
title: "Track Size Chart Views in GA4 and Meta Pixel"
description: "Part 13 of our Shopify size chart series: send size chart events to Google Analytics and Meta Pixel, read Jotly’s built-in analytics and manage support access."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Analytics", "Tutorial"]
keywords: ["size chart analytics", "shopify size chart google analytics", "meta pixel size chart", "Jotly size chart analytics"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-size-chart-analytics.webp"
    alt: "Poster-style cover: “See who checks the sizes” in amber beside size chart events sent to GA4 and Meta Pixel and support access settings."
---

Size chart analytics show how often shoppers open your size charts and what they do next. Jotly can send size chart events to the Google Analytics and Meta Pixel you already use, and its Enterprise plan adds built-in analytics inside the app. This last part also covers how Jotly’s support gets into your store when something needs fixing, and how you stay in control of that access.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 13 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 12](/blog/shopify-size-chart-ai-assistant), Nora and Ezra connected Claude and ChatGPT to Jotly so they could make chart changes from a chat.

By now every Driftline product had a size chart, in three languages, with a measuring guide on the sports bras. What Nora couldn’t see was whether shoppers opened any of it, or which charts they used most before adding to cart.

She decided to send size chart events to the Google Analytics and Meta Pixel she already had, check Jotly’s built-in analytics, and learn how support access works before her busy season.

## Why it matters

A chart nobody opens can’t help anyone choose a size. Usage data tells you which charts shoppers rely on, whether mobile shoppers open them as much as desktop shoppers, and which pages might need the button moved or the chart rewritten.

## When to use it

- **You already use Google Analytics or Meta Pixel:** send size chart events there, from the Essentials plan.
- **You want numbers per chart without leaving Jotly:** built-in analytics, on Enterprise.
- **You’d rather ask than browse a dashboard:** the AI assistant can read your size chart analytics ([part 12](/blog/shopify-size-chart-ai-assistant)).
- **Charts get few views on mobile:** revisit button placement ([part 3](/blog/shopify-size-chart-button-placement)) and the mobile pop-up position ([part 4](/blog/shopify-size-chart-button-popup-settings)).

**Plan note:** According to Jotly’s FAQ and pricing page (December 2026), Google Analytics and Meta Pixel events start on Essentials ($6.99 a month), and built-in analytics are on Enterprise ($24.99 a month).

## How to track size chart views in Google Analytics and Meta Pixel

Jotly’s help article says that, when enabled, Jotly uses the Google Analytics and Facebook Pixel already on your Shopify store. It doesn’t add new scripts or create duplicate pixels. Whenever customers interact with a Jotly size chart, events go to your connected Google Analytics and Pixel, and they show up in the dashboards you already use.

| What the docs say | What it means for you |
| --- | --- |
| **Uses your existing setup** | Nothing new to install, as long as Google Analytics and the Pixel already run on your store |
| **Events on size chart interactions** | You can see engagement with size charts alongside your other store data |
| **Unified reporting** | Size chart events sit in the same reports as everything else |

Two gaps to know about. The article doesn’t list the event names Jotly sends, and it doesn’t name the setting that turns tracking on. It also says “Google Analytics” without naming a version, so if your reports are in GA4, check there after enabling it. If you can’t find the option in the app, ask Jotly’s support which events to expect.

## What Jotly’s built-in size chart analytics show

On Enterprise, Jotly’s FAQ, features page and pricing page describe analytics inside the app:

| Metric | Where it’s described |
| --- | --- |
| **Chart views**, per chart | FAQ, features page |
| **Add to cart after viewing** a chart | FAQ, features page |
| **Conversion rate** for each chart | FAQ, features page |
| **Mobile vs desktop** views | FAQ, pricing page |
| **Top charts** by views and add to cart | Pricing page |
| **Daily stats** as graphs | Pricing page |

The help center doesn’t have a walkthrough for this screen yet. The numbers in the dashboard pictures on Jotly’s website are illustrations, not results from real stores.

A note on reading them: a chart with a high add-to-cart rate after viewing tells you shoppers who opened it went on to add to cart. It doesn’t prove the chart caused it, and it can’t tell you about returns on its own.

![Jotly features for growing stores: translations, analytics, reusable blocks and per-product details](/blog/jotly/growing-stores.webp)

*Image: Jotly App Store listing.*

## How Jotly support works: collaborator access

When Jotly’s support team needs to look at an issue inside your store, it sends a collaborator access request. Once you approve it, the team can open your Shopify admin and work on the problem without you sharing your login.

### How to accept the collaborator request

1. In Shopify admin, click **Settings** (bottom left).
2. Click **Users**.
3. Find Jotly’s pending collaborator request and click it.
4. Click **Accept**.

Only the store owner or a staff member with the right permissions can accept it.

### How to update collaborator permissions

Support sometimes needs extra access, such as themes, products or orders. You don’t need to remove and re-invite them.

1. Go to **Settings › Users** and click **Roles**.
2. Open the role named **jotlyapps**, the one showing **1 active user**.
3. Tick the permissions support asked for and click **Save**. Changes apply immediately.

### How to remove access

Open the same role, untick permissions that are no longer needed once support confirms, and click **Save**. To remove the collaborator entirely, go to **Settings › Users**. Access is granted and revoked from your own Shopify admin, and you can remove it at any time.

## Good to know

- **Can’t find the pending request?** Refresh the **Users** page and check you’re in the right store if you manage more than one. If it’s still missing, reply to Jotly’s support email and ask them to resend it.
- **Several similar roles?** Edit the one with **1 active user** against it; that’s the one in use.
- **You never share your password.** Collaborator access doesn’t need it.
- **Pixel events need pixels.** Jotly relies on the Google Analytics and Meta Pixel already on your store.

## How Nora uses it now

Nora turned on size chart events, so Google Analytics and her Meta Pixel now show when shoppers open a chart, and she checks Jotly’s analytics for which charts get opened on mobile and desktop. When support needed to look at her theme, she accepted the collaborator request and removed the extra permissions once the issue was closed. Whether her charts cut wrong-size returns is something she’ll only learn over time, by comparing her own return reasons; the analytics give her a place to look, not a promise. That completes her setup, from three free charts to an Enterprise store in three languages.

## FAQ

### Does Jotly work with Google Analytics and Meta Pixel?

Yes, from the Essentials plan. Jotly sends size chart events to the Google Analytics and Pixel already on your store.

### Which events does Jotly send?

The help center doesn’t list event names. Check your reports after enabling tracking, or ask Jotly’s support.

### What do Jotly’s built-in analytics show?

On Enterprise: chart views, add to cart after viewing, conversion rate per chart, mobile vs desktop, top charts and daily graphs.

### Do I have to share my password with Jotly support?

No. Support uses a collaborator request that you accept in **Settings › Users**, and you can remove it at any time.

### Can I change what Jotly’s support can access?

Yes. Edit the **jotlyapps** role under **Settings › Users › Roles**, tick or untick permissions and save.

**Back to the start:** [Shopify size chart series](/blog/shopify-size-chart-guide).
