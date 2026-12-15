---
title: "Coffee Subscriptions on Shopify: A Recurpay Setup Playbook"
description: "A coffee subscription Shopify playbook with Recurpay: grind and roast variants, 2-week and monthly plans, roast-day renewals, prepaid gifts, swaps and upsells."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Coffee", "Shopify Apps"]
keywords: ["coffee subscription shopify", "recurpay coffee subscriptions", "coffee roaster subscription", "roast date subscription renewals"]
readingTime: "7 min read"
cover:
    url: "/blog/coffee-subscriptions-shopify.webp"
    alt: "Poster-style cover for Coffee Subscriptions on Shopify: A Recurpay Setup Playbook"
---

A coffee subscription on Shopify has a few needs a generic setup guide skips: grind choices, a roast schedule your renewals should follow, gift buyers, and regulars who want to try a new origin without cancelling. This playbook maps each of those to the Recurpay settings that handle it, using Recurpay’s own coffee use case as the spine.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Checked against the Recurpay help center on December 15, 2026.** For the basic install and plan form, see [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup); this post doesn’t repeat it.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She sells three single-origin coffees in whole bean, drip grind and espresso grind, and she roasts on Mondays. Her plan: subscriptions every 2 weeks or every month, renewals timed to roast day, a 3-month gift for the holidays, and an easy way for subscribers to switch grind or origin instead of cancelling.

## What Recurpay suggests for coffee brands

Recurpay’s help center has an [Offering Subscriptions for Coffee Brands](https://help.recurpay.com/en/articles/5409834-offering-subscriptions-for-coffee-brands) article (updated April 2026). Its five steps are:

1. Create a plan under **Plans** with **Add Plan**, for example every 2 weeks or every month.
2. Enter a subscriber discount in the **Discount** field; the article calls 10–15% a best practice.
3. Check that the **Customer Portal** is active under **Settings > Subscription policies**.
4. Enable the **Before Subscription Renewal** email under **Notifications**.
5. Make sure the Recurpay widget shows on your coffee product pages.

Recurpay’s [coffee industry page](https://www.recurpay.com/auto-recurring-software-of-coffee) adds its own marketing pitch. It says weekly, fortnightly and monthly plans “work best” for coffee roasters, and that with Build a box customers “can choose the grind, flavour, quantity, and delivery frequency”. Those are Recurpay’s claims, not results we’ve measured.

| Coffee need | Recurpay feature | Plan (per the pricing page) |
|---|---|---|
| 2-week and monthly refills | Ongoing plan with several frequencies | Launch |
| Grind and roast choices | Plan offered at variant level, portal swaps | Not stated (Launch includes the portal) |
| Mix-and-match bags | Build a box | Grow |
| Roast-day renewals | Anchor date with cut-off | Not stated |
| Holiday gifts | Prepaid plan | Launch |
| Try a new origin | Swap bot | Grow |
| Sell a grinder or filters | Upsell existing subscribers | Grow |

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists Launch at $9 a month, Grow at $19 and Scale at $99, each with a “BFCM Special: 0% transaction fee”, so the 0% may be a promotion. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and your in-app billing screen before deciding.

## How to set up a coffee subscription on Shopify with Recurpay

### 1. Offer two frequencies on one plan

Inside a plan, click **Add frequency** to add a second delivery and billing option, or create a second plan for the same product ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)). Recurpay shows the options together on the product page ([multiple frequencies](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc)).

**For Dana:** one plan with every 2 weeks and every month.

### 2. Treat grind as a variant

Set up each grind as a Shopify variant. The plan article says you can offer a subscription “on complete product or on variant level”, so you can include every grind or leave one out. Only active products can join a plan.

If you want grind options as cards next to the widget, Recurpay has a developer guide for a [custom widget with variant selection](https://help.recurpay.com/en/articles/12500174-custom-subscription-widget-with-variant-selection-design). It uses a theme snippet and CSS rather than changes to Recurpay’s JavaScript.

### 3. Let subscribers switch grind or origin

Under **Settings > Subscription policies**, choose the **Edit Subscription Item** option and decide whether customers can pick from all products or only products with subscription options ([edit items](https://help.recurpay.com/en/articles/13286943-how-to-let-customers-edit-subscription-items)). In the portal, customers click **Edit your upcoming orders** to add a product, swap to a different variant or item, or change quantity, then click **Confirm**. The change applies to all future renewals ([swaps](https://help.recurpay.com/en/articles/5655531-how-to-edit-or-swap-products-via-the-customer-portal)).

**For Dana:** a subscriber who buys a new grinder can move from drip grind to whole bean without contacting her.

### 4. Time renewals to roast day

The [anchor date article](https://help.recurpay.com/en/articles/6649450-creating-an-anchor-date-on-a-subscription-plan) is written for “stores with fixed production schedules”. Under **Advanced settings**, turn on **Renew all subscriptions on a specific date or day** and pick the day. The plan article says you can align renewals to a specific day of the month or week. Then set:

- **Cut-off period:** with an anchor on the 25th and a 7-day cut-off, subscriptions placed before the 18th join that cycle and later ones move to the next ([renewal policies](https://help.recurpay.com/en/articles/9901602-managing-subscription-renewals-with-recurpay)).
- **Next order policy:** **Create order immediately** charges at signup and then follows the anchor; **Create order in next cycle** waits for the next anchor date.

The help center doesn’t mention roasting. Whether a renewal on roast day or a day before suits your workflow is your call.

### 5. Turn on the renewal reminder

Go to **Settings > Notifications**, open **Before Subscription Renewal** and set **Days Before**, which defaults to 1 ([renewal notifications](https://help.recurpay.com/en/articles/12391118-automatic-renewals-renewal-notifications-in-recurpay)). A reminder gives a subscriber with a full jar time to skip. Skipping and rescheduling are covered in [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal).

### 6. Add a prepaid gift plan

A gift plan delivers every month but bills every 3 or 12 months; the billing interval must be longer than the delivery interval ([gift subscriptions](https://help.recurpay.com/en/articles/13717997-a-guide-to-creating-gift-subscriptions)). The full walkthrough, including auto-expiry, is in [Gift Subscriptions and Memberships on Shopify With Recurpay](/blog/recurpay-gifts-memberships).

### 7. Let regulars sample a new origin

A swap bot can replace a subscribed product with another one on a set order. Under **Settings > Recurpay Bots**, click **Create a bot**, set the condition to **Subscribed Product**, pick the product to replace, then choose the new product and the order, such as **On 2nd** ([product trials](https://help.recurpay.com/en/articles/6610136-offer-product-trials-via-swapping-products)). Recurpay uses the new product’s price automatically. Bots are on Grow.

**For Dana:** a sample-size bag of her new origin swaps to the full bag on the 2nd order.

### 8. Suggest gear to subscribers

Under **Settings > Revenue Boosters > Upsell existing subscribers**, pair a **Trigger Product** with an **Upsell Product** and set the policy to **Active** ([upsells](https://help.recurpay.com/en/articles/12566692-how-to-configure-products-for-upsell-on-customer-account)). The help center’s own example is coffee beans recommending “a Reusable Coffee Filter or a Grinder”.

### 9. Decide what happens when a roast sells out

Under **Settings > Subscription Policies > Product Inventory Policy**, choose to continue selling (renewals still charge and wait unfulfilled) or deny selling, which pauses that renewal and retries once you restock ([inventory policies](https://help.recurpay.com/en/articles/13341044-how-to-manage-inventory-policies-for-subscription-products)).

**For Dana:** her seasonal origin is a small lot, so she denies selling.

## Mistakes to avoid

- **Changing a plan to move existing subscribers.** A plan’s default frequency affects new sign-ups only; existing subscriptions are edited one by one ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Using draft coffees.** Plans only take active products; hide a pre-launch roast by removing it from the Online Store channel instead.
- **Forgetting the cut-off.** With **Create order immediately**, a subscriber who signs up just before the anchor date gets a first order at signup and the next one on the anchor date. A cut-off moves late signups to the next cycle.
- **Allowing all products in swaps by accident.** **Edit Subscription Item** can expose your whole catalog; limit it to products with subscription options if gear shouldn’t be swappable.
- **Making the gift billing interval equal to delivery.** It then behaves as an ongoing plan, not a prepaid gift.

## How Dana set it up

1. She edited her coffee plan to include every grind variant of her three origins, with every 2 weeks and every month at 10% off.
2. She turned on **Renew all subscriptions on a specific date or day**, chose Monday, set a cut-off and picked **Create order immediately** so new subscribers get a bag straight away.
3. She enabled **Edit Subscription Item** for subscription products only.
4. She kept the **Before Subscription Renewal** email at 2 days.
5. She added a “3-Month Coffee Gift” prepaid plan.
6. On Grow, she added a swap bot for her new origin and an upsell from beans to her grinder.

Afterward, she checks that the first Monday renewals land as Shopify orders, tests a grind swap from a test subscriber’s portal, and watches whether the sold-out origin pauses renewals as expected.

## FAQ

### Can coffee subscribers choose their grind?

Yes, if grind is a Shopify variant. Plans can be offered at variant level, and customers can swap variants in the portal once **Edit Subscription Item** is on.

### Can renewals happen on roast day?

Recurpay can renew all subscriptions in a plan on a specific day or date with an anchor, a cut-off and a next order policy. The help center doesn’t discuss roasting itself.

### What discount should a coffee subscription have?

Recurpay’s coffee article calls 10–15% a best practice. That’s Recurpay’s guidance, not a tested result.

### Which Recurpay plan does a coffee store need?

Recurpay’s pricing page lists the self-serve portal, prepaid plans and the widget on Launch, and bots, upsells and Build a box on Grow. It doesn’t say which plan includes anchor dates.

**Related:** [Pet Food Subscriptions on Shopify With Recurpay](/blog/pet-food-subscriptions-shopify) · [Recurpay Notifications: Email Templates and Variables](/blog/recurpay-notifications) · [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
