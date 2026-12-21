---
title: "Customers Getting Duplicate Order Messages? Tidy Them Up"
description: "Shopify duplicate order notifications come from apps, couriers and Shopify all messaging at once. Find every sender, choose what to keep and turn off the rest."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Notifications", "Order Emails", "Customer Experience", "Shopify Apps"]
keywords: ["shopify duplicate order notifications", "customers getting two order confirmation emails shopify", "turn off shopify order notifications", "shopify too many emails to customers"]
readingTime: "7 min read"
cover:
    url: "/blog/too-many-order-notifications-shopify.webp"
    alt: "Poster reading “One order 8 messages?” beside a checklist: order email – keep; invoice email – merge; courier text – check; WhatsApp – one only"
---

Shopify duplicate order notifications usually mean two or more tools are reacting to the same order: Shopify, an invoice app, your email app, the courier and perhaps WhatsApp. Place one order yourself, write down every message that arrives and who sent it, then turn off the extras in the app that sends them.

Shopify’s order confirmation stays. Its Help Center says most customer notifications can’t be deactivated and uses that one as an example, so build around it and cut the copies.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells coffee at Ridgeline Roasters. A customer ordered one bag of beans and got eight messages by the time it arrived. Two confirmed the order, and three said it had shipped, each with a different tracking link.

The customer wrote to ask whether they’d been charged twice. Dana had added each tool at a different time, and she’d never looked at them together.

## Step 1: Place an order and log every message

Don’t start in the settings. Start in your own inbox.

1. Order something as a customer would, using your personal email and phone. Shopify’s [test order guide](https://help.shopify.com/en/manual/checkout-settings/test-orders) explains the options. A real order shows you the courier’s messages too, though your payment provider may charge a fee on it.
2. Agree to marketing at checkout, so you see the worst case.
3. Fulfill it and ship it the way you normally do.
4. Log each message until a few days after delivery.

Here’s what Dana’s log looked like:

| # | Message | Sent by | Trigger | Channel | Decision |
|---|---|---|---|---|---|
| 1 | Order confirmed | Shopify | Order placed | Email | Keep |
| 2 | Your invoice | Invoice app | Order placed | Email | Merge into 1 |
| 3 | Thanks for your order! | Email app | Order placed | Email | Drop |
| 4 | Your order has shipped | Shopify | Fulfilled | Email | Keep |
| 5 | Your order has shipped | WhatsApp app | Fulfilled | WhatsApp | Drop |
| 6 | Your parcel is on its way | Courier | First scan | Text | Check |
| 7 | Out for delivery | Shopify | Tracking event | Email | Keep |
| 8 | Delivered | Shopify | Tracking event | Email | Drop |

Can’t tell who sent one? Look at the sender address, hit **Reply** to see where it goes, and check the footer for an app’s name.

## Step 2: Pick one message for each moment

Customers need to know four things: we got your order, it’s shipped, it’s arriving, and something went wrong. Choose one sender for each.

- **Order placed:** Shopify’s email. It’s going out anyway.
- **Shipped:** Shopify’s email, or one other channel your customers prefer.
- **Arriving today:** one message, from whichever source is most reliable.
- **A problem:** always you.

If two messages answer the same question, one of them can go.

## Step 3: See what Shopify lets you turn off

These come from Shopify’s [customer notifications](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) and [SMS](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications) pages:

| Notification | Can you turn it off? |
|---|---|
| **Order confirmation** email | No, for most stores |
| **Order confirmation** text | Yes: **Order confirmation > SMS** tab, then **Deactivate** |
| **Shipping confirmation** | For each order: turn off **Notify customer** as you fulfill |
| **Shipping update** | For each order: turn off **Notify customer** when you edit tracking |
| **Out for delivery** | Yes, in the notification settings |
| **Delivered** | Yes, in the notification settings |
| Canceled or refunded | For each order: clear **Send a notification to the customer** |
| Shop app updates | No. Customers control these in the Shop app |

On Shopify Plus, the store owner can ask Shopify Support to turn off specific email and SMS notifications.

To switch off the delivery ones:

1. Go to **Settings > Notifications > Customer notifications**.
2. Find **Out for delivery** and **Delivered** in the **Shipping updated** section.
3. Turn off the one you don’t need.

**Shopify’s text is rarely the duplicate.** It’s a single order confirmation, sent only to customers who have no email on their profile, and only for stores in certain countries. But if an app also texts those customers, Shopify advises deactivating its own.

## Step 4: Turn off the copies in your apps

### Your invoice app

An invoice doesn’t need its own email for every order. Put a download link inside the order confirmation instead.

If your invoice app gives you a link or code snippet, paste it in at **Settings > Notifications > Customer notifications > Order confirmation > Edit code**. Copy the original code somewhere safe first. Then turn off the app’s automatic email, or keep it only for business buyers who file the PDF. We build an invoice app called Pixi, and [this guide](/blog/pixi-invoice-link-shopify-order-confirmation) shows the steps for it.

### Your email app

Look for flows triggered by “order placed” or “order fulfilled”. A thank-you email that repeats the order number is a second confirmation. Turn it off, or move it to after delivery and make it useful, such as how to store the beans.

Shopify can do this to you too. **Shopify Messaging** has automation templates for thanking customers after a purchase. To [stop one](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create):

1. Go to **Apps > Messaging** and click **Automations**.
2. Click the automation.
3. Click **Turn off automation**, then **Turn off**.

### Your courier or shipping app

Couriers may text or email the person receiving the parcel, using details passed to them with the label. Look in your shipping app or courier account for customer notifications.

If you can turn them off, decide who tells the story better. If you can’t, turn off Shopify’s **Out for delivery** email and let the courier handle that day.

Check that everyone links to the same tracking page. Two links for one parcel look like two parcels.

### Your WhatsApp app

Use it for the one moment where a phone message beats an email. Out for delivery is a good choice, if your app supports that trigger. Turn the other templates off. Also look for two templates on the same event, since some apps send both. See [WhatsApp order updates](/blog/whatsapp-order-updates-shopify) for what these messages need.

## Order updates aren’t marketing

Someone can expect an order update without agreeing to your newsletter. Keep the two apart:

- **Order messages** say what’s happening with this order. Leave out offers.
- **Marketing messages** need consent. Shopify’s marketing automations go only to subscribed customers by default.

This matters when you’re merging. Don’t move a “10% off your next bag” line into a shipping text to save sending an email. On WhatsApp, an order template with an offer in it [counts as marketing](/blog/whatsapp-message-templates). For email and texts, check the rules where your customers live.

## Step 5: Test again, including the odd cases

Place another order and count. Then try the ones that behave differently:

- an order shipped in two parcels;
- a refund and a cancellation;
- a customer who gives only a phone number. If you’ve switched off a text, make sure they still hear from you. See [orders without an email](/blog/shopify-orders-without-email).

Change one tool at a time, so you know what fixed it, and keep an eye on it for a week. If more people start asking where their order is, you’ve cut too much. [Fewer “where is my order?” emails](/blog/shopify-where-is-my-order-emails) helps you find the right level.

## How Dana handles it now

One order now sends three emails from Shopify: confirmed, shipped and out for delivery. She switched off the courier’s texts in her shipping account. The invoice is a link in the first. The email app’s thank-you became a brewing guide, sent a week later to subscribers only. The WhatsApp shipping template is off, because her customers mostly write by email, and so is Shopify’s **Delivered** email.

Dana keeps the log in a shared sheet. Whenever she installs an app that contacts customers, she places an order that day and adds a row.

## FAQ

### Why are my customers getting two order confirmation emails?

Shopify sends one, and another app or automation is probably sending the second. Compare the sender addresses, then turn off the extra in that app.

### Can I turn off Shopify’s order confirmation email?

Not on most plans. Shopify says it’s sent automatically and can’t be deactivated. On Plus, the store owner can ask Shopify Support. You can edit its content instead.

### How do I stop Shopify sending shipping emails when an app sends its own?

Turn off **Notify customer** when you fulfill the order. If an app fulfills orders for you, look for the same option in that app.

### Why do customers get Shop app notifications as well?

They have the Shop app. Those updates can’t be edited or turned off by stores, but customers can change them in their own settings.

### How many order messages are too many?

There’s no official number. One each for confirmed, shipped and arriving covers most orders. Add another only if it tells the customer something new.

**Related:** [Cut “Where Is My Order?” Emails on Shopify](/blog/shopify-where-is-my-order-emails) · [Add an Invoice Link to Shopify Order Confirmation](/blog/pixi-invoice-link-shopify-order-confirmation) · [WhatsApp Order and Shipping Updates for Shopify](/blog/whatsapp-order-updates-shopify) · [Shopify Orders Without an Email: What Customers Miss](/blog/shopify-orders-without-email)
