---
title: "Free Shipping or 10% Off: Which Costs You Less?"
description: "Free shipping vs percentage discount: find the order value where both cost the same, run your own orders through a spreadsheet, and limit the expensive ones."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Free Shipping", "Store Economics", "Hype Discounts"]
keywords: ["free shipping vs percentage discount", "free shipping or 10 percent off", "shopify free shipping discount", "cost of free shipping"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-free-shipping-vs-discount.webp"
    alt: "Poster reading “Free shipping or 10% off?” beside a checklist: $50 order – 10% is cheaper; $80 order – the same; $120 order – free ship is cheaper; your orders – do the sum"
---

In a free shipping vs percentage discount choice, the cheaper one depends on order size. Divide what you charge for shipping by the percentage: at $8 shipping and 10% off, they cost the same on an $80 order. Below $80, the 10% costs you less. Above it, free shipping does.

That’s the whole rule, but your orders don’t all ship for $8. Below is the formula, a worked table, and a spreadsheet you can fill in with last month’s orders.

We’re a Shopify agency, and we don’t build Hype Discounts, which we mention once as an option. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield is writing a “come back” email to people who bought gifts from Ridgeline Roasters last winter. She has room for one offer. Free shipping sounds generous, and 10% off sounds ordinary, so she’s leaning toward free shipping.

But her orders are all over the place: a $24 sampler that ships for $6, a $95 five-pound sack that ships for $19, and a $148 gift box that ships for $14. She can’t tell which offer costs more overall.

## Free shipping vs percentage discount: the break-even order

**Break-even order = shipping charge ÷ percent off**

Use the amount the **customer** would have paid for shipping. You pay the carrier either way, so the real difference between the offers is which money you don’t collect: the shipping charge or the 10%. If you already charge less than the carrier bills you, that gap exists under both offers.

| Shipping charge | Equals 10% off at | Equals 15% off at | Equals 20% off at |
| --- | --- | --- | --- |
| $5.00 | $50.00 | $33.33 | $25.00 |
| $8.00 | $80.00 | $53.33 | $40.00 |
| $12.00 | $120.00 | $80.00 | $60.00 |
| $15.00 | $150.00 | $100.00 | $75.00 |
| $22.00 | $220.00 | $146.67 | $110.00 |

And here’s one $8 shipping charge across different order sizes:

| Order | 10% off costs you | Free shipping costs you | Cheaper for you |
| --- | --- | --- | --- |
| $30 | $3 | $8 | 10% off |
| $50 | $5 | $8 | 10% off |
| $80 | $8 | $8 | Same |
| $120 | $12 | $8 | Free shipping |
| $200 | $20 | $8 | Free shipping |

## Heavy, light and far away

- **Light and expensive** (jewelry, supplements, a $148 gift box): free shipping is usually the cheaper offer.
- **Heavy and cheap** (sacks of coffee, pet food, books): free shipping can cost far more than 10%. A $95 order with $19 shipping gives away 20%.
- **Far zones:** if a distant state or country costs $22 to ship, free shipping only beats 10% above $220. Leave those places out or set a higher minimum for them.

## Run your own orders through a spreadsheet

Don’t use averages. A few heavy orders can hide inside them.

1. In **Orders**, click **Export** and pick a normal month.
2. Keep one row per order. Copy **Subtotal** into column B and **Shipping** into column C, with your order number in column A and headings in row 1.
3. If an order already had free shipping or a discount, delete it or type in the normal amounts.
4. Put your percentage in cell E1, as `10%`.
5. In D2, paste the first formula and fill it down. Put the totals anywhere to the right.

```text
Cheaper offer (D2):          =IF(B2*$E$1<C2,"Percent off",IF(B2*$E$1>C2,"Free shipping","Same"))
Total cost of percent off:   =SUM(B2:B11)*E1
Total cost of free shipping: =SUM(C2:C11)
```

Change `11` to your last row. The formulas work in Google Sheets and Excel.

### Dana’s ten orders

| Order | Subtotal | Shipping | 10% off | Cheaper for Dana |
| --- | --- | --- | --- | --- |
| 1 | $24 | $6 | $2.40 | 10% off |
| 2 | $36 | $8 | $3.60 | 10% off |
| 3 | $42 | $8 | $4.20 | 10% off |
| 4 | $58 | $8 | $5.80 | 10% off |
| 5 | $64 | $9 | $6.40 | 10% off |
| 6 | $75 | $9 | $7.50 | 10% off |
| 7 | $88 | $11 | $8.80 | 10% off |
| 8 | $95 | $19 | $9.50 | 10% off |
| 9 | $110 | $12 | $11.00 | 10% off |
| 10 | $148 | $14 | $14.80 | Free shipping |
| **Total** | **$740** | **$104** | **$74** | **10% off, by $30** |

Free shipping would cost her $104, against $74 for 10% off. Only one order in ten goes the other way.

## Limit free shipping so it costs less

If you want free shipping anyway, Shopify’s [free shipping discount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) has three settings that hold the cost down:

- **Minimum purchase amount.** Small orders lose the most, so cut them off.
- **Countries.** Choose **Selected countries** and leave out the expensive ones.
- **Exclude shipping rates over a certain amount.** Any rate above the figure isn’t discounted. This is the shipping price, not the order value.

With a $75 minimum and rates over $15 excluded, orders 6, 7, 9 and 10 get free shipping. That costs Dana 9 + 11 + 12 + 14 = **$46**. With the same $75 minimum, 10% off would cost **$51.60** on orders 6 to 10.

There’s a catch: order 8, at $95, qualifies by value but gets nothing, because its $19 rate is over the limit. Say so in the offer, such as “standard shipping up to $15”.

To choose the number itself, see [how to set a free-shipping threshold](/blog/shopify-free-shipping-threshold).

## Don’t forget returns

If a customer sends everything back, you refund what they paid. With 10% off, that’s the lower price. With free shipping, there’s no shipping charge to refund, but the carrier still billed you.

If your policy keeps the original shipping charge, 10% off protects you better on returns: you collected that charge. With free shipping, you never did. If your products come back often, count it.

## Can you let the customer choose?

Yes, with two codes:

1. Create an **Amount off orders** code for 10%, such as `TENOFF`.
2. Create a **Free shipping** code, such as `SHIPFREE`.
3. Under **Combinations**, don’t let them combine.
4. Write: “Your choice: TENOFF for 10% off, or SHIPFREE for free shipping. One per order.”

A shopper who picks the offer worth more to them picks the one that costs you more. If all ten of Dana’s customers did that, she’d give away $104.80: free shipping on nine orders and 10% on the last. That’s more than either offer alone.

What you can’t do is have Shopify pick the better one for them. When a product or order discount can’t combine with free shipping, Shopify says [the product or order discount takes priority](https://help.shopify.com/en/manual/discounts/discount-combinations), so a shopper who enters both gets the 10%, even when free shipping is worth more.

An app may not change that. Hype Discounts lists [“whichever is worth more, 10% off or free shipping”](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437) among the things it can’t do. Its [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) offer one reward per tier instead: free shipping at $50, say, then 10% off at $100. Choose **Grant reward for the latest completed goal** if the second should replace the first.

## Which one should you run?

| If… | Lean toward |
| --- | --- |
| Most orders are under the break-even | 10% off |
| Most orders are over it | Free shipping with a minimum |
| Weights vary a lot | 10% off, or free shipping with a rate limit |
| You sell to several countries | 10% off, or free shipping in your home country only |

Cost isn’t the only question. An offer that costs more can still win if it brings enough extra orders. Send each offer to half the list and compare what’s left after product cost, shipping and the offer.

## How Dana handles it now

Dana sent 10% off to most of the list. To the people who’d bought $75 gift boxes or more, she sent free standard shipping, for US addresses, with a $75 minimum and a $15 rate limit.

She now keeps the ten-row sheet and pastes in new orders before each campaign.

If the free shipping code doesn’t apply in your test, work through [these seven checks](/blog/shopify-free-shipping-discount-not-working).

## FAQ

### Is free shipping cheaper than 10% off?

Only on orders above your shipping charge divided by 0.10. With $8 shipping, that’s any order over $80.

### Should I use what I charge or what the carrier charges me?

To compare the two offers, use what the customer would have paid. You pay the carrier in both cases. Use the carrier’s price when you check whether an order makes money at all.

### Can Shopify give free shipping only on cheap rates?

Yes. In a free shipping discount, tick **Exclude shipping rates over a certain amount** and enter the highest rate you’ll cover.

### Does Shopify pick the better offer automatically?

Not between these two. If they can’t combine, the product or order discount takes priority over the shipping discount.

**Related:** [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold) · [Free Shipping Discount Not Applying? Check These](/blog/shopify-free-shipping-discount-not-working) · [Percent Off or Dollars Off? Choose the Right Shopify Discount](/blog/shopify-percentage-vs-dollar-off) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math)
