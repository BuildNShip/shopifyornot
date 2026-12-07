---
title: "Run Your Shopify Loyalty Program on POS"
description: "Part 10 of our Shopify loyalty series: run a Shopify POS loyalty program with Flits, add the Flits tile and apply points or store credit at the register."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Shopify POS", "Tutorial"]
keywords: ["shopify pos loyalty program", "shopify pos rewards", "shopify pos store credit", "Flits Shopify POS integration"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-pos-loyalty-program.webp"
    alt: "Poster-style cover: “The same points, in person” in teal beside a Shopify POS screen redeeming 500 points at a market stall."
---

A Shopify POS loyalty program lets customers use the same points and store credit in person that they built up online. With Flits, staff open a Flits tile on the Shopify POS smart grid, look up what the customer has, and apply it to the sale. This part covers the setup, the checkout steps at the register and what the help center leaves unclear.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 10 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 9](/blog/shopify-redeem-points-at-checkout), Maya made the cart the place to redeem points, since her store isn’t on Shopify Plus.

Her weekend stall at a Portland farmers market runs on Shopify POS, and many of her refill buyers shop there as often as online. Jonah kept hearing the same question at the table: can I use my points here?

Maya decided to move to the Established plan. It adds Shopify POS, and it also brings the points expiry tool and Shopify Flow she’d been eyeing.

## Why it matters

When a program only works online, in-person customers either miss out or end up feeling the store has two sets of rules. The help center frames the POS integration as one program across your online store and physical locations.

## When to use it

- **You sell in person on Shopify POS:** the Flits tile, covered here.
- **You want customers to spend points online:** cart and checkout redemption ([part 9](/blog/shopify-redeem-points-at-checkout)).
- **You’re issuing refunds as credit:** store credit ([part 6](/blog/shopify-store-credit-refunds)).
- **You want points to expire on a schedule:** also an Established feature ([part 11](/blog/shopify-loyalty-points-expiry)).

## Which plan you need

The help center lists the Shopify POS integration for Established plan users who have activated the loyalty program. Flits’ pricing page (December 2026) agrees, listing “Shopify POS & Shopify Flow” under Established at $199 a month for 4,000 orders, with a 14-day free trial on paid plans.

## How to set up Flits on Shopify POS

**In the Flits admin:**

1. Go to **Integrations**.
2. Find **Shopify POS** and click **Activate**.

**In the Shopify POS app:**

1. Add a new tile.
2. Add the Flits app.
3. Add the **Flits POS UI extension**. Flits appears under the **Actions** tile.
4. Tap **Save** to add Flits to the smart grid.

You’ll now see a Flits tile on your POS home screen. The help center also suggests emailing Flits support when you set up this integration.

**If you set this up before February 28, 2025:** Flits updated the integration for Shopify’s POS UI extensions. Merchants who integrated before that date need to re-add the Flits tile to the smart grid once the old version is deprecated.

## How staff apply points and store credit at the register

![Shopify POS screen with the Flits tile redeeming loyalty points for a discount, a free product or free shipping](/blog/flits/pos-rewards.webp)

*Image: Flits App Store listing.*

1. **Finish the cart.** Add everything the customer is buying, so the POS cart is ready for checkout.
2. **Open the Flits tile** on the smart grid. A popup shows the customer’s basic details (such as name and email) and their available store credit and reward credits.
3. **Click Apply** next to the credit type the customer wants to use: store credit or reward credit.
4. **Check the discount.** Flits calculates it from the customer’s balance and the cart value.
5. **Complete the sale** with any remaining payment method.

The two credit types follow different rules at the register:

| Credit type | What limits it |
| --- | --- |
| Store credit | Only the cart value; no spending rules apply |
| Reward credits (points) | The spending rules you set in Flits |

If a customer has more credit than the cart allows, only the allowed amount is applied.

## Can customers earn points in store?

The help center’s FAQ says yes: once integrated, customers can earn and redeem reward points in physical outlets as well as online. The setup article also describes the integration as a way to award credits at your physical store.

The step-by-step POS articles, though, only walk through redeeming with the Flits tile. They don’t explain how in-store earning is set up or which earning rules apply to POS orders. If earning at the register matters to you, confirm how it works with Flits support before launch day.

## If the Flits tile isn’t working

The help center’s first fix is to update the Shopify POS app:

1. In Shopify POS, tap the connectivity icon.
2. Tap **This device**.
3. If an operating system update is needed, install it from the device settings first.
4. In the **App version** row, tap **Download latest update** if one is available.

## Using a POS system other than Shopify POS

Flits’ help center says it also integrates with other POS systems, and documents a Ginesys POS integration that Flits configures with OTP verification for redemptions. Flits’ pricing page has a separate “Let’s Talk” section for offline-store and POS integrations. For a small store running Shopify POS, the Flits tile above is the documented route.

## Good to know

- **Activate the loyalty program first.** The POS integration note assumes it’s active.
- **Train whoever runs the register.** The tile is staff-operated, so staff apply credit on the customer’s behalf.
- **Store credit spends in full** at the register, up to the cart value, just as it does online.

## How Maya uses it now

Maya activated the integration, and Jonah added the Flits tile to the smart grid on the stall’s POS device and practiced applying points on a test sale before Saturday. She asked Flits support how in-store purchases earn points before announcing it at the market. With Established on, her next job was making sure points didn’t sit unused forever, which is part 11.

## FAQ

### Can customers use loyalty points on Shopify POS?

Yes, with Flits on the Established plan. Staff open the Flits tile on the smart grid and apply the customer’s reward credits or store credit.

### Can customers spend store credit in store?

Yes. The Flits tile shows store credit alongside reward credits, and store credit isn’t limited by spending rules, only by the cart value.

### Do customers earn points on POS purchases?

The help center says customers can earn and redeem in physical outlets, but the setup steps only cover redemption. Confirm with Flits support how earning works for your store.

### Why can’t I see the Flits tile?

Check that Shopify POS is activated under **Integrations** in Flits, that the tile is added to the smart grid, and that the POS app is up to date.

**Next:** [Set Up Loyalty Points Expiry and Reminders](/blog/shopify-loyalty-points-expiry).
