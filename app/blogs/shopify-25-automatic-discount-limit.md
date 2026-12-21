---
title: "Shopify’s 25 Automatic Discount Limit: Free Up a Slot"
description: "Hit the Shopify automatic discount limit of 25? See what counts, audit your list with a simple table, and free slots without ending the offers you need."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Automatic Discounts", "Discounts", "Hype Discounts", "Hype Bundles", "Troubleshooting"]
keywords: ["shopify automatic discount limit", "shopify 25 automatic discounts", "too many automatic discounts shopify", "free up automatic discount slot shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-25-automatic-discount-limit.webp"
    alt: "Poster reading “25 is the limit” beside a checklist: active – counts; scheduled – counts; codes – don't count; expired – free a slot"
---

The Shopify automatic discount limit is 25 per store, and discounts created by apps count toward it. You can’t raise it, but you can usually free several slots in one sitting: deactivate finished offers, merge similar sales into one discount, and move private offers to codes.

Below is what counts, an audit table to copy, and five ways to get slots back.

Two of the examples use Hype’s apps. We’re a Shopify agency, and we don’t build Hype Discounts or Hype Bundles. This guide is an independent walkthrough based on the public documentation for [Hype Discounts](https://discount-docs.usehype.com/) and [Hype Bundles](https://bundle-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wanted a small Valentine’s offer at Ridgeline Roasters: 15% off drip bag boxes, applied automatically. She built it, tried to turn it on, and couldn’t. The store already had 25 automatic discounts.

She could name about ten of them. The rest had piled up over two years, one “quick sale” at a time.

## What counts toward the Shopify automatic discount limit

Shopify’s wording is up to 25 automatic discounts that are [active or scheduled during the same period](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts), including discounts from apps. So a sale you’ve scheduled for next month can clash with offers that will still be running then.

| Discount | Uses a slot? |
| --- | --- |
| Active automatic discount made in Shopify | Yes |
| Automatic discount scheduled for an overlapping period | Yes |
| Active automatic campaign in Hype Discounts | Yes, one per campaign |
| All your bundles in Hype Bundles | One slot between them |
| Each active volume discount in Hype Bundles | Yes, one each |
| Discount code, including one with thousands of unique codes | No |
| Link campaign in Hype Discounts | No |
| Expired or deactivated discount | No |
| A sale price with a compare-at price | No, it isn’t a discount |

The bundle and volume rows come from the [Hype Bundles FAQ](https://bundle-docs.usehype.com/docs/bundles-faq-1831d40a-e92b-4b02-a94e-974eea3bf606). Other apps may work differently, so check how each one shows up in your list.

For limits on codes, segments and products, see [how many discount codes Shopify can have](/blog/shopify-discount-code-limits).

## Audit your list in 15 minutes

1. In your Shopify admin, go to **Discounts**.
2. Add the **Method** filter and choose automatic discounts, then add the **Status** filter and choose active.
3. Count what’s left. Repeat with scheduled discounts.
4. Copy each one into the table below.
5. Fill in the last column before you switch anything off.

| Name | Made in | Who it’s for | End date | Orders last month | Decision |
| --- | --- | --- | --- | --- | --- |
| | Shopify / app | Everyone / a group | | | Keep / merge / code / sale price / off |

The **Times used** filter helps you find dead ones. So does the [Sales by discount codes report](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report#sales-by-discount), which shows orders for each discount, automatic ones included.

Look hard at every row where **End date** is empty. Shopify says a discount with no end date doesn’t expire, so it holds its slot until you act.

## Five ways to free a slot

### 1. Turn off what’s finished

Start here, because at 25 you need one free slot before you can switch on anything new.

1. On the **Discounts** page, tick the ones you no longer need.
2. Click **Deactivate discounts**, then **Deactivate**.

Deactivating keeps the settings. Deleting is permanent, so save it for discounts you’ll never want again.

If an app made the discount, turn it off in the app. In Hype Discounts, open the campaign and choose **Disable Campaign** under **More Actions**.

**Don’t switch off a discount called “Hype Bundle Discount (Do not delete)”.** All your Hype bundles share it, and [every active bundle is paused](https://bundle-docs.usehype.com/docs/activate-turn-off-or-delete-an-offer-e2582288-6e8f-42ef-b294-dc2751673d23) if it goes.

### 2. Merge sales that have the same rate

One Shopify discount can cover several collections. If you have three separate 15% discounts for three collections, add all three collections to one under **Applies to** and deactivate the other two. That’s two slots back, with no app.

Check that the dates, eligibility, minimums and **Combinations** match first. The merged discount has one set of each.

### 3. Merge sales with different rates

Shopify’s own discount holds [one value](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), so 20% off beans and 10% off gear need two. An app can hold both in one slot.

In Hype Discounts, a [Multi Products Discount](https://discount-docs.usehype.com/docs/multi-products-discount-cdaac5fb-37ce-4b89-921b-c62f42568a00) sets a different discount for each group of products. A campaign can also hold [several discounts of any type](https://discount-docs.usehype.com/docs/several-discounts-in-one-campaign-aa203b67-ab26-49fd-89b4-2a395513ff6b).

The limits to know before you merge:

- Everything in the campaign shares one start and end date, one set of eligible customers and one **Combinations** setting.
- Keep each product in one group, so two rates don’t compete for it.
- One campaign can use up to 100 collections, included and excluded.

Hype Discounts has its own [plan](https://discount-docs.usehype.com/docs/how-pricing-works-90dd54cb-4e94-4248-b399-3fe3bdd478df), so don’t install it only to save one slot. Try steps 1, 2, 4 and 5 first.

### 4. Move private offers to a code or link

An offer for subscribers, past buyers or event guests doesn’t need to be automatic. Make it a discount code and share it with Shopify’s own [shareable link](https://help.shopify.com/en/manual/discounts/managing-discounts), which applies the code for the shopper. Codes don’t use a slot.

You gain usage limits too, which automatic discounts don’t have. The trade-offs are in [automatic discount vs code vs link](/blog/shopify-automatic-discount-vs-code).

### 5. Turn permanent markdowns into sale prices

If something has been “20% off” for a year, that’s its price. Lower **Price**, put the genuine earlier price in **Compare-at price** if it’s still honest to show it, and drop the discount.

Remember that a sale price is a real price: other discounts will come off it. Our [compare-at price guide](/blog/shopify-compare-at-price-guide) covers that and how to undo it.

## A worked audit

This is Dana’s list before and after. It’s an illustration, but the pattern is common enough to check yours against.

| Type | Before | What changed | After |
| --- | --- | --- | --- |
| Collection sales at different rates | 6 | Merged into one Hype campaign | 1 |
| Old seasonal offers with no end date | 4 | Deactivated | 0 |
| Permanent markdowns | 2 | Changed to sale prices | 0 |
| Volume discounts in Hype Bundles | 5 | Kept | 5 |
| All bundles in Hype Bundles | 1 | Kept | 1 |
| Free shipping offers | 3 | Kept | 3 |
| Order discounts | 3 | Subscriber offer moved to a link | 2 |
| Buy X get Y | 1 | Kept | 1 |
| **Total** | **25** | | **13** |

## Before you change a live offer

- **Switch over at a quiet time.** Between turning off the old discount and turning on the new one, shoppers pay full price.
- **Build codes first.** They don’t need a slot, so the new code can be live before the automatic discount ends.
- **Place a test order** with one product from each merged group.
- **Watch reactivated discounts.** When you reactivate an expired discount, Shopify leaves it with no end date. Set a new one.

## How Dana handles it now

Dana turned off the four seasonal leftovers first, and her drip bag offer went live the same morning. The merge and the sale prices waited until Tuesday, her slowest day.

She has two rules now. Every automatic discount gets an end date when it’s created, even if she expects to extend it. And she keeps five slots empty, so a sale never waits on a cleanup. Our [end-of-sale checklist](/blog/shopify-end-sale-checklist) covers the rest of the tidy-up.

Replacing an app? See [switching without a gap](/blog/shopify-uninstall-discount-app).

## FAQ

### Can I increase the 25 automatic discount limit on Shopify?

We found no way to raise it in Shopify’s documentation, and apps share the same 25. Combine offers or move some to codes.

### Do discount codes count toward the 25 automatic discounts?

No. Only automatic discounts do. A code discount with 10,000 unique codes on it uses no slot.

### Do scheduled discounts count?

Yes, if they overlap. Shopify counts discounts that are active or scheduled during the same period.

### Do bundle apps use automatic discount slots?

It depends on the app. In Hype Bundles, all bundles share one slot and each volume discount uses its own. Look for the app’s discounts in your list.

### Can all 25 automatic discounts apply to one order?

Only if they’re set to combine. Otherwise Shopify applies the best discount, or the best allowed combination, for the customer.

**Related:** [How Many Discount Codes Can Shopify Have?](/blog/shopify-discount-code-limits) · [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code) · [How to End a Shopify Sale Cleanly: A Checklist](/blog/shopify-end-sale-checklist) · [Shopify Discounts: The Complete Guide](/blog/shopify-discounts-guide)
