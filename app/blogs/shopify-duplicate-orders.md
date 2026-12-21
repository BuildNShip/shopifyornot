---
title: "Duplicate Orders on Shopify: Spot, Check and Cancel Them"
description: "Shopify duplicate orders minutes apart? Check whether both were paid, hold the shipment, ask the customer, then cancel the right one and refund it correctly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Order Management", "Refunds", "Shopify Flow", "Fraud Prevention"]
keywords: ["shopify duplicate orders", "customer ordered twice shopify", "cancel duplicate order shopify", "shopify customer charged twice"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-duplicate-orders.webp"
    alt: "Poster reading “Same order twice?” beside a checklist: order 1 – 2:04 pm; order 2 – 2:06 pm; ask – which one?; then – cancel one"
---

If the same customer has placed two matching orders minutes apart, put both on hold, check whether both were paid, and ask which one they want before you cancel anything. Then cancel the extra order with a full refund and let the stock go back.

Most Shopify duplicate orders are accidents, but some aren’t. A person may want one parcel at home and one at their mother’s. A two-line email costs less than guessing wrong.

**Steps checked against Shopify’s help pages on [order statuses](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status), [canceling orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) and [holds](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments) on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee. On Sunday night a customer ordered two bags of espresso for $38. Six minutes later the same name ordered the same two bags, this time for $34.20 with a welcome code.

Dana had already printed both labels when the email came: “I think I ordered twice. Have you charged me twice?”

She had. She’d also have shipped four bags to someone who wanted two.

## Are they really duplicates?

Open both orders side by side.

| Compare | Points to an accident | Points to two real orders |
| --- | --- | --- |
| Items | Same products and quantities | Different items or sizes |
| Address | Same | Different name or address |
| Time | Minutes apart | Days apart |
| Discount | Second order has a code the first didn’t | Both the same |

A second order with a discount code is a common story: they paid, remembered the code, and started again. The customer probably wants to keep the cheaper one.

## Was the customer charged twice?

Look at the **payment status** on each order.

| Status | What it means | What to do |
| --- | --- | --- |
| **Paid** on both | You took both payments | Refund one |
| **Authorized** | The card is approved, but you haven’t taken the money | Cancel the extra one without capturing it |
| **Payment pending** | Not guaranteed yet, or a manual method such as cash on delivery | Wait, or ask. Don’t treat it as paid |
| **Expired** or **Voided** | Payment wasn’t collected | Nothing to refund |

For the detail, scroll to the order’s **Timeline** and [open the payment event](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details).

### Two charges on the bank app, one order in Shopify

This is usually a hold, not a second payment. Banks show an authorization as a pending charge, and Shopify says it can stay on a statement for [up to 30 days](https://help.shopify.com/en/manual/payments/payment-authorization), even after an order is canceled. The bank releases it, and you can’t speed that up.

If you find no second order, look in **Orders > Abandoned checkouts** for a [failed attempt](https://help.shopify.com/en/manual/checkout-settings/troubleshooting-checkout-payments) at the same time. If the customer paid through a provider such as PayPal, check that provider’s dashboard too.

If the charge has settled and there’s still only one order, ask your payment provider to trace it.

## Step 1: Stop both from shipping

1. Open each order.
2. In the **Unfulfilled** section, click the menu icon, then **Mark as on hold**.
3. Choose a reason and click **Mark as on hold**.

Held orders [disappear from your **Unfulfilled** list](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments). That stops you packing them, and it also makes them easy to forget. Save a view filtered by **On hold**, and look at it daily. If a warehouse ships for you, message them too.

## Step 2: Ask before you cancel

> Hi [name], we received two orders from you a few minutes apart: #2051 for $38 and #2052 for $34.20, both for two bags of espresso. Did you mean to order twice? If not, we’ll keep #2052, since it has your discount, and refund #2051 in full. Both are on hold until you reply. If we don’t hear from you by [day], we’ll [what you’ll do].

For identical orders to one address, a safe default is to ship one and keep the other on hold.

If they meant to order twice and want one parcel, you can pack both together. If they want one bill, see [combining two orders into one invoice](/blog/combine-shopify-orders-one-invoice).

## Step 3: Cancel the extra order

Which one should you keep?

- **One has a better price or free shipping:** keep that one. The customer would ask for it anyway.
- **One has the right address or a gift note:** keep that one.
- **One is already packed or partly shipped:** keep that one. Shopify can’t cancel a [partly fulfilled order](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders).
- **No difference:** keep the older one, so it doesn’t lose its place in the queue.

Then cancel the other:

1. Open it and click **More actions > Cancel order**.
2. Under **Refund payment**, choose **Original payment method**.
3. Pick a reason, and write “Duplicate of #2052” in **Staff note**.
4. Leave **Restock inventory** selected, since nothing has shipped.
5. Leave **Send a notification to the customer** selected.
6. Click **Cancel order**.
7. Release the hold on the order you kept.

Things to know first:

- **You don’t get the card fee back.** Shopify says [transaction fees aren’t returned](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) on a refund.
- **Void any label** you bought for it.
- **Cancel one at a time.** With the bulk action, the refund choice might not appear, and Shopify warns that orders can be refunded straight away, even ones you’ve already refunded.
- **Don’t delete it.** A canceled order is your record of what happened.

If both have already shipped, you can’t cancel. Offer to take one back as a [return](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns).

Shopify advises [refunding a double charge right away](https://help.shopify.com/en/manual/payments/chargebacks/preventing-chargebacks) and letting the customer know, to prevent a chargeback. “Duplicate” is one of the [reasons a chargeback can carry](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-reasons).

## Catch Shopify duplicate orders automatically

Shopify Flow has a template called **Hold orders if customer placed more than 1 order in last 24 hours**. When an order is created, it looks for others from the same customer in the last day. If it finds any, it [puts all of them on hold](https://help.shopify.com/en/manual/shopify-flow/reference/actions/get-order-data).

Shopify’s [example of the same idea](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/advanced-workflows) also adds tags, which makes the orders easy to filter.

Before you turn it on:

- **Decide who checks the holds.** Someone has to release them every day, or good orders sit still.
- **Know what it can miss.** It looks at the customer, so someone who used a different email the second time may not match.
- **Try a softer version.** Swap the hold for a tag such as `possible-duplicate`, then check that view before packing. Our guide to [tagging orders with Flow](/blog/shopify-flow-tag-customers-orders) shows how.

We haven’t run this template on a live store. Test it with two small orders of your own.

If you’d rather not use Flow, look down the customer column for repeat names before you print labels.

## When it isn’t an accident

Several orders in a row can also be someone testing stolen cards or reselling your stock. Slow down if you see:

- different cards or names going to one address;
- one customer with several failed payments and then a success; or
- a medium or high fraud risk on the order.

Open the [fraud analysis](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis) in the order’s **Conversion** section before you decide. Our post on [fraud checks and chargebacks](/blog/shopify-protect-fraud-chargebacks) covers what comes next.

## Cash on delivery and India

With cash on delivery, both orders show **Payment pending**, so nothing has been paid twice. The risk is shipping two parcels and having one refused. Call or message the customer before dispatch.

When you cancel an unpaid order, check that its payment status changes to **Voided**. For what a canceled order does to your tax records, see [cancelled COD orders in your GST report](/blog/gst-pro-cancelled-cod-orders-report).

## Make double orders less likely

We didn’t find a Shopify setting that blocks a second identical order. These help instead:

- **Show the discount before checkout,** so nobody has to start again to use it.
- **Let customers ask to cancel.** With [cancellation requests](/blog/shopify-customer-cancel-order) on, they can flag the extra order themselves.

## How Dana handles it now

Dana put both orders on hold and wrote to the customer. They wanted one order, with the discount. She canceled #2051, refunded $38, voided its label and shipped #2052 on Monday.

Now a Flow workflow tags any second order within 24 hours, and she looks at that view before printing labels. Her welcome code is in the bar at the top of the store, where people see it before they pay.

## FAQ

### Why did my customer’s order go through twice on Shopify?

Often they ordered again to add a code or fix a detail, or weren’t sure the first one worked. Compare the times, items and payment status on both orders.

### How long does the refund take?

It depends on the customer’s bank, so don’t promise a date. If the payment was only authorized, there’s no refund, and the hold drops off by itself.

### Should I cancel duplicates without asking?

It’s better to ask, even when they look identical. Hold both, give the customer a day to answer, and say what you’ll do if they don’t.

### Will canceling put the stock back?

Yes, if you leave **Restock inventory** selected. Turn it off only if the items can’t be sold.

**Related:** [Let Customers Cancel a Shopify Order Themselves](/blog/shopify-customer-cancel-order) · [Combine Two Shopify Orders Into One Invoice](/blog/combine-shopify-orders-one-invoice) · [Shopify Protect: Fraud Checks and Chargeback Coverage](/blog/shopify-protect-fraud-chargebacks) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders)
