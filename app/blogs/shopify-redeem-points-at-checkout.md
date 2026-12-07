---
title: "Redeem Loyalty Points at Shopify Checkout"
description: "Part 9 of our Shopify loyalty series: where customers redeem points in Flits, cart for every store, Shopify checkout for Plus, plus the thank-you page block."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Checkout", "Tutorial"]
keywords: ["shopify checkout loyalty points", "shopify checkout extension rewards", "spend store credit at checkout", "Flits checkout extension"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-redeem-points-at-checkout.webp"
    alt: "Poster-style cover: “Spend points at checkout” in red beside a checkout box with a points balance and an apply reward button."
---

Letting customers use Shopify checkout loyalty points depends on your Shopify plan. In Flits, every store can offer redemption on the cart page, while the checkout page option is for Shopify Plus stores only. This part covers both, the dropdown and popup views customers see, and the thank-you page block that shows what an order earned.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 9 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 8](/blog/shopify-show-loyalty-points-product-page), Maya put potential points on her product pages and cart drawer, and gave the program its own page.

A customer then emailed to ask why she couldn’t see her points at checkout. Maya assumed it was a setting she’d missed. It turned out to be about her Shopify plan: Saltwood isn’t on Shopify Plus.

She decided to make the cart the clear place to redeem, and to read up on the checkout and thank-you page options for later.

## Why it matters

Customers who can’t find where to spend points may assume they can’t. Putting redemption where they’ll see it, and showing what an order earned once it’s placed, closes the loop between earning and spending.

## When to use it

- **Choosing where customers spend points:** redemption location, covered here.
- **Setting what points are worth:** redeem rules ([part 3](/blog/shopify-loyalty-points-redemption)).
- **Showing points before purchase:** potential points ([part 8](/blog/shopify-show-loyalty-points-product-page)).
- **Redeeming in person:** Shopify POS ([part 10](/blog/shopify-pos-loyalty-program)).

## Where customers can redeem points

| Location | Who can use it |
| --- | --- |
| Cart page (default placement) | All stores |
| Cart page (manual placement) | All stores |
| Checkout page | Shopify Plus stores only |

The help center explains why: Shopify restricts third-party app scripts on the checkout page for non-Plus stores, so Flits can’t offer the redeem option there. Those stores redeem on the cart page instead.

Customers can see their balance and available rewards in the customer account page, the reward widget and the reward page, but they apply points to an order in the cart or, on Plus, at checkout.

## How to set the points redemption location

1. In Shopify, go to **Apps › Flits › Onsite Content › Points redemption location** and click **Setup**.
2. Under **Where can the customers apply points for redemption**, choose one:
   - **Set default location on cart page:** the redeem dropdown appears on the cart page automatically. This is the default.
   - **Set location manually on cart page:** copy the code snippet and paste it into your theme where you want the dropdown.
   - **Checkout (Only for Shopify Plus):** adds the dropdown to checkout. It only appears for Plus stores and needs the Flits checkout extension.
3. Save. Changes update what customers see automatically.

Individual redeem rules also have a **Redemption location**, set through the **Manage** link on each rule.

## Dropdown or popup: what customers see

**Dropdown.** By default, customers see a dropdown on the cart or checkout page and choose how many points to spend under your rules. Once applied, the points show as a discount in the order summary.

**Popup.** If you’ve saved and activated rules under **Ways to Redeem**, the dropdown is replaced by a **Select Reward** button with the customer’s balance. It opens a popup listing every reward.

In the popup:

- Rewards the customer can’t use yet appear in grey.
- For a free product, the customer must add that product to the cart first.
- The customer clicks **Apply**, and the reward appears in the order summary at checkout.

## How to add redemption to Shopify checkout (Plus only)

Plus stores use Shopify’s Checkout Extensibility. The help center notes that older checkout.liquid customizations stop working after Shopify’s deadlines.

1. Set the redemption location to checkout (above).
2. In Shopify, go to **Settings › Checkout** and click **Create draft checkout**.
3. In the checkout editor, click **Add app block**.
4. Choose **Flits Store Credit** and save.
5. Drag the block to where you want it, then save again.

The help center also has an article on a spend-credit option at checkout for Plus stores, which asks you to contact Flits support to enable it once your checkout uses the extension. Flits’ pricing page (December 2026) lists “Redeem points & store credits on checkout” as a feature.

## How to show earned points on the thank-you page

The thank-you page block shows customers the rewards from the order they just placed. The help center lists it as an Established plan feature.

![Flits points messages on a product page, in the cart with an Apply reward button, and on the thank-you page](/blog/flits/points-touchpoints.webp)

*Image: Flits App Store listing.*

1. In Flits, go to **Onsite Content › Thank you page** and click **Activate**.
2. In Shopify, go to **Settings › Checkout › Create draft checkout**.
3. From the page dropdown, select **Thank you** (or **Order status** for that page).
4. Click **Add app block** and choose:
   - **Order reward summary** for points and store credit details.
   - **Refer a friend** for a referral link block.
5. Save.

The block shows points and store credit based on the customer’s balance and two earning rules: **Place order** and **Specific product purchase**. The help center says this can encourage repeat purchases and prompt guests to register.

## Good to know

- **Non-Plus stores can’t move redemption into checkout.** The cart is the place.
- **Inactive redeem rules stop spending, not earning.** Customers keep earning under paused rules.
- **Discounts need the right items in the cart.** A product discount or free product applies only if that item is there.

## How Maya uses it now

Maya left redemption at the default cart location and added a line to her loyalty page saying “Redeem your points in the cart.” The thank-you page block needs Established, so she put it on her list. That list was getting longer, with her farmers market stall near the top, which is part 10.

## FAQ

### Can customers redeem loyalty points at Shopify checkout?

With Flits, only on Shopify Plus stores, through the checkout extension. Other stores redeem on the cart page.

### Why can’t my store show redeem points at checkout?

The help center says Shopify restricts third-party app scripts on checkout for non-Plus stores, so Flits offers cart redemption instead.

### Can I choose where the redeem dropdown appears in the cart?

Yes. Pick **Set location manually on cart page** and paste the provided snippet where you want it in your theme.

### Why do customers see a Select Reward button instead of a dropdown?

That’s the popup view, which replaces the dropdown once you’ve saved and activated rules under **Ways to Redeem**.

### Can I show earned points on the thank-you page?

Yes, on the Established plan. Activate it in Flits, then add the **Order reward summary** block in Shopify’s checkout editor.

**Next:** [Run Your Shopify Loyalty Program on POS](/blog/shopify-pos-loyalty-program).
