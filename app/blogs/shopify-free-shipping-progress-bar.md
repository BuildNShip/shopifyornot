---
title: "Shopify Free Shipping Bar That Matches the Real Rule"
description: "Build a Shopify free shipping bar from the same rule checkout uses: one free shipping discount, countries, rate caps and progress text. Part 7 of our BFCM series."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Free Shipping", "Tutorial"]
keywords: ["free shipping bar", "free shipping cart", "free shipping discount", "shopify free shipping progress bar", "shopify free shipping threshold"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-free-shipping-progress-bar.webp"
    alt: "Poster-style cover: “So close to free shipping” in ochre beside a progress bar reading add $18.50 more for free shipping."
---

A free shipping bar on Shopify only helps if the number on the bar is the number checkout honors. When the bar is a theme setting and the free shipping discount is something else, the two can drift apart, and a shopper who “reached” free shipping gets charged anyway. In Hype Discounts, the bar and the rule come from the same campaign.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 7, 2026.** This is part 7 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 6](/blog/shopify-free-gift-with-purchase), Dana made her free mug over $75 add itself to the cart.

Free shipping was messier. She had offered free US shipping over $50 for a while, but the only mention of it was a line of text she typed by hand, and she had changed the threshold once without updating it. Shoppers couldn’t see how close they were, and customers in Canada and the UK sometimes assumed the offer applied to them.

She decided on one campaign with a single free shipping goal at $50, limited to the US, with a bar that said exactly how much was left.

## Why it matters for BFCM

A bar that shows the gap, such as “Add $18.50 more for free shipping,” answers the shipping question while shoppers are still browsing. The honest benefit isn’t a promise about sales: it’s that the message and the discount can’t disagree, because one campaign drives both.

## When to use it

- **Free shipping over one amount:** Cart Goals with one **Free shipping** tier, this part.
- **Free shipping plus money off or a gift at higher amounts:** a Cart Goals ladder in [part 8](/blog/shopify-tiered-discount-spend-more-save-more).
- **Deciding what the threshold should be:** our [free shipping threshold guide](/blog/shopify-free-shipping-threshold).
- **A percentage off shipping:** Hype can’t do this. Free shipping always covers the full rate.
- **A code for chosen customers rather than a bar for everyone:** see [bulk discount codes](/blog/shopify-bulk-unique-discount-codes) and our [discount code generator guide](/blog/shopify-discount-code-generator).

In Hype, only Cart Goals offers free shipping.

## How to set up a free shipping bar on Shopify

Create a campaign and pick **Cart Goals** as the type. Title, code and **Active dates** are on **Common settings**. On the **Discount** step:

1. Choose your **Target markets**.
2. Tick **All products and collections** under **Customer buys from**, or click **Add Products / Collections**.
3. Click **Exclude Products / Collections** to leave items out.
4. Enter the **Minimum subtotal** for **Tier 1** under **Discount goals**.
5. Click **Select what customer gets...**, choose free shipping, pick **All countries** or **Selected countries**, and click **Save changes**.
6. Click **Save**.
7. Add a **Progress banner** on the **Campaign blocks** step.

The progress bar needs the Hype: Discounts app embed on in your live theme.

## Countries and expensive shipping rates

The free shipping reward has two choices worth thinking about:

- **All countries** or **Selected countries.** If you ship abroad but only want to pay for domestic shipping, pick your own country.
- **Exclude shipping rates over a certain amount.** Tick it to keep expensive rates, such as express, out of the offer.

**Target markets** is a separate setting. Shoppers in a market you leave out don’t get the discount or see its blocks, which keeps the bar away from people who can’t use it.

## Write the Progress banner text

| Progress banner setting | What it does |
| --- | --- |
| **Header** | The sentence above the bar |
| **Final success message** | Replaces the header once every goal is reached |
| **Show offers** | Which gifts the block lists. With only free shipping, there are none to show |
| **Goal name**, **Label**, **Success message** | Set per tier: the goal’s name, the text under its dot, and the line shown once it’s reached |

The variables do the work:

| Variable | Shows |
| --- | --- |
| `{{pending_amount}}` | The amount left to reach the next goal |
| `{{min_cart_amount}}` | The goal’s minimum cart value, such as $100 (goal fields only) |
| `{{shipping_limit}}` | The highest shipping rate covered, as a number such as 25 (goal fields only) |

A header like this works:

```
Add {{pending_amount}} more for free US shipping
```

Then a **Final success message** such as “You’ve got free US shipping.” Leave `{{next_discount}}` out of the final message and the last goal’s text, because there’s no next goal. With one tier, that’s every goal field. Spell variables exactly: a typo puts stray text, such as “undefined”, on your store.

![A Hype Discounts progress bar with three goals, shown in three accent colors.](/blog/hype/block-design.webp)

*Image: Hype Discounts App Store listing.*

Each block has its own **Design** section. **Theme** offers Inline, Card, Dark, Editorial and Soft, and **Color** sets the accent used for the bar’s fill. [Part 12](/blog/shopify-black-friday-announcement-bar) covers design and placement in more depth, including an anchor for putting the Progress banner on any page.

## Optional: a free shipping cart bar in Hype Cart

If you also run Hype Cart, its drawer can show the same goal. Open the campaign, go to **Campaign blocks**, open the **Storewide** tab, click **Add campaign block** and choose **Hype progress bar (in Hype Cart)**. Keep **All carts** or choose **Specific carts**, then click **Save**. **Progress bar** has to be on in each cart that should show it.

A cart shows one campaign’s goals, counted at prices before discounts, and changes reach the drawer within about two minutes.

## Good to know

- **The full rate, always.** There’s no percentage off shipping.
- **Only products under Customer buys from count** toward the goal. To count excluded products too, tick **Include excluded products in cart goal calculation**.
- **In a campaign with several discounts,** free shipping minimums always use the original prices.
- **One shipping discount per order.** Two shipping discounts can’t combine.
- **Subscriptions:** a shipping discount on a subscription’s first order becomes 100% off shipping on every recurring order. Don’t discount shipping in a campaign that applies to subscriptions.

## How Dana uses it now

Dana’s campaign has one tier at $50, free shipping for **Selected countries** with only the US ticked, and a Progress banner that reads “Add `{{pending_amount}}` more for free US shipping.” When she changes the threshold, the bar changes with it. For Cyber Monday she wanted more than one step on that bar, which is part 8.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

For the words on it, see [20 cart drawer messages](/blog/shopify-cart-drawer-messages).

## FAQ

### How do I add a free shipping bar to Shopify?

With Hype Discounts, create a Cart Goals campaign with one Free shipping tier at your threshold, then add a Progress banner on the Campaign blocks step.

### Is a free shipping bar the same as a free shipping discount?

No. The bar is a message that shows how close the cart is; the discount is what takes shipping off at checkout. In Hype Discounts one Cart Goals campaign creates both, so they use the same threshold.

### Can I offer free shipping over an amount only in the US?

Yes. In the free shipping reward, choose Selected countries and tick only the US. You can also limit Target markets so other shoppers don’t see the bar.

### Can I give a percentage off shipping instead of free shipping?

Not in Hype. Free shipping in Cart Goals always covers the full shipping rate.

### Can I keep express shipping out of a free shipping offer?

Yes. Tick Exclude shipping rates over a certain amount in the free shipping reward to leave expensive rates out.

**Next:** [Shopify Tiered Discounts: Spend More, Save More](/blog/shopify-tiered-discount-spend-more-save-more).
