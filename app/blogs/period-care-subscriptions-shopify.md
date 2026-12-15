---
title: "Period Care Subscriptions on Shopify With Recurpay"
description: "A period care subscription Shopify guide with Recurpay: pad and liner boxes, cycle-length frequencies, product edits, rescheduling and tiered discounts."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Period Care", "Shopify Apps"]
keywords: ["period care subscription shopify", "sanitary pad subscription", "recurpay build a box", "subscription tiered discount"]
readingTime: "7 min read"
cover:
    url: "/blog/period-care-subscriptions-shopify.webp"
    alt: "Poster-style cover for Period Care Subscriptions on Shopify With Recurpay"
---

A period care subscription on Shopify has to fit each customer’s cycle, not a calendar month. One customer needs heavy-flow pads and liners every 26 days, another every 32, and anyone’s needs can change from one month to the next. This guide shows the Recurpay settings that handle a mixed box, cycle-length delivery, edits and reschedules, and rewards for subscribers who stay, and separates Recurpay’s marketing from what its help center documents.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Checked against the Recurpay help center on December 15, 2026.** For the install and basic plan form, see [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup); this post doesn’t repeat it.

## Jess’s situation

Jess Moreno runs Moonleaf Period Care, a US store selling pads in three absorbencies and panty liners. Her repeat buyers mix products differently each cycle, and several have emailed to ask whether a box could arrive a few days earlier or later. She wants customers to build their own box, receive it on a schedule close to their cycle, change it without contacting her, and get a better price the longer they stay.

## What Recurpay says works for period care

Recurpay’s [sanitary pads page](https://www.recurpay.com/subscriptions-for-sanitary-pads) describes four models. These are Recurpay’s marketing claims:

| Model on Recurpay’s page | What it claims | What the help center documents | Plan (per the pricing page) |
|---|---|---|---|
| Build your box | Customers choose “a mix of pads” based on their flow | Build a box | Grow |
| Custom Periodic Plan | Cycles “as long or as short as 21-35 days” | Several frequencies per product; customers change frequency in the portal | Launch |
| Ease to Edit | Customers change products and reschedule orders | Portal item edits and next-order-date changes | Launch includes the portal |
| Slab discount | “5% on the first order, 10% from the third and 15% from the sixth” | Tiered discounts with Recurpay Bots | Grow |

Recurpay’s page also says subscriptions make customer acquisition cost “a once-off” and raise lifetime value. That’s its pitch, not a result we’ve measured.

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists Launch at $9 a month, Grow at $19 and Scale at $99, each with a “BFCM Special: 0% transaction fee”, so the 0% may be a promotion. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and your in-app billing screen before deciding.

## How to set up a period care subscription on Shopify with Recurpay

### 1. Offer cycle-length frequencies

The 21–35 day range comes from Recurpay’s marketing page, not from a help article. The help center does show day-based frequencies, such as “every 7 days” and “Every 30 Days”. To offer several, create a plan, then click **Add frequency** inside it, or create another plan for the same product ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay), [multiple frequencies](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc)). Recurpay shows all the options on the product page.

Check in the plan form that the exact intervals you want, such as 28 days, are available before you promise them on your site.

**For Jess:** every 24, 28 and 32 days, so most customers find one close to their cycle.

### 2. Let customers build a mixed box

In **Build-A-Box**, click **Create A Box** and choose a template ([Build-A-Box guide](https://help.recurpay.com/en/articles/12518239-create-your-first-build-a-box-subscription-with-recurpay-a-quick-guide)):

- **Fixed Box:** a set number of items at a fixed price or percentage off.
- **Dynamic Box:** a bigger percentage off for more items. Only percentage discounts work here.

In **Plan Settings**, offer one-time purchase, subscription or both, and attach the plans from step 1. Then pick the products and variants allowed, uncheck any you don’t want, and save. Add the box link to your header menu so customers can find it ([header link](https://help.recurpay.com/en/articles/12679614-how-to-add-build-a-box-link-to-the-header-of-website)).

Customers fill the box, then choose a delivery interval. The **Add to Cart** button stays locked until the box has the minimum number of items ([what customers see](https://help.recurpay.com/en/articles/13223915-how-customers-see-build-a-box-on-your-store)). More detail is in [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box).

**For Jess:** a Dynamic Box with 10% off for 4 packs and 15% off for 6, across pads and liners.

### 3. Let customers change products each cycle

Under **Settings > Subscription policies**, choose **Edit Subscription Item**, and decide whether customers can pick from all products or only those with subscription options ([edit items](https://help.recurpay.com/en/articles/13286943-how-to-let-customers-edit-subscription-items)). In the portal, customers click **Edit your upcoming orders** to add a product, swap to another variant or item, or change quantity, then **Confirm** ([swaps](https://help.recurpay.com/en/articles/5655531-how-to-edit-or-swap-products-via-the-customer-portal)).

The change applies to all future renewals, not just the next one. A customer who needs extra overnight pads for one cycle should change back afterward.

### 4. Let customers move a delivery earlier or later

In the portal, customers open **Manage Subscriptions**, select the subscription, and click the date or **Change Date** under **Next Order Date**. They pick a new date and click **Update** or **Save** ([next order date](https://help.recurpay.com/en/articles/13612262-how-to-change-the-next-order-date-via-the-customer-portal)). Future orders then follow the subscription’s frequency from the new date.

Customers can also skip an order, and you can reschedule from the dashboard by clicking **Change** next to **Next Renewal** ([dashboard reschedule](https://help.recurpay.com/en/articles/7433933-reschedule-the-upcoming-order-date-from-recurpay-dashboard)). Skips and cancellations are covered in [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal).

**For Jess:** a customer whose cycle comes early moves her next box up three days, and the following boxes shift with it.

### 5. Let customers change how often their box arrives

Under **Subscription Frequency** in the portal, customers click **Change** and choose a new interval from the options you offer ([portal frequency](https://help.recurpay.com/en/articles/16625283-how-to-change-your-subscription-frequency-via-the-customer-portal)). The new interval applies to all future orders. That’s why step 1 matters: customers can only choose intervals you’ve set up.

### 6. Reward subscribers who stay with tiered discounts

Go to **Settings > Recurpay Bots** and create a bot. Under **If**, pick a condition such as **Subscribed Product** or **Subscription Amount**. Under **Then**, choose **Give discount to customer**, set the percentage and the order, and use **Add more actions** for further tiers. Switch “On” to “After” to keep a discount on every later order ([repeat-order discounts](https://help.recurpay.com/en/articles/12679880-how-to-offer-discounts-on-repeat-orders-using-recurpay-bot), [particular-order discounts](https://help.recurpay.com/en/articles/13375912-how-to-create-a-bot-that-gives-discounts-automatically-to-subscribers-on-a-particular-order)). Click **Apply**.

Bots are on Grow, and they only apply to regular subscriptions, not prepaid ones. Every bot type is in [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots).

**For Jess:** 10% on the 3rd order and 15% after the 6th, close to the example on Recurpay’s page.

## Mistakes to avoid

- **Promising intervals you haven’t created.** Customers can only switch to frequencies your plans offer.
- **Treating an item edit as a one-off.** Portal edits apply to all future renewals.
- **Stacking discounts by accident.** A box discount plus a plan discount plus a bot can add up. Test the total on a real order.
- **Expecting bots to reward prepaid plans.** Recurpay’s bot articles say prepaid subscriptions are unaffected.
- **Exposing your whole catalog to swaps.** Limit **Edit Subscription Item** to products with subscription options if you sell items that shouldn’t join a box.
- **Changing a plan to move existing subscribers.** A plan’s default frequency affects new sign-ups only ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).

## How Jess set it up

1. She created one plan for her pads and liners with every 24, 28 and 32 days, after checking those intervals in the plan form.
2. On Grow, she built a Dynamic Box with 10% off for 4 packs and 15% off for 6, linked to that plan, and added it to her header menu.
3. She turned on **Edit Subscription Item** for subscription products only.
4. She added one bot: 10% on the 3rd order, then 15% after the 6th.
5. She placed a test order through the box and checked the total with the box discount and the bot.

Afterward, she checks from a test account that changing the next order date shifts later orders, that a frequency change shows only her three options, and that the 3rd renewal gets the bot discount.

## FAQ

### Can customers set a delivery frequency to match their cycle?

They can choose from the frequencies you create, such as every 28 days, and change between them in the portal. Recurpay’s 21–35 day range is from its marketing page, so confirm your intervals in the plan form.

### Can customers mix pads and liners in one box?

Yes, with Build a box on the Grow plan. You choose which products and variants are allowed, and customers fill the box up to its item count.

### Can a customer get her box a few days early?

Yes. She can change the next order date in the portal, and later orders follow her frequency from the new date.

### How do tiered discounts work in Recurpay?

A Recurpay Bot gives a percentage off on, or after, a chosen order, with more actions for later tiers. Bots are on Grow and skip prepaid subscriptions.

**Related:** [Wine Club Subscriptions on Shopify With Recurpay](/blog/wine-club-subscriptions-shopify) · [Appstle vs Seal Subscriptions: Cheap Shopify Apps](/blog/appstle-vs-seal) · [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots)

*Jess is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
