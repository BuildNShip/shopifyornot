---
title: "Shopify Subscriptions App Review: Free Subscriptions"
description: "An independent Shopify Subscriptions app review: plans, discounts, payment gateways, theme and bundle limits, customer accounts, POS, analytics and who it suits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Shopify Subscriptions", "Subscriptions", "App Review", "Shopify Apps", "Recurring Revenue"]
keywords: ["shopify subscriptions app", "shopify subscriptions free", "shopify subscription app review", "sell subscriptions on shopify"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-subscriptions-app.webp"
    alt: "Poster-style cover for Shopify Subscriptions App Review: Free Subscriptions"
---

The Shopify Subscriptions app is Shopify’s own tool for selling products on a recurring schedule. This review covers what it does, the listing facts, the billing models it supports, who is eligible (payment gateways, themes, sales channels and bundles), what customers see, selling on POS, analytics, and the limits the docs spell out. It ends with who the app suits.

Shopify Subscriptions is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions), not on paid placement.

**Checked against the Shopify Help Center and the [Shopify Subscriptions App Store listing](https://apps.shopify.com/shopify-subscriptions) on December 15, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Regulars keep reordering the same soy candles every couple of months. She wants a “subscribe and save” option on those products without paying for a separate subscriptions tool or moving customers to another login.

## What the Shopify Subscriptions app does

According to the [Shopify Subscriptions page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions), the app lets you build and manage subscriptions without leaving your Shopify admin. You add subscriptions as a purchase option, so a product can be bought once or on a schedule. The docs list these jobs:

- Create auto-billed subscriptions that renew weekly, monthly or yearly.
- Modify, skip, pause and cancel subscription plans and contracts.
- Apply dollar amount, percentage, buy X get Y or fixed-amount discounts to subscription products.
- Display a subscription widget on your online store.
- Show subscription details on the product, cart and thank-you pages.
- Send email notifications about subscription orders.
- Track active, paused and canceled subscriptions.

You can offer more than one plan, with different frequencies and discount types, on one product or many.

## Listing facts and price

The [App Store listing](https://apps.shopify.com/shopify-subscriptions) shows one price: **Free**, with no plan table. It launched on January 31, 2024, and lists English plus 18 more languages, including French, German, Spanish, Japanese and Czech. It works with Checkout, Customer accounts, Shopify POS and Shopify Admin. The listing covers digital and physical products, with subscribe-and-save, fixed and custom pricing.

## App vs the subscriptions API

The [billing models page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/model-types) gives two routes to selling subscriptions: pick a checkout-integrated subscription app, such as this free one, or build a custom solution with the subscription API. Shopify notes the API route “requires experience in using APIs.” For most stores without a developer, the app is the practical choice.

## Billing models it supports

The same page names two billing models:

- **Pay-as-you-go:** customers pay on an ongoing basis, such as monthly or every two weeks.
- **Pre-paid:** a one-time advance payment for a set number of months.

On the orders side, Shopify calls these pay-per-delivery and prepaid orders. Prepaid orders show as one order with a **Scheduled** status until each fulfillment date ([managing subscription orders](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/manage-subscription-orders)).

When you [create a plan](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/add-edit-plans), you can set a **Percentage off**, **Amount off** or **Fixed price** discount, a weekly, monthly or yearly delivery frequency, a specific billing day, and **End after a set number of orders** (from 2 to 1,000).

## Eligibility: check this before you install

This is where the Shopify Subscriptions app rules stores in or out. From the [eligibility considerations page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/considerations):

### Payment gateways

Your store must use one of these gateways:

- **Shopify Payments**: supports automatic card updates and accelerated checkouts such as Shop Pay, Apple Pay, Google Pay or PayPal. Some stores can only use Shop Pay, and Apple Pay for subscriptions is limited to Visa and Mastercard.
- **PayPal Express**: third-party transaction fees apply if Shopify Payments isn’t on.
- **Authorize.net**: PayPal is the only wallet; Google Pay and Apple Pay aren’t supported.
- **Adyen**: limited to organizations with an existing Adyen approval, and not every Adyen payment method can bill on a recurring basis.
- **Stripe**: available only to select merchants.

Gateway availability depends on your region and the gateway’s terms. Local, manual or non-credit-card payment methods might not be available for subscriptions.

Automatic card updates with Shopify Payments are “widely supported in the United States,” with international support varying. On other gateways, customers might need to update cards by hand.

### Sales channels

Subscription products work only on the online store, Shopify POS, Shop and custom storefront channels.

### Themes

Your theme must support sections and blocks. Supported free Shopify themes are any Online Store 2.0 theme built by Shopify, the Horizon family, Debut 15.0 or later, and Brooklyn 17.0 or later. Some themes’ quick add and quick order lists don’t pass the subscription option to the cart, so the item is added as a one-time purchase or not at all.

### Bundles

The app supports full bundle subscription plans for fixed and multipack bundles, but with limits ([product bundle considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations#product-bundles)):

- Every item in the bundle is part of the recurring purchase; you can’t subscribe to just part of it.
- You can’t choose the variants of bundle items; all variants are included.
- Customized bundles with subscriptions are in early access.
- Shopify POS and Shop don’t support bundle subscriptions.
- Contract CSV import and export don’t support bundles.

### Permissions

Staff need a role with the apps and sales channels store permission to open the app.

## What customers see

At checkout, the order summary shows the frequency and the subscription discount, and customers must agree to the **cancellation policy** before they can pay ([customer experience](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience)). Installing the app adds a **Purchase options cancellation policy** to your store automatically.

The app emails customers 3 days before each recurring charge, so they can skip, update payment details, pause or cancel. From their customer account, customers can edit payment details, change the shipping address, skip upcoming orders, pause, resume or cancel, and view past orders. Sign-in uses an emailed 6-digit code, not a password.

Customers are billed the day after the subscription is due, at 10:00 am in your store’s local time ([considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations)).

## Selling subscriptions on Shopify POS

You can sell existing plans in person, but the [POS subscriptions page](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/payment-management/subscriptions) has firm requirements: Shopify POS Pro on that location, Shopify Payments, the **Checkout > Ship to customer** POS permission for staff, and a customer email and billing address (plus a shipping address for physical products). Payment must be by card or digital wallet. Gift cards, split payment, offline checkout, pickup and custom shipping rates aren’t supported for subscription orders on POS.

## Analytics

The **Performance** section on the app’s home page shows **Subscriptions revenue**, **Active subscriptions**, **New subscriptions** and **Canceled subscriptions** for a chosen timeframe, compared against the previous 7, 30 or 90 days ([analytics](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/analytics)). Active counts include paused contracts and skipped orders. Click any metric to open the full subscriptions report.

## Strengths

- **Free**, with nothing extra to pay on the listing.
- **Native**: plans live on the product page’s **Purchase options** section, and contracts sit next to your customers and orders.
- **Flexible plans**: several frequency and discount options per plan, specific billing days, and fixed-length subscriptions.
- **Customer self-service** through Shopify customer accounts, plus reminder emails before each charge.
- **Retry settings** for failed payments and low inventory ([app settings](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings)).
- **Contract CSV import** from Shopify Checkout-integrated third-party apps.

## Limits and gotchas from the docs

- **Gateway lock-in.** No supported gateway, no subscriptions.
- **Uninstalling deletes plans, contracts and app discounts.** The [app settings page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings#uninstall-shopify-subscriptions) says they’re no longer accessible.
- **Checkout wording.** Only Shopify Plus stores can edit the agreement label and consent text in the subscription disclosure; the disclosure can’t be removed on any plan.
- **Gift cards** used to pay for a subscription apply only to the first payment.
- **The order edits API doesn’t support subscriptions.**
- **Canceled contracts can’t be restored.** The customer has to buy again, which creates a new contract.

## Who the Shopify Subscriptions app suits

It suits stores on Shopify Payments (or another listed gateway) with a modern theme that want replenishment or subscribe-and-save on regular products. It suits stores that sell in person on POS Pro too. It’s a weaker fit if you rely on unsupported gateways or local payment methods, need partial bundle subscriptions, or want to rewrite the full checkout disclosure without Shopify Plus.

If you outgrow the free app and want bots, build-a-box or a cancellation flow, our [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review) walks through one paid alternative and what it costs.

Weighing the free app against paid ones? [Best Shopify Subscription Apps Compared: 7 Options](/blog/best-shopify-subscription-apps) puts seven options side by side, with what each would cost a 400-subscriber store.

## All our Shopify Subscriptions guides

- [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup)
- [Manage Shopify Subscriptions: Contracts, Orders, Imports](/blog/shopify-subscriptions-manage)

For Maya, the fit is good: Fernwood already uses Shopify Payments and a Shopify-built Online Store 2.0 theme, and her refill candles are single products, not customized bundles.

## FAQ

### Is the Shopify Subscriptions app free?

Yes. The App Store listing shows a single **Free** price. Your payment gateway’s normal fees still apply.

### Which payment gateways work with Shopify Subscriptions?

Shopify Payments, PayPal Express, Authorize.net, Adyen and Stripe. Adyen needs existing approval, and Stripe is for select merchants only.

### Can I sell subscriptions on Shopify POS?

Yes, with Shopify POS Pro on that location and Shopify Payments. Bundle subscriptions aren’t supported on POS.

### What happens if I uninstall Shopify Subscriptions?

Your plans, contracts and any discounts that use the app are deleted and no longer accessible.

**Related:** [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup) · [Manage Shopify Subscriptions: Contracts, Orders, Imports](/blog/shopify-subscriptions-manage) · [App Discounts on Draft Orders and Subscriptions](/blog/shopify-discounts-draft-orders-subscriptions)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
