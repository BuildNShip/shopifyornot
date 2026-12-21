---
title: "Let Customers Cancel a Shopify Order Themselves"
description: "How to let Shopify customers cancel an order from their account: turn on requests, set a time window, hold orders, approve or decline, and refund correctly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Cancellations", "Customer Accounts", "Refunds", "Shopify Flow"]
keywords: ["shopify let customers cancel order", "shopify cancellation request", "shopify cancel order customer account", "shopify cancellation window"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-customer-cancel-order.webp"
    alt: "Poster reading “Cancel my order” beside a checklist: buyer – requests; you – approve; stock – restock; shipped? – make it a return"
---

Shopify can let customers cancel an order from their account, but as a request: they ask, and you approve it. Turn on **Cancel** under **Settings > Customer accounts**, then set a cancellation window under **Settings > Policies**, such as 1 hour or until the item is fulfilled.

There’s no documented setting that cancels and refunds without you. So the useful set-up has two parts: a button that collects requests, and a short pause before you ship, so there’s still something to cancel.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield prints Ridgeline Roasters’ labels at 7 a.m. Orders come in all evening, and so do emails: “Sorry, ordered twice, please cancel.” She reads those at 10, three hours after the box was packed.

By then the only answer is “wait for it to arrive and send it back”. That costs her shipping both ways and annoys someone who asked in good time.

## What customers can and can’t do

From Shopify’s [self-serve set-up guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup):

| Situation | What the customer can request |
| --- | --- |
| Item hasn’t shipped | A cancellation |
| Item shipped, even if still on its way | A return |
| Part of the order shipped | Each item separately |
| Wants a different size or color | Neither: exchanges can’t be requested |

Customers need the new version of customer accounts, not legacy accounts. They sign in with a 6-digit code sent by email, so there’s no password to forget.

You can’t limit the feature to certain order types. Digital and personalized products aren’t blocked automatically either, so check those requests by hand.

## Step 1: Turn on cancellation requests

1. Go to **Settings** > **Customer accounts**.
2. In **Order actions**, click **Manage**.
3. Choose **Store default**. On Advanced and Plus, you can pick one market instead.
4. Click the settings icon, and turn on **Cancel**. Turn on **Return** too if you want it.
5. Click **Save**.

If you don’t see **Order actions**, which can happen on Starter or Retail, turn on **Self-serve returns and cancellations** on the same page. Then choose **Cancel requests only** or **Return and cancel requests**.

For different rules by country, see [self-serve returns by market](/blog/shopify-self-serve-returns-by-market).

## Step 2: Set a cancellation window

Don’t skip this. If cancellation rules were off when someone ordered, they can ask to cancel until the item is fulfilled. From Shopify’s [return rules guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules):

1. Go to **Settings** > **Policies**.
2. In **Return and cancellation rules**, click the rule you want to edit.
3. Turn on the cancellation rules.
4. Choose a window: **No cancellations**, **Until item is fulfilled**, **15 minutes**, **1 hour** or **24 hours**.
5. Click **Save**.

Which one? Match it to how fast you ship:

- **You ship once a day or slower:** **Until item is fulfilled** is the kindest, and costs you little.
- **You start packing within hours:** **1 hour** catches double orders and wrong sizes.
- **You make items to order:** a short window, with the reason explained on the product page.

Items marked as final sale can’t be cancelled this way.

## Step 3: Don’t ship before the window ends

A 1-hour window is no use if the label prints in 20 minutes.

**The simple way:** pack in batches. At 7 a.m., pack orders placed before midnight and leave the rest for the next batch. No app needed.

**By hand:** open an order’s **Unfulfilled** menu and choose [**Mark as on hold**](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments), then **Release hold** later. That’s fine for a few orders.

**With Shopify Flow:** [Flow](https://help.shopify.com/en/manual/shopify-flow) is free on Basic, Grow, Advanced and Plus. A hold workflow looks like this:

1. **Trigger:** [**Fulfillment order ready to fulfill**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-ready-to-fulfill).
2. **Condition:** the order’s tags don’t include `cancel-window`.
3. **Add order tags:** `cancel-window`.
4. [**Hold fulfillment order**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/hold-fulfillment), with a reason your team will recognize.
5. [**Wait**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/wait) 2 hours: your 1-hour window, plus time to read the requests.
6. **Condition:** the order’s tags don’t include `cancel-review`.
7. [**Release fulfillment order holds**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/release-fulfillment-hold).

Don’t leave out the tag in steps 2 and 3. This trigger runs again when a hold is released, so without it the workflow would hold the same order over and over.

The release step also removes **every** hold on that fulfillment, including one placed for fraud. When an order needs longer, add the `cancel-review` tag before the wait ends, and release it by hand later.

We haven’t run this on a live store, and orders split between locations need extra care. Test it on one order first. If a warehouse or fulfillment app ships for you, ask whether it respects Shopify holds.

## Step 4: Handle the request

If you receive order notifications by email, you’ll also get [an email for each request](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup). In **Orders**, use the **Customer request** filter to find them all. A request [doesn’t cancel anything by itself](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/management).

**To approve it:**

1. Open the order and click **Remove items** on the banner.
2. Check which items are selected, the refund amount and the restock option.
3. Click **Refund**. The request is marked as resolved.

**To cancel the whole order instead,** click **More actions** > **Cancel order**. That resolves the request too. Choose **Original payment method**, **Store credit** or **Later**, then check **Restock inventory** and **Send a notification to the customer**.

**To decline it,** click **Manage request** > **Decline request** and add a note. The customer gets it by email. If you’ve settled it another way, **Mark as resolved** closes the request without an email.

Before you refund:

- **Card fees aren’t returned to you** when you [refund or cancel](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders).
- **Void any label** you’ve already bought.
- **Subscriptions carry on.** Cancelling an item doesn’t cancel the subscription contract, so do that separately.
- **A partly fulfilled order can’t be cancelled whole.** Refund the unshipped items, and use a return for the rest.

## If it’s already shipped

It’s a return now. The customer can ask for one from the same place if you turned on **Return**. If you deduct postage or a restocking fee, say so before they buy; see [refund minus a return fee](/blog/shopify-refund-minus-return-fee). Our [built-in returns or a returns app](/blog/native-shopify-returns-vs-returns-app) post covers what Shopify handles.

## Tell people about it

Few people will use a button they don’t know about. Add your customer accounts link to your footer menu, and put a short policy where shoppers will see it:

> **Changed your mind?** You can ask to cancel within 1 hour of ordering. Sign in to your account, open the order and choose to cancel. We’ll confirm by email and refund your original payment method. After that we may have started packing, so please return the order once it arrives.

Change the times to match your own settings.

## If you sell to the EU or India

**EU:** online shoppers generally have [14 days from delivery](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm) to withdraw from a purchase without giving a reason, with exceptions such as personalized goods. Shopify says stores selling to EU consumers have needed an [electronic way to do this](https://help.shopify.com/en/manual/compliance/legal/eu-right-of-withdrawal) since June 19, 2026.

So a 1-hour window isn’t suitable there. Shopify recommends **Until item is fulfilled** for cancellations and a return window of at least 14 days. It adds that its tools don’t make you compliant automatically, so ask a legal adviser.

**India:** with cash on delivery, there’s often no payment to refund, and the real cost is shipping a parcel nobody wants. [Confirming COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation) before dispatch catches those. If you keep a cancellation fee, check the [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees).

## How Dana handles it now

Dana’s window is 1 hour. Her 7 a.m. batch covers orders placed before midnight, so every one of them is past its window before she picks up the tape. She checks the **Customer request** filter first and prints labels second.

She didn’t build the Flow workflow, because batching did the job. Late requests get a kind reply and the return link.

If they ordered twice by accident, see [handling duplicate orders](/blog/shopify-duplicate-orders).

If it has already shipped, see [how to refund a Shopify order](/blog/how-to-refund-shopify-order).

## FAQ

### Can customers cancel their own Shopify order?

They can request it from their account if you turn on cancellations. You then approve it by refunding or cancelling, or decline it with a note.

### How long do customers have to cancel?

You choose: 15 minutes, 1 hour, 24 hours, until the item is fulfilled, or no cancellations. If rules are off, it’s until the item is fulfilled.

### Does Shopify refund a cancellation request automatically?

Shopify’s guide describes a manual step. You open the request, click **Remove items**, check the amount and click **Refund**.

### Why can’t my customer see a cancel option?

Check that **Cancel** is on for their market, the item hasn’t shipped, the window hasn’t passed, it isn’t a final sale item, and you use the new customer accounts.

### Can a customer cancel only one item?

Yes. They can act on items separately, and you choose which ones to refund.

**Related:** [How Shopify Self-Serve Returns Work by Market](/blog/shopify-self-serve-returns-by-market) · [Refund or Cancel an Accepted Shopify Upsell](/blog/shopify-refund-cancel-upsell) · [Change the Shipping Address on a Shopify Order](/blog/change-shipping-address-shopify-order) · [Confirm COD Orders on WhatsApp in Shopify](/blog/shopify-whatsapp-cod-confirmation)
