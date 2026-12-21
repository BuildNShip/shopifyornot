---
title: "20% Off, Up to $50: Cap a Discount on Shopify"
description: "Shopify’s percentage discounts have no maximum discount amount setting. Get “20% off, up to $50” with fixed tiers, spend goals or item limits, with the math."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Discount Codes", "Tiered Discounts", "Hype Discounts", "Margin"]
keywords: ["shopify maximum discount amount", "shopify cap percentage discount", "shopify 20 percent off up to 50", "shopify discount limit dollar amount"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-maximum-discount-amount-cap.webp"
    alt: "Poster reading “20% off up to $50” beside a checklist: spend $50 – save $10; spend $100 – save $20; spend $250 – save $50; spend $1,150 – save $50"
---

Shopify has no maximum discount amount setting for percentage discounts, so “20% off, up to $50” can’t be typed in as one offer. You can get very close with fixed amounts that step up with the cart, and the customer never receives more than your cap.

This guide shows what Shopify does offer, four workarounds with worked numbers, and what a developer can build if you need the exact rule.

One section uses Hype Discounts. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield emailed 20% off to Ridgeline Roasters subscribers. She was thinking of $45 coffee orders, where it costs her $9.

Then a new office used it on a $1,150 order: an espresso machine, a grinder and beans. The code took off $230. The machine alone had less than 20% margin.

She didn’t want to stop offering 20%. She wanted it to stop at $50.

## Does Shopify have a maximum discount amount?

Not for the value. Shopify’s page on [amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) lists a percentage or a fixed amount, what it applies to, minimum requirements, eligibility, usage limits, combinations and dates. There’s no field for the most a percentage can take off.

One setting sounds like it and isn’t:

| Setting | What it limits | Does it cap the dollars off? |
| --- | --- | --- |
| **Maximum discount uses** | How many times a code can be used | No |
| **Limit to one use per customer** | Uses per person | No |
| **Minimum purchase amount** | The smallest cart that qualifies | No |
| **Only apply discount once per order** | A fixed amount on several items | Yes, but only for fixed amounts |

We checked Hype Discounts too. Its docs don’t list a maximum value for a percentage discount either, though it has item limits that help (workaround 4).

## Find your cap point first

The cap starts to matter at one cart size:

**Cap point = maximum discount ÷ percentage**

For 20% up to $50, that’s 50 ÷ 0.20 = **$250**. Below $250, it’s an ordinary 20% off. Above it, it’s $50 off.

| Offer | Cap point |
| --- | --- |
| 10% off, up to $25 | $250 |
| 15% off, up to $30 | $200 |
| 20% off, up to $50 | $250 |
| 25% off, up to $40 | $160 |

If almost none of your orders pass the cap point, the simple percentage may be fine. Check your largest orders of the last few months before you build anything.

## Workaround 1: one fixed amount with a minimum

The quickest version is a single discount: **$50 off orders of $250 or more**. It can’t take off more than $50, and it can’t be worth more than 20% of the cart.

1. In Shopify, go to **Discounts** and click **Create discount**.
2. Choose **Amount off orders**.
3. Pick **Discount code** or **Automatic discount**.
4. Under **Discount value**, choose **Fixed amount** and enter 50.
5. Under **Minimum requirements**, choose **Minimum purchase amount** and enter 250.
6. Set an end date and click **Save**.

**The catch:** a $45 coffee order gets nothing. That’s fine for an equipment offer, less so for a subscriber thank-you.

## Workaround 2: fixed amounts that step up

Use several fixed amounts, each worth 20% at its minimum. The top step is your cap.

| Spend at least | Take off |
| --- | --- |
| $50 | $10 |
| $100 | $20 |
| $150 | $30 |
| $200 | $40 |
| $250 | $50 |

Compared with the exact rule:

| Cart | Plain 20% | 20% up to $50 | Steps |
| --- | --- | --- | --- |
| $45 | $9 | $9 | $0 |
| $60 | $12 | $12 | $10 |
| $120 | $24 | $24 | $20 |
| $180 | $36 | $36 | $30 |
| $240 | $48 | $48 | $40 |
| $400 | $80 | $50 | $50 |
| $1,150 | $230 | $50 | $50 |

The steps are never more generous than the capped offer, and they’re easier to explain: “Save $10 for every $50, up to $50.”

If small carts matter, add a lower step, such as $5 off $25.

### Build the steps in Shopify

Create five automatic discounts, one per row, each **Amount off orders** with a **Fixed amount** and a **Minimum purchase amount**. Leave **Order discounts** unticked under **Combinations** on all five. A $400 cart then qualifies for every step but gets [only the best one](https://help.shopify.com/en/manual/discounts/discount-combinations), $50.

Don’t skip that last part. If they combine, the same cart would get 10 + 20 + 30 + 40 + 50 = $150 off.

This uses five of your [25 automatic discount slots](/blog/shopify-25-automatic-discount-limit), and everyone gets it. With codes, you’d need a different one for each step, because a Shopify discount has one value and one minimum.

### Build the steps in one campaign

Hype Discounts can hold the whole ladder behind one code, link or automatic campaign:

1. Create a campaign and choose [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff).
2. On the **Discount** step, enter **Minimum subtotal** 50 for **Tier 1**.
3. Click **Select what customer gets...**, choose **Amount off cart**, then **Fixed amount**, and enter 10.
4. Click **Add Tier** for each further row.
5. Click **Save** and test a cart at each step.

Two **Amount off cart** goals never add up in Hype: only the largest applies. See the full set-up in [spend more, save more](/blog/shopify-tiered-discount-spend-more-save-more).

## Workaround 3: keep expensive products out

If one or two big items cause the problem, leave them out and keep the plain 20%.

1. Create a collection for the offer with a price condition, such as **Price is less than** 100. Add a condition for product type if you need one.
2. Create the discount as **Amount off products** and point it at that collection.

Now no single unit can take off $20 or more. The espresso machine stays at full price.

Two catches:

- **It caps each item, not the order.** Ten $60 bags are still $600 of coffee, and 20% of that is $120.
- **Variants can slip through.** Shopify’s [collection conditions](https://help.shopify.com/en/manual/products/collections/conditions) match a product if any of its variants matches. A coffee with a $20 bag and a $140 case gets in, case included.

See also [discounts applying to excluded products](/blog/shopify-discount-applying-to-excluded-products).

## Workaround 4: limit how many items get the discount

Hype’s [Multi Products Discount](https://discount-docs.usehype.com/docs/multi-products-discount-cdaac5fb-37ce-4b89-921b-c62f42568a00) has two limits under **Usage limits**: the number of cart lines that get the discount, and the number of units on a line. Together with a price limit, they make a true ceiling:

**Largest possible discount = top price × lines × units × percentage**

| Top price in the collection | Lines | Units per line | At 20% off, the most you give |
| --- | --- | --- | --- |
| $250 | 1 | 1 | $50 |
| $125 | 2 | 1 | $50 |
| $50 | 1 | 5 | $50 |
| $25 | 2 | 5 | $50 |

With the line limit on, the discount goes to the most expensive eligible product unless you change **Apply discount first to**. Say it clearly in the offer: “20% off one item.”

## The exact rule: ask a developer

Shopify Functions let an app work out a discount with its own logic. Shopify’s [discount function reference](https://shopify.dev/docs/api/functions/latest/discount) allows percentage and fixed amount values, so a function can compare 20% of the cart with $50 and give the smaller. Shopify’s docs even show an example [settings screen](https://shopify.dev/docs/api/admin-extensions/latest/targets/function-settings) with a percentage and a maximum amount per order. A custom app with functions needs [Shopify Plus](https://shopify.dev/docs/apps/build/functions). On other plans, look for a public app on the App Store that states a maximum amount, and test it on one order first.

## Wording you can copy

- “Save $10 for every $50 you spend, up to $50 off.”
- “$50 off orders of $250 or more. One discount per order.”
- “20% off one bag or brewer under $100. Machines not included.”

Don’t write “20% off, up to $50” if you’ve built steps. A $60 cart gets $10, which isn’t 20%, and the shopper will notice.

## How Dana handles it now

Dana built the five steps as one Hype code campaign, because her subscribers were used to typing one code. Her $45 regulars were the weak spot, so she added a first step of $8 off $40.

The office’s next $1,150 order would now cost her $50, not $230. Before any percentage offer goes out, she multiplies it by the most expensive thing in the store. If the answer hurts, she uses fixed amounts.

## FAQ

### Can I set a maximum discount value on a Shopify discount code?

Not for a percentage code. Use a fixed amount with a minimum purchase, or several steps that stop at your maximum.

### Does “Maximum discount uses” cap the amount?

No. It limits how many times the code works. One use can still be a very large discount.

### How do I stop 20% off from applying to expensive products?

Point the discount at a collection that leaves them out, by price, tag or product type.

### What about a cap across all customers?

That’s a budget, not a per-order cap. Limit total uses and multiply: 100 uses of a $50 discount can’t cost more than $5,000.

**Related:** [Shopify Tiered Discounts: Spend More, Save More](/blog/shopify-tiered-discount-spend-more-save-more) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits)
