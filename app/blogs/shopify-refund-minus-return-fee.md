---
title: "Refund Minus a Return Fee on Shopify: How to Do It"
description: "How a Shopify return shipping fee refund works: set the fee in your return rules, create the return, check the refund amount and tell customers up front."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Returns", "Refunds", "Return Fees", "Store Policies"]
keywords: ["shopify return shipping fee refund", "shopify restocking fee", "refund less than full amount shopify", "deduct return shipping from refund shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-refund-minus-return-fee.webp"
    alt: "Poster reading “Refund minus a fee” beside a checklist: item – refund; return fee – deduct; policy – say it first; customer – gets the rest"
---

To refund an order minus a return fee on Shopify, create a return with the fee on it, then check the **Refund amount** before you click **Refund**. If the number is too high, type the lower amount yourself. Shopify warns that return fees aren’t automatically deducted from refunds, so that last look matters.

You can also set the fee once in your return rules, so every Shopify return shipping fee refund starts from the same number and customers see it when they ask for a return.

**Steps checked against Shopify’s help pages on [return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules), [creating returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), [processing returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns) and [refunding orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders) on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs Ridgeline Roasters, a US coffee store. A customer sent back an $80 coffee grinder because it didn’t fit their counter. Dana’s refund page said returns cost $8, so she meant to send $72. She clicked **Refund**, saw $80 already filled in, and sent it. A refund can’t be reversed in Shopify.

The next week she did the opposite: she took $8 off a return for a chipped mug, and the customer pointed out that the fee wasn’t mentioned anywhere at checkout.

## Set the fee once in your return rules

Shopify has two fees:

| Fee | How it’s charged | Can you change it on one return? |
| --- | --- | --- |
| **Return shipping** | A flat rate, once per return | Yes, for the whole return |
| **Restocking fee** | A percentage of the return | Yes, for the whole return or by item |

To set them:

1. Go to **Settings > Policies**.
2. In **Return and cancellation rules**, click the rule you want to edit.
3. Turn on return rules and choose a return window.
4. Under **Return shipping**, select **Flat rate return shipping** and enter your rate. You can also choose free returns, or have customers buy their own label.
5. Optional: enter a percentage under **Restocking fee**.
6. Click **Save**.

Two limits to know:

- **It covers future orders only.** An order placed before you saved the rule isn’t affected.
- **You don’t need self-serve returns.** The rules still apply when you create a return yourself.

## Steps for a Shopify return shipping fee refund

Use this when the item has shipped and is coming back.

1. In **Orders**, open the order and click **Return**. If some items haven’t shipped, it’s under **More actions > Return**.
2. Enter the quantity and pick a return reason.
3. In **Summary**, check **Return shipping** and **Restocking fee**. Click either one to change it, then click **Done**.
4. Choose a return label option and click **Create return**.
5. When the item arrives, click **Process return** and select the items you received.
6. Under **Issue refund**, choose **Later** if you want to check the amount on the refund page, or **Now** to finish in one step.
7. For a later refund, click **Refund** on the order and look at the **Refund amount** box.
8. If the fee isn’t already taken off, edit the amount. Then click **Refund**.

Why check, if the fee was on the return? Shopify’s page on creating returns says fees are applied against the returned items when it works out what you owe. Its return rules page says you need to deduct fees manually when you create a refund. So work out the figure yourself first.

### A worked example

A grinder costs $80, and the customer paid $9 for delivery. This example leaves out tax:

| | Amount |
| --- | --- |
| Grinder | $80 |
| Restocking fee, 10% | −$8 |
| Return shipping, flat rate | −$8 |
| **Refund** | **$64** |

The original $9 delivery charge isn’t part of this unless you add it. To return it, select **Shipping** under **Refund shipping** and enter the amount.

## If the item hasn’t shipped, or isn’t coming back

You can only create a return for fulfilled items. For anything else, use a plain refund:

1. Open the order and click **Refund**.
2. Enter the quantity to refund.
3. In **Summary**, edit the **Refund amount** to the lower figure.
4. Add a note under **Reason for refund**. Customers don’t see it.
5. Click **Refund**.

Three things to watch:

- **You can’t create a return afterward.** Once items are refunded, it’s too late to record a return reason for them.
- **Refunding an unfulfilled item removes it from the order.**
- **Don’t use a discount to hide the fee.** A discount on the refund page changes the item’s price for every unit on that line, and it’s saved even if you don’t finish the refund.

After you send less than the customer paid, the order shows **Partially refunded**. That’s normal.

## COD and unpaid orders: nothing to refund

If the customer refused a cash on delivery parcel and never paid, there’s no money to take a fee from. Shopify’s refund page says that when there’s no payment, you can use **Restock** to put the items back into stock.

If you add a fee to a return on an unpaid order, the customer may owe you money instead. Shopify lets you send an invoice when you process the return, but someone who refused a parcel is unlikely to pay it. Our guide to [confirming COD orders on WhatsApp](/blog/shopify-whatsapp-cod-confirmation) can help cut down refusals.

## Offer store credit without the fee

A fee feels less harsh when there’s a free option. On the return, set the fee to zero, then choose **Store credit** as the **Refund method**. Shopify lets you set an expiry date, but tells you to check your local law first. Customers can use the credit only when they’re signed in through customer accounts or Shop Pay. More in [refunding to store credit](/blog/shopify-store-credit-refunds).

## Tell customers before they buy

A fee that appears only after the return is what turns a refund into a dispute. A customer can still file a chargeback for the full order after a partial refund, and Shopify’s advice is to answer with evidence of the refund and your messages.

- **Refund policy.** In **Settings > Policies**, turn on **Use automated policy** to build it from your return rules, or write the fee in yourself. It’s linked in your checkout footer.
- **Your returns page.** Give the amount in plain words: “We take $8 off your refund for return shipping. Exchanges and damaged items are free.”
- **The return request.** With [self-serve returns](/blog/shopify-self-serve-returns-by-market) on, customers see return fees and an estimated refund when they ask.
- **The refund email.** Add one line with the sum: “$80 grinder − $8 return shipping = $72.”

Set the fee to zero when the item arrived damaged, faulty or wrong. Consumer law varies by country and state, and some places limit what you can deduct, so check your rules before you publish.

## Selling in India?

Shopify doesn’t calculate tax on restocking fees, and it calculates tax on return shipping fees only for some US orders. For an Indian store, the amount you keep usually still carries GST, and your credit note should match what you refunded. See [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees).

## How Dana handles it now

Dana’s return rule has an $8 flat fee and no restocking percentage. The automated policy shows it, and so does a line on her product pages for brewing gear. Her team always chooses **Later** when processing a return, works out the refund on paper, and compares it with the **Refund amount** box before clicking.

She sets the fee to zero for anything damaged, like the chipped mug, and for anyone who takes store credit. For the grinder customer, she let the $8 go.

For ordinary full and partial refunds, see [how to refund a Shopify order](/blog/how-to-refund-shopify-order).

If the order had a discount, see [how much to refund](/blog/shopify-return-discounted-order).

## FAQ

### Can I refund less than the full amount on Shopify?

Yes. On the refund page, edit the **Refund amount** before you click **Refund**. You can send another partial refund later, up to the amount the customer paid.

### Does Shopify deduct the return shipping fee automatically?

Don’t rely on it. The fee shows on the return, but Shopify’s help says return fees aren’t automatically deducted from refunds. Check the amount each time.

### Can I charge a restocking fee on only some products?

Yes, by hand. When you create a return, you can edit the restocking fee for each item. The return shipping fee can be changed only for the whole return.

### Can I undo a refund if I forgot the fee?

No. Shopify can’t cancel or reverse a refund once you start it. You’d have to ask the customer to pay again through a new draft order, which is rarely worth it for a small fee.

**Related:** [Shopify Returns: Built-In Workflow or a Returns App?](/blog/native-shopify-returns-vs-returns-app) · [How Shopify Self-Serve Returns Work by Market](/blog/shopify-self-serve-returns-by-market) · [How to Refund to Store Credit on Shopify](/blog/shopify-store-credit-refunds) · [GST on Cancellation and Restocking Fees](/blog/gst-on-cancellation-restocking-fees)
