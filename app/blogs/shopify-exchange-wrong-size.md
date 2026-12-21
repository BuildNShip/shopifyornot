---
title: "Exchange a Wrong Size on Shopify: Step by Step"
description: "How to handle a Shopify exchange for the wrong size: create the return, add the new size, settle any price difference, hold stock and tell the customer."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Exchanges", "Returns", "Order Management", "Customer Support"]
keywords: ["shopify exchange wrong size", "shopify exchange order", "shopify size exchange", "how to exchange an item on shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-exchange-wrong-size.webp"
    alt: "Poster reading “Wrong size exchange it” beside a checklist: back – medium; out – large; price – same; stock – updated"
---

To exchange a wrong size, open the order, click **Return**, choose the item coming back, and add the right size under **Exchange items**. When the parcel arrives, process the return and ship the new size. It all stays on the original order.

A Shopify exchange for the wrong size goes smoothly if you check three things first: whether the order has shipped, whether the new size is in stock, and whether the customer paid with a discount.

**Steps checked against Shopify’s help pages on [creating returns and exchanges](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns) and [processing returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns) on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee, plus T-shirts and aprons with her logo. A customer bought a medium T-shirt for $30 with a 10% welcome code, so they paid $27. It was too tight, and they asked for a large.

Dana refunded the $27 and asked them to order again. The welcome code had already been used, so the large cost $30. By the time they tried, the last large had sold. She’d turned a simple swap into a lost sale.

## First, has it shipped?

| Situation | What to do |
| --- | --- |
| Not shipped yet | [Edit the order](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products): add the right size, remove the wrong one |
| Shipped, and the new size is in stock | Return with an exchange, the steps below |
| Shipped, and the new size is sold out | Refund, store credit or wait |
| Item arrived damaged or faulty | That’s a [replacement](/blog/shopify-replacement-order-damaged-item), not a size swap |

For an unshipped order, check with your warehouse before you edit. Shopify warns that some fulfillment apps [don’t pick up changes](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations), so they could still ship the old size.

## Shopify exchange for the wrong size: the steps

### 1. Create the return with the new size on it

1. In **Orders**, open the order and click **Return**. If part of the order hasn’t shipped, it’s under **More actions > Return**.
2. Enter the quantity coming back.
3. Pick a **Return reason**. Clothing products offer choices such as **Too small** and **Too big**.
4. In **Summary**, check **Restocking fee** and **Return shipping**. Change either to zero if exchanges are free in your store.
5. In **Exchange items**, click **Products**, choose the same product in the new size, and click **Add**.
6. Under **Return shipping options**, create a label, upload one, or choose **No shipping required**.
7. Check the balance, then click **Create return**.

Shopify can make the return label only when your location and the customer’s address are both in the United States, or both in Canada. Anywhere else, upload your own.

### 2. Match the price they paid

Look at the balance before you click. Discounts on the whole order [can’t be applied to an exchange item](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), so an even swap can show money owed.

Take Dana’s order, leaving out tax:

| | Amount |
| --- | --- |
| Medium returned, at the price paid | $27 |
| Large added, at full price | $30 |
| Customer owes | $3 |
| After a 10% discount on the large | $0 |

To fix it, click the exchange item’s price, enter the same discount and a reason, then click **Done**.

### 3. Wait for the old one, or ship now?

Shopify puts exchange items [on hold as **Awaiting return items**](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments), and you release them when you’re ready. So waiting is the default.

The stock isn’t safe while you wait, though. Shopify says exchange items [aren’t reserved until you process the return](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns). If you have one large left, someone else can buy it.

You have two options:

- **Wait for the parcel,** and take one unit out of your available stock, or put one aside, if the size is nearly gone.
- **Process the exchange item first** and ship it now. Click **Process return** and select only the exchange item. Shopify warns that this [can show a payment due](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), because the returned item hasn’t been counted yet. You’re also trusting the customer to send the old one back.

### 4. Process the return and ship the new size

1. When the parcel arrives, check the item, then click **Process return** in the **Return in progress** section.
2. Select the returned item. Tick **Restock at** if it can be sold again.
3. Select the exchange item.
4. Settle any balance. If you owe money, refund it **Now** or **Later**. If the customer owes, send an invoice.
5. Click **Process return**, then fulfill the new size and add tracking.

If the new item still shows as on hold, click **Release hold** when you’re ready. If payment is due, wait for it first.

## Can customers request an exchange themselves?

Not as an exchange. Shopify’s [self-serve returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup) take return requests only.

There’s a simple way round it. Ask customers to request a return and name the size they want in their note or by email. When you open the request with **Review request**, you can [add the exchange item](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/management) before you click **Approve**.

## Exchanges at the counter

In Shopify POS, exchanges are part of **Return or exchange** and need [POS Pro](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/order-management/exchange) at that location. Open the order, choose the item coming back, tap **Done**, then add the new size to the cart.

Automatic discounts don’t apply during a POS exchange, so add a custom discount if the price should match. Without POS Pro, create the exchange in the admin, or refund to store credit and sell the new size.

## When you can’t add the new size

If you see **Unable to add exchange items**, the banner gives the reason. Exchanges aren’t available on orders with duties, and you can’t add a custom item. They also share the [limits on editing orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations), so orders imported by an app and Shop Pay Installments orders are out.

Then do it in two steps: create a plain return, and make a [draft order](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) for the new size at the price they paid.

## Exchange, or refund and reorder?

| | Exchange | Refund and reorder |
| --- | --- | --- |
| Orders | One | Two |
| Price paid | You can match it | Old code may not work again |
| Best when | Same item, new size, in stock | They want something else, or the size is gone |

If the size is sold out, say so in your first reply. Offer a refund or [store credit](/blog/shopify-store-credit-refunds).

## Who pays the postage?

There’s no separate rule for exchanges in Shopify. Your return rules cover both, so set the fee to zero by hand on each exchange if that’s your policy.

Say it before people buy: “Wrong size? Your first exchange is free within 30 days.” If you do charge, see [refund minus a return fee](/blog/shopify-refund-minus-return-fee).

## A reply you can use

> Hi [name], sorry the medium didn’t fit. We have a large in stock and can swap it at no extra cost. I’ve attached a return label. Please send the shirt back unworn by [date]. We’ll ship the large as soon as it arrives, and you’ll get a tracking link by email. If you’d prefer a refund, just reply and we’ll do that instead.

## Fewer wrong sizes next time

Return reasons are worth recording because you can [view them in your analytics](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns). If one shirt keeps coming back as **Too small**, the problem is the page, not the customers.

- Give measurements, and add a line such as “Runs small. Between sizes? Go up.”
- Put the chart beside the size buttons. Here’s [how to add a size chart](/blog/shopify-size-chart-guide).

## Selling in India?

An exchange can need a credit note for the old item and tax on the new one. Read [GST on exchange orders](/blog/gst-exchange-orders-shopify) before you choose a method.

## How Dana handles it now

Dana answers size emails with the reply above. She creates the return the same day, adds the large with a 10% discount so nothing is owed, and puts one large on the shelf with the order number on it.

She checked her return reasons after a month. Nearly all of them were the T-shirt, and nearly all said **Too small**. She measured each size, added “runs small” above the buttons, and now checks again every quarter.

If they’d rather have the money back, see [how to refund an order](/blog/how-to-refund-shopify-order).

## FAQ

### How do I exchange an item for a different size on Shopify?

Open the order, click **Return**, enter the item coming back, then add the new size under **Exchange items** and click **Create return**. Process the return when the parcel arrives.

### Does the original discount carry over to an exchange?

Not if it was a discount on the whole order. Add a product discount to the exchange item so the price matches what they paid.

### Can customers request an exchange from their account?

No, they can request a return. You can add the exchange item while you’re reviewing the request.

### Do I need a returns app for exchanges?

Not for a few a week, because Shopify’s admin handles them by hand. If customers should pick the new size themselves, [compare a returns app](/blog/native-shopify-returns-vs-returns-app).

**Related:** [Send a Replacement for a Damaged Item on Shopify](/blog/shopify-replacement-order-damaged-item) · [Refund Minus a Return Fee on Shopify: How to Do It](/blog/shopify-refund-minus-return-fee) · [Shopify Returns: Built-In Workflow or a Returns App?](/blog/native-shopify-returns-vs-returns-app) · [GST on Exchange Orders: Invoice and Credit Note](/blog/gst-exchange-orders-shopify)
