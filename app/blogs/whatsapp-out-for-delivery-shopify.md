---
title: "WhatsApp “Out for Delivery” Messages on Shopify"
description: "Want an out for delivery message on WhatsApp from Shopify? What Shopify tracks, why Wavy stops at fulfilled, and how courier messages or Flow can fill the gap."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Order Updates", "Wavy", "Shipping", "Shopify Flow"]
keywords: ["out for delivery message whatsapp", "shopify out for delivery notification", "whatsapp delivery update shopify", "shopify flow fulfillment event"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-out-for-delivery-shopify.webp"
    alt: "Poster reading “Out for delivery” beside a checklist: ordered – sent; fulfilled – status link; out for delivery – courier data; delivered – courier data"
---

Shopify doesn’t send an out for delivery message on WhatsApp itself; it sends that update by email. To get one on WhatsApp, you need a tool that listens to courier tracking events, and an app that only reacts to order events, such as Wavy, won’t do it.

For many stores, a good “fulfilled” message with a link the customer can check, plus the courier’s own messages, covers most of the need. Here’s how to tell which setup fits yours.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs, Shopify’s Help Center and Meta’s developer documentation on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Saanjh Cotton Co. sells bed linen sets that don’t fit in a letterbox. Someone has to be home. Ananya Rao’s customers got a WhatsApp message when the order shipped, then nothing until the courier rang the bell.

Some parcels came back because nobody answered the door. She went looking for an “Out for delivery” event in Wavy and couldn’t find one.

## Fulfilled and out for delivery are different things

“Fulfilled” is something you do in Shopify. “Out for delivery” is something the courier reports later.

| Stage | Where it comes from | Example |
|---|---|---|
| Order fulfilled | You or your fulfillment app | The parcel is packed and handed over |
| In transit | Courier tracking | It’s moving between hubs |
| Out for delivery | Courier tracking | It’s on the van today |
| Attempted delivery | Courier tracking | Nobody was home |
| Delivered | Courier tracking, or you mark it | It’s with the customer |

Shopify has a status for each of these courier events, listed as [fulfillment event statuses](https://shopify.dev/docs/api/admin-graphql/latest/enums/FulfillmentEventStatus). They only appear if someone sends them to Shopify.

## Does your courier update Shopify?

Check this first. If Shopify never learns that a parcel is out for delivery, no app that relies on Shopify can tell your customer.

Shopify’s [fulfillment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) says delivery status updates automatically when you add a tracking number from a supported carrier. A clickable tracking link isn’t proof of that. Shopify’s [developer documentation](https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentTrackingInfo) lists Indian couriers such as Delhivery, DTDC, Bluedart and XpressBees for tracking links, and warns that this doesn’t mean the shipment status updates by itself.

To find out for your store:

1. Open **Orders** in Shopify and pick three orders delivered last week.
2. Look at the delivery status in the **Fulfilled** section of each one.
3. See whether it moved past fulfilled without you touching it.

If it did, your courier or shipping app is sending updates. If it didn’t, ask your shipping app whether it can send delivery events to Shopify.

## What Wavy sends, and what it doesn’t

Wavy’s doc on [when Wavy sends messages](https://wavy.rldocs.com/docs/when-wavy-sends-messages-5a3ad6ba-cfbc-4187-b203-4b8ceb9bf024) lists its events. For shipping, there are two: **Order fulfilled** and **Order partially fulfilled**. The others cover new orders, payments, refunds, cancellations and abandoned checkouts.

In transit, out for delivery and delivered aren’t on the list. So the fulfilled message is the last one Wavy sends about a parcel, and it has to do more work.

## Make the fulfilled message do more

1. Open the **Order fulfilled** template on **Home** in Wavy, or start from its card in **Library**.
2. Click in **Body** where the link should go, click **Add Variable** and pick `{{order_status_url}}`.
3. Say what happens next and who to contact.
4. Submit it to Meta. Changing an approved template’s body means a new review.
5. When it shows **Approved**, turn on **Send to Customer** and click **Save**.
6. Use **Test Send...**, then fulfill a real test order.

Example text:

> Hi {{customer}}, order {{order_name}} is packed and on its way. Check its progress here: {{order_status_url}}. Our courier will call before delivery, so please keep your phone nearby.

Only promise the courier’s call if your courier makes one.

Wavy’s [variable list](https://wavy.rldocs.com/docs/template-variables-91afedc9-a6e5-499b-a95c-7719a05e08a1) has the order status link but no tracking number or courier name. The order status page shows the tracking you added in Shopify, so **add the tracking number when you fulfill**, not an hour later.

Keep offers out of it. Meta’s [category rules](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization) treat an order update with a promotion in it as marketing.

## Ways to send an out for delivery message on WhatsApp or email

### Your courier or shipping app

The courier knows first, so this is usually the shortest route. Ask:

- Do you send customers an out for delivery message, and is it on WhatsApp or SMS?
- Does it show my store’s name?
- Can I change the text or turn it off?
- What does it cost?

Place a test order to your own address and note every message you get, so you don’t pay to send the same thing twice.

### Shopify’s email

Shopify has an **Out for delivery** notification, sent when the courier or fulfillment app reports that status.

1. Go to **Settings > Notifications > Customer notifications**.
2. Find **Out for delivery** in the shipping section.
3. Check that it’s on, and preview it.

It’s [not available for local delivery orders](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications). It’s email, not WhatsApp, but it’s a useful backup.

### A WhatsApp app with delivery events

Some apps listen to Shopify’s courier events. Before you switch, ask which event triggers the message, and whether it works with your courier. An app with an “Out for delivery” template still sends nothing if the status never arrives.

### Shopify Flow

Flow has a **Fulfillment event created** trigger, but read the limits. Shopify’s [trigger page](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/fulfillment-event-created) says it covers updates from third-party fulfillment services, and that manual fulfillment events don’t start it.

If your fulfillment service does send events:

1. Create a workflow with **Fulfillment event created**.
2. Add a condition so it continues only when the event’s status is out for delivery.
3. Add an action that sends the message: your WhatsApp app’s own Flow action if it has one, or **Send HTTP request** to your provider’s API.

[Send HTTP request](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-http-request) needs the Grow, Advanced or Plus plan, and probably a developer. Wavy’s docs don’t mention a Flow action.

## Which option to pick

| Your situation | Start with |
|---|---|
| Small parcels, few failed deliveries | A better fulfilled message |
| Courier already messages customers | Keep theirs, and don’t add another |
| Someone must be home | Courier messages or an app with delivery events |
| Shopify never shows delivery status | Fix the courier connection first |

## How Ananya handles it now

Ananya checked three old orders. None had moved past fulfilled, so a new WhatsApp app wouldn’t have helped. Her shipping company could message customers on the morning of delivery, and she asked for that to be turned on.

She rewrote Wavy’s fulfilled message with the order status link and a line asking customers to have someone at home. Now she adds tracking as she fulfills, and once a month she orders a pillowcase to her own flat to see what customers receive.

If the courier says it tried and nobody came, see [handling a failed delivery (NDR)](/blog/courier-failed-delivery-ndr-shopify).

## FAQ

### Does Wavy send out for delivery messages?

Not according to its docs. Its shipping events are **Order fulfilled** and **Order partially fulfilled**.

### Can Shopify send delivery updates on WhatsApp?

We found no Shopify notification that does. Its out for delivery and delivered notifications go by email. See [WhatsApp order and shipping updates](/blog/whatsapp-order-updates-shopify).

### Why does my Shopify order never show “Out for delivery”?

The courier’s tracking events probably aren’t reaching Shopify. Check that you picked the right carrier and entered the number exactly, then ask your shipping app.

### Is an out for delivery message utility or marketing?

Utility, as long as it’s only about the order. Adding an offer makes it marketing.

### Can I mark an order as out for delivery myself?

Shopify’s fulfillment guide only describes a manual **Mark as delivered** button. Out for delivery comes from the carrier or a connected app.

**Related:** [WhatsApp Order and Shipping Updates for Shopify](/blog/whatsapp-order-updates-shopify) · [Wavy Review: WhatsApp Order Updates for Shopify](/blog/wavy-whatsapp-order-updates-review) · [Create WhatsApp Templates in Wavy and Get Approval](/blog/wavy-whatsapp-templates) · [Why WhatsApp Business Messages Are Not Delivered](/blog/whatsapp-messages-not-delivered)
