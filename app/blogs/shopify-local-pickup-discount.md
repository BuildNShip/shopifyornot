---
title: "Give a Discount for Local Pickup on Shopify"
description: "Shopify’s own discounts have no local pickup condition. Here are five ways to reward pickup orders, what each costs, and the math on the postage you save."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Local Pickup", "Discounts", "Shipping", "Store Credit", "Margins"]
keywords: ["shopify local pickup discount", "shopify pickup in store discount", "discount for pickup orders shopify", "shopify local pickup only discount code"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-local-pickup-discount.webp"
    alt: "Poster reading “Reward local pickup” beside a checklist: pickup code – can be misused; pickup – already free; at the counter – small gift; or add – store credit"
---

You can’t limit a standard Shopify discount to pickup orders. The settings for [amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) cover who the customer is, what they buy and how much they spend, but none of them asks how the order will be delivered.

What works instead is a reward you give at the counter: a small gift, or store credit added when the order is collected. Often you need nothing at all, because pickup is already free and shipping isn’t. This guide compares the ways to offer a Shopify local pickup discount and works out how much you can afford.

**Steps checked against Shopify’s Help Center and shopify.dev on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Half of Dana Whitfield’s orders at Ridgeline Roasters go to addresses within ten miles. Marcus tapes up boxes for people who drive past the shop every day.

So she made a code, PICKUP5, for $5 off, and put it on the website. In the first week, 31 people used it. Nineteen of them chose shipping. She’d paid $5 each to post their coffee anyway.

## First, count what pickup really saves you

The saving depends on who pays for shipping. This example is illustrative.

| | $38 order, customer pays $6 shipping | $72 order, ships free |
| --- | --- | --- |
| Postage | $8.00 | $9.50 |
| Mailer | $0.90 | $0.90 |
| Shipping the customer pays | −$6.00 | $0.00 |
| **Cost to ship** | **$2.90** | **$10.40** |
| Bag and 3 minutes at the counter | $1.20 | $1.20 |
| **Saved by pickup** | **$1.70** | **$9.20** |

On the small order, the customer already saves $6 by collecting. You save $1.70, so $5 off would lose you $3.30.

On the big order it’s the other way round. Shipping was free, so the customer gains nothing by driving over, while you save $9.20. **That’s the order worth rewarding.**

A simple rule: offer pickup rewards only above your free-shipping minimum, and spend no more than half of what you save. Dana’s limit is $4.60.

## Way 1: Show that pickup is already free

This costs nothing, so do it first. Shopify says the rate for pickup in store [is set to Free and can’t be changed](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/move-a-restaurant-online).

1. Go to **Settings > Shipping and delivery**.
2. Under **Additional delivery methods**, click [**Pickup in store**](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store) and choose your location.
3. Turn on “Let customers pick up orders directly at this location”.
4. Set the processing time, add your pickup instructions and click **Save**.

Then say it where people decide, on the product page and in the cart:

> **Local? Collect free from 14 Mill Lane.** Usually ready in 2 hours. Shipping is $6.

Pickup may not appear if the location doesn’t stock the item, isn’t set to fulfill online orders, or has no shipping zone.

**Check that your shipping price is honest too.** If postage and packing cost you $8.90 and you charge $6, you’re discounting shipping on every order. Raising the rate toward the real cost makes pickup look better without any code.

## Way 2: Give a gift at the counter

The only place you know for certain that an order is a pickup is the counter. So give the reward there.

- “Collect an order over $60 and choose a 2 oz sample.”
- “Free espresso while you wait.”

Dana’s sample costs her $0.86, far under her $4.60 limit. There’s no code to misuse. Print the offer on the [pickup slip](/blog/local-pickup-order-slip-shopify) so whoever is at the till remembers.

## Way 3: Add store credit when they collect

This is the closest thing to a real discount that only pickup customers can get. The money comes back to you as another order.

1. Hand over the order and click **Mark as picked up**.
2. In **Customers**, open the customer’s profile.
3. In [**Store credit**](https://help.shopify.com/en/manual/customers/store-credit), click **Edit** and enter the amount, such as $3.
4. Set an expiration date and tick **Notify customer**.
5. Click **Issue credit**.

Your store must use Shopify’s current customer accounts, not legacy ones, with store credit turned on. Customers have to sign in or use Shop Pay to spend it online.

## Way 4: Share a code and accept some misuse

A code is easy to advertise, but nothing in Shopify stops someone from using it and then choosing **Ship**. Reduce the damage:

- **Limit who can use it.** Under **Eligibility**, choose a customer segment. A [city filter](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments) such as `customer_cities CONTAINS 'US-NY-NewYorkCity'` keeps it to people with a local address. New customers won’t be in the segment yet.
- **Set a minimum** at your free-shipping level.
- **Allow one use per customer.**

To see who shipped, open **Orders** and [filter](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders) by **Discount code** and by **Delivery method: Shipping**.

Decide in advance what you’ll do with those, and say so on your offer page:

> **Pickup code terms.** PICKUP5 is for orders over $60 collected from our shop. If you choose shipping, we’ll contact you before we pack: you can switch to pickup, or pay the $5 difference.

## Way 5: Refund part of the order after pickup

You can also open the collected order, click [**Refund**](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), leave the item quantities at 0 and enter a small amount. The money goes to their card.

Keep it for putting a mistake right. Shopify Payments doesn’t give back the card fees on a refund, and the customer sees the saving days later.

## What about an app or custom code?

It’s possible in principle. Shopify’s [discount functions](https://shopify.dev/docs/api/functions/latest/discount) let a developer read an order’s delivery options, and each one has a method type, including `PICK_UP`.

- **Custom app:** Shopify says only [stores on Shopify Plus](https://shopify.dev/docs/apps/build/functions) can use custom apps that contain functions.
- **App Store app:** any plan can use one. Before you pay, ask: “Can a discount apply only when the customer chooses pickup in store, and does it disappear if they switch to shipping?” Then test exactly that.

Don’t try a free shipping discount here. A free shipping discount doesn’t reward pickup. It applies [to shipping rates only](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping), and the pickup rate is already zero.

## Which one should you use?

| Way | Pickup only for sure? | Cost to you | Work per order |
| --- | --- | --- | --- |
| 1. Show pickup is free | Yes | Nothing | None |
| 2. Gift at the counter | Yes | The gift’s cost | Seconds |
| 3. Store credit | Yes | Credit that gets spent | About a minute |
| 4. Shared code | No | Face value, plus misuse | Checking orders |
| 5. Refund | Yes | Face value, card fees kept | About a minute |

Start with 1 and 2. Add 3 if people ask for money off.

**Before you launch**

- [ ] Saving worked out for a small and a large order
- [ ] Reward under half of the saving
- [ ] Pickup shown on the product page and in the cart
- [ ] Test order placed with pickup, and one with shipping
- [ ] Counter staff know the offer

## How Dana handles it now

Dana ended PICKUP5 and honored the orders already placed. Her product pages now say “Collect free from Mill Lane”. Anyone collecting an order over $60 picks a sample at the counter.

She checks one number each month: pickup orders over $60. She’s stopped caring about the small ones, because the $6 shipping charge already does the persuading.

## FAQ

### Can I make a Shopify discount code work only for local pickup?

Not with Shopify’s own discount settings. They have no delivery method condition. Give the reward at collection instead.

### Is local pickup free on Shopify?

Yes. Shopify’s guide says the pickup rate is set to Free and can’t be changed. Shopify Plus stores can have a developer [add a pickup charge](https://shopify.dev/docs/apps/build/checkout/delivery-shipping/delivery-methods/create-local-pickup-charges-function).

### Can I charge less in my shop than online?

You can run a discount for in-person sales. That covers people who buy at the counter, not online orders they collect. See [Shopify POS discounts](/blog/shopify-pos-and-international-discounts).

### How do I tell customers their order is ready?

Mark it as ready for pickup and Shopify emails them. Our [ready for pickup guide](/blog/shopify-ready-for-pickup-notification) covers the message.

**Related:** [Print a Pickup Slip for Shopify Local Pickup Orders](/blog/local-pickup-order-slip-shopify) · [Shopify Ready for Pickup Message: Email, SMS, WhatsApp](/blog/shopify-ready-for-pickup-notification) · [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold) · [Free Shipping or 10% Off: Which Costs You Less?](/blog/shopify-free-shipping-vs-discount)
