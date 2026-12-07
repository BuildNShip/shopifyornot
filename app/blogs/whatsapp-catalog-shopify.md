---
title: "WhatsApp Product Catalogs for Shopify Stores"
description: "How to show Shopify products inside WhatsApp: the Business app catalog, Meta catalogs on the API, product messages, and how Shopify’s Meta channel fits in."
date: "2026-11-30"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Product Catalog", "Meta Commerce Manager", "Shopify Apps"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-catalog-shopify.webp"
    alt: "Poster-style cover: Shopify products shown as a WhatsApp catalog"
---

A WhatsApp catalog lets customers browse your products inside a chat instead of being sent to a link. There are two ways to have one, depending on whether you use the free WhatsApp Business app or the WhatsApp Business Platform. For a Shopify store with more than a handful of products, the Platform route through a Meta catalog is the one that stays in sync.

Shopify does not document a direct “sync my products to WhatsApp” feature. The link runs through Meta: Shopify syncs products to a Meta catalog, and that catalog is connected to WhatsApp on Meta’s side.

**Documentation checked December 5, 2026.**

## Option 1: The catalog in the WhatsApp Business app

In the app, you add products by hand. Per [WhatsApp’s catalog FAQ](https://faq.whatsapp.com/833697274483076/?cms_platform=android):

- Go to **Tools → Catalog → Add new item**.
- Each item needs a name and a country of origin.
- You can add up to 10 images or videos per item, with videos up to 50 MB.
- New items are hidden until WhatsApp approves them.

This is fine for a store with a few products that rarely change. Every price change, new product, or sold-out item has to be updated by hand, separately from Shopify. With a larger catalog, the WhatsApp version drifts out of date.

## Option 2: A Meta catalog on the WhatsApp Business Platform

On the Platform, products come from a catalog in Meta Commerce Manager, which you connect to your WhatsApp Business account, per [Meta’s catalog documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview/). You choose per phone number whether the catalog and cart are visible.

### How Shopify products get into a Meta catalog

Shopify’s Facebook & Instagram channel syncs the products you choose to a Meta catalog automatically, usually within minutes, according to [Shopify’s publishing documentation](https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/publishing-products). Collections sync only for US stores; elsewhere, you build product sets in Commerce Manager.

Shopify’s page does not mention WhatsApp. Connecting that catalog to WhatsApp is done on Meta’s side. That is our reading of how the pieces fit together; we found no Shopify statement on it either way, so test it with your own catalog.

### What you can send from the catalog

Meta’s [guide to selling products](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/sell-products-and-services) lists several formats:

| Format | What the customer sees |
| --- | --- |
| Single-product message | One product with its image, price, and an option to add to cart |
| Multi-product message | Up to 30 products, grouped in sections |
| Catalog message | A button that opens your whole catalog |
| Product carousel | Products to swipe through |

Customers can add items to a WhatsApp cart, up to 99 units per item, and send it as an order. The order arrives at your software as a webhook.

## The part that needs an app: turning a WhatsApp cart into a Shopify order

A WhatsApp cart is not a Shopify order. When a customer sends a cart, something has to create the order in Shopify, or send the customer a checkout link. That is what WhatsApp commerce apps for Shopify do.

When evaluating one, ask:

- Does it create a Shopify order, a draft order, or a checkout link?
- Do discounts, shipping rates, and taxes come from Shopify, or are they calculated separately?
- What happens if a product sells out between browsing and paying?

As app developers, we would want the answer to the last one before going live. A catalog that lets customers order stock you do not have creates the worst kind of support conversation.

## Paying inside WhatsApp

In-chat payments are available only in some countries. Meta documents payments for India, including UPI and gateways such as Razorpay and PayU, in its [India payments overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/payments/payments-in/overview), and for Brazil, including Pix and payment links, in its [Brazil payments overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/payments/payments-br/overview/). Singapore’s payments API was withdrawn on March 31, 2025.

Elsewhere, the usual route is a link to your Shopify checkout. For most stores we would start there anyway: it keeps one checkout, one set of discounts, and one set of fraud checks.

## Catalog rules

Products in a WhatsApp catalog are bound by WhatsApp’s policies and [Meta’s Commerce Policy](https://www.facebook.com/policies_center/commerce). Some categories cannot be listed at all. See [WhatsApp opt-in and policy rules](/blog/whatsapp-opt-in-policy-shopify).

## How we would set it up

1. **Few products, hand-run store:** the Business app catalog is enough.
2. **More products, or prices that change:** sync Shopify to a Meta catalog through the Facebook & Instagram channel, then connect it to WhatsApp.
3. **You want customers to order in chat:** add an app that turns WhatsApp carts into Shopify orders or checkout links.
4. **Test a full order** from a phone before telling customers about it.

## FAQs

### Can I sync my Shopify products to WhatsApp?

Not directly from Shopify. Shopify’s Facebook & Instagram channel syncs products to a Meta catalog, which can be connected to WhatsApp on Meta’s side.

### How many products can a WhatsApp multi-product message show?

Up to 30 products, organised in sections.

### Can customers pay inside WhatsApp?

In India and Brazil, through Meta’s payments features. In most other countries, send customers to your Shopify checkout.

### Does a WhatsApp cart create a Shopify order?

No. The cart arrives as a webhook, and an app or integration has to create the order or a checkout link.
