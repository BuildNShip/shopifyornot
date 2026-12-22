---
title: "Confirm COD Orders on WhatsApp in Shopify"
description: "Ask cash on delivery customers to confirm or cancel on WhatsApp with Wavy: the COD order created event, the two buttons, the order tags and what each tap does."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "WhatsApp", "Cash on Delivery", "Order Management"]
keywords: ["shopify whatsapp cod confirmation", "confirm cod orders whatsapp", "wavy cod order created", "reduce fake cod orders shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-whatsapp-cod-confirmation.webp"
    alt: "Poster-style cover: “COD? Confirm it first” beside the COD order created event and the tags confirmed [wavy], cancelled [wavy] and pending [wavy], with Wavy’s replies not counted"
---

A cash on delivery order the customer didn’t really want can cost you a shipment both ways. A quick WhatsApp check before you pack lets customers confirm or cancel with one tap. This guide covers Wavy’s **COD order created** event, the confirm and cancel buttons, what happens on each tap, and what still needs you.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs on December 11, 2026.** This is one of our [Wavy guides](/blog/wavy-whatsapp-order-updates-review).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Most of Saanjh Cotton Co.’s orders outside the big cities are cash on delivery. Ananya Rao noticed a pattern: a handful of kurta orders each week came back undelivered, because the buyer had changed their mind or ordered twice by mistake. Each one meant paying the courier both ways.

She wanted customers to say yes or no before her team packed anything, without anyone on her side making phone calls.

## When to use it

- **You offer cash on delivery** and want a confirm or cancel step before shipping.
- **COD customers get your normal order message but no buttons:** you need a separate **COD order created** template. See below.
- **Not connected yet:** start with [connect your WhatsApp number to Wavy](/blog/wavy-connect-whatsapp-number).

If you’re weighing a one-click checkout with built-in COD and RTO controls instead, see [GoKwik Alternatives: Shopflo, Shiprocket, Razorpay Magic](/blog/gokwik-checkout-alternatives).

## How COD orders are handled

Wavy treats an order as cash on delivery when its payment method is named Cash on Delivery or COD. Those orders send **COD order created** templates instead of **Order created** ones.

That swap matters. If you only switch on an **Order created** template, your COD customers get nothing from it. Each event needs its own approved template that’s switched on. Our [Wavy not sending guide](/blog/wavy-messages-not-sending) covers this and other reasons a message doesn’t arrive.

## Set it up

1. Click **Library** in Wavy.
2. Click **Preview & Personalize** on **COD order created**.
3. Rename the two buttons if you want. Their actions stay fixed: the first confirms, the second cancels.
4. Click **Create & Submit**.
5. When Meta approves it, turn on **Send to Customer** on **Home** and click **Save**.

The library’s COD template uses the **Utility** category, like Wavy’s other order templates. Meta reviews most templates within a few minutes to 24 hours. Until it shows **Approved**, nothing sends. For how template review works in general, see [WhatsApp message templates](/blog/whatsapp-message-templates).

Since the button actions are fixed by position, keep the confirm wording on the first button. A label like “Yes, ship it” works; putting “Cancel” on the first button would confirm orders customers meant to cancel.

## What happens on each tap

The answer shows as a tag on the order in Shopify:

| When | Order tag in Shopify | Reply the customer gets |
| --- | --- | --- |
| The message is sent | `pending [wavy]` | None |
| The customer taps **Confirm** | `confirmed [wavy]` | “Thanks for confirming! 🎉 Your order will be shipped soon.” |
| The customer taps **Cancel** | `cancelled [wavy]` | “Your order has been cancelled as requested. Hope to see you back soon!” |

When a tag is added, Wavy removes `pending [wavy]` and the opposite tag.

Filter your orders in Shopify by these tags to see which ones to ship, which to cancel and which haven’t had an answer yet. Wavy adds the tags using its write orders permission, which the [data doc](https://wavy.rldocs.com/docs/274516bb-5a72-4e56-87f4-54c8f7bac177) says is for these three tags.

## Wavy doesn’t cancel the order

This is the step people miss. A `cancelled [wavy]` tag doesn’t cancel anything in Shopify. The order stays open in Shopify until you act.

Cancel it yourself. Per Shopify’s [canceling orders help page](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders):

1. From your Shopify admin, go to **Orders** and click the order.
2. Click **More actions** > **Cancel order**.
3. Pick a **Reason for cancellation**.
4. Leave **Restock inventory** selected so the items go back into stock.
5. Choose whether to keep **Send a notification to the customer** selected.
6. Click **Cancel order**.

Wavy’s event table lists **Order cancelled** as sent when you cancel an order, so if you have an **Order cancelled** template switched on, expect cancelling the order to send that message too, counted toward your monthly messages. The customer has already had Wavy’s cancel reply, so you may not want both.

## Message counts

The COD message itself counts toward your plan’s monthly messages, like any order message. Wavy’s replies after a customer taps a button don’t count.

On Free that’s 100 messages a month, and every COD order uses one. Plans and limits are in our [Wavy review](/blog/wavy-whatsapp-order-updates-review). Meta’s own per-message charges are separate; see [how WhatsApp Business pricing works](/blog/whatsapp-business-pricing).

## Things to know before you rely on it

- **A phone number is needed.** Wavy uses the shipping address phone first, then the customer’s, the order’s and the billing address phone. A number without a country code gets the code of the address’s country. No valid number, no message.
- **Only button taps are read.** If a customer types “yes” instead of tapping, Wavy doesn’t act on it. If your number is on the WhatsApp Business app, the typed reply shows there.
- **Payment method naming matters.** The docs only count methods named Cash on Delivery or COD, so check what your COD method is called.
- **Test before going live.** Use **Test Send...** on the approved template to see it on your phone. It uses sample details and doesn’t count toward your messages. Then place a real COD test order to check the tags.

## How Ananya uses it now

Ananya submitted the **COD order created** template from **Library**, renamed the buttons “Confirm order” and “Cancel order”, and switched it on once Meta approved it. Each morning her team filters orders by `confirmed [wavy]` and packs those first. Orders tagged `cancelled [wavy]` she cancels in Shopify with **Restock inventory** left on. Orders still on `pending [wavy]` wait a day before anyone calls.

Charging extra for COD? See [adding a COD fee on Shopify](/blog/add-cod-fee-shopify).

If messages reach the wrong number, see [fixing phone numbers without a country code](/blog/shopify-phone-number-country-code).

## FAQ

### How do I confirm COD orders on WhatsApp in Shopify?

Use an app like Wavy. Turn on its **COD order created** template, and customers get a message with Confirm and Cancel buttons. Their answer is added to the order as a tag.

### Does Wavy cancel the order when the customer taps Cancel?

No. It tags the order `cancelled [wavy]`. You cancel the order in Shopify yourself.

### Why do my COD customers not get the order created message?

Cash on delivery orders send **COD order created** templates instead of **Order created** ones. Turn on an approved COD template.

### Do the replies after a button tap use up my messages?

No. Wavy’s confirm and cancel replies don’t count toward your plan. The COD message itself does.

### Can I change the button text?

Yes, before you submit. The actions stay fixed: the first button confirms and the second cancels.

**Next:** [Create WhatsApp Templates in Wavy and Get Approval](/blog/wavy-whatsapp-templates).
