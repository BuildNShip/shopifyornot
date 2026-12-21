---
title: "How to Set Up VIP Tiers in Your Shopify Store"
description: "Part 4 of our Shopify loyalty series: set up Shopify VIP tiers in Flits, from entry methods and reset periods to tier rewards, downgrades and manual upgrades."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "VIP Tiers", "Tutorial"]
keywords: ["shopify vip tiers", "shopify vip program", "vip customers shopify", "Flits VIP tier program"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-vip-tiers-loyalty.webp"
    alt: "Poster-style cover: “Best customers, best perks” in amber beside rising Bronze, Silver and Gold tier bars."
---

Shopify VIP tiers group your customers by how much they buy, so your best regulars get something a first-time buyer doesn’t. This part walks through Flits’ VIP tier program: how customers qualify, how long they keep a tier, which rewards are issued automatically, and what happens when someone moves up or down.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 4 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 3](/blog/shopify-loyalty-points-redemption), Maya let customers redeem points in the cart, with a cap on how many points one order can use.

A handful of customers buy from her almost every month, and some have done so for years. Under a flat points program, they get the same treatment as someone who bought one candle on Black Friday. Maya wanted them to see a difference.

She decided to move to the Growth plan, which includes VIP tiers, and to base tiers on what customers actually spend.

## Why it matters

Tiers give regulars a goal and a status worth keeping. Because tiers reset or renew, they also give customers a reason to keep buying through the year, not just to spend points once.

## When to use it

- **You have a clear group of repeat big spenders:** VIP tiers, covered here.
- **You want every customer earning the same way:** points alone may be enough ([part 2](/blog/shopify-loyalty-points-earning-rules)).
- **You want tier members to earn faster during a sale:** use Multiplier Points with per-tier values ([part 2](/blog/shopify-loyalty-points-earning-rules)).
- **You’re bringing tiers over from another app:** see [part 14](/blog/shopify-loyalty-migration-smile-io).

**Plan note:** Flits’ VIP tiers start on the Growth plan. According to Flits’ pricing page (December 2026), Growth is $49 a month with up to 5 tiers, and Established ($199 a month) allows unlimited tiers.

## How to set up VIP tiers on Shopify

![Three Flits VIP tier cards, Bronze, Silver and Gold, each with its entry points and perks](/blog/flits/vip-tiers.webp)

*Image: Flits App Store listing.*

Go to **Shopify admin › Apps › Flits › Loyalty program › VIP**. If you don’t see the VIP tab, check your plan.

1. **Set your program start date.** Activity before this date doesn’t count toward tiers. You must enter one before saving, and it can’t be in the future.
2. **Choose your tier entry method** under **Tiers calculation**: **Points earned**, **Amount spent** or **Number of orders**. You can pick up to two.
3. **Choose a reset setting:** **Rolling year**, **Until following calendar year** or **No expiry**.
4. **Configure your tiers.** Flits creates **Bronze** (the base tier), **Silver** and **Gold**. Click **Edit** on each to set the name, icon, milestone, benefits and custom perks. The base tier is fixed at a milestone of 0, so every customer joins straight away.
5. **Add rewards** to each tier with **Add rewards**.
6. **Set re-entry and downgrade rules** in VIP tier settings.
7. **Click Activate** at the top of the VIP page and wait for “Tier evaluation successful.”
8. **Click Recalculate** in the **Status check** section to place existing customers in tiers.

Once the program is active, the start date is locked. Other settings can change, and each change triggers a re-evaluation. For several changes at once, Flits recommends deactivating first, then reactivating.

## How customers qualify for a tier

| Entry method | How it counts | Upgrade delay |
| --- | --- | --- |
| **Points earned** | Points from all earning rules | None, upgrades are immediate |
| **Amount spent** | Total spend since the start date | Optional |
| **Number of orders** | Orders placed | Optional |

With two methods, you choose **AND** (meet both) or **OR** (meet either). For spend and order count, **When to assign a tier** lets you choose **Placed**, **Paid** or **Fulfilled** plus a delay. Flits’ example is Fulfilled plus 14 days, so returns don’t push customers up a tier before the return window closes.

## How long customers keep a tier

| Reset setting | Tier lasts | Example from the docs |
| --- | --- | --- |
| **Rolling year** | 12 months from the date earned | Earned Mar 3, 2025, valid until Mar 3, 2026 |
| **Until following calendar year** | Rest of that year plus the next | Earned Nov 2025, valid until Dec 31, 2026 |
| **No expiry** | For good, unless refunds drop them below the threshold | Lifetime status |

When a period ends, customers who didn’t re-qualify move down according to your downgrade setting. No notifications go out during this bulk reset.

## Tier rewards vs custom perks

**Rewards** are issued automatically when a customer enters a tier: **Amount discount**, **Percentage off**, **Free shipping** or **Free product**. You can set usage limits, minimum purchases, combinations and expiry. New rewards start as **Inactive**, so switch each to **Active** before saving.

**Custom perks** are text only, such as “Early access to sales.” They show in the tier widget, but Flits doesn’t fulfill them. You handle them yourself.

## What happens when customers change tier

| Setting | Options |
| --- | --- |
| **Re-entry rewards** | **Allow all rewards**, **Allow only unclaimed rewards** or **Skip rewards on re-entry / renewal** |
| **Skipped tiers** | **Highest tier reward only** or **All skipped tier rewards** |
| **Downgrade** | **To base tier**, **To eligible tier** or **To previous tier** |

Unclaimed rewards from a lower tier stay available after an upgrade. Custom perks are never re-issued.

## Manual upgrades and exclusions

**One customer:** open them in the Flits **Customers** list, click **Update tier** and choose a higher tier. Only upgrades are allowed. Tick **Exclude this customer from re-evaluation of tiers** to keep the change, or a later **Recalculate** may undo it.

**A group:** tag customers in Shopify, for example `staff`, then add the tag under **Settings › Loyalty settings › Customer eligibility › Exclude customers from the VIP program**. Excluded customers can still earn and redeem points.

## Good to know

- **Bulk recalculations send no notifications,** even when tiers change. Only tier changes from a customer’s own activity trigger them.
- **The VIP tier preview** at the bottom of settings is a mockup, not live data.
- **Customers not moving up?** Flits suggests checking that the program is active, a start date is set, an entry method is ticked and any delay has passed, then running **Recalculate**.
- **Excluded products** can’t be used as free-product tier perks.

## How Maya uses it now

Maya renamed her tiers Wick, Flame and Hearth and set **Amount spent** with a **Fulfilled** plus 14-day delay, on a **Rolling year**. Flame gets free shipping, Hearth gets a free refill, and “early access to new scents” is a custom perk she sends by hand. She set downgrades to **To eligible tier** and tagged Jonah’s account `staff` to keep it out. Next, her regulars kept telling friends about her, so she set up referrals in part 5.

For how tiers fit with points, referrals and Shopify’s predicted spend tier, see our [Shopify loyalty programs guide](/blog/shopify-loyalty-programs-guide).

Only need one group and no app? See [giving VIPs their own discount](/blog/shopify-vip-customer-discount).

## FAQ

### What plan do I need for VIP tiers in Flits?

Growth or above. Growth allows up to 5 tiers and Established allows unlimited tiers, according to Flits’ pricing page.

### Can VIP tiers be based on spend instead of points?

Yes. Choose **Amount spent**, **Number of orders** or **Points earned**, or combine two with AND or OR.

### Do VIP customers lose their tier?

It depends on the reset setting. **Rolling year** and **Until following calendar year** re-evaluate; **No expiry** keeps the tier unless refunds take a customer below the threshold.

### Can I move a customer into a higher tier by hand?

Yes. Use **Update tier** on their profile, and tick the exclusion box so a recalculation doesn’t reverse it.

### Are customers emailed when their tier changes?

Only for changes caused by their own activity, like an order. Bulk recalculations and resets don’t send notifications.

**Next:** [How to Set Up a Shopify Referral Program](/blog/shopify-referral-program).
