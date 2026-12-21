---
title: "Shopify POS and International Discounts for BFCM"
description: "Part 13 of our Black Friday discounts series: run a Shopify POS discount at your counter and set per-market amounts for the UK, EU and Canada with Hype."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "POS", "Tutorial"]
keywords: ["shopify pos discount", "shopify automatic discounts pos", "shopify discount code not working on pos", "shopify discount markets", "Hype Discounts POS"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-pos-and-international-discounts.webp"
    alt: "Poster-style cover: “Counter, Canada, London” in ochre beside $10, £8 and €10 discount cards and a POS checkout label."
---

A Shopify POS discount doesn’t always behave like the same discount online, and a $10 offer doesn’t mean much to a shopper paying in pounds. If you sell in person and ship abroad, Black Friday is when both gaps show up. This guide covers how Hype Discounts handles markets, currencies and Shopify POS, and where its discounts don’t run at all.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 13 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 12](/blog/shopify-black-friday-announcement-bar), Dana added an announcement bar and product-page banners so shoppers could see the sale.

Two things were still loose. Marcus would be running the tasting counter on Black Friday, and she didn’t know whether the online sale would apply there. And her free mug over $75 meant little to a customer in Manchester, who would see the $75 minimum converted into an odd number of pounds.

She decided to set round amounts for the UK and Canada, and to give the counter its own way in.

## Why it matters for BFCM

Customers at a counter and customers abroad both expect the sale they saw online. If the counter can’t apply it, or a foreign minimum lands on an odd converted number, the offer reads like a mistake. Both are easier to fix in October.

## When to use it

- **You sell in more than one country:** set **Target markets**, and per-market amounts for fixed discounts and minimums.
- **You sell at a counter or pop-up:** set **Sales Channels** and POS locations, and check whether the location has POS Pro.
- **A discount fails only at POS:** see the fix list in [part 14](/blog/shopify-discount-not-working).

## How to target markets with a Shopify discount

Each discount in a campaign has its own **Target markets**. The default is all markets, and customers in a market you leave out don’t get the discount or see its blocks.

1. Open the campaign’s **Discount** step (**Discount #1** and so on with several discounts).
2. Click **Edit** next to **Target markets**.
3. Tick the markets you want and click **Select**.
4. Click **Save**.

Only region markets are listed. B2B and POS markets can’t be targeted.

## How to set a different amount per market

A percentage stays the same in every market. A fixed amount can be set per market:

1. Tick **Customize amounts for each market**.
2. Click an amount field, such as the discount value or a minimum purchase amount. A table of your markets opens.
3. Type the amount for your primary market.
4. Tick **Override** next to another market and type its amount in that market’s currency.
5. Click **Save changes**, then **Save**.

Here is the docs’ example, a $10 off discount with the US as the primary market:

| Market | What you enter | Customers get |
| --- | --- | --- |
| United States | 10 | $10 off |
| Europe | Override on, 10 | €10 off |
| United Kingdom | Override on, 8 | £8 off |
| Canada | Nothing | $10 converted at checkout |

![Hype Discounts discount amounts for the US, UK and EU markets](/blog/hype/markets-currencies.webp)

*Image: Hype Discounts App Store listing.*

Markets without an override show **Converted at checkout**: Shopify converts your primary amount at the exchange rate at checkout. A minimum purchase amount converts the same way, so it can land above what a local customer expects to spend. Override it if you want a round number.

## How to use a Hype discount on Shopify POS

1. Open the campaign and go to **Common settings**.
2. Under **Sales Channels**, tick **POS**.
3. Click **Edit** to choose locations. All POS locations are selected by default.
4. Click **Save**.

The catch is the plan. Automatic campaigns run only at POS locations with POS Pro. Without POS Pro, use a code campaign and enter the code at checkout.

Some things also stay online. Blocks, live pricing and gift auto-add run only on your online store. At POS, staff add the gift to the sale themselves.

If POS shows “Multiple discounts are not supported at this location”, the sale has more than one discount and the location or the discounts’ settings don’t allow it. Check that the location has POS Pro, check **Combinations** on both discounts ([part 10](/blog/shopify-combine-multiple-discounts)), and check whether both are product discounts on the same line item, which Shopify allows only on Shopify Plus.

## Where do Hype discounts work?

Hype discounts run wherever Shopify supports discount apps, which isn’t every kind of order:

| Where | Works? | What to know |
| --- | --- | --- |
| Online store cart and checkout, including accelerated checkout | Yes | Tick **Online Store (and other sales channels)** under **Sales Channels** |
| Headless storefronts | Yes | |
| Shopify POS | Yes | Automatic campaigns run only at POS Pro locations |
| B2B | Yes | Choose who qualifies with **B2B customers** under **Customer eligibility** |
| Draft orders | Partly | Automatic campaigns don’t apply on their own: click **Apply all eligible automatic discounts**. An order takes up to 5 codes. Shipping and Buy X get Y codes aren’t supported |
| A subscription’s first order | Yes | Set **Purchase type** to **Subscription** or **Both** |
| A subscription’s recurring orders | Partly | The discount isn’t worked out again. A shipping discount on the first order becomes 100% off shipping on every renewal |
| Order edits at checkout | Partly | The discount isn’t worked out again |
| Order edits in the admin | No | |
| Orders from the Create Order API | No | |
| Pre-orders and Try Before You Buy | No | |
| Post-purchase page | No | Shopify’s automatic discounts and codes don’t apply there |

The docs’ advice on subscriptions: don’t discount shipping in a campaign that applies to them. For the draft order steps and the renewal trap in detail, see [app discounts on draft orders and subscriptions](/blog/shopify-discounts-draft-orders-subscriptions).

## Good to know

- Target markets and minimum purchase are set per discount. **Sales Channels** and **Active dates** are in **Common settings** and cover the whole campaign.
- Live pricing and SSR live pricing follow **Target markets**, so a shopper outside them sees the full price ([part 11](/blog/shopify-show-sale-price-product-page)).

## How Dana uses it now

Dana’s counter location doesn’t have POS Pro, so she made a separate code campaign for POS only and taped the code next to the till for Marcus. He adds the free mug to qualifying sales by hand. Online, she overrode the mug minimum with £60 for the UK and a round Canadian dollar amount. Then she needed to test everything before Friday, which is part 14.

Code failing at the till? See [discount code not working in Shopify POS](/blog/shopify-pos-discount-not-working).

For emailed links, see [discount links across markets and domains](/blog/shopify-discount-link-market-domains).

To decide between the two types, see [percent off or dollars off](/blog/shopify-percentage-vs-dollar-off).

For online orders collected in store, see [local pickup discounts](/blog/shopify-local-pickup-discount).

## FAQ

### Why is my Shopify automatic discount not working on POS?

Automatic campaigns run only at POS Pro locations. Without POS Pro, use a code campaign and enter the code at checkout.

### Why is my discount code not working on Shopify POS?

Check under **Sales Channels** in **Common settings** that **POS** is ticked and includes the location, and that **Combinations** allow any other discount on the sale.

### Can I set different discount amounts for each Shopify market?

Yes. Tick **Customize amounts for each market**, then tick **Override** next to a market and type its amount in that market’s currency.

### Does a free gift get added automatically at Shopify POS?

No. Gift auto-add runs only on the online store. At POS, staff add the gift to the sale.

**Next:** [Shopify Discount Not Working? A BFCM Fix List](/blog/shopify-discount-not-working).
