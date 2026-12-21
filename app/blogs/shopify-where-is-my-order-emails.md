---
title: "Cut “Where Is My Order?” Emails on Shopify"
description: "Where is my order? Cut those Shopify emails with tracking numbers, delivery dates, the right notifications, an order tracking link and a clear reply template."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Order Tracking", "Customer Support", "Notifications", "Shipping"]
keywords: ["where is my order shopify", "shopify order tracking", "shopify order status page", "shopify estimated delivery date", "where is my order reply template"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-where-is-my-order-emails.webp"
    alt: "Poster reading “Where is my order?” beside a checklist: tracking – add it; emails – turn on; dates – show them; contact – easy to find"
---

“Where is my order?” emails on Shopify mostly come from four gaps: no tracking number, no delivery date, no easy way to look the order up, and no message while the parcel is late. Fix them in that order, starting with a tracking number on every shipment, because Shopify’s order status page and shipping emails depend on it.

You don’t need an app for any of this. Shopify already has the tracking page, the emails, the delivery dates and a chat answer that looks orders up.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield roasts to order at Ridgeline Roasters. An order placed on Friday is roasted on Tuesday and ships on Wednesday. Customers didn’t know that, so by Monday they were asking whether it was lost.

She answered every one by hand: find the order, copy the tracking link, paste it into an email. Most of those orders weren’t late. They just hadn’t shipped yet, and nobody had said so.

## Count them before you fix anything

Go back 30 days and sort the messages into four groups. Each has its own fix.

| When they wrote | What was missing | Fix |
| --- | --- | --- |
| Before it shipped | They didn’t know your packing time | Step 2 |
| Shipped, no tracking | Nothing to look at | Step 1 |
| Shipped, had tracking | They couldn’t find it | Steps 3 and 4 |
| Tracking stopped moving | Nobody told them about the delay | Step 5 |

Write down one number: these emails per 100 orders. If you had 24 emails and 300 orders, that’s 8.

## Step 1: Add tracking to every order

Labels bought in Shopify [add the tracking number and carrier for you](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/order-tracking). For anything else, from the [fulfillment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment):

1. Open the order and click **Mark as fulfilled**.
2. Enter the **Tracking number** exactly as the carrier gave it.
3. Check the **Shipping carrier**. Shopify often detects it, but not always correctly.
4. If the carrier isn’t listed, choose **Other** and paste the full tracking URL.
5. Turn on **Notify customer**, then click **Mark as fulfilled**.

The carrier matters. With a supported one, the delivery status updates by itself. With **Other** or the wrong carrier, it may not.

Two habits cause extra emails:

- **Marking orders fulfilled before the parcel leaves.** The customer gets “on its way” and a link that shows nothing for two days.
- **Adding tracking later.** The shipping email goes out without it, and people ask.

If you ship without tracking, mark the order as delivered once it arrives, or its status page won’t change by itself.

## Step 2: Say when it will arrive

There are two waits: the time before you ship, and the time in transit. Shopify calls the first one [fulfillment time](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations), and customers often don’t know it exists.

1. Go to **Settings** > **Shipping and delivery** > **Delivery estimates**.
2. Choose [**Automated**](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/automated-delivery-dates) or [**Manual**](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/manual-delivery-dates).
3. Set your **Fulfillment time**. Use **Custom** if you need more than 2 business days.
4. Click **Save**.

| | Automated | Manual |
| --- | --- | --- |
| Shows | A specific date | A date range |
| Based on | Your past fulfillment and transit data | Your fulfillment time plus the rate’s transit time |
| Who can use it | Basic plan and up, in eligible countries, after at least one domestic order | All plans |

Automated dates cover the US, Canada, Australia, New Zealand and some European countries, and need the product to be in stock.

Dates show at checkout and in the order confirmation email. If you’ve edited that email’s code, you have to add the date yourself, using the snippet in Shopify’s guide.

Then say it in words on the product and shipping pages:

> We roast every Tuesday and ship on Wednesday. Most US orders arrive 3–5 business days after that.

Use your own real numbers. “Ships fast” tells nobody anything.

## Step 3: Check the emails customers get

Go to **Settings** > **Notifications** > **Customer notifications**. These are the [ones that answer the question](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications):

| Email | Sent when |
| --- | --- |
| **Order confirmation** | The order is placed |
| **Shipping confirmation** | You fulfill with **Notify customer** on |
| **Shipping update** | You change the tracking with **Notify customer** on |
| **Out for delivery** | The carrier or fulfillment app reports it |
| **Delivered** | The carrier or fulfillment app reports it |

The last two are in the **Shipping updated** section. They need tracking events, so they won’t reach every customer, and they don’t apply to local delivery.

Default templates already include a link to the order status page. Customized ones may have lost it. Send yourself a test order and click the link in each email. If it’s missing, Shopify’s [order status guide](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/setting-up-order-status-updates) shows how to put it back.

While you’re there, add your packing time to the order confirmation. For a fuller redesign, see our [custom order confirmation email](/blog/shopify-custom-order-confirmation-email) guide. For WhatsApp, see [order and shipping updates on WhatsApp](/blog/whatsapp-order-updates-shopify).

## Step 4: Make the order easy to look up

The [order status page](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages) shows whether an order is confirmed, on its way, out for delivery, delivered, or had a failed attempt. The link in the email shows full details for 3 weeks in the same browser. After that, the customer signs in, or enters their order number with the email or phone they used.

So give them other ways in:

- **Footer and menu.** Add a **Track your order** link to your customer accounts page. Shopify’s [customer accounts guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup) gives the web address format.
- **Chat.** If you use Shopify Inbox, the [**Track my order**](https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/instant-answers) instant answer asks for an order number and email, then replies with the status. It’s there by default. Check that nobody turned it off under **Chat settings**. See our [Inbox set-up](/blog/shopify-inbox-setup).
- **Contact page.** Put the tracking link above the form, so people see it before they type.

Some shoppers write to the wrong place, such as an app or the carrier, because your address is hard to find. If that’s happening, [fix your contact info](/blog/shopify-customers-cant-contact-store) too.

## Step 5: Write first when something’s late

One message from you prevents several from them. Twice a week, look through orders that are past your packing time or have had no tracking movement for a few days, and write before they do:

> Hi Sam, your order #1042 is running late. The carrier hasn’t scanned it since Monday. We’ve asked them to look into it, and we’ll write again by Thursday with an answer or a replacement. Nothing for you to do.

Give a day, then keep it.

## Reply template for “Where is my order?”

Save this as a canned reply:

> Hi Sam, your order #1042 shipped on Wednesday with USPS. You can follow it here: [tracking link]. It should arrive by Tuesday, December 29. If it isn’t there by then, reply to this email and we’ll sort it out.

It answers four things: where it is, how to check, when to expect it, and what happens if it doesn’t come. For orders that haven’t shipped, replace the first line with the day it will.

## How Dana handles it now

Dana set a custom fulfillment time of 6 business days, enough for an order that just misses a roast, and put “We roast on Tuesday and ship on Wednesday” on every coffee page and in the order confirmation. **Track your order** is in the footer. Tracking goes in when the label is bought, not when she remembers.

She still counts the emails on the first of each month, per 100 orders, and reads what the leftover ones say. If the number goes up, that shows her which step slipped.

Some customers never get these emails because they gave only a phone number: see [orders without an email](/blog/shopify-orders-without-email).

To answer it before they buy, [show an estimated delivery date](/blog/shopify-estimated-delivery-date).

## FAQ

### How do customers track an order on Shopify?

From the link in their order or shipping email, or through their customer account. They can also open the order status page with their order number and the email or phone they used.

### Why is my Shopify order status stuck?

Either the order has no tracking number, or the carrier isn’t sending updates to Shopify. Check the number and carrier, or mark the order as delivered yourself once it arrives.

### Can Shopify show an estimated delivery date?

Yes. Turn on **Automated** or **Manual** dates under **Settings > Shipping and delivery > Delivery estimates**. They show at checkout and in the order confirmation.

### Do I need an order tracking app?

Not to begin with. Shopify has a status page, emails and a chat answer. Consider an app if your carrier’s updates never reach Shopify, or you want messages Shopify doesn’t send.

### What should I reply to “Where is my order?”

Give the ship date and carrier, the tracking link, an expected date, and what you’ll do if it’s late.

**Related:** [Shopify Customers Can’t Reach You? Fix Your Contact Info](/blog/shopify-customers-cant-contact-store) · [Use Support Questions to Fix Your Shopify Pages](/blog/shopify-support-questions-page-fixes) · [WhatsApp “Out for Delivery” Messages on Shopify](/blog/whatsapp-out-for-delivery-shopify) · [Custom Shopify Order Confirmation Email via Flow](/blog/shopify-custom-order-confirmation-email)
