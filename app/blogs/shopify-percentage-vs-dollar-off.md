---
title: "Percent Off or Dollars Off? Choose the Right Shopify Discount"
description: "Percentage off vs dollar off discount: find the price where both cost the same, see each on $10–$200 orders, and set a minimum so neither eats your margin."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Pricing", "Store Economics", "Hype Discounts"]
keywords: ["percentage off vs dollar off discount", "shopify fixed amount discount", "shopify percentage discount", "dollar off or percent off"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-percentage-vs-dollar-off.webp"
    alt: "Poster reading “15% off or $10 off?” beside a checklist: $20 order – $10 costs more; $66.67 – the same; $100 order – 15% costs more; safer – add a minimum"
---

In the percentage off vs dollar off discount question, one number decides which costs you more: the dollar amount divided by the percentage. For $10 off against 15% off, that’s $66.67. Below it, the $10 is the bigger discount. Above it, the 15% is.

So use dollars off when you want to know exactly what each order gives away, and a percentage when your prices vary a lot and you want every order to give up the same share.

We’re a Shopify agency, and we don’t build Hype Discounts, which appears once below for multi-currency stores. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs a stall at a Saturday farmers market. She printed 300 cards for it: “$10 off your first online order at Ridgeline Roasters”, with a code.

The first order to use it was a $12 pack of paper filters. The customer paid $2, plus shipping. The filters cost Dana $5, so she lost $3 before packing the box. The next was a $210 grinder, where $10 was hardly a reason to buy.

## Percentage off vs dollar off discount: the break-even price

Divide the dollar amount by the percentage, written as a decimal:

**Break-even price = dollars off ÷ percent off**

$10 ÷ 0.15 = $66.67. Here it is for common pairs:

| Dollars off | Equals 10% at | Equals 15% at | Equals 20% at | Equals 25% at |
| --- | --- | --- | --- | --- |
| $5 | $50.00 | $33.33 | $25.00 | $20.00 |
| $10 | $100.00 | $66.67 | $50.00 | $40.00 |
| $15 | $150.00 | $100.00 | $75.00 | $60.00 |
| $20 | $200.00 | $133.33 | $100.00 | $80.00 |
| $25 | $250.00 | $166.67 | $125.00 | $100.00 |

Compare the figure with your typical order. If most orders are below it, the dollar offer costs you more. If most are above it, the percentage does.

## $10 off and 15% off, side by side

| Order | 15% off saves | $10 off saves | $10 as a percentage | Bigger discount |
| --- | --- | --- | --- | --- |
| $10 | $1.50 | $10.00 | 100% | $10 off |
| $20 | $3.00 | $10.00 | 50% | $10 off |
| $40 | $6.00 | $10.00 | 25% | $10 off |
| $75 | $11.25 | $10.00 | 13.3% | 15% off |
| $100 | $15.00 | $10.00 | 10% | 15% off |
| $150 | $22.50 | $10.00 | 6.7% | 15% off |
| $200 | $30.00 | $10.00 | 5% | 15% off |

You’ll see advice to use percentages under $100 and dollars over it, because the number looks bigger that way. The arithmetic is true: on a $40 item, “25% off” is a bigger number than “$10 off”, and they’re the same money. Whether your shoppers respond to that is something to test, not assume.

## What each one does to your margin

Say you keep 60% of the price after product cost. This is gross profit per order, before shipping and fees:

| Order | Full price | After 15% off | After $10 off |
| --- | --- | --- | --- |
| $20 | $12.00 | $9.00 | $2.00 |
| $40 | $24.00 | $18.00 | $14.00 |
| $100 | $60.00 | $45.00 | $50.00 |
| $200 | $120.00 | $90.00 | $110.00 |

A percentage takes the same share from every order. With a 60% margin, 15% off always leaves 45 cents of each original dollar.

A fixed amount hits small orders hardest and can wipe them out. On big orders it’s cheap. For how many extra sales either one needs, use our [discount break-even table](/blog/shopify-discount-break-even-math).

## Make dollars off safe with a minimum

A minimum purchase turns a fixed amount into a capped percentage. Pick the most you’ll give away and divide:

**Minimum order = dollars off ÷ highest percentage you’ll accept**

For $10 off and a 20% ceiling, that’s $10 ÷ 0.20 = **$50**. At $50 the customer gets 20% off. At $100 they get 10%.

The reverse problem, a percentage that grows too big on expensive orders, needs a different fix: see [how to cap a percentage discount](/blog/shopify-maximum-discount-amount-cap).

## Set it up in Shopify

1. Go to **Discounts** and click **Create discount**.
2. Choose **Amount off orders** for the whole cart, or **Amount off products** for certain items.
3. Under **Method**, pick **Discount code** or **Automatic discount**.
4. Under **Discount value**, choose **Percentage** or **Fixed amount** and enter the number.
5. Under **Minimum requirements**, add the minimum you worked out.
6. Set the uses, combinations and dates, then click **Save**.

### Once per order, or on every item?

This setting changes a fixed amount completely. For specific products or collections, Shopify ticks **Only apply discount once per order** by default. Untick it and [the amount comes off each eligible item](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount).

| Cart of eligible items | 15% off | $10 once per order | $10 off each item |
| --- | --- | --- | --- |
| One $20 bag | $3.00 | $10.00 | $10.00 |
| Two $20 bags | $6.00 | $10.00 | $20.00 |
| One $20 bag, one $90 kettle | $16.50 | $10.00 | $20.00 |

Two $20 bags at $10 off each is half price. Percentages don’t have this trap: Shopify applies them to every eligible unit.

When a fixed amount covers all products, Shopify spreads it across the cart in proportion to price. That matters when one item comes back. See [returns on discounted orders](/blog/shopify-return-discounted-order).

## Selling in more than one currency

A percentage means the same thing everywhere. A fixed amount doesn’t.

Shopify [converts a fixed discount at checkout](https://help.shopify.com/en/manual/international/pricing/discounts), using the current rate or your manual one. Your round $10 becomes an odd number of pounds, and it can change from day to day.

You have three choices:

- **Use a percentage** for international offers. It’s the simplest.
- **Make one discount per market.** Under **Eligibility**, choose **Markets** and limit each one.
- **Set round amounts in an app.** Hype Discounts has [Customize amounts for each market](https://discount-docs.usehype.com/docs/target-markets-and-currencies-832a465a-ce8a-4970-875b-483a26c69773), where you type a fixed amount in each currency. Our [POS and markets guide](/blog/shopify-pos-and-international-discounts) shows the steps.

## Which should you pick?

| Your situation | Start with |
| --- | --- |
| Prices from $10 to $200 in one offer | Percentage |
| Most orders are close to one size | Dollars off, with a minimum |
| You need a fixed budget: a $10 code capped at 300 total uses gives away $3,000 at most | Dollars off |
| You want orders to grow | Dollars off above a minimum slightly over your usual order |
| Several currencies | Percentage |

## Test both offers fairly

Pick two offers that cost the same on your typical order. If that’s $60, test $9 off against 15% off. Otherwise you’re testing a bigger discount against a smaller one.

- **On the Grow plan or higher,** Shopify can split your online store visitors with an [Experiment](https://help.shopify.com/en/manual/markets/rollouts/rollout-types). Leave offer A active as normal. In the treatment, deactivate A and activate B.
- **On other plans,** split your email list in half at random. Send each half its own code on the same day.

Then compare gross profit after discounts, not just orders. **Sales by discount codes** in your [sales reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) shows orders and the discount amount for each code. With a handful of orders on each side, treat the result as a hint.

## How Dana handles it now

Dana couldn’t reprint the cards that week, so she kept the code and added a $50 minimum. She wrote “on $50 or more” on the remaining cards by hand.

The filter pack no longer qualifies. A new customer who fills a $50 cart gets 20% off, and that’s the most anyone gets. For her email list, whose orders run from $20 to $210, she uses a percentage.

Before any new offer, she now does the sum for her cheapest and dearest products.

Launching something new? See [launch prices on Shopify](/blog/shopify-introductory-price-new-product).

## FAQ

### Is a percentage or a dollar discount better for low-priced products?

A percentage is safer. $10 off a $20 item is half price, while 15% off is $3. If you want dollars off, add a minimum purchase.

### How do I work out when $10 off equals a percentage?

Divide 10 by the percentage as a decimal. $10 off equals 20% off at $50, and 10% off at $100.

### Does a Shopify fixed amount discount apply to every item?

Not by default. For specific products or collections it comes off once per order, unless you untick **Only apply discount once per order**.

### What if the discount is bigger than the order?

The products drop to $0. Shopify says an order’s value can’t go below zero, so the customer doesn’t get the rest back.

**Related:** [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [20% Off, Up to $50: Cap a Discount on Shopify](/blog/shopify-maximum-discount-amount-cap) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount) · [Free Shipping or 10% Off: Which Costs You Less?](/blog/shopify-free-shipping-vs-discount)
