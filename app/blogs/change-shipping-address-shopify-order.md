---
title: "Change the Shipping Address on a Shopify Order"
description: "How to change the shipping address on a Shopify order before or after it ships, what happens to tax, shipping and labels, and how to spot a risky request."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Orders", "Shipping", "Customer Support", "Fraud Prevention"]
keywords: ["change shipping address on shopify order", "edit shipping address shopify", "customer entered wrong address shopify", "shopify change address after fulfillment"]
readingTime: "7 min read"
cover:
    url: "/blog/change-shipping-address-shopify-order.webp"
    alt: "Poster reading “Wrong address?” beside a checklist: not shipped – edit it; label bought – void it; shipped – ask carrier; swap request – check fraud"
---

To change the shipping address on a Shopify order, open the order, click the menu in the shipping address section, choose **Edit shipping address**, correct it and click **Save**. Do it before you buy the label: once a parcel is moving, editing the order changes your records, not where the box goes.

Shopify can recalculate the tax for the new address, but it doesn’t recalculate the shipping charge. If the order has fraud coverage from Shopify Protect, changing the address removes it.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield got two emails on the same morning at Ridgeline Roasters. One customer had moved and checked out with their old apartment. Dana had already bought that label, but the box was still on her table.

The other wanted a $420 espresso grinder sent to a different state, and wrote from an email address that wasn’t on the order. Dana was about to make both changes the same way.

## First, find out where the order is

| Order stage | What to do |
| --- | --- |
| Not fulfilled, no label | Edit the address |
| Label bought, parcel still with you | Void the label, edit the address, buy a new one |
| Sent to a warehouse or fulfillment service | Contact them as well as editing the order |
| Handed to the carrier | Ask the carrier; see below |

If you need time to check something, open the menu in the order’s **Unfulfilled** section and choose [**Mark as on hold**](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments). It can’t be fulfilled until you release it.

## Edit the shipping address before you ship

From Shopify’s guide to [editing customer details](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details):

1. In your Shopify admin, go to **Orders** and open the order.
2. In the shipping address section, click the **⋯** menu, then **Edit shipping address**.
3. Correct the fields. Copy the address from the customer’s message instead of retyping it.
4. If Shopify shows an address warning or error, deal with it before you go on.
5. If the tax changes, check the difference in the **Summary** card.
6. If more is due, select **Send invoice** to ask for it now, or leave it off and collect it later.
7. Click **Save**.
8. Reply to the customer with the new address written out in full.

Staff need the **Manage order information**, **Edit orders** or **Fulfill and ship orders** permission. The billing address can’t be edited.

## What changes and what doesn’t

| | What happens |
| --- | --- |
| **Tax** | Recalculated for the new destination, on unfulfilled orders only |
| **Lower tax** | You refund the difference after saving |
| **Shipping charge** | [Not recalculated](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations) |
| **Billing address** | Stays the same |
| **A label you’ve bought** | Still has the old address |

If the new address costs more to reach, click **Edit** on the order and use [**Add shipping fee**](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/shipping-fees). Then send an invoice for the balance.

Tax can’t be changed on orders with edit restrictions. Shopify’s examples are imported orders, local delivery orders and orders paid with Shop Pay Installments.

**Selling in India?** A move to another state can switch the tax between CGST + SGST and IGST. If the GST invoice has already gone out, read [what to do when you edit an order after the invoice](/blog/edit-shopify-order-after-gst-invoice) first. If the order is going out in parts, see [one GST invoice or two](/blog/partial-shipment-gst-invoice).

## You’ve already bought the label

Shopify’s route is to [void the label](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/managing-labels/voiding-labels), change the order, then buy a new one.

1. Open the order and find the **Fulfilled** section.
2. Open the menu and click **Void shipping label**.
3. Choose a reason and click **Void label**.
4. Edit the address, buy the new label and peel off or cover the old one.

You can void a label only if it’s no more than 30 days old and has no tracking events. Labels bought with USPS First Class Mail can’t be voided. If your label came from another app or the carrier’s own site, void it there.

## The parcel has already shipped

Don’t rely on editing the order now. Call or log in to the carrier and ask whether it can redirect or return the parcel.

As an example, [USPS Package Intercept](https://www.usps.com/manage/package-intercept.htm) lets the sender stop many domestic parcels that aren’t out for delivery or delivered yet. Retail senders can bring one back or hold it at a Post Office, while only commercial senders can choose a new delivery address. There’s a fee if it works, and USPS says it isn’t guaranteed.

If the carrier can’t help, tell the customer plainly, and agree who pays to resend it if it comes back. Put that in your shipping policy so the answer is the same for everyone.

## Is the request safe?

A normal buyer mistypes a street. A thief using a stolen card may place an order with an address that looks right, then ask you to send it somewhere else. You can’t tell from tone alone, so check:

- **Did it come from the email or phone on the order?** If not, contact the customer using the details on the order, not the ones in the new message.
- **What does the fraud analysis say?** For medium- and high-risk orders, Shopify’s [fraud analysis](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis) may tell you to confirm with the customer before fulfilling.
- **How big is the change?** A missing apartment number is a fix. A new name in another state, on an expensive item, with a rush request, deserves a call.

Then think about coverage. Shopify says that [changing the shipping address after checkout voids Shopify Protect](https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/protect-order-with-shopify-protect) for that order. On a protected or expensive order, it can be safer to cancel, refund and ask for a new order with the right address. More in our [Shopify Protect guide](/blog/shopify-protect-fraud-chargebacks).

Not sure? Put the order on hold until you’ve spoken to them.

## Can customers change the address themselves?

Shopify’s address-editing steps are for you and your staff. We found no built-in option in the Help Center for a shopper to change the address on an order they’ve already placed, and for B2B orders Shopify says [customers can’t](https://help.shopify.com/en/manual/b2b/checkout-and-orders/checkout-settings).

Two things look similar but aren’t:

- Customers can edit the **default address** in their [account](https://help.shopify.com/en/manual/customers/customer-accounts). Don’t assume that fixes an open order.
- Shopify Subscriptions customers can change the address on their [subscription](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience).

An app can add this. If you try one, ask how it handles tax, fraud coverage and labels you’ve already bought.

## Catch wrong addresses at checkout

1. Go to **Settings** > **Checkout**.
2. In **Advanced preferences**, click **Address collection**.
3. Select [**Validate shipping address**](https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences) and click **Save**.

It gives its best suggestions in 20 supported countries, including the US, Canada and Australia. The UK, Germany and India aren’t on that list, so addresses there may get fewer specific suggestions. If you already use an address validation app, don’t run both.

Shopify also [checks addresses after the order is placed](https://help.shopify.com/en/manual/fulfillment/managing-orders/validating-order-address). In **Orders**, filter **Address validation** by **Has issues** each morning before you print labels. A yellow warning can be marked as valid. A red error has to be fixed.

## How Dana handles it now

For the first order, Dana voided the label, edited the address and bought a new one. For the grinder, she emailed the address on the order. The buyer replied that they hadn’t asked for any change, so nothing went out until she’d sorted it out with them.

Now her order confirmation asks people to check their address and reply the same day if it’s wrong. She filters for address issues before buying labels, and she never takes a new address from a contact that isn’t on the order.

If the order is right but the print isn’t, see [address missing or cut off on invoices](/blog/shopify-invoice-address-missing-cut-off).

## FAQ

### How do I change the shipping address on a Shopify order?

Open the order, click the menu in the shipping address section, choose **Edit shipping address**, make the change and click **Save**.

### Can I change the address after the order is fulfilled?

You can correct the record, but tax isn’t recalculated on a fulfilled order, and the label and parcel don’t change. Contact the carrier to redirect it.

### Does changing the address change the shipping cost?

No. Shopify doesn’t recalculate shipping rates when you edit an order. Add a shipping fee yourself if the new address costs more.

### Can a customer change their own address on Shopify?

We found no built-in option for an order that’s already placed. They need to contact you, unless you use an app that adds it.

### Does an address change affect chargeback protection?

Yes, on orders covered by Shopify Protect. Changing the shipping address after checkout voids that coverage.

**Related:** [Shopify Protect: Fraud Checks and Chargeback Coverage](/blog/shopify-protect-fraud-chargebacks) · [Edited a Shopify Order After the GST Invoice?](/blog/edit-shopify-order-after-gst-invoice) · [Let Customers Cancel a Shopify Order Themselves](/blog/shopify-customer-cancel-order) · [Cut “Where Is My Order?” Emails on Shopify](/blog/shopify-where-is-my-order-emails)
