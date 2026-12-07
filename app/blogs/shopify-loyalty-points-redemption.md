---
title: "Let Customers Redeem Loyalty Points on Shopify"
description: "Part 3 of our Shopify loyalty series: let customers redeem points on Shopify with Flits for discounts, free products or free shipping, and cap points per order."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Redemption", "Tutorial"]
keywords: ["shopify redeem points", "shopify reward points redeem", "shopify loyalty discount", "Flits ways to redeem"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-loyalty-points-redemption.webp"
    alt: "Poster-style cover: “Points in, discount out” in teal beside a card turning 500 points into $5 off."
---

Letting customers redeem points on Shopify is where a loyalty program starts paying them back, and where it can quietly cost you too much. This part covers Flits’ redemption rules (cart value, fixed discount, increments, percentage off, free product, free shipping and gift card), where customers redeem and how to cap what one order can use.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 3 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 2](/blog/shopify-loyalty-points-earning-rules), Maya set up points for sign-ups, newsletter, Instagram follows and a fixed 100 points per order.

Points that can’t be spent are just a number. But Maya’s margins on an $18 refill are thin, and she didn’t want a long-time customer to wipe out a whole small order with a big balance.

She decided to stay on the Free plan and use the one redemption rule it includes, based on cart value, with a cap on points per order.

## Why it matters

Redemption is what makes points feel real. It’s also the cost side of the program. The right rules let customers spend points without a single order turning free, and minimum purchase amounts can nudge baskets up a little.

## When to use it

- **You’ve set earning rules and need something to spend on:** start here (earning is [part 2](/blog/shopify-loyalty-points-earning-rules)).
- **You want rewards that come with status,** not by spending points: see VIP tier rewards in [part 4](/blog/shopify-vip-tiers-loyalty).
- **You’re on Shopify Plus and want redemption at checkout:** see [part 9](/blog/shopify-redeem-points-at-checkout).
- **You want points redeemed at your shop counter:** see [part 10](/blog/shopify-pos-loyalty-program).

## Ways to redeem points in Flits

Go to **Loyalty Program › Loyalty › Redeeming rule › Add Ways to Redeem**. The options, with the help center’s examples:

| Rule | What the customer gets | Example from the docs |
| --- | --- | --- |
| **Based on Cart Value** | Up to a set number of points per cart value range | Ranges with fixed or percentage rewards |
| **Fixed Amount Discount** | A flat amount off | 200 points = $10 off |
| **Increment-Based Point Redemptions** | A discount in set steps | Every 100 points = $1 off |
| **Percentage Off** | A percentage off the order | 100 points = 10% off |
| **Free Product** | A chosen product at no cost | 150 points for a product |
| **Free Shipping** | Free delivery up to a shipping cap | 100 points = free shipping |
| **Gift card** | A real Shopify gift card | 500 points for a $5 gift card |

The help center’s plan table shows **Based on Cart Value** on the Free plan, and amount, percentage, free shipping and free product rules on Growth and Established. Flits’ pricing page lists “Redemption based on cart values” and “Fixed/Increment based/Percentage redemption” as separate features. Check your plan in the app before you build a rule you can’t use.

## How to set up cart value-based redemption

1. Go to **Loyalty Program › Loyalty › Redeeming Rule**.
2. Click **Add new rule** and set the cart value **from** and **to** amounts for the first range.
3. Add more ranges. Use **Max** as the top of your highest range, so there are no gaps.
4. For each range, enter the points needed and choose **Fixed** or **Percentage** as the reward.
5. Keep the default comment “Redeemed on order number ##order_number##” or write your own.
6. Set a maximum number of points that can be redeemed per order. Flits recommends this so a large balance can’t make an order 100% free.
7. Choose the redemption location and whether the reward combines with order, product or shipping discounts.
8. Tick the notifications you want, switch the rule to **Active** and save.

## How to set up fixed, percentage and free-product rewards

On plans that include them, every rule follows the same pattern under **Ways to Redeem**:

1. Pick the rule type and enter the points required.
2. Enter the reward: the discount amount, the percentage, the product, or the maximum shipping cost.
3. Add a **Minimum purchase amount**. For fixed discounts, Flits suggests a minimum 2–5 times the discount, such as $10 off orders of $25 or more.
4. Tick the discount types it can combine with. Free shipping can’t combine with another shipping discount.
5. Use **Manage** next to **Redemption Location** to choose cart or checkout.
6. Set the rule to **Active** and save.

For a truly free product, set the discount value to match the product’s price. **Increment-Based Point Redemptions** adds an entry gate (minimum points) and a maximum per transaction.

## Where customers redeem points

![The Flits floating loyalty widget and a loyalty landing page on a Shopify storefront](/blog/flits/loyalty-widget-page.webp)

*Image: Flits App Store listing.*

Customers check their balance and rewards in three places:

- **Customer account page:** total points and available rewards.
- **Reward widget:** a floating widget, on the Free plan per the pricing page.
- **Reward page:** a dedicated loyalty page, on Growth and Established.

They apply points in one of two places. You set this under **Onsite Content › Points redemption location**:

| Location | Who can use it |
| --- | --- |
| **Cart page (default)** | All stores |
| **Cart page (set manually)** | All stores, by pasting a code snippet into your theme |
| **Checkout** | Shopify Plus only, using the Flits checkout extension |

## What the customer sees

By default, customers see a dropdown on the cart page and choose how many points to spend. Once any new **Ways to Redeem** rule is active, this changes to a **Select Reward** button that opens a popup listing eligible rewards. Rewards they can’t use yet show in grey. The customer clicks **Apply**, and the reward appears in the order summary at checkout.

## Good to know

- **For a free product, the item has to be in the cart.** Discounts only apply when the relevant items are there.
- **Pausing a rule stops spending, not earning.** Customers keep collecting points while a rule is inactive.
- **Gift cards from points are bearer codes.** Anyone with the code can use it, like any Shopify gift card.
- **Excluded products can’t be free-product rewards.** The rule shows a warning if its product is later excluded.

## How Maya uses it now

Maya set up a cart value rule. *Hypothetical numbers:* carts from $1 to $40 can use 200 points for $5 off, carts from $40.01 to **Max** can use 400 points for $10 off, and no order can use more than 400 points. With 100 points per order, a regular earns $5 off every second order. Next, she wanted to recognize her biggest customers, which meant VIP tiers in part 4.

## FAQ

### How do customers redeem points on Shopify?

With Flits, they open the cart, pick a reward from the dropdown or **Select Reward** popup and click **Apply**. Shopify Plus stores can also offer redemption at checkout.

### Which redemption rule works on Flits’ Free plan?

The help center lists **Based on Cart Value** as the redemption rule available on Free.

### Can I limit how many points a customer uses on one order?

Yes. Cart value rules let you set a maximum per order, and increment rules have a maximum per transaction.

### Can customers redeem points for free shipping?

Yes, on plans that include the **Free Shipping** rule. You can cap the shipping amount it covers and require a minimum purchase.

### Why can’t my customers redeem at checkout?

Checkout redemption uses Shopify checkout extensions, which Flits says are only available to Shopify Plus stores. Other stores redeem on the cart page.

**Next:** [How to Set Up VIP Tiers in Your Shopify Store](/blog/shopify-vip-tiers-loyalty).
