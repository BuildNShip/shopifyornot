---
title: "Shopify Order Tracking on WhatsApp: Which Updates to Send and When"
description: "Map Shopify fulfillment and carrier events to useful WhatsApp tracking updates, with tests for split shipments and duplicate events."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["Order Tracking", "Fulfillment", "WhatsApp Utility Messages"]
cover:
    url: "/blog/shopify-whatsapp-order-tracking.webp"
    alt: "Two parcels next to a phone displaying a dotted route and location pin."
---

Send a tracking message when it gives the customer a reliable answer. A fulfillment record can tell you that items were fulfilled in Shopify. If your wording says the carrier has collected the parcel, use a carrier event that supports that claim. [Shopify order tracking](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/order-tracking) · [Shopify Flow’s fulfillment event trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/fulfillment-event-created)

## Map each message to an event

| Event | What to send | What to verify |
| --- | --- | --- |
| Tracking is available | Send an order-status or tracking link for the relevant parcel. | The link works, and the wording matches the latest status you can verify. |
| The order ships in parts | Tell the customer which items this update covers and whether other items will follow. | A second shipment can send its own update without repeating the first. |
| The carrier reports an exception | Explain the issue you can verify and offer the next step or a way to reach support. | Someone owns the support queue and can investigate replies. |
| The carrier confirms delivery | Send an update if it adds value, such as a way to report a missing parcel. | The provider received a delivery event before the message was queued. |

## Configure and test one notification first

Start with **tracking available**. In Shopify, fulfill an internal test order and add valid tracking details. Check that the automation has the right order ID, fulfillment ID, and link before it sends. Use the fulfillment and event identifiers to prevent duplicate sends when an integration repeats an event.

For business-initiated sends on the WhatsApp Business Platform, use an approved template and keep order updates specific to the buyer’s existing order. Meta describes delivery updates as an example of utility messaging. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) · [Meta’s message category guide](https://whatsappbusiness.com/products/platform-pricing/)

**Example message**

> Hi {first name}, tracking is available for {parcel or item description} from order {order number}. You can follow it here: {tracking link}. Reply if you need help.

If you accept COD, handle [order confirmation before dispatch](/blog/shopify-whatsapp-cod-confirmation) as a separate step.

## FAQs

### Should I send one message for every carrier scan?

Choose events that answer a new customer question. A series of scans with no meaningful status change can stay on the tracking page.

### What if Shopify has a fulfillment but no tracking link?

Hold the tracking message until you have a working link, or use an accurate order-status update if your workflow supports it. Avoid promising that customers can track a parcel when they can’t.

### How do I know if the messages are helping?

Compare delivery-related support requests per 100 shipped orders before and after rollout. Review split shipments and carrier exceptions separately so they don’t hide a problem with the standard workflow.
