---
title: "Connect Restock Alerts to Klaviyo and Shopify Flow"
description: "Part 14 of our back in stock and pre-order series: send Shopify back-in-stock alerts through Klaviyo flows and automate restocks and pre-orders in Shopify Flow."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Integrations", "Tutorial"]
keywords: ["shopify back in stock klaviyo", "shopify flow back in stock", "klaviyo back in stock shopify", "Notify Me Klaviyo integration"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-back-in-stock-klaviyo-flow.webp"
    alt: "Poster-style cover: Notify Me! events routed to Klaviyo, Shopify Flow, Omnisend and an API"
---

Connecting Shopify back-in-stock alerts to Klaviyo lets your restock emails come from the same place as the rest of your marketing. This part covers how Notify Me! works with Klaviyo and Shopify Flow, then briefly runs through its other integrations.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 14 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 13](/blog/shopify-wishlist-reminder-emails), Kira added a wishlist so shoppers could save dinner sets for later.

Her newsletters come from Klaviyo, but her restock alerts use Notify Me’s own template, so they look different. She also wanted customers who waited for a restock tagged, without Sam doing it by hand.

She decided to connect Klaviyo, keep Notify Me sending alerts until her flows were tested, and build a Shopify Flow workflow for the tagging.

## Why it matters

Klaviyo-sent alerts can share your brand template, and opted-in shoppers can join a Klaviyo list. Flow turns restock and pre-order events into tags or team alerts.

## When to use it

- **Your marketing email runs on Klaviyo:** the Klaviyo integration, covered here.
- **You want tags or team alerts when shoppers subscribe, get alerted or pre-order:** Shopify Flow triggers, covered here.
- **You’re happy with Notify Me’s own emails:** customize them instead ([part 6](/blog/shopify-back-in-stock-email-gdpr)).
- **You want to send wishlist reminders through Klaviyo:** set up reminders first ([part 13](/blog/shopify-wishlist-reminder-emails)).

## How the Notify Me Klaviyo integration works

It does two separate things:

1. **List sync.** Shoppers who tick a marketing-consent box on your subscriber form join a Klaviyo list called “Notify Me - Back in Stock.” This works whoever sends the alerts.
2. **Events for flows.** If you choose Klaviyo as the sender, Notify Me stops emailing and sends Klaviyo an event instead, and your Klaviyo flow sends the email. SMS and WhatsApp always stay with Notify Me.

Connecting alone doesn’t change the sender. The help center says the integration is on “eligible plans” without naming them; if yours isn’t, the Klaviyo page shows an upgrade link.

### Connect Klaviyo

1. In Notify Me!, go to **Settings → Integrations** and open **Klaviyo**.
2. Click **Connect with Klaviyo**, sign in and authorize. You return to a **Connected** badge.
3. To collect consent, go to **Back in stock → Customization → Subscriber form** and set the **Email marketing consent** field to **Show**.

Shoppers who don’t tick it still get their alert.

**Migrating from the old integration:** stores connected with a pasted private API key see an “Action required” banner. Click **Reconnect Klaviyo** to move to secure sign-in; contact sync keeps running. Old keys needed the `profiles:write` scope to sync contacts.

## How to build a Klaviyo back-in-stock flow

| Klaviyo metric | Fires when |
| --- | --- |
| **Subscribed to Back in Stock** | A shopper signs up (only if the confirmation email is on) |
| **Back in Stock** | A subscribed product is available again |
| **Back in Stock Reminder** | The follow-up, if they haven’t bought and it’s still available |
| **Pre-order Confirmed** | A shopper places a pre-order |
| **Pre-order Delayed** | A confirmed pre-order’s ship date moves |
| **Wishlist Reminder** | Saved wishlist items are due for a reminder |

The safe order is connect, build, test, then switch:

1. In Klaviyo, create a flow from scratch with **Metric → Back in Stock** as the trigger. Leave trigger and profile filters empty.
2. Build the email from event variables such as `{{ event.ProductName|default:'' }}` and `{{ event.ProductURL|default:'' }}`, not Klaviyo’s catalog blocks.
3. Set the flow to **Live**. Flows only act on events that arrive after that.
4. On Notify Me’s Klaviyo page, click **Send test event** and use a real inbox.
5. Then go to **Settings → Notifications** and set **Email provider** to **Third-party sender (Klaviyo)**.

Switching before a flow is Live means no email goes out. If the connection expires, Notify Me falls back to sending alerts itself.

The docs flag a few pitfalls:

- **Don’t also trigger a flow on “Added to list.”** That sends a duplicate email.
- **Keep Smart Sending off** on alert emails, or a restock alert can be skipped.
- **Shoppers without marketing consent:** the docs treat a requested restock alert as transactional and describe applying for Klaviyo’s transactional status. Wishlist reminders are marketing emails, so that doesn’t apply to them.

Prefer Notify Me to keep sending, in your Klaviyo design? The developer docs describe pasting an exported Klaviyo template into **Add custom template** and swapping in Notify Me variables.

## Shopify Flow back-in-stock and pre-order triggers

Flow needs a Shopify plan that includes it (Basic, Shopify, Advanced or Plus, not Starter) and the free Flow app. The back-in-stock triggers are always on. The pre-order triggers also need a Notify Me plan that includes Flow; otherwise the Flow page shows a lock.

| Trigger | Fires when |
| --- | --- |
| **Back in stock subscription created** | A shopper subscribes from your storefront (not imports) |
| **Back in stock first alert notification sent** | The first alert goes out, once per subscriber |
| **Back in stock order created** | Someone orders a product they were alerted about |
| **Preorder created** | A pre-order item is ordered, once per item |
| **Preorder product added to offer** | A variant joins a live offer |
| **Preorder max limit reached** | A variant hits its maximum sales limit |

The subscription and alert triggers also come in an **(Identified customers)** version for signed-in shoppers, which lets Flow read and tag the customer record.

1. In Notify Me!, open **Settings > Integrations > Shopify Flow** and click **Open Shopify Flow**.
2. Click **Create workflow**, then **Select a trigger**, and search “back in stock” or “preorder.”
3. Add an action and turn the workflow on. Earlier activity isn’t replayed.

The docs suggest actions that are safe to run twice, like adding a tag.

## Other integrations, briefly

| Integration | What it does, per the docs |
| --- | --- |
| **Omnisend** | Adds opted-in subscribers to your audience, tagged “restock” and the product name |
| **Mailchimp** | Adds subscribers to an audience with the tag Restock |
| **Shopify Contacts** | Adds opted-in subscribers to Shopify Customers, tagged “restock” |
| **Nosto** | Sends waitlist, wishlist and pre-order activity to Nosto profiles (paid, forward-only) |
| **PageFly** and **EComposer** | Let you place the Notify Me button on pages built with those tools |

**Sidekick** can fill in Notify Me pages for you to review and save. The **MCP integration** (Plus plan) connects an AI agent, and the read-only **Public API** covers pre-order and waitlist data.

## Good to know

- **Klaviyo flow never fires on real restocks?** Check the sender is set to Klaviyo; events are only sent in that mode, apart from test events.
- **Turning off a Flow workflow** never stops your alerts, only the automation.
- **An order didn’t fire “Back in stock order created”?** Different contact details from the subscription aren’t matched.

## How Kira uses it now

Kira connected Klaviyo, showed the consent checkbox and built her Back in Stock flow, switching the sender only after a test event arrived. In Flow, she used **Back in stock order created** to tag those customers “waited for restock.” Next, she turned to the cafés, her market stall and Canada.

New to Klaviyo? Start with our [Klaviyo Shopify integration guide](/blog/klaviyo-shopify-integration), then see [Klaviyo segments](/blog/klaviyo-segments) for targeting restock alerts.

## FAQ

### Does connecting Klaviyo change who sends my restock alerts?

No. Notify Me keeps sending until you choose **Third-party sender (Klaviyo)** under **Settings → Notifications**.

### Why isn’t my Klaviyo flow sending?

Usually the sender is still Notify Me, the flow wasn’t Live when the event arrived, or the email uses catalog blocks instead of event variables.

### Do I need to switch anything on for Shopify Flow?

Not for back-in-stock triggers. They work once you turn on a workflow that uses them.

### Can Klaviyo send restock alerts to shoppers who didn’t opt in to marketing?

The docs describe applying for Klaviyo’s transactional status for the alert email, which Klaviyo reviews per message.

**Next:** [Pre-Orders and Restock Alerts for B2B, POS and Markets](/blog/shopify-preorder-b2b-pos-markets).
