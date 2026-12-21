---
title: "WhatsApp Messaging Limits and Quality Explained"
description: "How many people a store can message on WhatsApp per day, how the limit grows, what changed in October 2025, and how we would protect a new number’s quality."
date: "2026-11-23"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Messaging Limits", "WhatsApp Business API", "Deliverability"]
readingTime: "5 min read"
cover:
    url: "/blog/whatsapp-messaging-limits-quality.webp"
    alt: "Poster-style cover: a WhatsApp quality rating bar and messaging limit note"
---

A new business on the WhatsApp Business Platform can start conversations with 250 unique people in a rolling 24 hours. That limit grows to 2,000, 10,000, 100,000, and then unlimited, depending on verification and how people react to your messages.

For a Shopify store, the limit is the reason you cannot import your customer list and send a campaign on day one. It is also a reason to start with messages customers want.

**Documentation checked December 5, 2026.** Sources: Meta’s [messaging limits documentation](https://developers.facebook.com/docs/whatsapp/messaging-limits) and its [notes on the October 2025 changes](https://developers.facebook.com/documentation/business-messaging/whatsapp/upcoming-messaging-limits-changes/).

## What the limit counts

The limit counts **unique people you message outside an open customer service window** in a rolling 24 hours. Replies to customers who messaged you in the last 24 hours do not count. Sending three templates to one person counts as one.

## The tiers

| Tier | Unique people per rolling 24 hours |
| --- | --- |
| Starting | 250 |
| 2 | 2,000 |
| 3 | 10,000 |
| 4 | 100,000 |
| 5 | Unlimited |

## How a store moves up

To reach 2,000, one of:

- verify your business, yourself or through a partner;
- send 2,000 delivered messages to unique people within 30 days, using high-quality templates.

After that, the limit rises automatically when your quality is high and you have used at least half of your current limit in the last 7 days. Since October 2025, an upgrade takes 6 hours instead of 24.

The “at least half” condition matters. A store that stays well below its limit will not grow it. That is fine if your volume is steady; plan ahead before a big sale.

## What changed in October 2025

Since October 7, 2025:

- **Limits apply to the whole business portfolio,** shared by every number in it. Adding a second number does not double what you can send.
- The old 1,000 tier became **2,000**.
- **Quality drops no longer lower your limit,** and the “Flagged” status was removed.
- Upgrades take **6 hours**.

Many guides were written before this. If one says the limit is per phone number, it is out of date.

## Quality still matters

A falling quality rating no longer cuts your messaging limit, but it still has consequences:

- **Templates get paused** when their own quality turns red. See [WhatsApp message templates](/blog/whatsapp-message-templates).
- **Growth stops.** Your limit only rises when quality is high.
- **WhatsApp’s policy** allows it to limit or remove access based on blocks and reports. See [opt-in rules](/blog/whatsapp-opt-in-policy-shopify).

## Throughput

Separate from the daily limit is speed. Meta’s [throughput documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/throughput) sets a default of 80 messages per second per number, raised automatically to 1,000 for businesses on the unlimited tier. Numbers also used with the Business app through coexistence are fixed at 20. Going faster returns error 130429.

For most Shopify stores, throughput only matters for large campaigns.

## How we would protect a new number

1. **Verify the business before launch,** so you start at 2,000, not 250.
2. **Start with utility messages** customers expect, such as order and shipping updates. They get read and rarely blocked.
3. **Send marketing only to people who opted in to it,** and start with your most engaged subscribers.
4. **Grow campaigns gradually** in the weeks before a peak like Black Friday, so the limit is high enough when you need it.
5. **Watch template quality** after every campaign, and pause one that turns yellow before it turns red.


On the WhatsApp Business app rather than the API, there are no quality ratings, but numbers can still be banned. Read one seller’s [WhatsApp account ban story](/blog/whatsapp-account-banned-shopify-india) for what that looks like and how to protect your store.

For the paperwork, see [Meta business verification in India](/blog/meta-business-verification-india).

## FAQs

### How many WhatsApp messages can a new business send per day?

A new business can start conversations with 250 unique people in a rolling 24 hours. Replies within an open customer service window do not count.

### How do I increase my WhatsApp messaging limit?

Verify your business, or send 2,000 high-quality messages to unique people within 30 days. After that, the limit grows when quality is high and you use at least half your limit.

### Is the WhatsApp messaging limit per phone number?

No. Since October 2025, it applies to the whole business portfolio and is shared across its numbers.

### Does low quality reduce my messaging limit?

Not since October 2025. But low-quality templates get paused, and your limit stops growing.
