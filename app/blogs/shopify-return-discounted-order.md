---
title: "Returns on Discounted Orders: How Much Do You Refund?"
description: "How to refund a discounted order on Shopify after a code, spend tier, buy 2 get 1 or free gift: worked numbers, three refund methods and policy wording."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Returns", "Refunds", "Discounts", "Store Policies"]
keywords: ["refund discounted order shopify", "shopify partial refund with discount code", "return buy 2 get 1 free item", "return free gift with purchase refund"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-return-discounted-order.webp"
    alt: "Poster reading “Refund the price paid” beside a checklist: bag – $18; code – 20% off; paid – $14.40; refund – $14.40"
---

When you refund a discounted order on Shopify, the simplest fair answer is the price the customer paid for that item: its full price minus its share of the discount. An $18 bag bought with a 20% code comes back as $14.40, not $18.

Spend tiers, “buy 2, get 1 free” and free gifts are harder, because the return can break the deal that earned the saving. You choose how to treat those, and you need to choose before the first return arrives.

**Steps checked against Shopify’s Help Center and developer documentation on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Ridgeline Roasters ran “Spend $100, save $15”. A customer bought a $60 kettle and two $20 bags of coffee, and paid $85. Then they sent back the kettle.

Dana Whitfield refunded $60. Her helper Marcus had handled a similar return the day before and sent $45. Two customers, the same offer, two different answers. Neither was written down anywhere.

## What does Shopify suggest?

Two documented facts help here:

- **Order-wide discounts are split.** Shopify says a fixed amount on all products is [applied proportionally across the items in the cart](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount). A more expensive item carries more of the saving.
- **The refund amount is filled in for you.** When you process a return, Shopify [adds what you owe to the **Refund amount** field](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns).

Shopify’s help pages don’t explain how that figure treats a tier or gift the customer no longer qualifies for. Shopify’s developer docs do describe a [suggested refund](https://shopify.dev/docs/api/admin-graphql/latest/objects/SuggestedRefund) that includes the discounted prices of the returned items. So expect a number close to “price paid”, treat it as a starting point, and do your own sum.

You can edit the amount before you click **Refund**, up to what was paid.

## Three ways to work out the refund

| Method | The sum | Good for | Weak spot |
| --- | --- | --- | --- |
| **Price paid** | Item price − its share of the discount | Codes, tiers, most stores | Customer keeps a saving they no longer qualify for |
| **Recalculate** | Amount paid − what the kept items would cost today under the offer | Large tiers, wholesale-size orders | Refund can be tiny, even $0 |
| **Full price** | Item’s full price | Goodwill, small amounts | You refund more than they paid for it |

“Price paid” is the easiest to explain in one sentence. It’s our suggested default.

## Worked examples for a discounted order refund

These leave out tax and shipping.

### 1. A 20% order code

An $80 grinder and two $18 bags come to $116. With 20% off, the customer pays $92.80. They return one bag.

- Price paid: $18 − 20% = **$14.40**
- Recalculate: they keep $98 of goods, which costs $78.40 with the code. $92.80 − $78.40 = **$14.40**

With a plain percentage and no minimum, both methods agree. There’s nothing to argue about.

### 2. Spend $100, save $15

This is Dana’s order: a $60 kettle and two $20 bags, $85 paid. The kettle carries $9 of the discount and each bag carries $3.

| Item returned | Price paid | Recalculate |
| --- | --- | --- |
| One bag | $17 | $5 |
| The kettle | $51 | $45 |

If one bag goes back, the customer keeps $80 of goods. That no longer earns the $15, so they’d owe $80 and get back only $5. It’s correct arithmetic, but a customer returning a $20 bag won’t expect $5 unless you told them first.

Dana’s $60 was the full price, $9 more than the kettle’s share. Marcus’s $45 was the recalculated figure.

### 3. Buy 2, get 1 free

Three $18 bags, one free, $36 paid. One bag comes back.

- **Price paid, averaged:** $36 ÷ 3 = **$12** a bag.
- **Recalculate:** two bags without the deal cost $36, so the refund is **$0**.
- **Return as a set:** all three bags back for **$36**.

If all three bags come back, every method gives $36. For one bag, averaging avoids a silly argument about which bag was the free one. Before you refund, open the order and look at how the three units are listed. If the free unit sits on its own $0 line, picking that line instead of a paid one could change the suggested amount.

### 4. A free gift with $75 spent

The customer buys $80 of coffee, gets a $14 mug free, and returns $20 of coffee. They now hold $60 of coffee and a mug.

You can:

1. **Let them keep it.** Refund $20. This is the cheapest to run when the gift cost you little.
2. **Ask for it back** with the return, unused.
3. **Deduct its value.** Refund $20 − $14 = $6, only if your offer said so.

If they return everything, asking for the gift too is reasonable, as long as the offer’s terms say it.

## How to refund a discounted order, step by step

1. **Open the order** in **Orders** and note the discount and what each item cost after it.
2. **Work out the refund on paper** using your method.
3. Click **Return**, enter the quantity coming back and click **Create return**. For partly shipped orders, it’s under **More actions > Return**.
4. When the item arrives, click **Process return** and select what you received.
5. Under **Issue refund**, choose **Later** if you want to check the figure on the refund page.
6. Click **Refund**, compare the **Refund amount** with your sum, and edit it if needed.
7. Put the sum in the message to the customer, then click **Refund**. You can’t reverse it.

Don’t fix the amount by adding a discount on the refund page. Shopify says it [applies to the item’s full quantity](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), whatever number you’re refunding, and it stays on the order.

Two shipping details: you can’t refund more shipping than the customer paid, and you can’t refund shipping at all on an order with an order-level free shipping discount. For return fees, see [refund minus a return fee](/blog/shopify-refund-minus-return-fee).

## Write the policy before the sale

Copy this into your refund policy and change the parts in brackets:

> **Returns on discounted orders.** We refund the price you paid for the item after any discount, not its full price. If you return part of a multi-buy offer, we divide the amount you paid equally between the items in the offer. If you return everything that earned a free gift, please send the gift back too. [If you return only part of the order, the gift is yours to keep.]

If you use the recalculate method, say so on the offer itself, not only in the policy, and include a number: “Returning items may drop your order below $100, and we’ll take the $15 off your refund.” For free gifts, the FTC’s [guides on “free” offers](https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/xhtml/CFR-2026-title16-vol1-chapI-subchapB.html) (section 233.4) say the terms and conditions should be clear at the outset.

Refund law differs by state and country, and faulty items usually have stronger protection. Check your local rules before you deduct anything, and don’t take a discount back because *you* sent a broken item.

## A reply that shows the sum

> Hi Jo, your kettle is back with us. You paid $51 for it after the $15 saving on your order ($60 minus its $9 share). I’ve refunded $51 to your card. The coffee is yours to enjoy at the price you paid.

One line of arithmetic answers the question before they ask it.

## How Dana handles it now

Dana picked “price paid” for everything, and averages for multi-buys. She sent Marcus’s customer the missing $6 to bring their $45 up to $51, and let the overpaid $9 go.

The policy now has the paragraph above. For each new offer, she and Marcus write one sample return beside the discount: “one bag back = $17”. If the sample looks unfair, they change the offer before it starts.

## FAQ

### Do I refund the full price if the customer used a discount code?

You don’t have to unless your policy or local law says so. Most customers expect what they paid. Refunding full price on a 20% order would give back more than the item cost them.

### What if the return drops the order below the minimum spend?

Choose between leaving the discount in place and recalculating. Recalculating is stricter, so state it in the offer. Leaving it is simpler and usually costs a few dollars per return.

### Can the customer use the discount code again after a return?

Plan for “no” if you limited it to one use per customer. The simplest fix is a new single-use code for the same value.

### Should the free gift come back?

Ask for it when the whole order comes back. For a partial return, compare the gift’s cost with the postage and the time spent asking.

### Does an exchange keep the discount?

Not by itself. Shopify says order-level discounts can’t be applied to exchange items, but you can add a product discount to one. See [exchanging a wrong size](/blog/shopify-exchange-wrong-size).

**Related:** [How to Refund a Shopify Order: Full, Partial and Unpaid](/blog/how-to-refund-shopify-order) · [Customer Wants to Return One Item From a Bundle on Shopify](/blog/shopify-return-one-item-from-bundle) · [Run a Mystery Gift Promotion on Shopify](/blog/shopify-mystery-gift-promotion) · [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo)
