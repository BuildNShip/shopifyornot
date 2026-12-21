---
title: "Shopify Ready for Pickup Message: Email, SMS, WhatsApp"
description: "How the Shopify ready for pickup notification works: send and edit the email, add pickup instructions, and reach buyers who only left a phone number."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Local Pickup", "Notifications", "Wavy", "Store Setup"]
keywords: ["shopify ready for pickup notification", "shopify pickup in store email", "ready for pickup sms shopify", "shopify pickup instructions"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-ready-for-pickup-notification.webp"
    alt: "Poster reading “Ready for pickup” beside a checklist: packed – mark ready; email – sent; buyer – comes in; then – picked up"
---

Shopify sends the ready for pickup message by email, when you open the order and click **Ready for pickup**, then **Mark as ready for pickup**. Shopify’s own SMS doesn’t cover it, and Shopify has no built-in WhatsApp version.

So a customer who checks out with only a phone number may hear nothing. This guide shows how to set up the Shopify ready for pickup notification, write useful instructions, and cover buyers who have no email on the order.

We’re a Shopify agency, and we don’t build Wavy, the WhatsApp app mentioned below. That part is an independent look based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against Shopify’s Help Center and the Wavy docs on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana turned on pickup at her small shop. On the first Saturday, she packed eight orders and put them on a shelf. Three customers never came.

One had left only a phone number. One got the email but went to the front door, when pickups are at the side. For the third, Dana had packed the bag but never clicked the button, so no email went out at all.

## Which message goes where

| Channel | Ready for pickup | When it’s picked up |
| --- | --- | --- |
| **Shopify email** | Yes, when you mark the order ready | Optional |
| **Shopify SMS** | No | No |
| **Shopify POS Pro** | **Send notification** button | Email or text confirmation |
| **WhatsApp through Wavy** | No event for it in the docs | See the note on fulfilled messages below |

## Send the Shopify ready for pickup notification

Follow Shopify’s [pickup in store guide](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store):

1. Go to **Orders** and open the pickup order.
2. Pack it, then click **Ready for pickup**.
3. Click **Mark as ready for pickup**. The customer gets the email.
4. When they collect, open the order and click **Mark as picked up**.
5. Optional: select **Send notification to customer** for a confirmation.
6. Click **Mark as picked up** again. This fulfills the order.

You can view or resend the email from the order’s timeline.

Click **Ready for pickup** only when the bag is on the shelf. And don’t fulfill pickup orders in bulk to save time: Shopify’s [bulk fulfillment page](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/bulk-fulfillment) says that marks them as picked up without sending the ready message.

## Add pickup instructions for each location

This is the most useful text in the email, and it isn’t in the notification template.

1. Go to **Settings > Shipping and delivery**.
2. Under **Additional delivery methods**, click **Pickup in store** and choose the location.
3. In **Ready for pickup notification**, enter your instructions.
4. Click **Save**, and repeat for each location.

Say where, when and what to bring:

> Your order is ready. Collect it from the side door on Mill Lane, Tuesday to Saturday, 10 am to 6 pm. Bring your order number. Someone else can collect it if they show this email. We’ll hold it for 14 days. Questions? Reply to this email.

## Edit the email itself

To change the subject line or layout, use Shopify’s [template steps](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customizing-notification-template):

1. Go to **Settings > Notifications > Customer notifications** and open **Ready for pickup**.
2. Click **Edit code**. Copy the current code somewhere safe first.
3. Change the **Email subject** or **Email body (HTML)**.
4. Click **Preview**, then **Save**. Use **Send test email** to get a copy.

**Why your edits may not show:** location instructions replace changes you’ve made to the `email_body` part of the template. If customers see different text from your template, look at the location’s settings first.

To test it properly, place a small pickup order with your own email and mark it ready.

## Why some customers get no email

- **They only gave a phone number.** Shopify’s [SMS page](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications) says it texts an order confirmation to phone-only customers in supported countries. Shipping and other updates don’t go by SMS.
- **The order came from Facebook or Instagram.** Shopify doesn’t send the ready message for that channel. Contact the buyer yourself.
- **An app created the pickup order.** Then the app controls the pickup messages.
- **Nobody clicked the button.** Packing the order sends nothing.

To close the first gap, go to **Settings > Checkout**. Under **Customer contact method**, choose **Email** instead of **Phone number or email**. Everyone then has to give an email address. You can still collect a number by setting **Shipping address phone number** to **Optional** or **Required**. Check that the field appears on your pickup checkout too.

## Can you send it by SMS?

Not with Shopify’s built-in SMS. You have three choices:

- **Text them yourself** from the shop phone. For a few pickups a day, this is enough.
- **Use a transactional SMS app.** Before you pay, ask the seller: “Does it send when an order is marked ready for pickup?”
- **Use Shopify POS Pro.** Staff can tap **Ready for pickup**, then **Send notification**. When the buyer collects, they can choose **Text pickup confirmation**. Shopify’s [POS pickup page](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/order-management/pickup-in-store-for-online-orders) doesn’t say whether the ready message can go by text, so test it with a phone-only order.

## Can you send it on WhatsApp?

Wavy doesn’t have a pickup event. Its docs on [when Wavy sends messages](https://wavy.rldocs.com/docs/when-wavy-sends-messages-5a3ad6ba-cfbc-4187-b203-4b8ceb9bf024) list orders created, paid, fulfilled, partially fulfilled, cancelled and refunded, plus payment and checkout events. Ready for pickup isn’t one of them.

That matters twice:

- **You can’t use it to say “come and collect”.** Send that message by hand from your WhatsApp Business app, or look for an app that lists ready for pickup as a trigger.
- **Check your fulfilled message.** Clicking **Mark as picked up** fulfills the order. If your **Order fulfilled** template says “your order is on its way”, a customer walking out with the bag may get it. Test one pickup order, and use wording that suits both cases.

A message you can paste:

> Hi [name], order [number] is ready to collect at [shop]. We’re open until 6 pm today, and we’ll hold it until [date]. Please bring your order number.

Make sure customers have agreed to hear from you on WhatsApp. More in our guide to [WhatsApp order updates for Shopify](/blog/whatsapp-order-updates-shopify).

## Hand it over without a mix-up

With POS Pro, you can print a pickup slip when you prepare the order. Its QR code opens the order when the customer arrives. Without it, print the order’s packing slip and write the surname in large letters.

Click **Mark as picked up** while the customer is still there, so collected orders don’t look forgotten.

## When nobody comes

Shopify’s pickup guide doesn’t describe an automatic reminder, so make it a weekly job:

1. When you mark an order ready, add a `pickup-ready` tag.
2. In **Orders**, filter by that tag, **Delivery method: Pickup in store** and **Fulfillment status: Unfulfilled**. [Save the view](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders).
3. After three days, resend the email from the timeline.
4. After seven days, call or text.
5. At your deadline, offer delivery for a fee, or cancel, refund and restock.

Put the rule where buyers see it before they pay, and repeat it in the pickup instructions. For example:

> We hold pickup orders for 14 days. After that, we’ll contact you, cancel the order and refund you in full.

Think twice before keeping the money for uncollected goods. Consumer law varies by place, so check yours before you add a fee.

## How Dana handles it now

Dana’s checkout asks for an email from everyone. Her pickup instructions start with “side door on Mill Lane”, and the order isn’t marked ready until the bag is on the shelf.

Every Tuesday she opens her saved view, resends the email to anyone past three days and phones anyone past seven. The slip stapled to each bag has the surname on it, so whoever is at the counter can find it.

For the counter itself, [print a pickup slip](/blog/local-pickup-order-slip-shopify).

To reward people who collect, see [local pickup discounts](/blog/shopify-local-pickup-discount).

## FAQ

### Does Shopify text customers when an order is ready for pickup?

No. Shopify’s own SMS is for order confirmations and digital gift cards. You’d need an SMS app, or to text them yourself.

### How do I resend the ready for pickup email?

Open the order, find the email in the timeline and resend it from there. Check the address first.

### Why is my custom pickup email not showing?

Your location probably has its own pickup instructions, and those replace edits to the email body. Edit them in **Settings > Shipping and delivery > Pickup in store**.

### Can Wavy send a ready for pickup message on WhatsApp?

Not according to its docs. Its events include **Order fulfilled**, which happens when you mark a pickup order as picked up, not when it’s ready.

### Selling in India: which GST applies to a pickup order?

It depends on the buyer’s address and GSTIN, not only on where they collected it. See [GST on store pickup orders](/blog/gst-store-pickup-orders-shopify).

**Related:** [WhatsApp Order and Shipping Updates for Shopify](/blog/whatsapp-order-updates-shopify) · [Wavy Review: WhatsApp Order Updates for Shopify](/blog/wavy-whatsapp-order-updates-review) · [Store Pickup Orders on Shopify: Which GST Applies?](/blog/gst-store-pickup-orders-shopify) · [Shopify Customers Can’t Reach You? Fix Your Contact Info](/blog/shopify-customers-cant-contact-store)
