---
title: "Gift Subscriptions and Memberships on Shopify With Recurpay"
description: "How to sell a gift subscription on Shopify with Recurpay: prepaid gift plans, auto-expiry, memberships via customer tags, subscription-only products and stock rules."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Gift Subscriptions", "Memberships", "Subscriptions", "Shopify Apps"]
keywords: ["gift subscription shopify", "membership subscription shopify", "subscription-only products", "subscription auto-expiry"]
readingTime: "8 min read"
---

A gift subscription on Shopify sounds simple: someone pays once, and a friend gets a delivery every month. In Recurpay, it’s a prepaid plan that ends itself on time. This guide covers gift subscriptions, memberships built on customer tags, physical-plus-digital bundles, subscription-only products and inventory policies, all from Recurpay’s help center.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and she already sells a monthly coffee subscription. For the holidays she wants three new things:

- A **3-month coffee gift** that a buyer pays for once, and that stops on its own after the third bag.
- A **Ridgeline Club** membership that gives members 10% off everything in the store.
- A **Roaster’s Reserve** single-origin that’s sold only as a subscription, from small lots that can run out.

## Delivery vs billing frequency: the idea behind gift plans

Recurpay separates how often a customer gets a package from how often they’re charged. The [frequency explainer](https://help.recurpay.com/en/articles/12502855-difference-between-delivery-frequency-and-billing-frequency) puts it this way:

| | Delivery frequency | Billing frequency |
|---|---|---|
| Controls | Shipping and fulfillment | When the payment method is charged |
| Customer sees | When the box arrives | A charge on their statement |
| Standard plan | Every month | Every month (they match) |
| Prepaid or gift plan | Every month | Every 3, 6 or 12 months |

In a standard subscription the two match. For a prepaid plan, you set a short delivery cycle and a longer billing cycle. You set both on the plan page by editing its delivery and billing settings ([setting frequencies](https://help.recurpay.com/en/articles/12502799-how-to-set-delivery-and-billing-frequency-for-a-plan)).

**For Dana:** her gift ships every month but bills once for 3 months.

## How to set up a gift subscription on Shopify with Recurpay

These steps follow [A Guide to Creating Gift Subscriptions](https://help.recurpay.com/en/articles/13717997-a-guide-to-creating-gift-subscriptions). Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists prepaid plans on every plan, starting with Launch at $9 per month. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

1. **Create a plan.** In the Recurpay dashboard, click **Add Plan** in the top-right corner.
2. **Set the delivery schedule**, such as “Every month”.
3. **Set the billing interval** to a longer cycle, such as every 3 or 12 months, so the buyer pays for the whole period upfront. The billing interval must be longer than the delivery interval, or the plan won’t work as a prepaid gift.
4. **Name the plan** in **Plan Name** so it’s obviously a gift, for example “3-Month Gift Subscription”.
5. **Pick products or collections**, and enter a discount if you want one.
6. **Choose the discount type:** **Percentage off**, **Amount off** or **Fixed Price**.
7. **Set an anchor date (optional).** Under advanced settings, turn on **Renew on Specific day or date** so every subscription on the plan renews on the same day of the month.
8. **Set shipping.** Pick a shipping method or enter a custom fee in **Shipping**.
9. **Preview the plan on the widget**, then click **Save**.

![Recurpay plan editor with Collect upfront payment (Prepaid) checked and Number of orders to bill upfront set to 3, delivering every 1 month](/blog/recurpay/recurpay-gifts-memberships-1.webp)

*Image: Recurpay help center.*

In the article’s screenshot, prepaid is a **Collect upfront payment (Prepaid)** checkbox plus a **Number of orders to bill upfront** field: with 3, the customer pays for 3 orders at once.

**What the docs don’t cover:** the gift article doesn’t explain how a buyer enters a separate recipient address or a gift message. If that matters to you, test checkout on your own store or ask Recurpay before you launch.

## Make the gift end on time with auto-expiry

A prepaid gift shouldn’t keep renewing forever. Open the plan from **Plans** and scroll to **Auto cancel subscription** ([auto-expiry](https://help.recurpay.com/en/articles/12526596-how-to-set-auto-expiry-for-subscription-in-recurpay)). There are two options:

- **Do not cancel subscription automatically.** The subscription renews until the customer cancels. Use this for ongoing coffee plans.
- **Cancel subscription automatically after “X” orders.** Enter a number of orders. After the customer gets that many, Recurpay marks the subscription **Completed**, and they aren’t charged again unless they subscribe again.

![Recurpay plan Advanced settings with Auto cancellation and Renew on specific day or date toggles](/blog/recurpay/recurpay-gifts-memberships-2.webp)

*Image: Recurpay help center.*

If you leave auto-cancel off, the subscription bills indefinitely. It ends only when the customer cancels from their **Manage Subscription** page or you cancel it from the dashboard ([disabling auto-cancel](https://help.recurpay.com/en/articles/13191816-what-happens-if-you-disable-auto-cancel-subscriptions)).

**For Dana:** her 3-month gift uses **Cancel subscription automatically after “X” orders** set to 3.

## Memberships with Recurpay customer tags

The help center doesn’t describe a separate membership module. Instead, its [membership article](https://help.recurpay.com/en/articles/11929972-offer-membership-via-recurpay) uses Shopify customer tags that Recurpay keeps updated:

1. **Create a membership product** in Shopify, titled something like “Membership”.
2. **Create membership plans** in Recurpay, such as **Monthly Membership** and **Annual Membership**, and link them to that product.
3. **Learn the tags.** Recurpay updates them in real time:
   - **active**: the customer has at least one active subscription
   - **paused**: all of their subscriptions are paused
   - **halted**: all of their subscriptions are halted
   - **cancelled**: all of their subscriptions are cancelled
4. **Build a segment.** In Shopify, go to **Customers > Segments** and create a segment using the “active” tag.
5. **Add benefits.** Create a Shopify automatic discount for that segment, or restrict pages and collections by tag with theme code or an app such as [Locksmith](https://apps.shopify.com/locksmith).

Note that “active” means *any* active subscription. A customer who only subscribes to coffee would also get the tag, so members-only perks reach every subscriber, not just Club members.

## Subscription-only products

To hide **Add to Cart** and **Buy Now** ([subscription-only guide](https://help.recurpay.com/en/articles/6409447-how-to-sell-your-products-only-on-subscriptions)):

1. Activate a Recurpay plan on the product first.
2. In Shopify admin, go to **Products > All** and open the product.
3. Scroll to the bottom, check **Only allow purchase of this product as a subscription**, and click **Save**.

The checkbox appears only on products with a subscription plan. Afterwards, your live product page shows only the subscription widget.

## Inventory policies for subscription products

Under **Settings > Subscription Policies**, the **Product Inventory Policy** section offers two choices ([inventory policies](https://help.recurpay.com/en/articles/13341044-how-to-manage-inventory-policies-for-subscription-products)):

- **Continue selling when out of stock.** Renewals still charge, and Shopify holds the order as unfulfilled until you restock.
- **Deny selling when out of stock.** A renewal for a product at zero stock is paused. When you restock in Shopify, Recurpay’s **Smart Retry System** tries the order again automatically.

It’s a global policy, so it applies across your subscription products, not per product.

## Physical plus digital bundles

The [bundle article](https://help.recurpay.com/en/articles/11801158-physical-digital-product-bundle) covers a recurring digital product sold alongside a one-time physical product in the same cart. This needs a developer: you fetch the digital product’s selling plan ID through [Recurpay’s API](https://docs.recurpay.com/reference/getting-started-with-your-api) and override **Add to Cart** with custom JavaScript that adds both items to `cart/add.js`. [Recurpay for Developers: Headless, Mobile Apps and API](/blog/recurpay-headless-api) covers that pattern.

## Mistakes to avoid

- **Matching billing to delivery on a gift plan.** If billing isn’t longer than delivery, the plan isn’t prepaid.
- **Forgetting auto-expiry.** Without **Cancel subscription automatically after “X” orders**, a gift keeps billing until someone cancels.
- **Editing the plan to fix live subscribers.** Changing a plan’s default frequency affects new sign-ups only. Existing subscriptions have to be changed one by one ([plan vs subscription frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Looking for the subscription-only checkbox too early.** It shows only after a plan is active on the product.
- **Treating “active” as a member flag.** It covers every subscriber, not just people on the membership plan.

## How Dana set it up

1. **Gift plan.** Dana created “3-Month Gift Subscription”: delivery every month, billed for 3 orders upfront, a fixed price, and auto-cancel after 3 orders.
2. **Anchor date.** She turned on **Renew on Specific day or date** so every gift ships around the same day, which keeps her roasting schedule simple.
3. **Membership.** She created a “Ridgeline Club” product with monthly and annual plans. Because coffee subscribers also carry the “active” tag, she decided to treat the 10% discount as a perk for all subscribers and say so on the Club page.
4. **Roaster’s Reserve.** She checked **Only allow purchase of this product as a subscription**, and set the inventory policy to **Deny selling when out of stock** so nobody is charged for a lot that’s sold out.

**What she checks afterward:** that the first gift orders show as prepaid with three deliveries, that gifts move to **Completed** after the third order, that the Club segment in Shopify fills up as people subscribe, and that paused Reserve renewals go through again after a restock.

## FAQ

### Can a gift subscription renew after it ends?

Not if you use **Cancel subscription automatically after “X” orders**. Recurpay marks it **Completed**, and the customer isn’t charged again unless they subscribe again.

### Is billing frequency the same as delivery frequency?

Usually. They differ only on prepaid plans, where billing is the longer cycle.

### Does Recurpay have a dedicated membership feature?

The help center describes memberships as plans on a membership product, plus Shopify customer tags (active, paused, halted, cancelled) that you use for segments and discounts.

### What happens to a renewal when a product is out of stock?

That depends on your **Product Inventory Policy**. Renewals either continue and wait as unfulfilled orders, or they pause and retry automatically after you restock.

**Related:** [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
