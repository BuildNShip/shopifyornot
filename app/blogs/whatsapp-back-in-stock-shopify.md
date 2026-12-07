---
title: "WhatsApp Back-in-Stock Alerts for Shopify Stores"
description: "Shopify has back-in-stock triggers but no native waitlist. Here is how WhatsApp restock alerts work on Shopify, the consent they need, and what we would check."
date: "2026-12-02"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Inventory", "Back in Stock", "Shopify Flow"]
readingTime: "5 min read"
cover:
    url: "/blog/whatsapp-back-in-stock-shopify.webp"
    alt: "Poster-style cover: a WhatsApp chat announcing a size is back in stock"
---

A back-in-stock alert is one of the few marketing messages a customer has explicitly asked for. They saw the product, found it sold out, and left their number to hear when it returns. That makes it a good fit for WhatsApp: high intent, one product, one link.

Shopify gives you part of what you need. It can tell when a product is back in stock. What we could not find in Shopify’s documentation is a native way for shoppers to sign up for the alert. That part needs an app.

**Documentation checked December 5, 2026.**

## What Shopify provides

### A back-in-stock trigger

Shopify Flow has a **Product variant back in stock** trigger, added on [August 25, 2023](https://changelog.shopify.com/posts/shopify-flow-new-triggers-for-product-variant-back-in-stock-and-out-of-stock). It sits alongside **Product variant out of stock** and **Product variant inventory quantity changed** in the [Flow trigger reference](https://help.shopify.com/en/manual/shopify-flow/reference/triggers).

For apps, the `inventory_levels/update` webhook reports stock changes, per [Shopify’s webhook reference](https://shopify.dev/docs/api/webhooks). There is no dedicated back-in-stock webhook, so an app works out for itself when a variant went from zero to available.

### No native waitlist

We found no native Shopify feature that puts a “notify me” form on a sold-out product and stores who asked. Back-in-stock sign-up comes from apps, including WhatsApp apps that add the button and collect the number.

## How a WhatsApp restock alert works

1. **The shopper finds a sold-out variant** and taps a “notify me on WhatsApp” button.
2. **They give their number and agree** to be told when it returns.
3. **The variant comes back in stock.** Shopify’s inventory changes and the app notices.
4. **The app sends an approved template** naming the product with a link to it.

Step 2 is the consent step. WhatsApp’s policy requires opt-in, and a restock alert is a marketing message. A shopper who asked to hear about one product has not agreed to your weekly offers. Our [opt-in guide](/blog/whatsapp-opt-in-policy-shopify) covers this in detail.

## What we would check before using one

- **Variant-level sign-up.** A shopper waiting for a medium in blue does not want an alert when the small in red returns.
- **What happens when stock is low.** If ten people are waiting and three units arrive, decide whether everyone is told at once or in batches.
- **Approved templates.** Restock alerts are marketing templates, so Meta must approve them. See [WhatsApp message templates](/blog/whatsapp-message-templates).
- **Where the alert is sent from.** Some tools need you to connect your own WhatsApp Business account; some send from theirs. You want it to come from your business name.
- **Phone number access.** An app reading customer phone numbers needs Shopify’s approval for protected customer data.
- **US customers.** If you plan to use Shopify Messaging for WhatsApp campaigns, its requirements exclude recipients in the United States.

## Keep the alert short

A good restock message:

- names the exact product and variant;
- links straight to it;
- says nothing else.

We would not add other products to it. The shopper asked about one thing. If the alert becomes a catalogue, the next sign-up rate will show it.

## Measure what it is worth

Restock alerts cost money per message. Track for each product:

- how many people signed up;
- how many alerts were sent;
- how many orders followed within a few days.

That tells you which products are worth restocking faster, which is often the more useful finding than the conversion rate of the message itself. If a bundle component sells out, also check the bundle itself with the [bundle launch rehearsal](/blog/test-shopify-bundle-before-launch).

## FAQs

### Does Shopify have a built-in back-in-stock alert?

Shopify Flow has a back-in-stock trigger, but we found no native sign-up form for shoppers. That part comes from an app.

### Can I send back-in-stock alerts on WhatsApp?

Yes, through an app that collects WhatsApp opt-in on sold-out products and sends an approved template when stock returns.

### Is a WhatsApp restock alert a marketing message?

Yes. Treat it as marketing: it needs opt-in and an approved marketing template.

### Can I message everyone who bought the product before?

Not unless they opted in to WhatsApp marketing. Buying a product is not consent to receive WhatsApp messages about it.
