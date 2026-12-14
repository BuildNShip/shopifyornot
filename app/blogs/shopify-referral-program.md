---
title: "How to Set Up a Shopify Referral Program"
description: "Part 5 of our Shopify loyalty series: set up a Shopify referral program in Flits with inviter and friend rewards, milestone points and refer-a-friend copy."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Referrals", "Tutorial"]
keywords: ["shopify referral program", "shopify referral program app", "refer a friend shopify", "Flits referral program"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-referral-program.webp"
    alt: "Poster-style cover: “Customers who bring friends” in purple beside two cards: your friend gets $10, you get $10."
---

A Shopify referral program rewards customers for bringing friends, and gives the friend a reason to make that first order. This part covers Flits’ referral rules: rewards for the inviter and the friend, when the inviter gets paid, milestone and repeat-order rewards, and what to write in the refer-a-friend section.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 5 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 4](/blog/shopify-vip-tiers-loyalty), Maya moved to the Growth plan and set up three VIP tiers based on spend.

Her regulars already send friends her way, especially around the holidays, but nothing rewards them for it. She also worried about the obvious loophole: someone creating fake accounts to collect rewards.

She decided to give the friend a small discount for signing up, and to reward the inviter only once the friend actually buys.

## Why it matters

People trust a recommendation from someone they know more than an ad. A referral reward turns that word of mouth into something you can see, count and encourage. Paying the inviter after a first order, rather than at sign-up, keeps the cost tied to real customers.

## When to use it

- **Your customers already recommend you:** set up referrals, covered here.
- **You haven’t set up points yet:** start with [part 2](/blog/shopify-loyalty-points-earning-rules), since some referral rewards are points.
- **You want referral offers on product pages or the loyalty page:** see [part 8](/blog/shopify-show-loyalty-points-product-page).
- **You want to show the referral link in customer accounts:** see [part 13](/blog/shopify-customer-account-page-login).
- **You’re still choosing a referral app:** compare free plans and fees in our [best referral apps for Shopify](/blog/best-referral-apps-shopify) roundup.

**Plan note:** Flits’ pricing page lists the referral program from the Growth plan up, and the help center marks the inviter and receiver rules, milestones and receiver’s order rule as Growth and Established.

## How Flits referrals work

1. A customer finds the **Refer a friend** section in your widget, reward page, customer account, mini account drawer or thank-you page.
2. They share their link by Facebook, WhatsApp or Twitter, whichever you’ve turned on.
3. The friend creates an account through the link. That creates the referral.
4. The friend gets their reward according to your rules.
5. The inviter gets their reward either straight away or after the friend’s first order, depending on your setting.

Referral counts and history show in the customer’s **Refer a friend** section.

## How to set up inviter and friend rewards

![Flits admin list of earning rules and referral reward rules, each with points values and on/off toggles](/blog/flits/earning-rules.webp)

*Image: Flits App Store listing.*

New merchants get default referral rules, which you can edit or replace.

1. Go to **Loyalty program › Referral › Referral rules**.
2. Click **Edit** beside **Inviter’s points**.
3. Under **Select a reward type**, choose **Points reward**, **Amount discount**, **Percentage off**, **Free shipping** or **Free product**.
4. Set the value. Discounts can have a minimum purchase; free shipping can have a shipping cap; a free product needs its discount value to match the price.
5. Under **When inviter will earn reward**, choose **When friend accepts invitation and creates account** or **When friend places first order**.
6. For points rewards, add limits if you want, such as the docs’ example of a maximum of $100 worth of points in 5 days.
7. Tick the sharing options: **Facebook Sharing**, **WhatsApp Sharing** and **Twitter Sharing**.
8. Keep `##referee_customer##` in the comment to show the friend’s name.
9. Click **Add ways to earn** or **Add referral rules** and set up the receiver’s reward the same way. It can be a different type, and you can use `##referrer_customer##` to show the inviter’s name.
10. Tick any notifications you want and click **Save**.

## The setup Flits recommends

Flits’ own strategy article suggests:

| Side | Reward | When |
| --- | --- | --- |
| **Friend (receiver)** | Any reward type | When they sign up |
| **Inviter** | Any reward type | **When friend places first order** |

Flits says this encourages genuine referrals and helps prevent abuse, since nobody earns from a fake account that never buys. It also suggests turning on Facebook and WhatsApp sharing and adding earning and time limits for inviters.

## Extra referral rules

Three more rules sit under **Loyalty Program › Referral**:

| Rule | Rewards the inviter when | Reward type |
| --- | --- | --- |
| **Points after ‘X’ number of referrals** | They hit a milestone, such as 5 or 10 successful referrals | Points only |
| **Receiver’s Order Rule** | The friend places a set order (for example their 2nd), or every order from a set number on | Points (its own article also lists discounts, free shipping and free product) |
| **Points on Receiver’s Total Spent** | The friend’s total spend reaches an amount | Points only, fixed or a percentage |

A successful referral counts when the friend creates an account through the link. If you only want to reward the inviter once, after the friend’s first order, the built-in **When friend places first order** option is enough. You don’t need the Receiver’s Order Rule for that.

## What to write in the refer-a-friend section

The widget and reward page both let you edit the referral heading, subheading and step descriptions. Flits’ content strategy article gives sample copy along these lines:

- **Same reward for both sides:** a “Get $10, give $10” heading, explaining both people get $10 when the friend signs up.
- **Reward on friend’s spend:** an “Earn when your friend shops” heading for logged-in customers.
- **Milestones:** a “Refer more, earn more” heading listing what 10 or 20 referrals earn.

Match the copy to your actual rules. If the inviter is only paid after a first order, say so.

## Good to know

- **Milestone and total-spent rules are points only.** The help center is split on the Receiver’s Order Rule: its own article lists discounts and free products, while the inviter article says it stays points-based. Check in the app.
- **Free-product rewards need stock.** If the product is deleted or out of stock, the rule shows a warning and the reward can’t be issued.
- **Percentage referral rewards round to two decimals,** like other percentage rewards, so tiny amounts can round to zero.
- **Flits suggests promoting referrals** after a purchase or a 5-star review, when customers are most likely to share.

## How Maya uses it now

Maya set the friend’s reward to $5 off a first order of $25 or more, and the inviter’s to 200 points **When friend places first order**. She turned on Facebook and WhatsApp sharing, added a milestone of 300 points for five referrals and rewrote the widget’s referral heading to match. Next, she had a different problem: refunds that she’d rather give back as store credit, which is part 6.

For how referrals fit into a full Shopify rewards program, see our [complete guide to Shopify loyalty programs](/blog/shopify-loyalty-programs-guide).

## FAQ

### How do I add a refer-a-friend program to Shopify?

With Flits on Growth or above, go to **Loyalty program › Referral › Referral rules**, set the inviter and receiver rewards, turn on sharing and save.

### When does the inviter get their referral reward?

You choose: when the friend creates an account, or when the friend places their first order. Flits recommends the first-order option.

### Can the inviter and friend get different rewards?

Yes. Each side is set up separately, so the inviter can earn points while the friend gets free shipping or a discount.

### Can I reward customers for multiple referrals?

Yes. **Points after ‘X’ number of referrals** adds points at milestones you set, such as 5, 10 or 25 successful referrals.

### How do customers share their referral link?

From the **Refer a friend** section on your storefront, by Facebook, WhatsApp or Twitter, depending on which you turn on.

**Next:** [How to Refund to Store Credit on Shopify](/blog/shopify-store-credit-refunds).
