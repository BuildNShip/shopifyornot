---
title: "Shopify Inbox AI Agent: Persona and Training"
description: "Set up the Shopify Inbox AI agent: requirements, assignment modes, writing the persona, training with practice scenarios and real chats, limits and handoff."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Live Chat Guides"
tags: ["Shopify Inbox", "AI Agent", "Live Chat", "Customer Service", "Setup Guide"]
keywords: ["shopify inbox ai", "shopify ai chat agent", "shopify inbox agent persona", "shopify ai staff member"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-inbox-ai-agent.webp"
    alt: "Poster-style cover for Shopify Inbox AI Agent: Persona and Training"
---

The Shopify Inbox AI agent, which Shopify calls the Inbox agent, can answer shoppers in your store’s chat on its own. This guide covers the requirements, the three assignment modes, the persona, both training methods, and what the agent can and can’t do according to Shopify’s docs.

Shopify Inbox is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/inbox), not on paid placement.

**Steps checked against Shopify’s Help Center on December 14, 2026.** Shopify’s help page on turning on the agent still uses “ai-staff-member” in its URL, so you may see the older “AI staff member” name. New to the app? Start with [Shopify Inbox Setup: Chat Button, Hours and Replies](/blog/shopify-inbox-setup).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She answers chat on weekday afternoons. Evening shoppers asking about burn time or returns get nothing back. She wants the agent to cover those hours in a warm, unpushy voice, without making up a return rule she doesn’t have.

## Before you turn on the Shopify Inbox AI agent

Check the [requirements](https://help.shopify.com/en/manual/inbox/assigning-your-ai-staff-member#requirements):

- Shopify Inbox is installed and you have an active online store.
- Your store uses **new customer accounts**. The agent doesn’t work with legacy customer accounts; your chats stay with staff until you upgrade. Check this in **Settings > Customer accounts**.
- The page lists a plan requirement: Shopify Inbox is available only on the Basic, Grow, Advanced, or Shopify Plus plan.

## How to set up the Inbox agent

### 1. Fix your sources first

The agent answers from your product catalog, store policies, Knowledge Base facts and files, and published content such as pages, blog posts, sizing guides and care guides ([data sources](https://help.shopify.com/en/manual/inbox/agent-persona#data-sources)). Shopify says store facts added only to the persona “aren’t treated as source information.” So put return terms, shipping rates, business hours and product specs in the right store source, or in a Knowledge Base FAQ.

Product page FAQs are published content the agent can draw on; see [How to Add an FAQ to a Shopify Product Page](/blog/add-faq-to-shopify-product-page). If you’re not sure which questions to cover, [Use Support Questions to Fix Your Shopify Pages](/blog/shopify-support-questions-page-fixes) shows how to turn repeat questions into page fixes.

Maya added burn time to each product, wrote out her return policy for used candles, and created a Knowledge Base FAQ about wick trimming.

### 2. Turn on the agent and pick an assignment mode

Choose one of three [assignment modes](https://help.shopify.com/en/manual/inbox/assigning-your-ai-staff-member#assignment-modes):

- **All conversations:** the agent takes every new chat.
- **Only when your staff is unavailable:** the agent handles chats only outside your [availability hours](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/availability-and-first-reply).
- **Never:** the agent is off. This is the default for stores that had Inbox before the agent existed.

To change it ([change assignment mode](https://help.shopify.com/en/manual/inbox/assigning-your-ai-staff-member#change-assignment-mode)):

1. In your Shopify admin, go to **Sales channels > Inbox**.
2. In the **Agent** section, turn the agent on.
3. Choose **All conversations** or **Only when your staff is unavailable**.

In the Shopify Inbox desktop app, the same switch is under **Settings > Agent > Assign agent**. Changes apply right away to new conversations. If you click **Turn on agent** in the intro banner, it’s assigned to all conversations. Also, in **Only when your staff is unavailable** mode, the agent takes nothing until you set hours, because the default is always available.

### 3. Edit the persona

Turning on the agent creates a default persona from your store content ([agent persona](https://help.shopify.com/en/manual/inbox/agent-persona)). Use it for **tone and personality** (casual, warm, concise) and **service style**, such as acknowledging frustration before offering a fix or avoiding pressure to buy.

1. Go to **Sales channels > Inbox**.
2. In the **Persona** section, click **Edit**.
3. Edit the text, then click **Save**.

You can also click **Refine with Sidekick** and describe the tone you want. Sidekick drafts the change for you to review.

Don’t use the persona to force behavior, such as blocking all staff handoffs or requiring a product pitch in every reply. A persona can’t override Inbox settings or the built-in safety behavior. Your chat greeting isn’t part of the persona either; you set it in the theme editor.

### 4. Train with practice scenarios

Training is optional. It changes the agent’s voice, not what it knows ([training your agent](https://help.shopify.com/en/manual/inbox/training-your-agent)).

1. Go to **Sales channels > Inbox**, click **Training**, then **Practice scenarios**.
2. For each scenario, click **Prefer this response** on the better of two options, or **Write response instead** and **Submit your answer**.
3. Click **Finish training**.

### 5. Rate real conversations

Under **Training > Real conversations**, give each agent reply a thumbs up or thumbs down. You can also edit a reply or write a new one. This is feedback for future replies. It doesn’t change the message the customer already saw.

### 6. Review persona suggestions

Training can produce a suggested persona. In the **Persona** section, click **Compare** to see it next to your current one, then **Save** to accept it. Shopify says updates “are never applied automatically.”

### 7. Watch the results

The **Overview** page shows **Assisted sessions**, **Assisted orders**, **Satisfaction rate** and **Avg. response time** ([agent conversations](https://help.shopify.com/en/manual/inbox/conversations#ai-conversations)). You can also ask Sidekick to find replies rated thumbs down or chats handed off to staff.

## What the agent can and can’t do

**It can:** answer product, shipping, return, sizing and policy questions. It can recommend products from your catalog, using preferences, sizes and purchase history when those are available. It can look up orders once the customer signs in, add items to the cart, and reply in the customer’s language ([customer experience](https://help.shopify.com/en/manual/inbox/assigning-your-ai-staff-member#customer-experience)).

**It can’t:** work outside your online store’s chat widget, share order details with a customer who hasn’t signed in, or send email for you. When a customer asks for a person, the chat moves to your **Unassigned** folder with the AI’s context if staff handoff is available. Otherwise, the customer gets your store’s sender email address.

It also has [safety limits](https://help.shopify.com/en/manual/inbox/agent-persona#safety-limits): up to 100 replies per conversation for signed-out customers and 1,000 for signed-in customers, and up to 50 conversations per customer per day. Rate limiting, bot and spam detection and blocked-sender filtering are built in.

## Mistakes to avoid

- **Relying on it without reading it.** Shopify says you’re responsible for the accuracy of what the agent tells customers. Before you switch to **All conversations**, read a batch of real replies in your conversation history, check prices, policies and claims against your store, and fix the sources wherever it goes wrong.
- **Putting facts in the persona.** Facts there may not be used consistently. Put them in products, policies, pages or the Knowledge Base.
- **Hiding the AI.** Customers always see a notice that the chat is powered by Shopify and that they’re chatting with AI. You can’t remove or customize it.
- **Skipping the privacy policy.** If you use a custom policy, review it before you turn the agent on. Shopify says it should disclose that you use Shopify to process customer data, including chats.
- **Expecting edits to fix facts.** Editing or rating a reply is feedback, not a change to your source information.

## FAQ

### Is the Shopify Inbox AI agent free?

Shopify Inbox is listed as free on the App Store. The pages we checked don’t list a separate charge for the agent. Check the listing before you rely on that.

### Does the Inbox agent work with legacy customer accounts?

No. It needs new customer accounts. Until you upgrade, your conversations stay with your staff.

### Does training change what the agent knows?

No. Training shapes its voice and style through persona suggestions. To change facts, update your products, policies, pages or Knowledge Base.

### Can customers tell they’re talking to AI?

Yes. A notice that they’re chatting with AI, powered by Shopify, is shown automatically and can’t be removed.

**Related:** [Shopify Inbox Review: Free Live Chat With an AI Agent](/blog/shopify-inbox-app) · [Shopify Inbox Setup: Chat Button, Hours and Replies](/blog/shopify-inbox-setup) · [Shopify Product Recommendations: Related and Complementary](/blog/shopify-product-recommendations)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
