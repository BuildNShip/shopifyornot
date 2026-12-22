---
title: "Shopify Inbox Setup: Chat Button, Hours and Replies"
description: "A Shopify Inbox setup guide: turn on store chat, style the chat button, set availability hours and first replies, add instant answers, quick replies and alerts."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Live Chat Guides"
tags: ["Shopify Inbox", "Live Chat", "Setup Guide", "Customer Service"]
keywords: ["shopify inbox setup", "shopify chat button", "shopify inbox quick replies", "shopify inbox instant answers"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-inbox-setup.webp"
    alt: "Poster-style cover for Shopify Inbox Setup: Chat Button, Hours and Replies"
---

This Shopify Inbox setup guide takes you from a fresh install to a working chat on your online store. It covers turning on the chat widget, styling the chat button, sign-in rules, availability hours and first replies, instant answers, chat buttons, notifications, quick replies, suggested replies and handling conversations.

Shopify Inbox is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/inbox), not on paid placement.

**Steps checked against Shopify’s Help Center on December 14, 2026.** For the AI agent, see [Shopify Inbox AI Agent: Persona and Training](/blog/shopify-inbox-ai-agent).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She installed Shopify Inbox, but nothing showed on her store. She also wants shoppers to know when she’s around, get instant answers to the return question, and not wait in silence at night.

## Shopify Inbox setup, step by step

### 1. Install the app and check permissions

Install [Shopify Inbox](https://apps.shopify.com/inbox) from the App Store ([installing and accessing Shopify Inbox](https://help.shopify.com/en/manual/inbox/setup)). Give staff the permissions they need: **Customers** to reply and manage saved replies, **Products** to share product links, **Discounts** to share codes and **Draft orders** to create draft orders. Staff with POS-only access can’t use Inbox.

### 2. Turn on online store chat

The widget won’t show until you turn on the app embed ([turn on online store chat](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/settings#turn-on-chat)):

1. In your Shopify admin, go to **Online Store**.
2. Click **Edit theme** next to your theme.
3. Select **App embeds**, then **Online store chat**.
4. Turn on **Online store chat**, then click **Save**.

### 3. Style the chat button and greeting

In the same **Online store chat** app embed, you can change ([customize your chat widget](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/settings#customize)):

- **Colors:** **Background** and **Font color**. On the **Button** style, **Invert widget colors** is on by default.
- **Widget > Style:** **Button** (the default) or **Message bar**. The message bar needs the Inbox agent on.
- For **Button**: an **Icon**, a **Label**, and the **Horizontal Position** and **Vertical Position**.
- **Typography**, **Border radius**, and **Show featured products**, which shows up to 3 products when the chat is empty. By default these are your best sellers.
- **Greeting message.** If you leave it blank, an automatic greeting appears based on your store name.

Click **Save**. One catch: the default greeting translates to the customer’s browser language in staff chats, but a custom greeting doesn’t.

To show your photo in chat, go to **Settings > Message preferences** in Shopify Inbox and select **Use admin profile picture** under **Avatar**.

### 4. Decide whether shoppers must sign in

On new customer accounts, **Require sign-in to chat with staff** is on by default unless you already saved a preference. Go to **Sales channels > Inbox > Overview**, and in **Chat settings** click **Require customer sign-in** ([customer sign-in setting](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/settings#customer-sign-in)). On legacy accounts the setting is **Customer pre-chat form**, which asks for a name and email instead.

Sign-in matters for follow-up. After a shopper leaves your store, staff replies go by email only if the conversation has an email address. The same panel has **Show marketing opt-in**, with a message of up to 100 characters.

### 5. Set your hours of availability

By default you’re always available ([availability and first replies](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/availability-and-first-reply)):

1. Go to **Sales channels > Inbox**.
2. Click **Chat settings**, then **Availability**.
3. In **Hours**, pick a start and end time for each day. The menu next to a day has **Select all hours for this day** and **Apply these hours to all days**.
4. Click **Save**.

If the Inbox agent is set to **Only when your staff is unavailable**, these hours decide who takes each new chat.

### 6. Turn on automated first replies

On the same **Availability** screen, click **Turn on** in **Automated first reply**. Then edit **During available hours** and **Outside of available hours**, each up to 2,048 characters, and click **Save**. These replies go only to conversations your staff handle.

Maya’s “outside hours” reply says she answers on weekday afternoons and asks for the order number.

### 7. Create instant answers

Instant answers are the preset questions shoppers can click when the agent isn’t active ([instant answers](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/instant-answers)):

1. Go to **Sales channels > Inbox** and click **Chat settings**.
2. In **Instant answers**, click **Create instant answer**.
3. Fill in **Question** and **Answer**, then click **Save**.

You can create as many as you like and display up to 100. Drag `⋮⋮` to reorder them. The default **Track my order** answer can be turned off but not deleted. Shopify can also suggest instant answers based on your store policies; these suggestions are English only.

### 8. Add chat buttons (optional)

Chat buttons sit on store pages and send a question to the Inbox agent ([chat buttons](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/chat-buttons)). You need the agent on, online store chat on, Sidekick available, and store owner access or the **Edit code** permission. The page template must support theme blocks, which vintage themes don’t, and the theme can’t be a trial.

In **Inbox > Overview**, click **Add questions** in the **Help shoppers buy with confidence** banner, choose a page and either one button or a section of up to 4. Then review and **Save** in the theme editor. Home page button text can be up to 50 characters. Product and collection questions live in the **Conversation starters** metafield, with up to 4 each.

### 9. Turn on notifications

In Shopify Inbox, go to **Settings > Notifications** ([notifications](https://help.shopify.com/en/manual/inbox/configure-inbox/inbox-notifications)). Under **Notification triggers**, check **Push notifications (desktop and mobile)** or **Email notification**, click **Save**, and use **Send test notification**. You manage notifications only for yourself. In Safari or Edge, keep the Inbox tab open to get desktop alerts. The mobile app needs version 6.12.0 or higher for all the options.

### 10. Save quick replies

Go to **Settings > Quick replies > Create quick reply**. Enter a one-word **Shortcut** and the **Message**, then **Save** ([quick replies](https://help.shopify.com/en/manual/inbox/configure-inbox/quick-replies)). In a chat, click the lightning bolt icon to insert one. Quick replies are for staff and don’t change the agent’s answers.

### 11. Check suggested replies

AI suggested replies are on by default when your store qualifies: your store and admin are in English, you have at least one Inbox conversation, and you have 200,000 products or fewer ([suggested replies](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/suggested-replies)). A suggestion appears in the composer and you edit it before sending. Toggle it under **Message preferences > Automatically generate a reply**.

### 12. Handle conversations

From a chat in Shopify Inbox you can send product links (price tag icon, up to three at a time on mobile), share a discount code (discount icon, then **Share discount**) or send images ([managing conversations](https://help.shopify.com/en/manual/inbox/conversations)). Click the checkmark to close a chat, use **Assign staff** to route it, and block spam senders.

## Mistakes to avoid

- **Expecting the widget without the app embed.** Chat and chat buttons are hidden while **Online store chat** is off.
- **Forgetting the always-available default.** Set real hours, or customers will expect instant replies at 3 a.m.
- **Missing product links.** A grayed-out product isn’t published to the Inbox sales channel. Fix it under **Publishing > Manage sales channels**.
- **Sharing a code before it exists.** You have to create discount codes before you can share them, and inactive ones show an error.
- **Trying to delete chats.** You can close conversations, but not delete them.
- **Trusting AI text blindly.** Shopify says you’re responsible for the accuracy of suggested replies and generated instant answers. Read them before they go out.

If the button sits on top of **Add to cart** on phones, see [fixing a chat button that covers add to cart](/blog/shopify-chat-button-covering-add-to-cart).

## FAQ

### Why isn’t the Shopify Inbox chat button showing on my store?

Online store chat is probably off. In the theme editor, open **App embeds**, turn on **Online store chat**, and save.

### How many instant answers can I show?

You can create as many as you want and display up to 100.

### How long can the automatic first reply be?

Up to 2,048 characters, for both the **During available hours** and **Outside of available hours** messages.

### Do quick replies train the AI agent?

No. Quick replies are a shortcut for staff. To change how the agent answers, train it and update your store content.

**Related:** [Shopify Inbox Review: Free Live Chat With an AI Agent](/blog/shopify-inbox-app) · [Shopify Inbox AI Agent: Persona and Training](/blog/shopify-inbox-ai-agent) · [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
