---
title: "Shopify Tiered Discounts: Spend More, Save More"
description: "Part 8 of our Black Friday discounts series: build a Shopify tiered discount ladder with free shipping, money off and a gift, and pick how rewards add up."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Cart Goals", "Tutorial"]
keywords: ["shopify tiered discount", "shopify buy more save more", "shopify tiered discount app", "Hype Discounts cart goals"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-tiered-discount-spend-more-save-more.webp"
    alt: "Poster-style cover: “Spend more, save more” in olive beside a three-step ladder of $50, $100 and $200 rewards."
---

A Shopify tiered discount gives bigger carts bigger rewards: spend $50 and shipping is free, spend $100 and you save 10%, spend $200 and a gift goes in the box. It’s a simple idea that raises two practical questions. Does a $120 cart get one reward or two? And what does the shopper see along the way? Hype Discounts handles this with Cart Goals.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 7, 2026.** This is part 8 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 7](/blog/shopify-free-shipping-progress-bar), Dana set up a single free shipping goal at $50 with a bar that showed how much was left.

Cyber Monday brings her a different shopper: people buying several gifts at once, a few bags and a dripper for family. She wanted to reward those bigger orders without cutting the price of every bag for everyone.

She decided to give her Black Friday free shipping campaign an end date on Sunday night, duplicate it for Cyber Monday, and turn the copy into a three-step ladder: free shipping at $50, 10% off at $100, and a free pour-over dripper at $200.

## Why it matters for BFCM

A ladder gives a shopper a clear reason to add one more item, and the bar shows them the next step. The cost is that every step gives away margin, and a ladder can stack with your other offers. Before launch, work out what the biggest legitimate discount on a cart could be. Our [discount stacking guide](/blog/shopify-discount-stacking) walks through that check.

## When to use it

- **Different rewards at different spends:** Cart Goals with several tiers, this part.
- **Just free shipping over one amount:** one tier, in [part 7](/blog/shopify-free-shipping-progress-bar).
- **A lower price per unit for buying more of a product:** Volume Discount, in [part 9](/blog/shopify-volume-quantity-discounts).
- **A collection discount plus an order discount together:** several discounts in one campaign, in [part 10](/blog/shopify-combine-multiple-discounts).
- **“Whichever is worth more, 10% off or free shipping”:** Hype can’t do this. Each Cart Goals tier grants one reward.

## How to set up a tiered discount on Shopify

Create a Cart Goals campaign, or duplicate an existing one ([part 3](/blog/shopify-schedule-black-friday-sale) covers what a copy keeps). On the **Discount** step:

1. Choose your **Target markets**.
2. Tick **All products and collections** under **Customer buys from**, or click **Add Products / Collections**.
3. Click **Exclude Products / Collections** to leave items out.
4. Enter the **Minimum subtotal** for **Tier 1** under **Discount goals**.
5. Click **Select what customer gets...**, choose a reward and click **Save changes**.
6. Click **Add Tier** for each further goal, with a higher **Minimum subtotal** each time.
7. Choose **Grant reward for all completed goals** or **Grant reward for the latest completed goal**.
8. Click **Save**.
9. Add a **Progress banner** on the **Campaign blocks** step.

Each tier gets one of three rewards:

| Reward | Options |
| --- | --- |
| **Free gifts** | **Auto-add to cart** or **Let the customer choose** with **products max**. **Free**, **Percentage** or **Amount off each**. The edit icon on a gift limits it to some variants |
| **Amount off cart** | **Percentage** or **Fixed amount**, typed in **Amount off value** |
| **Free shipping** | **All countries** or **Selected countries**. Tick **Exclude shipping rates over a certain amount** to keep expensive rates out |

## All completed goals or the latest completed goal?

This setting decides whether rewards add up. The docs use the same ladder as Dana: free shipping at $50, 10% off at $100, a gift at $200. A $120 cart gets:

| Setting | Reward |
| --- | --- |
| **Grant reward for all completed goals** | Free shipping and 10% off |
| **Grant reward for the latest completed goal** | 10% off |

“All completed goals” is easy to explain: every step you pass, you keep. “Latest completed goal” costs less, but a shopper who crosses $100 loses free shipping.

## Two money-off goals never add up

If your ladder has two **Amount off cart** tiers, say 10% at $100 and 15% at $150, a shopper never gets both. Only the largest applies, even with **Grant reward for all completed goals**.

## How gifts behave on a ladder

**Auto-add to cart** adds the gifts of the highest free gift tier reached. With **Grant reward for all completed goals**, shoppers can claim lower tiers’ gifts in the Progress banner. Gift options otherwise work as in Gift with Purchase, covered in [part 6](/blog/shopify-free-gift-with-purchase).

## Show offers and the banner text

**Show offers** decides which gifts the Progress banner lists:

- **Current goal:** gifts appear once their tier is reached.
- **Next goal:** gifts appear before that too, locked until reached.
- **Hide goal:** no gifts listed.

Give each tier a **Goal name**, a **Label** and a **Success message**. The **Goal name** feeds `{{next_discount}}`, so a header can name the next reward:

```
Add {{pending_amount}} more for {{next_discount}}
```

Leave `{{next_discount}}` out of the **Final success message** and the last goal’s text, which have no next goal. Inside a goal’s fields, `{{min_cart_amount}}` shows its threshold and `{{discount}}` shows its value, such as $10 or 15% for an order discount.

## Count excluded products, or not

Only products under **Customer buys from** count toward the goals. If you exclude gift cards, for example, they don’t move the bar. To count excluded products anyway, tick **Include excluded products in cart goal calculation**.

## Good to know

- **Free shipping covers the full rate.** There’s no percentage off shipping.
- **A Hype Cart drawer shows only the first Cart Goals discount** if a campaign has several.
- **Duplicates don’t keep blocks.** Add the Progress banner again on the copy, along with its title or code.
- **Test the top of the ladder.** Place a test order at each threshold and check the totals before you pay.

## How Dana uses it now

Dana’s Cyber Monday ladder runs free US shipping at $50, 10% off at $100 and a free dripper at $200, with **Grant reward for all completed goals** and **Show offers** set to **Next goal**, so shoppers can see the dripper waiting. Her bags still had no reward for buying several of the same kind, which is part 9.

To stop a percentage growing too large, see [how to cap a discount](/blog/shopify-maximum-discount-amount-cap).

For choosing the numbers, see [spend-and-save tiers that pay off](/blog/shopify-spend-tier-amounts).

## FAQ

### How do I set up spend more, save more on Shopify?

With Hype Discounts, create a Cart Goals campaign, add a tier for each spend level with its reward, choose how rewards add up, and add a Progress banner.

### Does a customer get every tier’s reward or only the highest?

You choose. Grant reward for all completed goals gives every reward reached. Grant reward for the latest completed goal gives only the highest one.

### Can two percentage-off tiers stack in a tiered discount?

No. Two Amount off cart goals never add up: only the largest applies.

### Can a tier give free shipping or 10% off, whichever is better?

No. Each Cart Goals tier grants one reward, so Hype can’t pick between two for the shopper.

**Next:** [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts).
