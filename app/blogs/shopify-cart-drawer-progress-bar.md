---
title: "Shopify Cart Drawer Progress Bar From Cart Goals"
description: "Show your Hype Discounts Cart Goals in a Shopify cart drawer progress bar: add the Hype Cart block, read each cart’s status and know which campaign wins."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Cart Drawer", "Tutorial"]
keywords: ["shopify cart drawer progress bar", "shopify cart progress bar", "shopify slide cart free shipping bar", "Hype Cart progress bar for Hype Discounts"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-drawer-progress-bar.webp"
    alt: "Poster-style cover: “Goals in the cart drawer” in amber beside a slide-out cart with a free mug progress bar."
---

A Shopify cart drawer progress bar only helps if it tracks the same goals your discount actually applies. If the drawer says “$12 to free shipping” while your discount app is counting something else, shoppers notice at checkout. This guide shows how to put Hype Discounts’ Cart Goals into the Hype Cart drawer so both tell the same story.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 8, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a small-batch coffee roastery in Asheville, North Carolina. For her holiday gift push she kept the Cart Goals campaign from Black Friday: free shipping at $50 and a free mug at $100. The **Progress banner** on her store already showed those goals.

In December she added a slide-out cart drawer from the Hype Cart Drawer app. Its progress bar had goals of its own, and Marcus spotted the problem first: a customer with a $60 bag-and-mug order saw one message on the page and a different one in the drawer.

She decided to have the drawer show her Hype Discounts goals instead, so there was one set of numbers to keep up to date.

## When to use it

- **You run Hype Discounts and the Hype Cart Drawer on the same store** and want the drawer’s bar to follow your Cart Goals campaign.
- **You’re setting up a free-shipping goal for the first time:** start with our [free shipping progress bar guide](/blog/shopify-free-shipping-progress-bar), then come back.
- **You want several goals, like free shipping then a gift:** see [spend more, save more tiers](/blog/shopify-tiered-discount-spend-more-save-more).
- **You don’t use Hype Cart:** the **Progress banner** block in Hype Discounts is the one to use. This guide won’t apply.

On your store’s pages, the **Progress banner** block shows your goals. The block in this guide puts the same goals inside the drawer.

![Hype Discounts progress-bar block shown in three design styles](/blog/hype/block-design.webp)

*Image: Hype Discounts App Store listing.*

## What you need first

Hype is four separate Shopify apps, each with its own install, permissions and plan. The one with the drawer is listed as **Hype Cart Drawer** (see our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review)): it replaces your theme’s cart with a slide-out drawer that has a progress bar, product recommendations and trust badges. The Cart Goals help pages call it Hype Cart for short.

Before the block can show anything, you need:

1. **Hype Cart on the same store** as Hype Discounts.
2. **Progress bar turned on** in each cart that should show your goals. You can save the block before this; it just won’t show until the bar is on.
3. **A campaign with a Cart Goals discount.** This block only works with Cart Goals.

Before you approve a second Hype plan, the docs suggest comparing it with **Hype Suite**, which covers all four apps for one price.

## How to add the Hype progress bar to your cart drawer

1. Open a campaign with a Cart Goals discount and go to **Campaign blocks**.
2. Open the **Storewide** tab.
3. Click **Add campaign block** and choose **Hype progress bar (in Hype Cart)**.
4. Under **Show in**, keep **All carts** or choose **Specific carts** and check the carts.
5. Click **Save**.

Once it’s live, the campaign’s goals replace the ones in the drawer’s **Progress bar**. Styling, text and translations are set in Hype Cart, not in Hype Discounts, so the **Design** and **Content** options you know from other Hype blocks don’t apply here.

## Check where the goals show

Open the block again after saving. **In your carts** lists each cart it targets, with a status:

| Status | Meaning |
| --- | --- |
| **Shown here** | Shoppers see this campaign’s goals in that cart |
| **“Other campaign” is shown here instead** | The named campaign’s goals show in that cart |
| **Hidden: this discount isn’t live** | The cart shows no progress bar until the campaign is live |
| **Progress bar is turned off** | Click **Turn it on in Hype Cart** to open that cart |

## Which campaign wins when two target one cart?

A cart shows one campaign’s goals. When several campaigns target the same cart, Hype picks in this order:

1. **A live campaign** beats one that isn’t live.
2. Next, **Specific carts** beats **All carts**.
3. After that, **the newest campaign** wins.

So if Dana leaves her holiday campaign on **All carts** and later builds a January campaign aimed at **Specific carts**, the January one takes that cart once it’s live, because **Specific carts** beats **All carts**. Until then, the live holiday campaign keeps it.

## When the drawer shows no progress bar

The drawer shows no progress bar at all while the campaign is:

- paused, scheduled or ended
- limited to shoppers who open its link
- off your online store
- not targeting the shopper’s market

That last one matters for stores like Dana’s that ship to Canada and the UK: check the campaign’s **Target markets** if overseas shoppers see an empty drawer.

To go back to the cart’s own goals, remove the block, or take the cart off its list.

## How the bar counts the cart

- **It counts the products the discount includes, at their price before discounts.** Only products under **Customer buys from** count toward Cart Goals. To count excluded products too, tick **Include excluded products in cart goal calculation** on the discount.
- **Free gifts can be claimed in the drawer.** With Hype Cart’s **Free gifts** module on, shoppers who reach a free gift goal can add the gift right there.
- **One Cart Goals discount per block.** If a campaign has several Cart Goals discounts, the block shows the first one. You can add several of these blocks to a campaign, for example one per group of carts.

## Good to know

- **Changes reach the drawer within about two minutes,** so wait before deciding something’s broken.
- **The block is Cart Goals only.** Order, gift and volume discounts can’t feed the drawer’s bar.
- **Hype Upsell offers don’t show in the drawer.** The drawer has its own **Product recommendations** module.
- **Uninstalling one Hype app doesn’t affect the others,** unless it holds your Hype Suite subscription.

## How Dana uses it now

Dana’s holiday campaign targets **All carts**, and **In your carts** shows **Shown here** for her one drawer. The drawer and the page now show the same $50 and $100 goals. When she builds her January sale, she’ll check the status list again so she knows which campaign the drawer is following.

## FAQ

### How do I add a progress bar to my Shopify cart drawer?

With Hype Cart and Hype Discounts, add the **Hype progress bar (in Hype Cart)** block to a Cart Goals campaign on the **Storewide** tab, and make sure **Progress bar** is on in that cart.

### Why is my Shopify cart progress bar not showing?

Open the block and read **In your carts**. The usual causes are a campaign that isn’t live, **Progress bar** turned off in that cart, or a shopper outside the campaign’s target markets.

### Can I style the Hype progress bar in the cart drawer?

Not in Hype Discounts. The drawer’s styling, text and translations are set in Hype Cart.

### Does the cart drawer progress bar count discounted prices?

No. It counts the included products at their price before discounts.

### Can two campaigns show in the same cart drawer?

No. A cart shows one campaign’s goals: live beats not live, **Specific carts** beats **All carts**, then the newest wins.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
