---
title: "How to Confirm Shopify COD Orders on WhatsApp Before Dispatch"
description: "Set up a WhatsApp cash-on-delivery confirmation workflow in Shopify and route replies to dispatch, support, or manual review."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["Cash on Delivery", "Fulfillment", "WhatsApp Automation"]
cover:
    url: "/blog/shopify-whatsapp-cod-confirmation.webp"
    alt: "A tied parcel and folded receipt beside a phone displaying a green confirmation check."
---

A customer who confirms a cash-on-delivery order has said they still want the parcel. In Shopify, COD is a manual payment method and the order can remain **Pending** until payment is received. Give your warehouse a separate way to tell whether an order is ready to ship. [Shopify manual payment methods](https://help.shopify.com/en/manual/payments/manual-payments)

## Create a clear dispatch decision

1. **Identify the right orders.** Use the configured COD payment method as the entry condition. Check it against a real test order from your store. Pending payment status can also include other manual payment methods.
2. **Set up a review state.** Use a tag such as `cod-review`, a fulfillment hold, or both. Verify that your warehouse or fulfillment app honors the decision before automating it. Shopify Flow supports holds on fulfillment orders, and Shopify admin lets staff place and release holds. [Shopify fulfillment holds](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments)
3. **Ask for a decision.** For customers you can contact on WhatsApp, use an approved order-specific template where required. Offer **Confirm**, **Change details**, and **Cancel request** if your provider supports those reply options. Keep promotional copy out of the confirmation request. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) · [Meta’s message category guide](https://whatsappbusiness.com/products/platform-pricing/)
4. **Route each reply.** Confirmation moves the order toward dispatch. An address change goes to support for verification. A cancellation request goes to the team or workflow authorized to handle it. No reply goes to manual review after a cutoff that works for your dispatch schedule.

**Example message**

> Hi {first name}, please confirm cash-on-delivery order {order number} from {store name}. The amount due on delivery is {amount}. If your order details have changed, reply before we dispatch it.

## Test with your fulfillment team

Run a prepaid order, a confirmed COD order, an address change, and a COD order with no reply. Check that confirmation records the response without marking the order paid. Replay a confirmation once to verify that it can’t release or submit the same order twice.

Track confirmation rate, dispatch delays, delivery rate, and return-to-origin rate. Compare orders from similar markets and carrier routes before interpreting the results. After dispatch, use the [WhatsApp order tracking guide](/blog/shopify-whatsapp-order-tracking) to decide which updates customers need.

## FAQs

### Should confirmation mark a COD order as paid?

Mark the order paid when you have received or reconciled the payment through your collection process. Record confirmation as a separate operational state. [Shopify manual payment methods](https://help.shopify.com/en/manual/payments/manual-payments)

### Should I cancel every order that gets no reply?

Use a review queue first. A shopper might never receive the message or might reply after the cutoff. Decide how your team will handle those cases before enabling automatic cancellation.

### Can I send a coupon with the confirmation request?

Keep the confirmation focused on the existing order. If you run a promotion, use a separate message and audience appropriate to marketing. [Meta’s message category guide](https://whatsappbusiness.com/products/platform-pricing/)
