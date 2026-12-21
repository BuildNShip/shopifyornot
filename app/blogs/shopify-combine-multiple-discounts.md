---
title: "Combine Several Shopify Discounts in One BFCM Sale"
description: "Part 10 of our Black Friday discounts series: put several offers in one Hype campaign, set the order, and make Shopify discount combinations work on both sides."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Discount Combinations", "Tutorial"]
keywords: ["shopify discount combinations", "shopify multiple discount codes", "shopify combine discount codes", "shopify discounts not combining", "Hype Discounts multiple discounts"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-combine-multiple-discounts.webp"
    alt: "Poster-style cover: “Three offers, one campaign” in purple beside three switched-on discounts in one campaign."
---

Shopify discount combinations decide whether your BFCM offers add up or cancel each other out. Run a collection sale, a free gift and free shipping as separate campaigns, and each pair needs its settings right on both sides. Hype Discounts gives you two tools: put the offers in one campaign, or set combinations between campaigns.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 7, 2026.** This is part 10 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 9](/blog/shopify-volume-quantity-discounts), Dana added volume tiers on her coffee for Cyber Monday.

Looking at her Home page, she counted the offers for Black Friday: 20% off beans and 10% off gear, the free mug over $75, free US shipping over $50, and the link campaign for her email list. In a test order, the email list code and the sitewide sale didn’t both apply. She wasn’t sure which settings were wrong, or what a $90 cart would actually cost her.

She decided to fold the public offers into one Black Friday campaign, set their order on purpose, and then let the email list campaign combine with it.

## Why it matters for BFCM

Discounts that don’t combine leave shoppers wondering why a code “didn’t work.” Discounts that combine without a plan can give away more than you meant. Our [discount stacking guide](/blog/shopify-discount-stacking) covers the margin check; this part covers the settings.

## When to use it

- **Offers that always run together:** several discounts in one campaign, this part.
- **A Hype campaign plus a discount from Shopify or another app:** Combinations on both sides, this part.
- **Two product discounts on the same item:** Shopify Plus only, with tags, this part.
- **One offer on its own:** the single-type guides, such as [part 4](/blog/shopify-sitewide-and-collection-discounts) or [part 6](/blog/shopify-free-gift-with-purchase).

## How to put several discounts in one campaign

1. Turn on **Multiple discounts** on the **Campaign name & type** step. A saved campaign shows its **Discounts** list instead.
2. Click **Add Discount** and pick a type. You can add the same type twice.
3. Click **Save**.
4. Fill in each discount’s step (**Discount #1**, **Discount #2** and so on) and click **Save**.

![A single Hype Discounts campaign with product discount, free gift and free shipping switched on.](/blog/hype/combine-offers.webp)

*Image: Hype Discounts App Store listing.*

Discounts inside one campaign apply together, whatever **Combinations** says. They share **Common settings**, including **Active dates**, while **Target markets** and minimum purchase are set per discount.

## The order of discounts changes the result

Discounts apply in the order listed, top to bottom:

- Each minimum spend counts the product discounts listed above it, not the ones below.
- Order discounts don’t lower the spend other discounts count.
- Free shipping minimums always use the original prices.

The docs’ example: a $120 cart, a Multi Products Discount of 25% off, and an Order Discount of $10 off orders of $100 or more.

| Listed first | Spend the Order Discount counts | Result |
| --- | --- | --- |
| Multi Products Discount | $90 | 25% off only |
| Order Discount | $120 | 25% off and $10 off |

To reorder, drag a discount by its handle on **Campaign name & type**, or use **Move up** or **Move down** in its three-dot menu, then click **Save**.

One more rule: if two order discounts qualify in the same campaign, only the larger one applies.

## How to combine a Hype campaign with other discounts

Every campaign starts with its **Combinations** boxes unticked. Both sides have to allow it:

1. Open the campaign and go to **Common settings**.
2. Under **Combinations**, tick the type of the other discount: **Product discounts**, **Order discounts** or **Shipping discounts**.
3. Click **Save**.
4. In your Shopify admin, open the other discount.
5. Under **Combinations**, tick **Product discounts**, **Order discounts** and **Shipping discounts**.
6. Click **Save**.
7. Place a test order and check the totals before you pay.

The other discount needs all three boxes because Shopify counts a Hype campaign as a product, order and shipping discount at once.

### Combining two Hype campaigns

Hype’s docs say two Hype campaigns follow the same rules, and recommend putting offers that belong together in one campaign. When they can’t share a campaign, for example an automatic public sale and a link campaign for your email list, each campaign is “the other discount” for the other. Since Shopify counts every Hype campaign as all three types, tick **Product discounts**, **Order discounts** and **Shipping discounts** under **Combinations** on both campaigns.

| Discounts | Combine? |
| --- | --- |
| Product + order | Yes |
| Product + product, on different items | Yes |
| Order + order | Yes |
| Product or order + free shipping | Yes |
| Product + product, on the same line item | Shopify Plus only, with matching tags |
| Shipping + shipping | No. An order takes one shipping discount |

When two order discounts combine across campaigns, Shopify works out both from the original subtotal. A $100 cart with 10% and 20% order discounts gets $30 off and pays $70.

## Stacking two discounts on the same item (Shopify Plus)

On Shopify Plus, tags let a campaign and another product discount apply to the same item, like an employee discount on top of a markdown. In **Common settings**, tick **Product discounts**, change **One per product (best value wins)** to **Multiple per product**, enter **This discount’s tag**, and add the other discount’s tag under **Combine on same product with discounts tagged**. The other discount must allow your tag too. On other plans the option is locked to **One per product (best value wins)**.

## Good to know

- **A code plus an automatic discount** can both apply, as long as each allows the other.
- **Combinations work only** on the Online Store, the Storefront API and Shopify POS. At the till, combining discounts [needs a POS Pro location](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/discount-management/combining-discounts).
- **Shopify Buy X get Y items** can’t take another product discount. On Shopify Plus, the “get” items can.
- **Still missing a discount?** A store with checkout.liquid customizations or the Licensify app can’t combine product and order discounts.
- **Live pricing shows one Hype discount,** so the cart can end up lower than the product page price.
- **Codes per order:** up to 5 product or order codes, plus 1 shipping code.

## How Dana uses it now

Dana’s Black Friday campaign now holds three discounts: the Multi Products Discount for beans and gear, the mug gift, and free US shipping. She listed the Multi Products Discount first, knowing the $75 mug minimum would then count sale prices, while the free shipping minimum still uses original prices. On her email list campaign and the Black Friday campaign she ticked all three **Combinations** boxes, and her next test order showed both. Next she wanted the sale prices visible on product pages, which is part 11.

Code accepted but nothing comes off? See [how to find the cause](/blog/shopify-discount-code-accepted-no-discount).

If both offers hit one product, see [two discounts on the same item](/blog/shopify-two-discounts-same-item).

## FAQ

### Why are my Shopify discounts not combining?

Both discounts must allow each other under Combinations. Any discount that should combine with a Hype campaign, including another Hype campaign, needs Product, Order and Shipping discounts all ticked.

### Can a customer use a discount code with an automatic discount on Shopify?

Yes, as long as each discount allows the other under Combinations.

### How many discount codes can a Shopify order use?

Up to 5 product or order discount codes, plus 1 shipping code.

### Do two order discounts add up on Shopify?

Across campaigns that allow it, yes: both are worked out from the original subtotal. Inside one Hype campaign, only the larger one applies.

**Next:** [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page).
