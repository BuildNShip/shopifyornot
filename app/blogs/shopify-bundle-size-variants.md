---
title: "Shopify Bundles With Sizes: Let Shoppers Pick Variants"
description: "Build a Shopify bundle with size options: one size for the whole set or a size per item, prices that change by size, stock for each size, and easy returns."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Bundles", "Shopify Bundles", "Variants", "Hype Bundles", "Tutorial"]
keywords: ["shopify bundle with size options", "shopify bundle variant selection", "shopify bundles combine options", "shopify bundle different sizes"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-bundle-size-variants.webp"
    alt: "Poster reading “Bundles with sizes” beside a checklist: shirt – medium; apron – large; stock – per size; price – one offer"
---

You can make a Shopify bundle with size options using Shopify’s free Bundles app: shoppers pick a size for each item, or one size for the whole set if the items share the same size names. What’s harder is a different price for each size, which usually means one bundle per size.

This guide covers both kinds of size picker, pricing by size, stock and returns. For the basic set-up, see [how to create a bundle](/blog/shopify-bundles-setup).

**Steps checked against Shopify’s Help Center and the Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Beside her coffee, Dana Whitfield sells a Ridgeline Roasters T-shirt at $28 and a canvas barista apron at $42. Both come in S, M, L and XL. She wants to sell them together as a “Barista set” for $60.

Some customers buy for themselves and want one size. Others want a medium shirt and a large apron, to fit over a sweater. The XL apron also costs her more to make. She isn’t sure if that’s one bundle, four or sixteen.

## Decide how sizes should work

| What you want | Best route |
| --- | --- |
| A size picker for each item | Shopify Bundles, or a Hype fixed bundle |
| One size for the whole set | Shopify Bundles with **Combine options with matching names** |
| Shoppers choose which shirt, then its size | A [mix and match bundle](/blog/shopify-mix-and-match-bundle) from an app |
| A different saving for each size | One bundle per size |
| Sets you box in advance, by size | An ordinary product with size variants and its own stock count |

Ask whether one size really fits the whole set. It often does for matching pajamas. It often doesn’t for a shirt and an apron. Forcing one size saves a click and can cost you a return.

## Make a Shopify bundle with size options

These steps come from Shopify’s [Bundles app guide](https://help.shopify.com/en/manual/products/bundles/shopify-bundles). Each item must already exist as a product with its sizes set up as variants.

1. In your Shopify admin, go to **Apps > Bundles** and click **Create bundle**.
2. Enter a **Title**, then click **Select products** and choose the items.
3. Click a variant’s name to leave a size out, for example one you’ve stopped making.
4. For one size across the whole set, select **Combine options with matching names**. For a size per item, leave it clear.
5. Click **Save and continue**.
6. On the product page, add photos and the price, set the status to **Active** and click **Save**.

### If you want one size for everything

Combining gives shoppers a single selector, and their choice applies to every item that uses that option. There’s one condition: **the option values must match**. “M” on the shirt and “Medium” on the apron don’t.

Check the option name as well, since the setting looks for matching names. Use “Size” on both, not “Size” and “Apron size”.

Rename variants before you build the bundle. Shopify says that changing a variant’s or option’s title sends a bundle back to **Draft** until you open it in the Bundles app and save it again.

### Watch the 100-variant limit

A bundle can have at most **3 options and 100 variants**. Sizes multiply quickly:

| Set | Options used | Variants |
| --- | --- | --- |
| Shirt (4 sizes) + apron (4 sizes) | 2 | 16 |
| The same, sizes combined | 1 | 4 |
| Shirt (4 sizes, 5 colors) + apron (4 sizes) | 3 | 80 |
| Shirt (5 sizes, 5 colors) + apron (5 sizes) | 3 | 125, too many |

If you go over, combine the sizes, drop some variants or make one bundle per color.

## With Hype Bundles

You don’t need another app for the set-up above. One helps when you want the offer shown on the items’ own product pages, or a mix and match set, which Shopify Bundles doesn’t support.

We’re a Shopify agency, and we don’t build Hype Bundles. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

In a [fixed bundle](https://bundle-docs.usehype.com/docs/fixed-bundle-92392aa3-0c8c-4d47-9fe5-a1bfc0fa752a), shoppers pick only variants:

- **Lineup** lists one row per product, with an **Inline picker** in the row or a **Popup on add to cart**.
- **Showcase** puts the images side by side and always uses the popup.
- The edit icon on a row limits which variants that product offers.

[Mix & match](https://bundle-docs.usehype.com/docs/mix-match-5b6b9edc-cda4-4866-b6f9-9542b7eb55b4) has the same two pickers, and shoppers choose the products too. For one top and one bottom, make two categories, each with a minimum and maximum of 1.

Two things the docs don’t describe: one size selector shared by every product in the set, and a different discount for each size inside one bundle. If you need the first, use Shopify Bundles. For the second, read on.

Our [fixed bundle guide](/blog/shopify-fixed-bundle-hype-bundles) has the full steps.

## When the price changes by size

Say the XL apron sells for $48, not $42. What should the set cost?

| Pricing method | S–L set ($70 separately) | XL shirt and XL apron ($76 separately) |
| --- | --- | --- |
| Set price of $60 | $60, saves $10 | $60, saves $16 |
| $10 off | $60 | $66 |
| 15% off | $59.50 | $64.60 |

A set price gives your biggest discount on your most expensive size. An amount or percentage off keeps the gap between sizes. In Hype, both are worked out from [the products’ total](https://bundle-docs.usehype.com/docs/pricing-a-bundle-4c87357d-45d0-43ea-b84d-28d81b20e9c3), so check the XL total in a test cart before you launch.

A Shopify Bundles bundle is a separate product with its own price. Shopify says that price doesn’t change when an item’s price does, so you update it by hand. Its guide doesn’t explain setting prices by size, so check what your bundle’s product page lets you edit.

**The workaround that works in both apps is one bundle per size group:**

1. Make “Barista set, S–L” and leave XL out of each item.
2. Make “Barista set, XL” with only the XL variants.
3. Price each one.
4. Say in both descriptions where to find the other.

Keep the number small. In Hype, offers placed in the same spot on a page [stack](https://bundle-docs.usehype.com/docs/where-bundles-appear-d7554df7-ee63-478d-ba66-de2feceb720c), so four size bundles means four blocks one above another. The trade-off is that no one can mix an M shirt with an XL apron.

## Keep stock right for each size

You don’t count bundle stock yourself. Shopify [works it out from the items](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations): divide each item’s stock by the number the set needs, round down and take the lowest. Apply that size by size:

| Set | Shirts in stock | Aprons in stock | Sets you can sell |
| --- | --- | --- | --- |
| M shirt, M apron | 9 | 4 | 4 |
| L shirt, L apron | 12 | 0 | 0 |
| L shirt, M apron | 12 | 4 | 4 |

With separate pickers, a sold-out L apron doesn’t stop someone taking a medium.

Two settings throw this off. An item with inventory tracking off, or with **Sell when out of stock** on, is ignored in the sum, so check both on every size.

In Hype, a product counts as [sold out](https://bundle-docs.usehype.com/docs/bundles-faq-1831d40a-e92b-4b02-a94e-974eea3bf606) only when none of the variants the bundle allows is in stock. The page doesn’t say what the picker shows for one sold-out size, so try it on your store.

## When one piece doesn’t fit

This is the question to settle before launch. In Shopify, a bundle’s items show as [separate lines in returns and exchanges](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations), so you can deal with the shirt on its own.

- **Swap the size.** Add the single shirt in the right size as the exchange item. The bundle itself can’t be used in an exchange, even for an identical one.
- **Watch the price.** The new shirt comes in as a single product, so its price may be higher than the shirt’s share of the set. Shopify lets you [add a product discount to an exchange item](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns) to even it out.
- **Refund one piece.** Look at the amount Shopify suggests before you send it. Decide whether the customer keeps the set price on what’s left, and put that in your returns policy.

Better still, prevent it. Put a size chart for **each** item on the bundle page. Our [size chart guide](/blog/shopify-size-chart-guide) shows how.

## How Dana handles it now

Dana went with one bundle in Shopify Bundles and a size picker for each item. That’s 16 variants, well under the limit.

She left the XL apron out of the $60 set and made a second bundle for it at $66. Then she placed a test order with two different sizes, and checked that the cart, the order email and the packing view named both. If one piece doesn’t fit, she swaps only that piece at no extra charge, and the bundle page says so.

If one item comes back, see [returning one item from a bundle](/blog/shopify-return-one-item-from-bundle).

## FAQ

### Can customers choose different sizes in a Shopify bundle?

Yes. In Shopify Bundles, each item keeps its own picker unless you combine the options. Hype’s fixed bundles let shoppers pick a variant for each product too.

### How do I show one size selector for the whole bundle?

Use **Combine options with matching names** in Shopify Bundles. The sizes must be written the same way on every product.

### Can a bundle cost more for larger sizes?

The simplest way is a separate bundle for the larger sizes. With an amount or percentage off in Hype, the saving comes off the products’ own prices, so a dearer size gives a higher total.

### Can a customer return only one item from a bundle?

Shopify lists the items separately in returns, so you can handle one piece. Your policy decides how much of the set price comes back.

**Related:** [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup) · [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations) · [Set Up a Mix and Match Bundle on Shopify](/blog/shopify-mix-and-match-bundle) · [How to Create a Fixed Product Bundle on Shopify](/blog/shopify-fixed-bundle-hype-bundles)
