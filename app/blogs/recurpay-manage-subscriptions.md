---
title: "Manage Recurpay Subscriptions From the Admin Dashboard"
description: "How to manage Recurpay subscriptions from the admin dashboard: edit items and prices, bulk update next order dates, create instant orders and use Shopify order tags."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Subscription Management", "Shopify Apps"]
keywords: ["manage recurpay subscriptions", "bulk update next order date", "edit subscription items", "subscription order tags shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-manage-subscriptions.webp"
    alt: "Poster-style cover for Manage Recurpay Subscriptions From the Admin Dashboard"
---

Customers can handle a lot in the portal, but some changes still land on your desk: a price you agreed by email, a code someone forgot at checkout, or a week when you can’t ship. This guide shows how to manage Recurpay subscriptions from the admin dashboard: editing items, prices, shipping and frequency, moving dates one at a time or in bulk, creating instant orders, adding discount codes, reading Shopify order tags and setting the daily renewal time.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and she’s just launched coffee subscriptions on Recurpay. Her first month brought a pile of small requests:

- A subscriber wants to switch from whole bean to ground.
- A café owner negotiated a lower per-bag price by email.
- Someone forgot the launch code at checkout.
- One customer needs beans before a trip.
- And Dana is closing the roastery for a week over the holidays, so dozens of renewals need to move.

She wants to handle all of it from the dashboard without asking anyone to cancel and resubscribe.

## Where subscriptions live in Recurpay

Almost every admin change starts the same way: click **Subscriptions** in the left sidebar, then open a **Subscription ID**. You can search by the customer’s name, email or subscription ID ([updating an address](https://help.recurpay.com/en/articles/7433877-how-to-update-a-subscription-delivery-address-in-recurpay)). The detail page shows the items, billing details, next renewal and order history. Its **Timeline** section lists recent activity, so you can confirm a change went through.

## How to manage Recurpay subscriptions, change by change

### 1. Edit, add or swap items

In the **Subscription Items** section, click **Change products**. Search to add a product, click the trash icon to remove one, or remove and add to swap. Click **Confirm** to save the change for future renewals ([editing items](https://help.recurpay.com/en/articles/6409527-edit-the-subscription-items-from-the-recurpay-dashboard)).

**Change products** isn’t available on prepaid subscriptions, because those items are locked in when the customer pays.

**For Dana:** the whole-bean-to-ground request is a swap. She removes the whole-bean variant, adds ground, and clicks **Confirm**.

### 2. Change a subscriber’s price

In **Subscription Items**, click the **Edit (pencil) icon** next to the price, enter the new amount and click **Apply** ([editing the price](https://help.recurpay.com/en/articles/7435586-edit-the-product-price-for-upcoming-orders-in-the-subscription)). This changes only this customer’s subscription. It doesn’t touch the product price in Shopify or other subscribers.

### 3. Change the shipping price

Click **View details** to expand the extra information, click the **Edit (pencil) icon** next to the shipping rate, enter a shipping method name and the new price, then click **Apply** ([editing shipping](https://help.recurpay.com/en/articles/7434789-edit-the-shipping-price-of-an-existing-subscription)). Again, only this subscription changes; your Shopify shipping profiles don’t.

### 4. Change the delivery frequency

On the subscription page, click **Change delivery frequency**, pick the new interval and click **Update frequency** ([subscription vs. plan](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)). An ongoing subscription can’t be turned into a prepaid one, or the other way round ([updating frequency](https://help.recurpay.com/en/articles/7435642-update-delivery-and-billing-frequency-of-a-subscription)).

Editing the plan instead (**Plan**, then “How frequently will they receive their order?” and **Save Plan**) only changes the default for new sign-ups. Existing subscriptions on that plan aren’t updated and have to be changed one by one.

### 5. Move one renewal date

Click **Change** next to **Next Renewal**, use **Choose date** to pick the new date and update it ([rescheduling](https://help.recurpay.com/en/articles/7433933-reschedule-the-upcoming-order-date-from-recurpay-dashboard)).

### 6. Bulk update the next order date

For a batch, stay on the **Subscriptions** list, filter it, and tick the checkbox next to each subscription. A **Bulk Actions** menu appears at the top of the table. Choose **Change Next Renewal Date**, pick the date in the calendar, check it, and click **Save Changes** or **Apply** ([bulk updating](https://help.recurpay.com/en/articles/13165407-bulk-updating-the-next-order-date-for-subscriptions)).

Recurpay processes the queue straight away. Selected subscriptions shift their next billing attempt to the new date, and later cycles continue from that point.

**For Dana:** she filters to subscriptions renewing during the shutdown week, selects them, and moves them to the day the roastery reopens.

### 7. Create an instant order

In **Order History**, click **Create an instant order** and review the popup ([instant orders](https://help.recurpay.com/en/articles/12673310-how-to-create-an-instant-order-in-recurpay)). The customer is charged straight away with their saved payment method, and a new Shopify order is created under the same customer. The next renewal date then adjusts based on the frequency. Taxes, discounts and shipping follow the subscription’s settings.

Instant orders can’t be reversed, so check the details first.

### 8. Add a discount code manually

Find the **Next Order Amount** section on the left of the subscription page, click the **dropdown arrow**, enter the code and click **Apply** ([adding a code](https://help.recurpay.com/en/articles/13431086-adding-a-discount-code-manually-to-a-subscription)). The discount is calculated on the next renewal order. The code must be active in your store, or the price won’t update.

To create a subscriber-only code, go to **Discounts** in Shopify, pick **Discount code**, and set **Purchase Type** to **Subscription** ([manual discount codes](https://help.recurpay.com/en/articles/8630550-setting-up-manual-discount-codes-for-subscriptions-on-shopify)). Then choose **Limit discount to the first payment**, **Limit discount to multiple recurring payments**, or **Discount applies to all recurring payments**, and set start and end dates.

### 9. Pause or cancel

**Pause Subscription** and **Cancel Subscription** sit at the bottom of the subscription page. Pausing asks whether to notify the customer ([pausing](https://help.recurpay.com/en/articles/7433968-pause-the-subscription-from-recurpay-dashboard)). Cancelling asks for a reason and stops renewals immediately ([cancelling](https://help.recurpay.com/en/articles/5841910-how-you-can-cancel-your-customers-subscriptions)). Pause is admin-only: customers see **Skip** and **Cancel** in the portal, not pause ([pauses, skips and cancellations](https://help.recurpay.com/en/articles/13603854-managing-subscription-pauses-skips-and-cancellations)).

## What applies now and what waits

| Change | When it takes effect |
|---|---|
| Delivery frequency, next order amount, items | Next billing cycle ([changes article](https://help.recurpay.com/en/articles/12404190-what-changes-apply-immediately-vs-at-next-billing-cycle)) |
| Shipping address | From the next order onwards |
| Manual discount code | Next renewal order |
| Bulk next order date | Processed immediately; next billing attempt moves |
| Instant order | Charged immediately; can’t be reversed |
| Plan frequency | New sign-ups only |

For prepaid subscriptions, Recurpay notes that some changes take effect at the next delivery rather than the next billing cycle.

## Using Shopify order tags

Recurpay tags its orders in Shopify automatically ([order tags](https://help.recurpay.com/en/articles/9459735-using-shopify-order-tags)):

- Every subscription order gets **Subscriptions Order**.
- The first gets **Subscriptions First Order**; later ones get **Subscriptions Recurring Order**.
- Orders with a prepaid product also get **Subscriptions Prepaid Order**.

**For Dana:** she filters Shopify orders by **Subscriptions First Order** so her packers add a welcome card and brewing guide to new subscribers’ boxes.

## Renewal time and anchor dates

Under the subscription settings, **Subscription Renewal Time** sets when the day’s renewals are processed ([renewal time](https://help.recurpay.com/en/articles/9902458-setting-subscription-renewal-time)). The gap between Start Time and End Time must be more than 2 hours and no more than 12, and it can cross midnight.

If you renew everyone on one date, that lives on the plan: **Renew all subscriptions on a specific date or day**, then **Create order only on specific date**, an anchor date, a **Next Order Policy** and a **Cut-off** ([managing renewals](https://help.recurpay.com/en/articles/9901602-managing-subscription-renewals-with-recurpay)). [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) covers that.

## Mistakes to avoid

- **Editing the plan to fix one customer.** Plan changes only reach new sign-ups.
- **Expecting to edit prepaid items.** **Change products** isn’t offered on prepaid subscriptions.
- **Applying an inactive code.** If the Shopify code isn’t active, the price won’t change.
- **Clicking instant order casually.** It charges the card at once and can’t be undone.
- **Bulk-moving without a final look.** The bulk date change runs immediately, so check the date before **Apply**.
- **Assuming customers can pause.** Only you can; point them to **Skip** instead.

## How Dana set it up

Dana worked through her list in one sitting:

1. **Swap:** **Change products**, whole bean out, ground in.
2. **Café discount:** a lower price with the pencil icon in **Subscription Items**.
3. **Forgotten code:** pasted under **Next Order Amount**, after checking it was active.
4. **Trip:** an instant order, after confirming the total with the customer.
5. **Shutdown week:** **Change Next Renewal Date** from the **Bulk Actions** menu.

Afterward, she checks the **Timeline** on a few subscriptions to confirm each change was recorded. She also filters orders in Shopify by **Subscriptions First Order** each morning. When subscribers ask to skip rather than pause, she points them to the portal, which [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal) explains.

## FAQ

### Can I change the next order date for many subscriptions at once?

Yes. Tick the subscriptions on the **Subscriptions** list, open **Bulk Actions**, choose **Change Next Renewal Date**, pick a date and apply.

### Does editing a subscriber’s price change my Shopify product price?

No. It affects only that subscription, not the product in Shopify or other subscribers.

### Can I edit items on a prepaid subscription?

No. **Change products** isn’t available on prepaid subscriptions because the items are locked in at payment.

### How do I find subscription orders in Shopify?

Filter by the tags Recurpay adds: **Subscriptions Order**, **Subscriptions First Order**, **Subscriptions Recurring Order** and **Subscriptions Prepaid Order**.

**Related:** [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal) · [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
