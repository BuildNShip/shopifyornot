---
title: "How to Set Up Shopify Back-in-Stock Alerts on WhatsApp"
description: "Set up variant-level WhatsApp restock alerts and test duplicate sends, sold-out variants, and market availability before launch."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["Inventory", "WhatsApp Automation", "Customer Consent"]
cover:
    url: "/blog/shopify-whatsapp-back-in-stock.webp"
    alt: "A phone displaying a notification bell beside folded sweaters and two empty shelf cubbies."
---

If someone asks for a medium in green, send a restock alert for that exact variant. A notification for the product as a whole can send the customer back to a size or color they still can’t buy.

## Build the alert around the Shopify variant

1. **Capture the selection.** Store the Shopify variant ID, waitlist request time, market if relevant, and the permission needed for the message. Keep one active request per customer and variant. Use the [WhatsApp opt-in guide](/blog/shopify-whatsapp-opt-in) to check how your provider handles permission and withdrawal.
2. **Choose the stock trigger.** Shopify Flow’s **Product variant back in stock** trigger runs when tracked variant inventory moves from zero or less to at least one. The trigger supplies the variant. Connect it to an app or workflow that can match your waitlist and send through WhatsApp. The trigger itself doesn’t message shoppers. [Shopify’s back-in-stock trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/variant-back-in-stock)
3. **Check purchase availability before sending.** Verify that the variant can be purchased in the shopper’s market and that the link selects the right option. If stock is shallow, send in small batches and recheck availability before dispatching the next one. A restock message doesn’t reserve inventory.
4. **Record the send and stop duplicates.** Store when you attempted to notify each request, and make retries identifiable so one event doesn’t create two messages. Use an approved template for business-initiated sends on the WhatsApp Business Platform. A template should match its purpose and the shopper’s expectations. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)

## Run three internal tests

Restock only one of two sold-out variants and check that only its waitlist is selected. Repeat the stock event and confirm there’s no duplicate alert. Finally, sell the replenished unit or withdraw a contact’s permission before the send step and verify the message is suppressed.

## FAQs

### Does the Shopify trigger notify shoppers by itself?

No. It starts a workflow and supplies the variant. Your app or integration still needs to find eligible waitlist entries and send the message.

### Should I send an alert when an item can be preordered?

Put preorders in a separate flow if you support them. State the expected fulfillment timing so the shopper can distinguish an order for later delivery from stock available now.

### Does a request for a restock alert authorize other promotions?

Use the permission as collected for the promised alert. Check separate eligibility before enrolling the contact in a marketing campaign. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
