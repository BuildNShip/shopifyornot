---
title: "How to Set Up Subscriptions on Shopify, Step by Step"
description: "How to set up subscriptions on Shopify with the free app: check eligibility, create a subscribe and save plan, add the subscription widget, settings and POS."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Shopify Subscriptions", "Subscriptions", "Subscribe and Save", "Theme Setup"]
keywords: ["how to set up subscriptions on shopify", "create subscription plan shopify", "subscribe and save shopify", "shopify subscription widget"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-subscriptions-setup.webp"
    alt: "Poster-style cover for How to Set Up Subscriptions on Shopify, Step by Step"
---

This guide shows how to set up subscriptions on Shopify with the free Shopify Subscriptions app: checking you’re eligible, creating a subscribe-and-save plan, attaching it to products, adding the subscription widget to your theme, and turning on the customer and staff settings. It finishes with selling subscriptions on Shopify POS.

Shopify Subscriptions is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions), not on paid placement.

**Steps checked against the Shopify Help Center on December 15, 2026.** Still deciding? Read the [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app) first.

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. She wants customers to get 10% off when they subscribe to her best-selling soy candle every 2 months, and she wants them to manage it themselves rather than emailing her to skip a delivery.

## Before you start

- **Payment gateway.** You need Shopify Payments, PayPal Express, Authorize.net, Adyen or Stripe. Adyen is limited to organizations with existing Adyen approval, and Stripe is for select merchants only ([eligibility considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/considerations#supported-subscription-product-payment-gateways)).
- **Theme.** It must support sections and blocks. Shopify-built Online Store 2.0 themes, Horizon themes, Debut 15.0+ and Brooklyn 17.0+ are supported ([theme compatibility](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/considerations#theme-compatibility)).
- **Permissions.** Staff need the apps and sales channels store permission.
- **Channels.** Subscriptions sell only on the online store, Shopify POS, Shop and custom storefronts.

## How to set up subscriptions on Shopify

### 1. Install the app

Install [Shopify Subscriptions](https://apps.shopify.com/shopify-subscriptions) from the App Store. The listing shows it as free.

### 2. Create a subscription plan

From your Shopify admin, go to **Apps > Subscriptions**, click **Plans**, then **Create plan** ([creating plans](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/add-edit-plans)):

1. Enter a **Title**. Customers see it on your product pages, so “Subscribe and save” is clearer than an internal code.
2. Add notes for staff in **Internal description**.
3. In **Products**, search or browse for products or product bundles.
4. Under **Discount and frequency options**, pick a **Discount type** (**Percentage off**, **Amount off** or **Fixed price**) and enter the amount.
5. In **Delivery frequency**, enter a number and choose weekly, monthly or yearly.
6. Optional: check **Set a specific billing day** to charge on the same weekday or date each cycle.
7. Optional: check **End after a set number of orders** and enter a total from 2 to 1,000. The first order counts and skipped orders don’t. After the last order, the status changes to **Expired** and the customer gets an email.
8. Optional: click **Option** to add more frequencies or discounts to the same plan, such as every month and every 2 months.
9. Click **Save**.

### 3. Or create a plan from the product page

You can also work from **Products**. Open a product, and in **Purchase options** click **Purchase option**. Pick a plan under **Choose existing**, or click **Create new** (or **Shopify Subscriptions** if you have more than one purchase options app). A plan made this way applies only to that product at first; you can add it to others later.

![The Shopify Subscriptions dialog on a product page, with Title, Internal description, Discount and delivery, Delivery frequency, Delivery interval and Percentage off fields](/blog/shopify-apps/shopify-subscriptions-setup-1.webp)

*Image: Shopify Help Center.*

### 4. Choose subscription-only or both

On the product page, check **Only sell this product as a subscription** to hide the one-time option, or leave it unchecked to offer both ([setting up subscriptions](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/setup)). Subscription-only products can be sold only on the Online Store channel.

### 5. Add the subscription widget to your theme

For Online Store 2.0 and theme-block themes ([display subscriptions](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/setup#display-subscriptions-on-online-store)):

1. Go to **Online Store** and click **Edit theme**.
2. Open a product template, or create a new one.
3. Under **Product information**, click **Add block** and select **Subscription widget**.
4. Style it to match your theme, then click **Save**.

Make sure **Subscription widget** under **App embeds** is toggled off on these themes so the block displays correctly. On vintage Debut or Brooklyn, add `<div class="subscriptions_app_embed_block"></div>` to **product-template.liquid** through **Edit code**, then turn on **Subscription widget** under **App embeds**.

### 6. Review the cancellation policy

Shopify adds a **Purchase options cancellation policy** automatically and links it at cart and checkout. Customers must agree to it before paying. If you leave it blank, a default template is shown, so [edit your store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos#add-or-generate-store-policies) to write your own ([adding a subscription policy](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/setup#add-subscription-policy)).

### 7. Add subscription management for customers

Go to **Settings > Checkout**, click **Edit** next to your configuration, click the Apps icon and search for **Subscriptions** ([management options](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/setup#customer-subscription-management)). Then add any of these blocks:

- **Subscription management** → **Accounts**: a dedicated page. Click **Add to menu** to link it in the customer account menu.
- **Order action button** → **Orders and Order status**: a manage button on order pages.
- **Manage subscription link** → **Thank you**: a link after purchase.

Click **Save** after each.

### 8. Set billing retries

In **Apps > Subscriptions > Settings**, under **Billing attempts**, set **Number of retry attempts**, **Days between payment retry attempts** and **Action when all retry attempts have failed** (skip, pause or cancel) separately for **Payment method failure** and **Not enough inventory** ([app settings](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings)).

### 9. Check notifications

In **Settings > Notifications**, the **Subscriptions** sections under **Customer notifications** and **Staff order notifications** let you turn each email on or off. They’re on by default and save automatically.

### 10. Check translations

Plans are translated automatically into supported languages you’ve added, such as French, when you save them ([translations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/translate-subscription-plans)). If you add a language later, re-save every plan to generate it. Saving overwrites any plan title translations you imported.

### 11. Optional: sell on Shopify POS

You need Shopify POS Pro on the location, Shopify Payments, and the **Checkout > Ship to customer** permission for staff ([POS subscriptions](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/payment-management/subscriptions)). In POS, tap **Add tile**, then **App**, then **Add** next to **Shopify Subscriptions**, and **Save**. To sell, add the product, tap it and tap **Subscriptions**, pick a plan, add a customer and addresses, then take a **Card** payment after the customer reviews the policy.

## Store-wide subscription discounts

Plan discounts live inside the app. For codes, the **Purchase type** section in **Discounts** can limit amount off, buy X get Y and free shipping discounts to subscriptions ([subscription discounts](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/subscription-discounts)). For app-based discounts, see [App Discounts on Draft Orders and Subscriptions](/blog/shopify-discounts-draft-orders-subscriptions).

## Mistakes to avoid

- **Leaving quick add on.** In some themes, quick add and quick order lists add the item as a one-time purchase. Turn off **Quick add** for collection sections that show subscription products.
- **Keeping the app embed on with the block.** On Online Store 2.0 themes, the **Subscription widget** app embed should be off.
- **Forgetting the policy.** A blank policy shows Shopify’s template to customers.
- **Expecting a code to stop applying.** Discount codes saved on a contract keep applying after you expire the code. Use **Recurring payments for subscriptions** to limit cycles.
- **Planning partial bundles.** Bundle subscriptions must include every item, and POS and Shop don’t support them.

Maya set up one plan, “Subscribe and save 10%,” with two options (every month and every 2 months) and added the account page and thank-you link.

For a sign-up offer, see [discounting only the first order](/blog/shopify-subscription-first-order-discount). Before a price change, see [raising prices](/blog/shopify-raise-prices-without-losing-customers).

## FAQ

### How do I add subscribe and save to a Shopify product?

Create a plan in **Apps > Subscriptions > Plans** with a **Percentage off** discount, then add it in the product’s **Purchase options** section.

### Where does the subscription widget go?

In the theme editor, under **Product information** on a product template, add the **Subscription widget** block.

### Can a product be sold only as a subscription?

Yes. Check **Only sell this product as a subscription**. Those products sell only on the Online Store channel.

### Do I need Shopify Payments?

Not online; four other gateways are supported. Selling subscriptions on Shopify POS does require Shopify Payments.

**Related:** [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app) · [Manage Shopify Subscriptions: Contracts, Orders, Imports](/blog/shopify-subscriptions-manage) · [App Discounts on Draft Orders and Subscriptions](/blog/shopify-discounts-draft-orders-subscriptions)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
