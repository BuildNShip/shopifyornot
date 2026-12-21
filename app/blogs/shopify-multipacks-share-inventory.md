---
title: "Sell Singles, 2-Packs and 4-Packs From One Stock Count"
description: "Shopify multipack inventory explained: sell singles, 2-packs and 4-packs from one stock count with Shopify Bundles or a quantity discount, without overselling."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Multipacks", "Inventory", "Shopify Bundles", "Quantity Discounts"]
keywords: ["shopify multipack inventory", "shopify sell single and multipack same inventory", "shopify 2 pack 4 pack variants inventory", "shopify bundles multipack"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-multipacks-share-inventory.webp"
    alt: "Poster reading “1, 2 and 4 packs, one stock” beside a checklist: in stock – 12; 2-packs – 6; 4-packs – 3; sell a 4-pack – 8 left"
---

To sell singles, 2-packs and 4-packs from one stock count, stock only the single item. Then either build the packs in the free Shopify Bundles app, which works out pack availability from the single’s stock, or skip pack listings and give a discount for buying 2 or 4.

What doesn’t work is adding “Single”, “2-pack” and “4-pack” as variants of one product. Shopify multipack inventory goes wrong there because every variant keeps its own count, and Shopify has no idea that a 4-pack is four singles.

**Steps checked against Shopify’s Help Center and the Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield had 40 cans of cold brew at Ridgeline Roasters. She made one product with three variants and entered the stock three ways: 40 singles, 20 two-packs and 10 four-packs.

Each number was right on its own. Together they promised 120 cans. An office bought all ten 4-packs, which was every can she had. The listing still showed 40 singles and 20 two-packs, and people kept buying them.

## Why pack variants oversell

Shopify lets you [manage inventory for each variant](https://help.shopify.com/en/manual/products/variants). That’s right for sizes and colors. It’s wrong for packs, where every variant draws on the same cans.

You could split the stock instead, say 10 singles, five 2-packs and five 4-packs. That adds up to 40, so you won’t oversell. But singles can sell out while 20 cans sit in 4-packs nobody has bought, and you end up moving numbers around by hand.

## Which option fits

| Option | One stock count? | Packs get their own page? | Best for |
| --- | --- | --- | --- |
| Shopify Bundles multipack | Yes, from the single | Yes | Packs you want to list, photograph and price on their own |
| Quantity discount on the single | Yes, only one product exists | No | “Buy more, save more” on one page |
| Pack variants, stock split by hand | No | No, one page with a menu | Packs you’ve already sealed |

## Option 1: Build the packs in Shopify Bundles

[Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) is Shopify’s own app, and it’s free. The single stays a normal product with its own stock. Each pack is a separate product made from it.

1. Create the single as its own product, with inventory tracked, and enter your real count.
2. Go to **Apps** > **Bundles** and click **Create bundle**.
3. Enter a title, such as “Cold Brew 4-Pack”.
4. Click **Select products**, choose the single, and click **Select**.
5. Set the product’s quantity to 4. If shoppers should pick a different flavor for each can, open the **⋯** menu and use **Duplicate product** until there are four rows instead.
6. Click **Save and continue**.
7. Set the pack’s price and add photos, then change its status from **Draft** to **Active** and save.
8. Repeat for the 2-pack.

The same menu has **Add quantity as an option**, which makes the quantity something the shopper chooses. Shopify’s guide doesn’t show how it looks to shoppers, so try it on a draft bundle first. Our guide to [creating a bundle in Shopify Bundles](/blog/shopify-bundles-setup) covers the rest of the set-up.

### How the stock works

Shopify [divides the available stock](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations) by the number of units in the pack and rounds down. With one shared count, the listings look like this:

| Cans in stock | Singles available | 2-packs available | 4-packs available |
| --- | --- | --- | --- |
| 40 | 40 | 20 | 10 |
| 28, after three 4-packs sell | 28 | 14 | 7 |
| 3 | 3 | 1 | 0 |

Two settings break the math. If the single has inventory tracking off, or **Sell when out of stock** on, Shopify leaves it out of the calculation, and the pack no longer has a real limit.

### Limits to know first

- **Stock is counted overall, not by location.** If your cans are split between a shop and a warehouse, the pack doesn’t check one place for you.
- **Pack prices don’t follow the single.** Raise the can price and you have to update each pack.
- **No exchanges,** even for the same pack. Use a return and a new order.
- **Changing the single’s SKU** means deleting and rebuilding the pack.

The full list is in [Shopify Bundles limitations](/blog/shopify-bundles-limitations).

## Option 2: Sell one product and discount the quantity

If the packs don’t need their own page, don’t create them. Sell the single, and lower the price at 2 and 4. There’s only one product, so there’s only one count.

For one price break, Shopify’s own discounts are enough:

1. Go to **Discounts** > **Create discount** > **Amount off products**.
2. Choose **Automatic discount** and enter a title, such as “4+ cans”.
3. Enter the percentage, and limit it to the product.
4. Under the minimum requirement, choose [**Minimum quantity of items**](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) and enter 4.
5. Save, then test the cart with 3, 4 and 5 cans.

This applies in the cart. It won’t put pack choices on the product page, so mention the offer in the description.

### If you want pack buttons on the product page

An app can show the choices. Hype Bundles is one example. We’re a Shopify agency, and we don’t build Hype Bundles. This part is based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

Its [volume discount](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) shows quantities as tiles or a list. With **Set price**, you enter a total, such as 4 for $18. It repeats for complete packs, and leftover units keep their regular price. The cans stay [normal cart lines](https://bundle-docs.usehype.com/docs/bundles-in-the-cart-and-at-checkout-93d408d4-dcba-477e-8719-17e11228aa36) of the product you already stock.

Don’t use its fixed bundle type for this. The docs ask for at least two products, so it’s for sets of different items. For the steps, see [quantity breaks with Hype Bundles](/blog/shopify-quantity-breaks-hype-bundles).

## Option 3: Keep separate stock when packs are sealed

One shared count assumes you can make a 4-pack from any four cans when the order comes in. If packs arrive shrink-wrapped from your supplier, or you seal them in advance, a sealed pack really is a different item.

Then separate stock is honest. Keep a count for each, and when you break open a 4-pack, take 1 off the packs and add 4 to the singles.

## Set the pack prices

Work from the price per unit, so a bigger pack is always the better deal. Dana’s singles are $5:

| Pack | Price | Per can | Saving |
| --- | --- | --- | --- |
| Single | $5.00 | $5.00 | – |
| 2-pack | $9.50 | $4.75 | $0.50 (5%) |
| 4-pack | $18.00 | $4.50 | $2.00 (10%) |

Check the in-between quantities too. Someone buying 5 cans pays $23.00 as a 4-pack plus a single, but $22.50 if a 10% discount applies to every can from 4 up. Choose one and make the wording match. Our [bundle pricing guide](/blog/shopify-bundle-pricing) shows how to find the lowest price you can afford.

## What a pack looks like on the order

- **On the order and in emails,** a bundle is a group with the pack’s title and price, and the items and quantities under it.
- **SKUs** shown are the item’s, not the pack’s. Someone picking the order sees the can’s SKU and how many to take.
- **On returns and split shipments,** the items appear as separate lines.
- **On packing slips,** Shopify’s [template reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference) has `line_item.groups`, which can print “Part of: Cold Brew 4-Pack” beside an item.

With a quantity discount, there’s no pack on the order, just four of the single. Invoice apps and warehouse software may read packs differently. Place one test order for each pack size, then check the single’s stock, the packing slip and the invoice.

## How Dana handles it now

Dana apologized to the customers she couldn’t supply and refunded them. Then she removed the pack variants, kept the single with one true count, and built the 2-pack and 4-pack in Shopify Bundles because she wanted a gift photo on each.

She test-ordered one 4-pack and watched the single drop by four before publishing. When she counts stock now, she counts cans and changes one number.

If a warehouse ships for you, check [which bundle SKUs it sees](/blog/shopify-bundle-sku-warehouse).

## FAQ

### Can Shopify variants share the same inventory?

Not as ordinary variants: you manage inventory for each one separately. To share stock, make the pack a bundle of the single, or sell the single with a quantity discount.

### Does selling a 4-pack reduce the single’s stock by 4?

With Shopify Bundles, a pack’s availability comes from the stock of the product inside it. Place a test order and check that the single drops by the number you expect.

### Is Shopify Bundles free for multipacks?

Yes. Shopify describes it as a free app for fixed bundles and multipacks.

### Why does my 4-pack show sold out when I still have singles?

You have fewer than four left. Shopify divides the stock by the pack size and rounds down, so 3 cans make zero 4-packs.

**Related:** [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup) · [Shopify Bundles App Review: Fixed Bundles and Multipacks](/blog/shopify-bundles-app) · [Shopify Volume Discounts and Quantity Breaks](/blog/shopify-volume-quantity-discounts) · [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing)
