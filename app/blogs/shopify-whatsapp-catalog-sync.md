---
title: "How to Test Shopify Catalog Sync to WhatsApp With Five Products"
description: "Verify which catalog your WhatsApp number uses, then test Shopify variants, pricing, stock, and product links on a phone."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["WhatsApp Catalog", "Inventory", "Shopify Apps"]
cover:
    url: "/blog/shopify-whatsapp-catalog-sync.webp"
    alt: "A phone showing mug variants in a product grid beside four matching ceramic mugs."
---

Before you sync your full Shopify catalog, pick five products that expose the kinds of errors shoppers will notice. The aim is to see whether the WhatsApp product they tap is the Shopify variant they can actually buy at the price shown.

## Verify the connection first

In the tool that manages your WhatsApp number, identify the catalog associated with its WhatsApp Business Account. Then check where that catalog gets its data. Shopify’s **Facebook and Instagram by Meta** channel can sync products to a catalog for those channels. Check the connected catalog on the WhatsApp side separately rather than assuming a Facebook or Instagram connection made the products available in chat. [Shopify’s product publishing guide](https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/publishing-products) · [Meta’s WhatsApp connected catalog documentation](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/product_catalogs/)

## Test five products end to end

| Shopify test product | What to check in WhatsApp |
| --- | --- |
| Single-variant bestseller | The image, title, price, and destination match the storefront. |
| Product with two sizes or colors | Each item resolves to the intended variant rather than a different option. |
| Product with a new sale price | The new price appears after the documented sync interval and matches the destination market. |
| Sold-out item | Availability is accurate and the buyer isn’t sent through a broken purchasing path. |
| Item withheld from that sales channel | It stays out of the connected catalog or behaves as your provider documents. |

Record the Shopify variant ID and the corresponding catalog item ID. Update price and stock once, time how long each change takes, and open the message on a phone after the update. If something is stale, check Shopify product status, then the catalog data source, then the connection to WhatsApp. [Meta catalog troubleshooting](https://secure.facebook.com/business/shopping/blog/Catalog-tips-troubleshooting-%26-FAQs)

## FAQs

### Does connecting Facebook and Instagram automatically publish my catalog to WhatsApp?

Verify the actual catalog connected to your WhatsApp Business Account. Your Shopify sales channel, catalog data source, and WhatsApp connection are distinct settings.

### Should I fix a stale price directly in Commerce Manager?

If a partner feed supplies the catalog, first correct the originating record and check the sync. A direct edit can leave the feed and catalog out of agreement.

### Why is a product in Shopify but missing from WhatsApp?

Check sales-channel availability, product errors, the catalog item’s status, and which catalog is attached to the account. Then verify the provider’s sync rules for that variant.
