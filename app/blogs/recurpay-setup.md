---
title: "Set Up Recurpay: Plans, Frequencies and Go-Live Checklist"
description: "A step-by-step Recurpay setup guide: install the app, enable the widget, create prepaid or ongoing plans, set frequencies, anchor dates, shipping and go live."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Subscription Plans", "Shopify Apps"]
keywords: ["recurpay setup", "create subscription plan recurpay", "prepaid vs ongoing subscription", "subscription anchor date shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-setup.webp"
    alt: "Poster-style cover for Set Up Recurpay: Plans, Frequencies and Go-Live Checklist"
---

This Recurpay setup guide takes you from install to your first live subscriber: checking your gateway, turning on the widget, creating a plan, choosing prepaid or ongoing billing, adding frequencies, discounts, anchor dates, shipping and auto-expiry, then running Recurpay’s go-live checklist.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** Still deciding? Read the [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review) first.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She’s adding coffee subscriptions: customers should be able to get a bag every 2 weeks or every month at 10% off, and she wants a 3-month prepaid option she can sell as a gift. She roasts subscription batches at the start of each month, so she’d like monthly renewals to land on the same day.

## Before you start

Shopify only allows third-party subscription apps on certain gateways: Shopify Payments, PayPal Express, Authorize.net, Adyen, or Stripe (only for some merchants). If you’ll activate one later, Recurpay suggests Shopify Payments in test mode for now ([requirements](https://help.recurpay.com/en/articles/8942805-shopify-subscription-requirements)).

**For Dana:** she’s on Shopify Payments, so she can go ahead.

## Recurpay setup, step by step

### 1. Install the app

In your Shopify admin, open the App Store, search for “Recurpay Subscriptions”, click **Install**, review the permissions page and click **Install App** ([install guide](https://help.recurpay.com/en/articles/12332288-getting-started-with-recurpay-how-to-install-the-app)). You land in the Recurpay dashboard, where onboarding asks for your industry and helps you activate the widget. Recurpay creates starter plans based on your industry, which you can edit ([installing Recurpay](https://help.recurpay.com/en/articles/12648349-how-to-install-recurpay-subscriptions-on-your-shopify-store)).

### 2. Enable the Recurpay Widgets app embed

Go to **Online Store > Themes**, click **Edit theme**, open **App embeds**, find **Recurpay Widgets**, toggle it on and click **Save** ([app extension](https://help.recurpay.com/en/articles/16647103-how-to-enable-the-recurpay-widgets-app-extension-on-your-shopify-store)). No theme code changes are needed. Then preview a product that’s in a plan and confirm the widget shows.

Older articles also describe a widget status toggle inside the Recurpay dashboard (**Settings > Widgets**) that sends you to the theme customizer ([enabling the widget](https://help.recurpay.com/en/articles/12649177-how-to-enable-recurpay-widget)). If the widget is missing, check both.

### 3. Create a plan

From the dashboard, click **Plans**, then **Add Plan** ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)). To edit one of the starter plans instead, click its plan ID.

### 4. Choose ongoing or prepaid

Under **Delivery and billing**, set how often customers receive their order. For an **ongoing** plan, the billing frequency matches the delivery frequency automatically. For a **prepaid** plan, also check **Collect upfront payment (Prepaid)** and enter the **Number of orders to bill upfront** ([prepaid vs ongoing](https://help.recurpay.com/en/articles/5854633-how-to-create-a-subscription-plan-prepaid-plan-vs-ongoing)).

![The Recurpay plan form with a 1 month frequency, a 5% discount, a plan name and description, and Collect upfront payment (Prepaid) set to 2 orders](/blog/recurpay/recurpay-setup-1.webp)

*Image: Recurpay help center.*

| | Ongoing | Prepaid |
|---|---|---|
| Customer pays | Each cycle | Upfront for a set number of orders |
| Billing frequency | Matches delivery automatically | Longer than delivery (for example, ships monthly, bills every 6 months) |
| Renews | Until the customer cancels | Not charged again until renewal |
| Good for | Everyday refills | Gifts, fixed-term plans |

The [delivery vs billing explainer](https://help.recurpay.com/en/articles/12502855-difference-between-delivery-frequency-and-billing-frequency) covers the difference in more depth.

### 5. Add more frequencies

You have two routes. Inside a plan, click **Add frequency** to offer another delivery and billing option ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)). Or create a second plan for the same product with a different frequency; Recurpay shows both as options on the product page ([multiple frequencies](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc)).

**For Dana:** one plan with two frequencies, every 2 weeks and every month.

### 6. Name and describe the plan

Customers see the name and description on the product page. Recurpay recommends clear names such as “Monthly Coffee Subscription” and a description that says whether it’s prepaid or ongoing, whether shipping is included, and whether customers can modify or cancel ([naming plans](https://help.recurpay.com/en/articles/13191962-how-to-name-and-describe-your-subscription-plan-for-customers)).

### 7. Add products and collections

In the product selection area, pick products or collections; you can add several at once and offer the plan at the product or variant level ([adding products](https://help.recurpay.com/en/articles/12508142-how-to-add-products-and-collections-to-a-subscription-plan)). Only active products work. To hide a product from your storefront, keep it active and remove it from the Online Store sales channel.

### 8. Add a discount

Under the delivery and billing settings, enter a percentage, such as 10 for 10% off ([plan discounts](https://help.recurpay.com/en/articles/12508169-how-to-add-discounts-to-a-subscription-plan)). The coffee use case calls 10–15% a common choice ([coffee brands](https://help.recurpay.com/en/articles/5409834-offering-subscriptions-for-coffee-brands)).

### 9. Set an anchor renewal date (optional)

Under **Advanced settings**, turn on **Renew all subscriptions on a specific date or day** and pick the date ([anchor dates](https://help.recurpay.com/en/articles/6649450-creating-an-anchor-date-on-a-subscription-plan)). Then set ([renewal date](https://help.recurpay.com/en/articles/13168539-how-to-set-the-renewal-subscription-date-in-the-subscription-plan)):

- **Cut-off period (days):** subscriptions created before the cut-off join the upcoming renewal; later ones move to the next cycle.
- **Next order policy:** create the first order immediately at signup, or wait for the next anchor date.

![Recurpay’s Renew on specific day setting with date picker, Cut-off period (days) and If cut-off is not met fields](/blog/recurpay/recurpay-setup-2.webp)

*Image: Recurpay help center.*

### 10. Set the shipping fee

Scroll to the last section, **Shipping for subscription orders**, and choose a **custom shipping rate** (a fixed fee for every subscription order) or **free shipping** ([shipping options](https://help.recurpay.com/en/articles/13752278-how-to-set-up-subscription-shipping-within-the-recurpay-plan-free-vs-custom-rate)). This overrides your Shopify shipping for those orders and locks in for renewals. Recurpay asks you to contact support after choosing either so they can confirm the setup on their end.

### 11. Decide on auto-expiry

Under **Auto cancel subscription**, pick **Do not cancel subscription automatically** or cancel after a set number of orders ([auto-expiry](https://help.recurpay.com/en/articles/12526596-how-to-set-auto-expiry-for-subscription-in-recurpay)). After the last order, the subscription is marked **Completed** and isn’t charged again unless the customer re-subscribes. With auto-cancel off, subscriptions renew until the customer cancels in their portal or you cancel from the dashboard ([disabling auto-cancel](https://help.recurpay.com/en/articles/13191816-what-happens-if-you-disable-auto-cancel-subscriptions)).

### 12. Preview and save

Preview the plan on the widget, then click **Save** (or **Update Plan** for an existing plan). To pull a plan later, open it and use **Click to deactivate**; existing subscriptions continue, but no one new can subscribe ([deactivating](https://help.recurpay.com/en/articles/5856716-how-to-deactivate-a-plan)).

### 13. Turn on the renewal reminder

Go to **Settings > Notifications**, open **Before Subscription Renewal** under **Customer notifications**, and set **Days Before** (1 day by default) ([renewal notifications](https://help.recurpay.com/en/articles/12391118-automatic-renewals-renewal-notifications-in-recurpay)).

## The go-live checklist

Recurpay’s [go-live checklist](https://help.recurpay.com/en/articles/12649619-recurpay-go-live-checklist) has three checks:

1. At least one active plan with the right products, frequency, optional discount and optional auto-cancel rule.
2. The widget is enabled and appears on product pages.
3. A live test order with your real payment method, then a check under **Recurpay > Subscriptions** that the subscription was created.

## Mistakes to avoid

- **Editing a plan to change existing subscribers.** A plan’s default frequency affects new sign-ups only; edit current subscriptions individually ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Adding draft products.** Plans only take active products.
- **Forgetting the support check on shipping.** Recurpay asks you to confirm custom or free shipping with them.
- **Leaving auto-cancel off on a fixed-term plan.** A 3-month gift should end itself.
- **Skipping the live test.** It’s the only way to confirm checkout and plan creation work together.

## How Dana set it up

Dana edited the starter plan into “Coffee Subscription”: ongoing, every 2 weeks and every month, 10% off, both her whole-bean bags added. She anchored renewals to the 1st with a 3-day cut-off and chose to create the first order immediately. She made a second plan, “3-Month Coffee Gift”, set to every month with **Number of orders to bill upfront** at 3 and auto-cancel after 3 orders.

After a live test order, she checks **Subscriptions** for the new record, confirms the renewal reminder is on, and emails Recurpay about her custom shipping rate as the help center asks.

## FAQ

### What’s the difference between prepaid and ongoing in Recurpay?

Ongoing bills every cycle until the customer cancels. Prepaid charges upfront for a set number of orders, set in **Number of orders to bill upfront**.

### Can one product have several subscription frequencies?

Yes. Use **Add frequency** inside the plan, or create another plan for the same product with a different frequency.

### How do I make every renewal fall on the same day?

Turn on **Renew all subscriptions on a specific date or day** under **Advanced settings**, then set a cut-off period and next order policy.

### Does deactivating a plan cancel current subscribers?

No. Existing subscriptions continue; the plan just stops accepting new subscribers.

**Related:** [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review) · [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget) · [Gift Subscriptions and Memberships on Shopify With Recurpay](/blog/recurpay-gifts-memberships)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
