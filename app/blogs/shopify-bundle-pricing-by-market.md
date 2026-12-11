---
title: "Set Shopify Bundle Prices by Market With Hype"
description: "Set different Shopify bundle prices per market with Hype Bundles: Target markets, Customize amounts for each market, what converts at checkout and the catches."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Shopify Markets", "Tutorial"]
keywords: ["shopify bundle price by market", "shopify markets bundle discount", "Hype Bundles target markets", "shopify international bundle pricing"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-bundle-pricing-by-market.webp"
    alt: "Poster-style cover: one bundle with $10 off in the US and C$15 off in Canada"
---

A $10-off bundle reads well in the US. In Canada, $10 converted at the day’s exchange rate lands on an odd number, and you may want a rounder C$15 instead. Hype Bundles lets you choose which Shopify markets see an offer and, for fixed amounts, set a different amount in each one.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ships Ridgeline Roasters coffee to the US and Canada, with Shopify Markets handling local currency. Her brewing gift set has a $10 Fixed discount, and Canadian shoppers were seeing a converted amount that didn’t look like a deliberate offer.

She also has a quantity-break offer she only wants in the US for now, while she checks shipping costs for heavier orders going north.

## When to use it

- **You sell in more than one Shopify market** and want round, local discount amounts.
- **An offer should only run in some markets,** for example a launch in your home market first.
- **Your discount is a fixed amount or a set price.** Percentages are one number everywhere.
- **You’re choosing the bundle price itself:** our [bundle pricing guide](/blog/shopify-bundle-pricing) covers margins and what saving to show.

## Which discounts can differ by market?

According to the [docs](https://bundle-docs.usehype.com/docs/sell-in-specific-markets-e244eec4-4e78-4cae-a546-ea6de6cd60f6), per-market amounts work for:

| Offer | Discount | Per-market amount? |
| --- | --- | --- |
| Fixed bundle, mix & match, frequently bought together | **Fixed discount** | Yes |
| Fixed bundle, mix & match, frequently bought together | **Set price** | Yes |
| Fixed bundle, mix & match, frequently bought together | **Percentage discount** | No, one number in every market |
| Volume discount | Quantity break set to **Amount off** | Yes |
| Volume discount | **Set price** break | Yes (the [volume discount docs](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) list it) |
| Volume discount | **Percentage off** | No, one number in every market |

If a percentage is enough, you don’t need this setting: 15% off is 15% off in every currency.

## How to limit an offer to some markets

An offer runs in all your Shopify markets unless you limit it.

1. Open the offer and find **Target markets** near the bottom of the **Bundle** step (the **Offer** step for a volume discount).
2. Click **Edit**.
3. Tick the markets you want.
4. Click **Select**.
5. Click **Save**.

What **Target markets** controls depends on the offer type:

- **For a bundle,** it controls who sees the block.
- **For a volume discount,** both the block and the discount follow it.

There’s one catch for bundles. If the bundle has [Bundle products added anywhere in your store](/blog/shopify-bundle-discount-without-block) turned on, matching products still merge and get the discount in every market, because that setting works in the cart, not through the block.

## How to set an amount per market

1. Tick **Customize amounts for each market**.
2. Click the amount field. A window opens with a row per market.
3. Tick **Override** on a market and enter its amount.
4. Click **Save changes**.
5. Click **Save**.

The amount you enter is in that market’s currency. A market without an override uses your primary amount, converted at checkout.

## Example: one bundle in three markets

The docs’ example is a bundle with a **Fixed discount** of $10 in the primary market:

| Market | In the window | The shopper gets |
| --- | --- | --- |
| United States (**Primary**) | `10` | $10 off |
| Canada | **Override** ticked, `15` | C$15 off |
| United Kingdom | **Converted at checkout** | $10 converted to pounds at the exchange rate at checkout |

For broader market setup, such as currencies and domains, see Shopify’s [Markets](https://help.shopify.com/en/manual/markets) help.

## Don’t lose your per-market amounts

The docs flag two ways to wipe your overrides by accident:

- **Reopening a bundle:** **Customize amounts for each market** shows unticked, but your amounts are kept. Tick it before you change the amount, or the per-market amounts are replaced.
- **Unticking on a volume discount:** this removes the per-market amounts.

If a market shows the wrong discount after an edit, our [bundle not showing guide](/blog/shopify-bundle-not-showing) walks through checking that market’s row.

## Good to know

- **No markets ticked means all markets.** An offer runs everywhere until you limit it.
- **A percentage can’t be set per market.** Switch to a fixed amount if you need local numbers.
- **Bundle blocks follow Target markets, but cart merging doesn’t** when products added anywhere is on.
- **Changes can take a while to show** on your store after you save.
- **Check each market from the storefront** after saving, by browsing your store in that market.

## How Dana uses it now

Dana ticked **Customize amounts for each market** on her brewing gift set, kept $10 for the US and set an **Override** of 15 for Canada. Her quantity-break offer now has only the United States under **Target markets**, so Canadian shoppers don’t see the block or get the discount until she’s ready.

## FAQ

### Can I set a different bundle price for each Shopify market?

Yes, for a **Fixed discount**, **Set price** or a quantity break set to **Amount off**. Tick **Customize amounts for each market** and override the amount per market.

### Can a percentage discount be different per market?

No. A percentage is one number in every market.

### What happens in a market without its own amount?

It uses your primary market’s amount, converted at the exchange rate at checkout.

### How do I show a bundle in only one country?

Use **Target markets** on the offer and tick only that market. For a bundle this hides the block elsewhere; for a volume discount it limits both the block and the discount.

### Why did my per-market bundle amounts disappear?

When you reopen a bundle, the box shows unticked. Changing the amount before ticking it replaces the per-market amounts. On a volume discount, unticking the box removes them.

**Next:** [Apply a Shopify Bundle Discount Without a Block](/blog/shopify-bundle-discount-without-block).
