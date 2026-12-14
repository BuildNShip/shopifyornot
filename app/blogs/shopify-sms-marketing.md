---
title: "Shopify SMS Marketing With Shopify Messaging"
description: "Shopify SMS marketing with Shopify Messaging: supported countries, toll-free and sender name setup, per-message pricing, campaigns, quiet hours and deliverability."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Messaging", "SMS Marketing", "Text Messages", "Deliverability"]
keywords: ["shopify sms marketing", "shopify sms pricing", "shopify sms requirements", "shopify sms campaigns"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-sms-marketing.webp"
    alt: "Poster-style cover for Shopify SMS Marketing With Shopify Messaging"
---

Shopify SMS marketing lets you send text message campaigns from your Shopify admin, without a separate SMS app. It runs inside Shopify Messaging, which was formerly called Shopify Email. This guide covers which countries you can text, how to register your sender, what each message costs, how to build a campaign and how to keep messages reaching phones.

Shopify Messaging is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** For the full app, see the [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She also sells to Canada, including many French-speaking customers in Quebec. She has a list of customers who ticked the SMS box at checkout and wants to text them about a holiday sale, without surprise bills or messages landing at midnight.

## Shopify SMS marketing requirements

According to the [SMS requirements page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/requirements), you need:

- The Shopify Messaging app, plus the general [Messaging requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/requirements): an active paid plan, the **Online Store** channel and a payment provider.
- An opt-in method that complies with the privacy and telecom laws that apply to you. Shopify names the GDPR, CPRA and TCPA as examples.
- A privacy policy that explains how you collect phone numbers, use and store data, who you share it with (including SMS providers), and customers’ rights to access and delete it.
- Terms of service that state message frequency, that data rates might apply, opt-out steps and your contact details.
- Messages that follow Shopify’s content guidelines.

If you sell to the EU, Shopify says you must comply with the ePrivacy Directive. For the UK, it’s the Privacy and Electronic Communications Regulations. Check the consent rules where your customers live, too. This guide isn’t legal advice.

### Which countries you can text

Your store can be anywhere, but you can only send SMS marketing to customers in these countries:

- Canada, Denmark, Finland, Italy, Luxembourg, Poland, Portugal, Sweden, the United Kingdom
- The United States, excluding Puerto Rico
- Austria and Spain, both paused

SMS marketing to Spanish numbers was paused on September 15, 2026, and to Austrian numbers on October 1, 2026. You can’t add either as a new country. For anywhere else, Shopify suggests a third-party app, such as Klaviyo: see [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify).

### What you can’t text about

The content guidelines ban, among others, alcohol, firearms, fireworks, gambling, cannabis, CBD, tobacco, vaping, crypto and payday loans, and political content.

## How to set up Shopify SMS marketing

Before your first campaign, you register the countries you want to text ([SMS setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/setup)):

1. From your Shopify admin, go to **Apps > Messaging**.
2. Click **Settings > SMS**.
3. In **Targeted countries for SMS marketing**, click **Add countries**.
4. Select your countries and click **Next**.
5. For the UK and EU countries, fill in **Create sender name** and click **Done**. That alphanumeric sender name lets you send right away.
6. For Canada and the US, complete the **Provide company information for US and Canada toll-free registration** form: **Contact information**, **Business information**, **Privacy policy** and **Terms of service**. Click **Next**, review **Set up your sender information**, then click **Done**.

Toll-free registration can take 2 to 5 business days, and you get an email when it’s verified. Your toll-free number is randomly assigned and is for sending only: customers can’t reply to it.

If registration is rejected, you get a banner and an email with the reason, such as a free email address instead of your business domain or details that don’t match your store. Fix it, then under **Settings > SMS** click **Manage** next to the country and **Resubmit form**.

## Shopify SMS pricing

From the [SMS pricing page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/pricing), you pay per message, billed monthly:

| Country | Price per SMS (USD) |
| --- | --- |
| United States | $0.012 |
| Canada | $0.025 |
| Poland | $0.041 |
| Portugal | $0.045 |
| United Kingdom | $0.06 |
| Spain (paused) | $0.06 |
| Sweden | $0.072 |
| Italy | $0.075 |
| Denmark | $0.08 |
| Austria (paused) | $0.092 |
| Finland | $0.108 |
| Luxembourg | $0.13 |

Other charges to plan for:

- **Toll-free number:** $2.15 USD a month for each approved toll-free number used for the US and Canada, starting once it’s activated.
- **Automated messages:** subscriber confirmations, double opt-in messages and keyword replies such as “INFO” or “HELP” are charged per message.
- **Long messages:** a message over the character limit is charged as several messages. A campaign split into 2 messages for 100 recipients costs 200 messages.
- **Tests:** up to 25 free test messages a week.

Costs appear on your Shopify bill as **Messaging**, under **Settings > Billing > View details**. A monthly spending threshold sends an alert, but doesn’t cap spending.

## How to create a Shopify SMS campaign

Steps from [creating SMS campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/create-campaigns):

1. Go to **Apps > Messaging** and click **Create campaign**.
2. Select **SMS**, then a template.
3. Enter a **Campaign name** (customers don’t see it).
4. In **Message**, choose the customer segment and write your text.
5. Optional: select **Replace special characters such as é and ç in personalized values**.
6. Optional: in **Links**, select **Shorten links**.
7. Optional: click **Send test**, enter a number in **Phone numbers** and click **Send test**.
8. Click **Schedule send**, pick a date and time outside quiet hours for your countries, and click **Schedule send**.

Your store name and an unsubscribe URL are added by default, and only customers who opted in to SMS receive it. To send texts automatically, such as for abandoned carts, see [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations).

## Best practices and quiet hours

### Character limits

The [best practices page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/best-practices) sets the limit at 160 standard characters per message, or 70 if you use any non-standard character. Emojis count as non-standard, and so do accented letters such as ç, ê and â. Capitalizing some accented letters also makes them non-standard. That matters for Maya’s French messages to Quebec.

Shopify also advises a clear sender, an easy localized opt-out, the local language, one call to action, and testing on a small slice of your audience first.

### Quiet hours

You can’t send promotions during quiet hours, based on each customer’s local time. Messages are dropped and retried afterward, with a one-hour buffer before quiet hours begin:

- **Canada, EU and UK:** 20:00 to 08:00.
- **United States:** 21:00 to 08:00, with exceptions. Alabama, Florida, Louisiana, Maryland, Mississippi, Oklahoma, Oregon, Tennessee and Washington use 20:00 to 08:00. Connecticut and Nevada use 20:00 to 09:00. Texas uses 21:00 to 09:00 Monday to Saturday and 21:00 to 12:00 on Sundays.

Sending right before quiet hours can mean delivery takes up to 12 hours.

## SMS deliverability

Carriers decide whether to deliver, filter or block each text, and there’s no spam folder: a filtered message never arrives ([SMS deliverability](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/deliverability)). Shopify’s advice:

- **Get SMS-specific consent.** Email consent doesn’t count for SMS. Use clear opt-ins such as a checkout checkbox rather than bought or imported lists.
- **Link only to your own domain.** Public shorteners such as bit.ly are often blocked.
- **Avoid spam patterns:** all caps, excessive punctuation and deliberate misspellings.
- **Watch your metrics.** Each campaign shows **Delivery rate**, **Failed deliveries** and **Opt-out rate**. If delivery drops, cut volume and send only to your most engaged customers.

**Smart delivery**, on by default, also filters out inactive phone numbers when your send list has more than 1,000 subscribers ([delivery settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/delivery#delivery-settings)).

## Mistakes to avoid

- **Writing a 161-character message.** It’s charged as two. In French, one “ç” drops the limit to 70.
- **Expecting replies.** The US and Canada toll-free number can’t receive them.
- **Editing the checkout SMS checkbox label.** A label that no longer says marketing is a common reason for toll-free rejection.
- **Using bit.ly links.** Use **Shorten links** instead.

Maya registered the US and Canada, waited for toll-free approval, and scheduled her first holiday text for mid-afternoon.

## FAQ

### How much does Shopify SMS marketing cost?

$0.012 USD per message to the US and $0.025 USD to Canada, plus $2.15 USD a month for the toll-free number. Other countries have their own rates.

### Which countries does Shopify SMS support?

Canada, Denmark, Finland, Italy, Luxembourg, Poland, Portugal, Sweden, the UK and the US (excluding Puerto Rico). Spain and Austria are paused.

### How long does toll-free verification take?

Shopify says 2 to 5 business days, and you get an email when it’s done.

### Can customers reply to my Shopify SMS campaigns?

Not to the US and Canada toll-free number, which is for delivery only.

**Related:** [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app) · [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations) · [Shopify Messaging WhatsApp Campaigns: Setup Guide](/blog/shopify-whatsapp-marketing)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
