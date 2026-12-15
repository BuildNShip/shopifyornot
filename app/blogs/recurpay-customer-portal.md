---
title: "Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel"
description: "How to set up the Recurpay customer portal so subscribers can skip, swap and reschedule, plus cancellation rules, minimum orders and plan-level skip limits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Customer Portal", "Churn", "Shopify Apps"]
keywords: ["recurpay customer portal", "let customers skip subscription", "subscription cancellation rules shopify", "minimum orders before cancellation"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-customer-portal.webp"
    alt: "Poster-style cover for Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel"
---

The Recurpay customer portal is where subscribers manage their own orders: skipping a delivery, swapping a product, changing the date or frequency, updating an address, ordering early or canceling. This guide shows how to add the portal to your store, what customers can and can’t do there, and how to set cancellation rules, including a minimum number of orders and limits for specific plans.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and she’s just launched coffee subscriptions. Two things worry her. First, she doesn’t want an inbox full of “I’m traveling, can you hold my next bag?” emails. Second, her subscription discount is generous, and she’d rather customers stay for a few deliveries before they can cancel. Her 3-month prepaid gift plan shouldn’t be skippable at all.

## Set up the Recurpay customer portal

The pricing page lists the self-serve customer portal on every plan, starting with Launch ([pricing](https://www.recurpay.com/pricing)).

### 1. Add the Recurpay Account Widget

The portal is added as an app block in Shopify’s theme editor ([portal setup](https://help.recurpay.com/en/articles/13285944-how-to-set-up-the-customer-portal-for-self-management)):

1. In your Shopify admin, go to **Online Store > Themes** and click **Customize** on your active theme.
2. In the page selector, go to **Checkout and Customer Accounts > Orders**.
3. Click **Add Block** or **Add Section** and select **Recurpay Account Widget**.
4. Optional: repeat for the **Profile** page so customers find it from more places.
5. Click **Save**.

### 2. Add a direct link

You can also put a **Manage Subscriptions** link in your header or footer. The URL usually looks like `https://yourstorename.recurpay.com/account/login`, with your own Recurpay store handle in place of `yourstorename` ([portal setup](https://help.recurpay.com/en/articles/13285944-how-to-set-up-the-customer-portal-for-self-management)). Renewal emails also carry a **Manage Subscription** link ([portal purchases](https://help.recurpay.com/en/articles/12673861-how-customers-can-purchase-products-from-the-manage-subscription-page)).

**For Dana:** she adds the block to Orders and Profile and puts “Manage my coffee” in the footer.

### 3. Let customers edit subscription items

Go to **Settings > Subscription policies**, open the subscription policy settings and choose the **Edit Subscription Item** option. Pick whether customers can add any product in your store or only products with subscription options ([editing items](https://help.recurpay.com/en/articles/13286943-how-to-let-customers-edit-subscription-items)). To hide certain products even when “all products” is on, the article describes an advanced option: custom JavaScript under **Settings > General > Customer portal** that filters product cards by their tags.

## What customers can do in the portal

| Action | Where in the portal | What happens |
|---|---|---|
| Skip an order | The skip option, or move the next date | The next shipment date updates; the skip is logged on the timeline ([skipping](https://help.recurpay.com/en/articles/12386480-need-a-break-how-to-skip-orders-with-ease-in-recupay)) |
| Change the next order date | **Next Order Date** > **Change Date** | Future orders shift from the new date at the same frequency ([next order date](https://help.recurpay.com/en/articles/13612262-how-to-change-the-next-order-date-via-the-customer-portal)) |
| Add, swap or change quantity | **Edit your upcoming orders**, then **Confirm** | Applies to all future renewals ([editing or swapping](https://help.recurpay.com/en/articles/5655531-how-to-edit-or-swap-products-via-the-customer-portal)) |
| Change frequency | **Subscription Frequency** > **Change** | Adjusts the interval for all future orders ([frequency](https://help.recurpay.com/en/articles/16625283-how-to-change-your-subscription-frequency-via-the-customer-portal)) |
| Update the shipping address | **Shipping Address** > **Change** | Updates the upcoming order ([address](https://help.recurpay.com/en/articles/5447787-change-the-subscription-delivery-address)) |
| Update email or phone | Contact information > **Change** | The new email can’t belong to another customer ([contact info](https://help.recurpay.com/en/articles/7435762-how-to-edit-contact-information-email-and-phone-for-the-subscriptions-from-the-customer-portal)) |
| Order now | **Need an order now?** > **Confirm** | Charged immediately, a Shopify order is created, and the next renewal shifts forward ([instant order](https://help.recurpay.com/en/articles/13612331-how-customers-can-create-an-instant-order-directly-from-the-customer-portal)) |
| Add a product | **Tailored Picks** > **Add +** | For **All future orders** or **Only for next order** ([portal purchases](https://help.recurpay.com/en/articles/12673861-how-customers-can-purchase-products-from-the-manage-subscription-page)) |
| Cancel | **Cancel Subscription**, with a reason | Future recurring orders stop ([canceling](https://help.recurpay.com/en/articles/5652600-how-to-cancel-my-subscriptions)) |

![A demo Recurpay customer portal for a coffee subscription, with Need an order now?, a skip link, Edit your upcoming orders, and Change links for frequency, next order, contact information and shipping address](/blog/recurpay/recurpay-customer-portal-1.webp)

*Image: Recurpay help center.*

The portal also shows a note that changes apply “to your next order and onwards” ([portal purchases](https://help.recurpay.com/en/articles/12673861-how-customers-can-purchase-products-from-the-manage-subscription-page)).

### Pause is merchant-only

Customers don’t see a **Pause** button. Recurpay keeps pausing in the dashboard (**Subscriptions**, then the subscription) to stop customers pausing indefinitely and forgetting about it ([pauses, skips and cancellations](https://help.recurpay.com/en/articles/13603854-managing-subscription-pauses-skips-and-cancellations)). An older FAQ says customers can pause; the April 2026 article is newer, so plan around skip and cancel.

### Payment details

The [portal setup article](https://help.recurpay.com/en/articles/13285944-how-to-set-up-the-customer-portal-for-self-management) lists updating payment methods as a portal task. From the admin side, you can also open a subscription, find **Payment Mode** and click **Change** to email the customer a payment link. That Shopify link is valid for 8 hours ([changing payment mode](https://help.recurpay.com/en/articles/7434010-how-to-change-payment-mode-and-card-details-for-a-customer)).

## Subscription cancellation rules

### Set minimum orders before cancellation

In **Settings > Subscription policies**, scroll to the **Cancellation rule** section and fill in **No. of orders required in subscription before customers can cancel** ([minimum orders](https://help.recurpay.com/en/articles/13333399-how-to-set-minimum-orders-before-cancellation)). Then save.

![Recurpay’s Cancellation rule setting with the field No. of orders required in subscription before customers can cancel](/blog/recurpay/recurpay-customer-portal-2.webp)

*Image: Recurpay help center.*

How it behaves ([cancellation rule](https://help.recurpay.com/en/articles/12681737-how-to-set-a-cancellation-rule-in-recurpay)):

- Enter **3**, and customers can cancel only after their third order has been processed.
- Leave it empty, and the cancel button shows from the start.
- The rule applies to all active and future subscriptions in your store.

The pricing page lists cancellation flows and flexible subscription policies under Grow ($19 a month), so check your plan before relying on this. Recurpay also suggests stating the minimum in your subscription terms.

### Remove skip and cancel for specific plans

The store-wide rule hits every plan. To lock only certain plans, such as prepaid or special-price ones, Recurpay offers a custom code route ([plan-level limits](https://help.recurpay.com/en/articles/14482524-remove-skip-and-cancellation-option-for-specific-plans-upto-certain-orders)):

1. Go to **Settings > General > Customer Portal**, the custom code section.
2. Find the plan’s name on the **Plans** page, or its ID in the URL.
3. Paste one of the article’s three scripts: target by plan ID, by plan name, or by plan ID until the subscription reaches a minimum order count.

The scripts remove the skip and cancel elements, such as `#js-skipSubscription` and `#js-cancelSubscription`, when the plan matches. Test on several subscriptions so it only hits the intended plan. The pricing page lists a customer portal code editor on Scale; the article doesn’t say which plan this box needs, so confirm with Recurpay.

## Mistakes to avoid

- **Promising customers a pause button.** Only you can pause; point customers to skip.
- **Setting the cancellation rule without telling customers.** It applies to existing subscribers instantly.
- **Using the store-wide rule for one plan.** For plan-specific limits, use the custom code route.
- **Allowing “all products” edits without review.** Customers could add items you don’t want on a subscription; restrict to subscription products or filter by tag.
- **Forgetting the payment link expires.** If a customer misses the 8-hour window, resend it.

## How Dana set it up

Dana added the **Recurpay Account Widget** to Orders and Profile and a footer link. Under **Settings > Subscription policies**, she allowed edits to subscription products only, so customers can swap roasts but not add mugs to a monthly order. She set the cancellation rule to 2 orders, added that to her subscription terms, and asked her developer to paste the plan-ID script for the “3-Month Coffee Gift” plan.

Afterward, she checks a test subscription to confirm the skip and cancel links are gone on the gift plan only. Each month she reads the cancellation reasons in **Analytics** ([analytics](https://help.recurpay.com/en/articles/12681844-understanding-analytics-in-recurpay)) to see whether customers leave over price or over too much coffee.

## FAQ

### Can customers skip a Recurpay subscription?

Yes. They use the skip option or move the next order date in the portal. Merchants can skip from the dashboard too.

### Can customers pause their own subscription?

No. Pause is only in the Recurpay dashboard. Customers can skip or cancel.

### How do I stop customers canceling after one order?

Set **No. of orders required in subscription before customers can cancel** in the **Cancellation rule** section of **Settings > Subscription policies**.

### Can I block cancellation on just one plan?

Yes, with custom JavaScript under **Settings > General > Customer Portal** that targets the plan by ID or name.

**Related:** [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions) · [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
