---
title: "Shopify Orders Without an Email: What Customers Miss"
description: "A Shopify order with no email address means no shipping updates and no easy account access. See what customers miss, how to add an email and how to require one."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Checkout", "Notifications", "Customer Accounts", "Order Management"]
keywords: ["shopify order no email address", "shopify require email at checkout", "shopify phone number checkout", "add email to shopify order"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-orders-without-email.webp"
    alt: "Poster reading “No email on order?” beside a checklist: receipt – not emailed; phone – check; email – add it; then – resend"
---

A Shopify order with no email address usually means the customer checked out with a phone number, or someone on your team created the order without one. That customer gets no order emails. At best they get one text confirming the order, and nothing when it ships.

You can fix one order by adding an email to it. To stop it happening, set your checkout’s contact method to **Email**. If you also need a phone number, make the one in the shipping address required.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee online and at a Saturday market stall. A regular customer ordered two bags on her website and typed a phone number, because it was quicker. Dana shipped the order the same day.

On Thursday the customer called. No shipping email, no tracking link, and no way into an account. The customer thought the order had been forgotten. It was already on the porch.

## Why a Shopify order has no email address

- **Your checkout lets people choose.** With **Phone number or email** selected, the customer [picks one or the other](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options).
- **Staff created the order.** A draft or in-person order may have been made without a customer, or with only a name.
- **An app or import created it.** The order carries only what the other system sent.

To see which it was, open the order and look at the customer’s contact details and the **Timeline**.

## What a phone-only customer misses

| Message or feature | With an email | Phone number only |
| --- | --- | --- |
| Order confirmation | Email | One text, in supported countries |
| Shipping confirmation and tracking updates | Email | Not sent by text |
| Cart reminder after leaving checkout | Possible | [Not possible](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications) |
| Customer account | Yes | No, an account needs an email |
| Shop Pay | Yes | No, not with only a phone number |
| Invoices sent by email from an app | Yes | Nowhere to send them |

The Shopify limits come from its [SMS notifications page](https://help.shopify.com/en/manual/fulfillment/setup/notifications/sms-notifications). The text itself is basic. You can’t edit it, and customers can’t reply to it. It’s sent only if your business address is in the United States, Canada, the United Kingdom, Ireland, Australia, New Zealand, France, Germany, Italy, Spain, Japan or Brazil.

For orders that an app creates or imports directly, no text goes out at all.

There’s one way in for these customers. They can still look up an order on the [order status page](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages) with their order number and the phone number they used.

## Add an email to an existing order

Ask the customer for the address first, and read it back to them. Then follow Shopify’s steps for [editing contact information](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details):

1. In **Orders**, open the order.
2. Click the menu next to the customer’s name, then **Edit contact details**.
3. Enter the email address.
4. Leave **Update customer profile** selected if you want it used for future orders too.
5. Click **Save**.

If the order has no customer at all, click the menu next to **Contact details**, then [**Add contact details**](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details).

Do this before you ship, and the shipping confirmation has somewhere to go. Keep **Notify customer** on when you fulfill.

### What about the emails they already missed?

Shopify can [resend an order email](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details) from the **Timeline**: click **View email** under it, then **Resend email**. That starts from an email that was sent. If the order never had an address, you may find nothing there to resend.

In that case, write to them yourself. Click their email address on the order, and send the items, the total and the tracking link in a few lines.

## Find other orders with no email

There’s no “missing email” option in Shopify’s [list of order filters](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders). Two ways around that:

**Check past orders with an export.** On the **Orders** page, choose your dates, click **Export**, and open the file in a spreadsheet. Filter the [**Email** column](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) for blanks. An order with several items takes several rows, so check the first row for each order number. Delete the file when you’re done, because it’s full of personal data.

**Tag new orders with Shopify Flow.** Build this workflow:

1. **Trigger:** **Order created**.
2. **Condition:** `order / email`, with the operator [**Empty or does not exist**](https://help.shopify.com/en/manual/shopify-flow/reference/conditions).
3. **Action, if true:** **Add order tags**, with `no-email`.

Then filter your orders by **Tagged with** and save the view. We haven’t run this on a live store, so test it with one order first. New to this? See [how to tag orders with Flow](/blog/shopify-flow-tag-customers-orders).

## Should you require an email at checkout?

Shopify gives you two contact options, and there’s [no setting that asks for both](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options) in that field.

| Setting | Good for | The catch |
| --- | --- | --- |
| **Email** | Almost every online store. All order emails and account features work | A few shoppers would rather type a phone number |
| **Phone number or email** | Customers who rarely use email | You lose shipping updates and cart recovery for some of them |
| **Email**, plus a required shipping phone | Couriers that call before delivery, cash on delivery | One more field to fill in |

For most stores we’d pick **Email**, which is also the default on new stores.

To change it:

1. Go to **Settings > Checkout**.
2. In **Customer contact method**, select **Email**.
3. If you need phone numbers too, find **Shipping address phone number** under **Customer information** and choose **Required**.
4. Click **Save**, then go through your checkout once on your phone.

The required phone applies when checkout includes a shipping address step.

**If you keep the phone option,** plan for the gap. Say on the thank you page how you’ll send tracking. Then either call or text people by hand, or use an app that sends order texts. Shopify’s own confirmation text can be turned off, so customers don’t get two.

**Selling in India?** Shopify doesn’t send its order texts for stores based there, so a phone-only customer gets no message from Shopify at all. If you take cash on delivery, a required email plus a required phone is a sensible start. You can also send [order updates on WhatsApp](/blog/whatsapp-order-updates-shopify), with the customer’s permission. For GST invoices, see [why an invoice email isn’t sent](/blog/gst-pro-invoice-email-not-sent).

## For staff: ask at the counter

Orders you create yourself are the easy ones to fix. Make it one question: “What email should I send the receipt and tracking to?”

Add the customer to the order before you finish it. If they say no, write how you’ll reach them in the order’s notes.

## Two customer records for one person

Someone who orders by phone number one month and by email the next can end up as two customers. Their order history is split, and so is any count of how often they buy.

You can [merge them](https://help.shopify.com/en/manual/customers/manage-customers): open one record, click **More actions > Merge customer**, choose the other and check the details. If only one has an email, that’s the record that stays.

Be careful, because a merge can’t be undone. Some records can’t be merged, including those with store credit or a subscription, past or present.

## An email for updates isn’t permission to advertise

If a customer gives you an address for tracking, use it for tracking. Marketing consent is a [separate choice at checkout](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options). Don’t tick **Customer agreed to receive marketing emails** for them unless they said yes.

## How Dana handles it now

Dana added the customer’s email, sent a short apology with the tracking link, and changed her checkout to **Email** the same evening. She left the shipping phone number optional, since her carrier doesn’t need it.

At the market, her helper now asks for an email before taking payment. On Mondays she checks the `no-email` view, which is usually empty.

If the email is there but bounces, see [fixing bounced Shopify order emails](/blog/shopify-order-emails-bouncing).

## FAQ

### Can customers check out on Shopify without an email?

Yes, if you’ve chosen **Phone number or email** as the contact method. With **Email** selected, they have to enter one.

### Does Shopify text customers when an order ships?

No. Shopify’s built-in text is a single order confirmation, for customers with no email address, in supported countries. Shipping texts need an app.

### Can I require both email and phone number?

Not in the contact field. Choose **Email** there, then set **Shipping address phone number** to **Required**.

### Can a customer log in with only a phone number?

No. Shopify says they need an email address to create an account. By default, they [sign in with a 6-digit code](https://help.shopify.com/en/manual/customers/customer-accounts/sign-in-options) sent to that email.

### Will adding an email resend the order confirmation?

Don’t count on it. Check the **Timeline** after you save. If there’s no email to resend, write to the customer from the order.

**Related:** [Cut “Where Is My Order?” Emails on Shopify](/blog/shopify-where-is-my-order-emails) · [WhatsApp Order and Shipping Updates for Shopify](/blog/whatsapp-order-updates-shopify) · [Customer Account Page and Passwordless Login](/blog/shopify-customer-account-page-login) · [GST Invoice Email Not Sent? Fix Automatic Invoices](/blog/gst-pro-invoice-email-not-sent)
