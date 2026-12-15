---
title: "Shopify Loyalty Points: How to Set Up Earning Rules"
description: "Part 2 of our Shopify loyalty series: set Shopify loyalty points earning rules in Flits, from order points and sign-ups to birthdays, reviews and multipliers."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Earning Rules", "Tutorial"]
keywords: ["shopify loyalty points", "shopify points program", "shopify reward points", "Flits earning rules"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-loyalty-points-earning-rules.webp"
    alt: "Poster-style cover: “Every action earns points” in blue beside a list of earning rules: sign up, birthday, place order and product review."
---

Shopify loyalty points only work if customers know how to earn them, and if the rules don’t give away more than you meant to. This part covers Flits’ earning rules: points on orders (fixed, per dollar or by order number), sign-ups, newsletter, birthdays, social actions, reviews, plus the settings that decide when points land and which products count.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 2 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 1](/blog/shopify-loyalty-program-setup-guide), Maya installed Flits on the Free plan and turned on the app embed for her theme.

Now she had to decide what earns points. Her best customers buy an $18 refill every few weeks, while gift buyers place one big order in December and vanish. She wanted the refill regulars to feel it, and she wanted more people to make an account instead of checking out as guests.

She decided to keep it simple on the Free plan: points for signing up, joining her email list, following on Instagram and placing an order.

## Why it matters

Earning rules are the part of the program customers actually see. Clear, round numbers (“100 points per order”) are easy to remember. Rules that reward the behavior you want, like repeat orders or reviews, do more than a flat percentage on everything.

## When to use it

- **You’re setting up points for the first time:** start here, then set what points buy in [part 3](/blog/shopify-loyalty-points-redemption).
- **You want rewards based on status, not just points:** see VIP tiers in [part 4](/blog/shopify-vip-tiers-loyalty).
- **You want to reward people who bring friends:** see referrals in [part 5](/blog/shopify-referral-program).
- **You want points shown on product pages:** see [part 8](/blog/shopify-show-loyalty-points-product-page).

## Ways to earn points in Flits

![Flits admin showing a Ways to earn list and referral reward rules, each with points values and on/off toggles](/blog/flits/earning-rules.webp)

*Image: Flits App Store listing.*

You add each rule from **Loyalty Program › Add Ways to Earn**. Flits lists these options:

| Rule | What earns points | Plan note in the docs |
| --- | --- | --- |
| **Sign Up** | Creating an account | All plans |
| **Subscribe to newsletter** | Joining your email list, once per customer | All plans |
| **Place Order(s)** | Each order: fixed, per dollar or by order number | Basic fixed points on all plans |
| **Specific Product Purchase** | Buying products with chosen tags | Growth and Established |
| **Birthday** | On, before or after the customer’s birthday | Not stated |
| **Product Review** | Writing a review | Growth and Established |
| **Social media** | Facebook like/share, Instagram like/follow, X follow/share, TikTok follow | Like and follow on all plans |
| **Custom actions** | Any action you define and trigger yourself | Not stated |

## How to set up points on orders

Open **Place Order(s)** and pick an **Earning Value**:

| Option | How it works | Example from the docs |
| --- | --- | --- |
| **Fixed Amount Points** | The same points on every order | 50 points per order |
| **Increment of Points** | Points for every $1 spent | 100 points per $1 |
| **Based on Order Number** | Different points by order count | 25 points on order 1, then 10% from order 2 |

To set up fixed points:

1. Go to **Loyalty Program › Add Ways to Earn** and open **Place Order(s)**.
2. Choose **Fixed Amount Points** and enter the points per order.
3. Add a comment, such as “50 points for placing an order.” It appears in the customer’s records.
4. Under **Notifications**, tick **Mail** and/or **Push** if you want customers told when they earn.
5. Set **Status** to **Active** and click **Save**.

On Growth and Established you can also tick **Set a limit on how many times customer can earn on this action** and **Expire the reward earned on orders after**. The Free plan can’t limit frequency or set expiry on order points.

**Based on Order Number** lets you add a rule per order number with **Add Rule**, then use **Points on all orders from order number X onwards** for everything after. You can mix fixed and percentage, for example fixed points on the first order and a percentage after that.

## How to add sign-up, newsletter and birthday points

**Sign Up and newsletter:** choose the rule, enter the points in **Earning Value**, add a comment, set it to **Active** and save. Sign-up points arrive only after registration is complete.

**Birthday:** go to **Earning Rules › Add Ways to Earn › Birthday**, enter the points and choose **On birthday**, **Before birthday** or **After birthday**. Two optional settings:

- **Advanced: Birthday Entry Rules** require customers to save their birthdate a minimum number of days in advance. Flits suggests 2–7 days for most stores.
- **Set expiry days for redeeming birthday points** gives the reward a deadline.

Birthday points can be awarded once every 365 days per customer.

## How to reward reviews and social actions

**Product Review** (Growth and Established): add the rule, enter the points and optionally set limits such as one review per day. Flits documents a Judge.me integration. You set up the review rule in Flits first, then connect Judge.me under **Settings › Integration**. For the reviews themselves, see our [Judge.me review](/blog/judgeme-review-shopify), which covers what its Free and Awesome plans include.

**Social media:** choose the platform, enter the points, then the username or URL. Social points are click-based. Flits awards them when the customer clicks Like, Follow or Share and the link opens, because the platforms don’t let apps confirm the action. Like and follow earn once per customer; shares can be limited by time on Growth and above.

Judge.me also connects to other loyalty apps, such as Smile and LoyaltyLion. See [Reward Shopify Reviews With Loyalty Points via Judge.me](/blog/judgeme-loyalty-rewards).

## Loyalty settings that change how points are earned

Under **Settings › Loyalty settings**:

- **Reward based on order status:** choose **Placed**, **Paid** or **Fulfilled**. Flits calls Placed fastest but open to abuse, and Fulfilled the safest.
- **Exclude products:** search or browse to exclude products such as gift cards or low-margin items. Excluded products earn no points and can’t be offered as free-product rewards.

**Multiplier Points** has its own tab under **Flits › Loyalty**. You set a campaign name, start and end times and a multiplier, such as 2x. Only order points are multiplied, not sign-ups, reviews or referrals.

## Good to know

- **Percentage rewards round to two decimals.** Anything below $0.005 earns nothing, so very small orders on a 1% rule get zero points.
- **Running multiplier campaigns can’t be edited.** Only scheduled ones can be changed or deleted.
- **Flits doesn’t email customers about multiplier campaigns.** Promoting them is up to you.
- **Birthday entry rules don’t verify the real date of birth.** They only check when it was saved.

## How Maya uses it now

Maya set 100 points for **Sign Up**, 50 for the newsletter, 25 for an Instagram follow and a fixed 100 points per order. A fixed amount suits her refill buyers, since a small order counts as much as a big one. Next, she needed to decide what those points could buy, which is part 3.

To see how a Shopify points program fits with tiers, referrals and store credit, read our [complete guide to Shopify loyalty programs](/blog/shopify-loyalty-programs-guide).

## FAQ

### How do customers earn loyalty points on Shopify?

With Flits, through rules you add under **Add Ways to Earn**: orders, sign-up, newsletter, birthday, social actions, reviews, tagged products and custom actions.

### Should I use fixed or per-dollar points?

Fixed points reward every order the same, which suits frequent small orders. Points per dollar reward bigger baskets.

### Can I give double points for a sale?

Yes. **Multiplier Points** runs a time-limited campaign that multiplies order points, with optional different multipliers per VIP tier.

### Do social follows really get checked?

No. Flits awards social points when the link is clicked, because the platforms don’t let third-party apps verify the action.

### Can I stop points being earned on gift cards?

Yes. Add them under **Exclude products** in **Loyalty settings**. They then earn no points.

**Next:** [Let Customers Redeem Loyalty Points on Shopify](/blog/shopify-loyalty-points-redemption).
