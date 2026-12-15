---
title: "Klaviyo Helpdesk Review: Support Tickets Inside Klaviyo"
description: "Klaviyo Helpdesk review for Shopify stores: channels, order and subscription edits, CSAT, CX score, ticket imports, pricing, strengths, limits and who it suits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Live Chat Guides"
tags: ["Klaviyo", "Helpdesk", "Customer Support", "Shopify", "Live Chat"]
keywords: ["klaviyo helpdesk", "klaviyo helpdesk pricing", "klaviyo helpdesk shopify", "klaviyo customer support"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-helpdesk.webp"
    alt: "Poster-style cover for Klaviyo Helpdesk Review: Support Tickets Inside Klaviyo"
---

Klaviyo Helpdesk turns customer messages into support tickets that your team answers inside Klaviyo, next to the profile, orders and events you already use for marketing. This review covers what Klaviyo Helpdesk does for a Shopify store, how it handles orders and subscriptions, how it measures support quality, what it costs and where it falls short.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This review is based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Checked against the Klaviyo help center and pricing page on December 15, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Support questions arrive at her support email address, in Instagram DMs and as replies to her texts. Many are about subscriptions: skip a month, add a bag, change an address. She already sends her marketing from Klaviyo and wants to know if she can answer customers there too.

## What Klaviyo Helpdesk does

When a customer reaches out on a connected channel, the message creates a ticket that someone on your team can view and reply to from **Service > Helpdesk** ([Guide to Klaviyo Helpdesk](https://help.klaviyo.com/hc/en-us/articles/360059002271)). Only Owners, Admins, Managers or Support roles can access it.

The main views are **My Inbox**, **All tickets**, **Unassigned** and **Spam**, and tickets are **Open**, **Snoozed** or **Closed**. The **Overview** panel beside each ticket shows the assignee, channel and tags, predictive analytics such as lifetime value and churn risk (if your account qualifies), and recent Shopify orders and events.

Other documented features include segment and tag routing, AI auto tagging, ticket auto-close, round robin assignment, macros and internal notes.

### Channels

Klaviyo lists five ticket channels ([source](https://help.klaviyo.com/hc/en-us/articles/360059002271)):

- **Web chat:** messages from the chat tab of the Customer Hub interface.
- **Email:** forwarded from your support address.
- **Text messaging (SMS and RCS):** any message to your number without a keyword.
- **Instagram:** DMs and story replies. Post comments don’t create tickets, and you can connect one Instagram account per Klaviyo account ([Instagram as a channel](https://help.klaviyo.com/hc/en-us/articles/40998058377371)).
- **WhatsApp:** any message to your number without a keyword, if you use WhatsApp in Klaviyo.

Consent rules differ. Web chat and email replies don’t need marketing consent. Text replies need the customer to be an SMS or RCS marketing subscriber, and WhatsApp replies need active WhatsApp conversational consent. Branded sender IDs can’t receive texts, so they can’t be used for text support.

### Forwarding support emails

1. Go to **Settings > Email > Inbound settings** and turn **Email support** on ([How to forward support emails](https://help.klaviyo.com/hc/en-us/articles/38938328988827)).
2. Under **Email forwarding**, click **Add email address**, enter your support address and click **Next**.
3. Copy the destination address and set up automatic forwarding to it in your email provider.
4. Back in Klaviyo, click **Mark done**, then **Send test**, and **Finish** once it succeeds.
5. Confirm the address shows **Verified**.

Klaviyo says support emails sent through Helpdesk don’t affect marketing email deliverability and aren’t included in marketing email billing.

### Shopify order editing

From a ticket’s **Orders** section, agents can open **Edit Order** to change quantities, remove items or edit the shipping address, and cancel from the **More Options** menu ([Shopify Order Editing](https://help.klaviyo.com/hc/en-us/articles/40813520074523)). Shipped, canceled and refunded orders can’t be edited, there’s no refund option, and saved edits have no **Undo**. Changing the address on an unfulfilled order makes Shopify recalculate tax, which can change the total.

### Recharge and Loop

With Shopify and Recharge integrated, agents can change a subscription’s quantity, **Skip subscription** or **Cancel subscription** from the ticket. Cancelling needs a reason, and refunds still happen in Shopify or Recharge ([Edit Recharge subscriptions](https://help.klaviyo.com/hc/en-us/articles/40813569379611)).

With Loop Returns connected under **Customer Hub > Extensions**, agents see return status and tracking, click **Initiate Return** to insert a return-portal link, and copy an existing **Label URL**. They can’t pick return items or create labels inside Helpdesk ([Loop Returns](https://help.klaviyo.com/hc/en-us/articles/44439474248603)).

### Product catalog selector and ticket history

The package icon (**Add product card**) inserts products from your synced catalog into a reply: up to 10 in web chat, shown as cards, or 1 in email, SMS, WhatsApp and Instagram, shown as an image and link. It needs a paid Helpdesk subscription ([Product Catalog Selector](https://help.klaviyo.com/hc/en-us/articles/42877015465115)).

Clicking the ticket count under **Activity** opens **Ticket history**, with each past ticket’s agent, channel, tags and status ([Ticket history](https://help.klaviyo.com/hc/en-us/articles/45953417955867)).

## Measuring support: CSAT, CX score and reports

**CSAT** sends a 1–5 survey when a human agent closes a ticket. Turn on **Send rich format CSAT** under **Helpdesk > Settings > CSAT**, write a message of up to 120 characters, pick Emojis, Flat icons or Stars, and click **Save**. Responses become **CSAT Submitted** events you can use in flows and segments. It requires a paid plan, and surveys aren’t translated ([CSAT](https://help.klaviyo.com/hc/en-us/articles/42861358490011)).

![Klaviyo Helpdesk CSAT settings with the Send rich format CSAT toggle, survey message, icon style options and a Customer Hub preview](/blog/klaviyo/klaviyo-helpdesk-1.webp)
*Image: Klaviyo help center.*

**CX score** is an AI estimate of how a customer would rate each closed conversation from 1 to 5. The headline figure is the share of scored conversations rated 4 or 5. The criteria are fixed and scores can’t be overridden ([Understanding CX score](https://help.klaviyo.com/hc/en-us/articles/58304860407707)).

The **Reports** dashboard tracks total volume, tickets resolved, average response time and average handle time, with agent and tag performance tables. Accounts without access see an upgrade prompt ([reporting dashboard](https://help.klaviyo.com/hc/en-us/articles/39478286954395)).

## Importing historical tickets

You can bring tickets over from Gorgias or Zendesk, with that integration enabled in Klaviyo ([How to import historical tickets](https://help.klaviyo.com/hc/en-us/articles/53310797674011)):

1. Go to Helpdesk **Settings > General** and click **Import tickets** under **Historical ticket imports**.
2. Select **Gorgias** or **Zendesk** and click **Next**.
3. Choose the channels: **Text messaging**, **Web Chat** (Gorgias only) or **Email**. Each must already be enabled in Helpdesk.
4. Review the counts and click **Import**.

Each import brings up to 5,000 of your most recent tickets. From Zendesk, only solved or closed tickets come across.

## Klaviyo Helpdesk pricing

Klaviyo’s [pricing page](https://www.klaviyo.com/pricing) lists Helpdesk with 10 tickets per month on the Free plan, and a Helpdesk add-on from $40/month, priced by support tickets per month (50 to 5,000). When you buy a Helpdesk plan, flexible overages are on by default, and the “None” option that stops usage at the limit isn’t available for Helpdesk ([upgrade preferences](https://help.klaviyo.com/hc/en-us/articles/4405883690651)).

If you finish a trial without buying, Klaviyo moves you to its free helpdesk, Inbox. That still includes macros, multiple agents, email, text, WhatsApp and Instagram support, auto-responders, profile details and spam filtering.

## Strengths

- Tickets sit next to Klaviyo profile data, predictive analytics and Shopify orders.
- Agents can edit Shopify orders, Recharge subscriptions and Loop returns without leaving the ticket.
- CSAT results feed flows and segments, such as a follow-up for low scores.
- A free tier and a free Inbox fallback.

## Limitations

- Text and WhatsApp replies depend on marketing or conversational consent.
- One Instagram account, and no tickets from post comments.
- No refunds from Helpdesk, and no undo on order edits.
- Imports only from Gorgias and Zendesk, up to 5,000 tickets each run.
- CSAT, reporting, the product picker and advanced routing need a paid plan.

## Who it suits

Klaviyo says Helpdesk fits stores with a dedicated support person or team, that want several channels in one place, and that already use Klaviyo. If you only need free live chat on your storefront, Shopify’s own free chat app is an alternative; see our [Shopify Inbox Review: Free Live Chat With an AI Agent](/blog/shopify-inbox-app).

## Mistakes to avoid

- **Forwarding by hand.** Manually forwarded emails lack the original headers and are dropped. Use automatic forwarding.
- **Chained forwarding.** Forward from the first inbox customers write to, or your own address may show up as the customer.
- **Routing through a Google Group.** Its headers can send real customer emails to **Spam**.
- **Entering part of an address.** The address fields open blank, so enter the full address.
- **Snoozing to beat an SLA.** Snoozing doesn’t pause SLA clocks ([SLA policies](https://help.klaviyo.com/hc/en-us/articles/57005624913051)).

Dana forwarded her support address, connected Instagram and Recharge, and now skips subscription charges from the ticket instead of logging into a second tool.

## FAQ

### Is Klaviyo Helpdesk free?

The Free plan includes 10 Helpdesk tickets per month, and the add-on starts at $40/month. After a trial without purchase, you keep the free Inbox.

### Can Klaviyo Helpdesk edit Shopify orders?

Yes. On orders that haven’t shipped, agents can change quantities, remove items and edit the shipping address, and they can cancel orders from the ticket. Refunds still happen in Shopify.

### Can I move my tickets from Gorgias or Zendesk?

Yes, up to 5,000 of the most recent tickets per import. Zendesk imports cover solved or closed email and text tickets.

### What’s the difference between CSAT and CX score?

CSAT is the rating customers submit in a survey. CX score is Klaviyo’s AI estimate for each closed conversation, so the two percentages can differ.

**Related:** [Klaviyo Customer Hub for Shopify: Setup and Features](/blog/klaviyo-customer-hub) · [Klaviyo WhatsApp for Shopify: Setup, Consent and Sending](/blog/klaviyo-whatsapp) · [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
