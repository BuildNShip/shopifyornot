---
title: "Manage Shopify Subscriptions: Contracts, Orders, Imports"
description: "Manage Shopify Subscriptions: skip, pause or cancel contracts, fix failed payments, handle subscription orders, read analytics and import contracts by CSV."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Shopify Subscriptions", "Subscriptions", "Failed Payments", "CSV Import", "Order Management"]
keywords: ["manage shopify subscriptions", "shopify subscription contracts", "skip pause cancel subscription shopify", "import subscriptions csv"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-subscriptions-manage.webp"
    alt: "Poster-style cover for Manage Shopify Subscriptions: Contracts, Orders, Imports"
---

Once your plans are live, you need to manage Shopify subscriptions every week: skipping or pausing deliveries, fixing failed payments, fulfilling subscription orders and, if you’re switching apps, importing contracts. This guide walks through each task in the free Shopify Subscriptions app and your Shopify admin, in the order you’re likely to meet them.

Shopify Subscriptions is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions), not on paid placement.

**Steps checked against the Shopify Help Center on December 15, 2026.** Haven’t set up plans yet? Start with [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. She’s moving 60 candle subscribers from another subscriptions app, a few renewals fail each month, and one customer wants her next candle a week earlier.

## How to manage Shopify subscriptions contracts

Every subscription purchase creates a **contract** in the app. Go to **Apps > Subscriptions > Contracts**, filter by status if needed, and click a contract ([managing contracts](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-contracts)).

### 1. Edit products or frequency

Change products, bundles, quantity or delivery frequency, then click **Save**. Changing delivery frequency also changes billing frequency. A bundle added to a contract gets the plan discount only if it has the same plan.

### 2. Set or change the billing day

In the **Bills on** row of **Subscription details**, click the edit icon and choose a day or date. To remove it, deselect **Set a billing day**. Individually rescheduled orders return to the regular schedule, and skipped orders stay skipped.

### 3. Skip, resume or reschedule an order

In **Upcoming orders**, click the more actions icon beside an order, then **Skip** or **Resume**. To move a date, click **Reschedule** for one order, or **Reschedule orders** for all of them.

- A single order must stay within its billing cycle and can’t be earlier than tomorrow.
- Rescheduling all orders allows dates up to 2 years out, but not on paused or prepaid contracts.
- If the new date is within 3 days, the customer gets the payment reminder email when you save.

### 4. Pause, resume or cancel

Open a contract and click **Pause**, **Resume** or **Cancel subscription**, or select several contracts and act on them together. A cancellation can’t be undone; the customer has to buy again, which creates a new contract.

### 5. Update address and payment method

In **Shipping address**, click **Select a different address**, or **Manage addresses on customer page**. In **Payment method**, click **Send link to update card**, or **Manage payment on customer page** to **Replace card** or **Delete card**. Name and email changes in the customer profile update the contract too.

## Failed payments and low stock

In **Apps > Subscriptions > Settings > Billing attempts**, set retries, days between them, and what happens when all fail (skip, pause or cancel) for **Payment method failure** and **Not enough inventory** ([app settings](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings)).

To find customers who need a new card, go to **Customers**, click **Filters**, then **Product subscription status**, and choose **Failed payment** ([customer subscriptions](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/manage-customer-subscriptions)). Update links expire after 48 hours, so resend if a customer reports an expired link. A customer’s bank can also challenge a renewal; Shopify then emails them to confirm payment.

If a tracked product is out of stock at renewal, the order isn’t created. Filter contracts by **Inventory error**, then click **Create order** (this oversells) or restock and click **Bill contract**.

## Subscription orders in your admin

Renewals show up in **Orders** ([subscription orders](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/manage-subscription-orders)):

- **Pay-per-delivery** orders are created each cycle and fulfilled like normal orders.
- **Prepaid** orders stay **Scheduled** until each fulfillment date, then turn **Unfulfilled**. Filter by **Unfulfilled** and sort oldest first so they don’t sink. To ship early, click **Fulfill early**, then **Mark as unfulfilled**.

Editing an order doesn’t change the contract; edit the contract for future deliveries. You can’t add a new subscription product to an order or duplicate a subscription order. A prepaid order can be canceled only before any item ships; after that, refund instead, and you might need to cancel in the app too.

If a first subscription order is flagged high risk, fulfill or cancel it. Renewals fail while it stays unfulfilled.

## What customers can do themselves

Signed-in customers open the **Subscriptions** tab in their customer account to edit payment details, change the address, skip upcoming orders, pause, resume or cancel, and view past orders ([customer experience](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience)). They sign in with a 6-digit email code. They also get a reminder email 3 days before each charge. On legacy customer accounts, share the subscription management URL instead. In India, a hard-to-find cancel option can be a dark pattern; see [subscription traps](/blog/subscription-trap-rules-india-shopify).

## Analytics

The **Performance** section on the app’s home page shows **Subscriptions revenue**, **Active subscriptions**, **New subscriptions** and **Canceled subscriptions**, compared with the previous 7, 30 or 90 days ([analytics](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/analytics)). In Shopify reports, add the **Purchase option** filter or column to split subscription sales out.

## Import and export contracts by CSV

You can import contracts from a Shopify Checkout-integrated third-party app, or from Shopify Subscriptions on another store ([importing and exporting](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/import-export/importing-and-exporting)). Apps that aren’t Checkout-integrated can’t be imported.

1. Download the sample CSV and copy your old app’s export into its columns, in order.
2. Make sure customers and products already exist in Shopify; **customer_id**, **customer_payment_method_id** and **line_variant_id** must match.
3. Set **upcoming_billing_date** at least 24 hours after import, in `YYYY-MM-DDTHH:MM:SSZ` UTC format.
4. Go to **Apps > Subscriptions > Contracts**, click **Import**, then **Add file** and **Upload file**. You get a confirmation email.

To export, click **Export** on the same page.

### Common import issues

From the [troubleshooting page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/import-export/common-issues):

- **Over 10 MB:** split the file.
- **Duplicate handles:** rows whose **handle** matches an existing contract are ignored. A CSV can’t edit existing contracts.
- **Multi-line contracts:** extra rows may fill only **handle**, **line_variant_id**, **line_quantity**, **line_current_price** and the optional selling plan columns.
- **Delivery fields:** shipping contracts must leave local delivery and pickup fields blank, and pickup contracts must leave address fields blank.
- **Currency code not enabled:** the currency must be active on your store.

Bundles aren’t supported in contract CSVs.

## Migrating saved payment methods

Contracts need payment methods behind them ([migrating payment methods](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/migrating-payment-methods)). Migrating payment tokens is available on all plans with help from your subscription app developer. Migrating raw card numbers needs Shopify Plus or Enterprise and the paid Shopify Professional Services. The “slow drip” method keeps Stripe, Braintree, PayPal Express or Authorize.net as a secondary gateway for existing contracts while cards move over as customers update them, which can take months or years. Never send card data by email or SMS.

## Mistakes to avoid

- **Canceling when you meant to pause.** Cancellations can’t be undone.
- **Expiring a code to end a discount.** Codes are snapshotted onto contracts and keep applying; remove them in the app ([subscription discounts](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/subscription-discounts)).
- **Leaving high-risk first orders unfulfilled.** Renewals fail until you act.
- **Uninstalling to “start fresh.”** Plans, contracts and app discounts are deleted.
- **Changing your PayPal account casually.** Renewals tied to the old account’s billing agreements can fail.

Selling to India as well? GST on renewals is covered in [GST on Subscription Orders on Shopify](/blog/gst-on-subscription-orders-shopify).

Maya imported her 60 contracts in one CSV with billing dates two days out, then set failed payments to retry before pausing.

## FAQ

### How do I skip a subscription order on Shopify?

Open the contract in **Apps > Subscriptions > Contracts**, click the more actions icon beside the order under **Upcoming orders**, and click **Skip**.

### Can customers pause their own subscriptions?

Yes, from the **Subscriptions** tab in their customer account, if you’ve set up customer accounts.

### Can I edit existing contracts with a CSV?

No. CSV import only adds new contracts; duplicate handles are ignored.

### Why didn’t a subscription order get created?

Usually low inventory on a tracked product. Filter contracts by **Inventory error** and use **Create order** or **Bill contract**.

**Related:** [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app) · [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup) · [GST on Subscription Orders on Shopify](/blog/gst-on-subscription-orders-shopify)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
