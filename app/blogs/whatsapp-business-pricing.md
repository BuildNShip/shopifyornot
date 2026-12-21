---
title: "How WhatsApp Business Pricing Works in 2026"
description: "WhatsApp now charges per delivered message, and service replies stopped being free on October 1, 2026. Here is how pricing works and how we would budget for it."
date: "2026-11-18"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "WhatsApp Pricing", "WhatsApp Business API", "Store Economics"]
readingTime: "5 min read"
cover:
    url: "/blog/whatsapp-business-pricing.webp"
    alt: "Poster-style cover: WhatsApp marketing, utility and service message pricing explained"
---

WhatsApp Business Platform pricing is per delivered message. The price depends on two things: the category of the message and the country of the person receiving it. Messages customers send you are free.

That much has been true since July 1, 2025. What changed recently, and what many guides still miss, is that **from October 1, 2026, service replies and utility messages inside the customer service window are no longer free.** If your WhatsApp budget was built on the old rules, it is out of date.

We build Shopify apps, and pricing is the question merchants ask us first. This guide explains how Meta charges. It does not list rates, because they vary by country, change several times a year, and are published in Meta’s own rate cards.

**Documentation checked December 5, 2026.** Sources: Meta’s [pricing documentation](https://developers.facebook.com/docs/whatsapp/pricing) and its page on [non-template message pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages).

## The four message categories

| Category | What it is for | Shopify example |
| --- | --- | --- |
| Marketing | Promotions, offers, reminders to buy | Abandoned checkout reminder, sale announcement, back-in-stock alert |
| Utility | Updates about something the customer did | Order confirmation, shipping update |
| Authentication | One-time passcodes | Login or checkout verification code |
| Service | Free-form replies inside the customer service window | Answering “where is my order?” |

The first three are **templates**: pre-approved messages you can send at any time to people who opted in. Service messages are replies you can only send within 24 hours of the customer’s last message.

## What is charged, and when

| Message | How it is charged |
| --- | --- |
| Marketing template | Charged per delivered message |
| Utility template | Charged per delivered message, including inside the service window since October 1, 2026 |
| Authentication template | Charged per delivered message |
| Service message | First 1,000 per phone number per month free; charged from the 1,001st since October 1, 2026 |
| Message the customer sends you | Free |
| Message that fails to deliver | Not charged |

Two details from Meta’s documentation:

- The 1,000 free service messages are **per business phone number, per month**, and do not roll over.
- Service messages are charged at the market’s utility rate, with no volume discounts.

## The free entry point window

There is one way to message for free beyond the 1,000. When someone taps a [click-to-WhatsApp ad](/blog/click-to-whatsapp-ads) on Android or iOS and messages you, and you reply within 24 hours, Meta’s pricing page says a free window of **up to 7 days** opens in which template and service messages are free.

Some of Meta’s other pages still describe this window as 72 hours. We have followed the developer documentation, which is the more current source. Check it before you plan a campaign around the window.

Messages written by Meta Business Agent, Meta’s AI replies, are charged even inside the free window.

## Volume discounts

Utility and authentication messages get lower rates at higher monthly volumes, counted per country and category across your business portfolio and reset each month. Marketing messages have no volume tiers. The thresholds are only in the rate card files.

## Where to find the actual rates

Meta publishes rate cards per currency, including USD and INR, on its [pricing page](https://developers.facebook.com/docs/whatsapp/pricing#rate-cards), and an interactive table on its [platform pricing page](https://business.whatsapp.com/products/platform-pricing#rates). The current cards took effect on October 1, 2026, and cards for January 1, 2027 are already posted. Meta says it gives one month’s notice of rate changes.

Rates changed four times in 2026, on January 1, April 1, July 1, and October 1. A price you saw in a guide, including any vendor’s guide, may already be wrong. Always check the rate card for the recipient’s country.

Businesses billed in India should note that Meta began INR billing in 2026, with migration required by December 31, 2026.

## Provider fees come on top

Meta says there is no extra fee for direct access to the Platform. Companies that sell WhatsApp tools may charge for their own software and services, on top of Meta’s message charges. When comparing tools, ask each one:

- Is the price a software subscription, a markup on Meta’s message rate, or both?
- Who pays Meta: you directly, or the provider who invoices you?
- Are failed messages ever billed?

See [choosing a WhatsApp provider for a Shopify store](/blog/choose-whatsapp-provider-shopify).

## How we would budget

1. **List the messages you will send** in a typical month: order confirmations, shipping updates, reminders, campaigns.
2. **Assign each a category.** Order updates are utility; reminders and offers are marketing.
3. **Multiply by volume and by the rate for each country** you ship to.
4. **Estimate service replies** beyond the free 1,000 per number.
5. **Add the provider’s fees.**
6. **Compare with the revenue** the messages need to produce. For recovery messages, that is orders recovered.

Run this before choosing which messages to send on WhatsApp at all. A shipping update that duplicates a free email may not be worth paying for. One that answers the question your support team gets most often probably is.

For the rest of the setup, from consent to campaigns, see [our guide to WhatsApp for Shopify stores](/blog/whatsapp-for-shopify-stores).

For how replies work day to day, see [the 24-hour window](/blog/whatsapp-24-hour-window-replies).

## FAQs

### How much does a WhatsApp business message cost?

It depends on the message category and the recipient’s country. Meta publishes current rates in its rate cards.

### Are WhatsApp customer service replies free?

Since October 1, 2026, only the first 1,000 service messages per phone number per month are free. After that they are charged at the utility rate.

### Do I pay for messages customers send me?

No. Messages from customers to your business are free.

### Do I pay for messages that fail to deliver?

No. Meta charges per delivered message.

### Is there still a free 24-hour window?

The 24-hour customer service window still controls when you can send free-form replies, but those replies are now charged after the first 1,000 a month. The free entry point window from click-to-WhatsApp ads is separate.
