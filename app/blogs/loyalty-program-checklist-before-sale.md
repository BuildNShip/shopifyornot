---
title: "Loyalty Program Checks Before a Big Shopify Sale"
description: "A loyalty program checklist for BFCM and big Shopify sales: points liability, redemption caps, expiry rules, plan order limits and technical checks under load."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Customer Retention Guides"
tags: ["Customer Retention", "BFCM", "Loyalty Program", "Checklist"]
keywords: ["loyalty program checklist", "points liability", "loyalty program bfcm", "Flits points expiry tool"]
readingTime: "6 min read"
cover:
    url: "/blog/loyalty-program-checklist-before-sale.webp"
    alt: "Poster-style cover: “Check it before the rush” in maroon beside a checklist: points liability, redemption caps, expiry rules and load testing."
---

This loyalty program checklist covers what to confirm before a big Shopify sale, when sign-ups, orders and points all spike at once. A broken balance or a surprise expiry in the middle of BFCM costs trust fast, and a program that owes more than you planned costs margin for months.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This guide draws on Flits’ free [BFCM Guide 2026](https://cdn.shopify.com/s/files/1/0030/7491/6461/files/E-_Book.pdf?v=1788936594) e-book, with our own commentary.

## Why check the loyalty program before a sale

Flits’ guide has a short section called “Loyalty Program Hygiene”. It names three things to settle before BFCM volume hits: points liability, redemption caps and expiry rules. It pairs them with technical readiness: making sure the site, checkout and apps hold up under peak traffic.

## The checklist at a glance

| Check | Question to answer | Do it by |
| --- | --- | --- |
| Points liability | What are all outstanding points worth? | 8 weeks out |
| Redemption caps | Can one order drain too much points value? | 8 weeks out |
| Expiry rules | Are they current and clearly stated? | 8 weeks out |
| Plan limits | Will sale volume exceed your app plan? | 4 weeks out |
| Technical readiness | Do balances, checkout and widgets work under load? | 2 weeks out |

For 2027, eight weeks out is Friday, October 1, four weeks out is October 29, and two weeks out is November 12. Our [loyalty-first BFCM calendar](/blog/bfcm-loyalty-marketing-calendar) has the full timeline.

## 1. Points liability: know what you owe

Points liability is the value of every point your customers hold but haven’t spent. Each one is a future discount you have promised. The guide’s advice is to account for it before BFCM sign-ups and purchases arrive, so the program doesn’t owe more in future redemptions than the business planned for.

- [ ] Find the total outstanding points balance across all customers.
- [ ] Convert it to dollars using your redemption rate.
- [ ] Estimate how much BFCM will add, especially if you run bonus or multiplier points.
- [ ] Decide whether that figure fits your margin plan for December and January.

*Example: a hypothetical candle store lets customers redeem 100 points for $1 off. Its customers hold 1,500,000 unspent points, which is $15,000 in potential discounts. If it doubles points over BFCM weekend and expects to issue another 400,000 points, that adds $4,000. Not every point will be redeemed, but the store now knows the ceiling.*

This is plain arithmetic; ask your accountant how to treat outstanding points in your books.

## 2. Redemption caps: limit how much one order can take

The guide recommends setting or reconfirming redemption caps, so a single order can’t drain a disproportionate share of points value. This matters most on sale days, when a points discount stacks on top of a markdown.

- [ ] Decide the most points one order can redeem.
- [ ] Decide whether points can combine with sale prices or discount codes.
- [ ] Test a redemption on a discounted product before the sale.

Check whether your app supports a cap, and where. In Flits, the help center documents it on increment-based redemption rules: under **Loyalty Program › Ways to Redeem**, an increment-based rule can set a minimum points requirement, a **maximum redeemable points per transaction** and a minimum purchase amount.

## 3. Expiry rules: current and clearly stated

The guide warns that unclear expiry leads to support tickets about points that quietly lapsed. Check before the sale, not during it.

- [ ] Confirm what your expiry rule actually is in the app.
- [ ] Make sure the loyalty page, widget and FAQ say the same thing.
- [ ] Don’t let a large batch of points expire in the middle of the weekend.
- [ ] Send reminders before points expire.

## 4. Plan limits: check your app’s order allowance

Most loyalty apps price by orders, and BFCM is your highest-order month. Check what your plan includes and what happens if you go over, before November.

- [ ] Find your plan’s monthly order limit.
- [ ] Estimate November orders from last year.
- [ ] Read what your app charges, or restricts, above the limit.

## 5. Technical readiness: test under load

From the guide’s technical checklist:

- [ ] Run a site and app load check under simulated peak traffic, not a quiet-hour spot check.
- [ ] Walk through the entire checkout on desktop and mobile, with every payment method you support.
- [ ] Confirm loyalty and wishlist apps pull live data correctly under load. A missing balance or wishlist item on peak weekend erodes trust fast.
- [ ] If you are switching to a BFCM theme, confirm every app still appears on it.
- [ ] Check how points are handled on cancelled and refunded orders before returns start.

## Doing this with a loyalty app

Flits is one option. Here is how its documented features map to the checklist:

| Check | Flits feature | Series part |
| --- | --- | --- |
| Points liability | Points program insights and the monthly points report | [Series hub](/blog/shopify-loyalty-program-setup-guide) |
| Redemption caps | Maximum redeemable points per transaction on increment-based redemption rules | [Redemption](/blog/shopify-loyalty-points-redemption) |
| Expiry rules | Points expiry tool, pre-expiry notifications, yearly credit expiry | [Points expiry](/blog/shopify-loyalty-points-expiry) |
| Cancelled orders | Adjust points on cancellation | [Store credit refunds](/blog/shopify-store-credit-refunds) |
| Fixing balances | Manual and bulk points adjustment | [Migration and bulk points](/blog/shopify-loyalty-migration-smile-io) |
| New BFCM theme | “Apply Flits to All Themes” | [Series hub](/blog/shopify-loyalty-program-setup-guide) |

A few details from Flits’ help center:

- **Yearly credit expiry** lives under **Premium Tools › Loyalty & Rewards › Set up**, in the **Yearly Expiry** section. You choose the date range of credits to expire and the date they expire, and you can leave the rule **Inactive** until you are sure.
- **Apply Flits to All Themes** on the Flits dashboard turns on the Flits app embed across your live and unpublished themes, with an option to add it to themes you add later. It works on themes with Theme Code Version 3 or above.
- **Manual points adjustment** from a customer profile lets you credit or debit points, with optional expiry days. The help center lists it for Growth and Established plans; bulk adjustment by CSV is Established only.

On plan limits: according to Flits’ pricing page (December 2026), the Free plan covers 250 orders a month, Starter 500, Growth 1,000 and Established 4,000, with $10 per additional 100 orders on Growth and Established. The order count resets on the 1st of each month. The points expiry tool sits on the Established plan.

The cap is set on each increment-based rule (a fixed-points reward, say 500 points for $5, is already a set amount), so review every active redeem rule before the sale.

## FAQ

### What is points liability in a loyalty program?

The value of all points customers have earned but not yet redeemed: outstanding points multiplied by what each point is worth.

### Should I cap points redemptions during a sale?

Flits’ guide recommends it, so one order can’t take a disproportionate share of points value. In Flits, increment-based redeem rules have a maximum points per transaction setting.

### Should points expire during BFCM?

Avoid letting a large batch lapse during the weekend. Confirm your rule, state it clearly and send reminders before expiry.

### When should I run these checks?

Start eight weeks out. For BFCM 2027, that is October 1.

### What happens if BFCM orders exceed my loyalty app plan?

It depends on the app. Flits’ pricing page says additional usage-based charges apply if you exceed your plan’s monthly order limit, so estimate your November volume first.

**Next:** [How to Increase Repeat Purchase Rate on Shopify](/blog/increase-repeat-purchase-rate-shopify).
