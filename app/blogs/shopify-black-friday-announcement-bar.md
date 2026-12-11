---
title: "Shopify Black Friday Announcement Bar and Sale Banners"
description: "Part 12 of our Black Friday discounts series: add a Shopify announcement bar, toast and product-page banner with Hype, then style and place each one."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Banners", "Tutorial"]
keywords: ["shopify announcement bar", "shopify black friday banner", "shopify discount badge", "shopify countdown timer", "Hype Discounts campaign blocks"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-black-friday-announcement-bar.webp"
    alt: "Poster-style cover: “Say it at the top” in teal beside a Black Friday announcement bar above a store page."
---

A Shopify announcement bar has one job during Black Friday: tell shoppers the sale is on before they go looking for it. Hype Discounts does this with campaign blocks, and this guide covers the bar, the toast, the product-page banner, and how to style and place them.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 12 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 11](/blog/shopify-show-sale-price-product-page), Dana put the sale price on her product and collection pages with live pricing.

The prices were right, but the homepage still looked like any other week. Someone landing on a mug had no sign that beans were 20% off too.

She decided every page needed one plain line about the sale, and each product page a short note saying the discount applied.

## Why it matters for BFCM

Blocks are optional in Hype: without them the discount still applies, but nothing shows on your store. Over a four-day weekend, a sale nobody notices only helps the shoppers who were already buying.

## When to use it

- **You want a sale message on every page:** an Announcement Bar or a Toast (Pop-up).
- **You want a note on product pages the discount covers:** a Banner.
- **You want the sale price itself on the page:** live pricing ([part 11](/blog/shopify-show-sale-price-product-page)).
- **You want a free shipping or tier progress bar:** the Progress banner ([part 7](/blog/shopify-free-shipping-progress-bar)).
- **You want a countdown timer:** Hype Discounts’ docs list no countdown timer block, so it can’t do this. [Hype Cart Drawer](/blog/hype-cart-drawer-review)’s cart **Announcement bar** has a countdown, but only inside the drawer while the cart has items ([docs](https://cart-docs.usehype.com/docs/announcement-bar-22436416-2ab2-492e-94fd-b6731f5e5b69)).

## Which blocks does Hype have?

| Block | Tab | What shoppers see | For |
| --- | --- | --- | --- |
| Announcement Bar | Storewide | A message strip across the top of every page | Every discount type |
| Toast (Pop-up) | Storewide | A small notice that floats over the page | Every discount type |
| Progress banner | Storewide | Progress toward each cart goal and its reward | Cart Goals |
| Hype progress bar (in Hype Cart) | Storewide | The campaign’s goals inside your Hype Cart drawer | Cart Goals |
| Banner | Product page | A highlighted line saying the discount applies | Order Discount, Multi Products Discount |
| Gift banner | Product page | The free gifts, which shoppers can claim | Gift with Purchase |
| Volume discount selector | Product page | Quantity tiers to pick from and add to the cart | Volume Discount |
| Volume discount table | Product page | A table of each quantity break and its discount | Volume Discount |

All blocks need the Hype: Discounts app embed. Only the Announcement Bar and Toast are limited to one per campaign.

## How to add a Black Friday announcement bar on Shopify

1. Open the campaign and go to **Campaign blocks**.
2. Open the **Storewide** tab.
3. Click **Add campaign block**.
4. Choose **Announcement Bar** or **Toast (Pop-up)**.
5. Write the **Message** and pick an icon.
6. Set the options you want.
7. Click **Save**.

| Option | Block | What it does | Default |
| --- | --- | --- | --- |
| **Show once when first applied** | Both | Shows the block once per browser for this campaign | Off |
| **Keep the bar visible while scrolling** | Announcement Bar | Pins the bar to the top of the window | Off |
| **Show a close button** | Announcement Bar | Lets shoppers close the bar | On |
| **Auto close toast** | Toast | Closes the Toast after 6 seconds. The timer pauses while the pointer is over it | Off |
| **Toast position** | Toast | Top or bottom, at the left, center or right | Bottom right |

A closed bar or Toast stays closed until the shopper closes the browser tab. The **Message** is plain text, so variables such as `{{discount_code}}` don’t fill in here. Write the code or percentage out in full.

## How to add a discount banner to product pages

On the **Product page** tab, add a **Banner**. It’s one tinted line on product pages the discount covers, and unlike the bar, its **Message** takes variables:

```
Get {{discount}} off with code {{discount_code}}
```

`{{discount}}` shows the discount, such as 10% or $10. `{{discount_code}}` shows the campaign’s code, or on an automatic campaign the **Title** from **Common settings**. Spell variables exactly as listed under **Variables & formatting**, with no spaces inside the braces: a typo puts stray text such as “undefined” on your store.

## How to style a block

Each block has its own **Design** section, and the preview at the top updates as you change it. No code is needed.

| Setting | What it does |
| --- | --- |
| **Theme** | Inline (no card, the default), Card, Dark, Editorial or Soft |
| **Color** | The accent color: Ink, Cobalt, Teal, Amber, Berry, Violet or a custom color |
| **Fine-tune colors** | Card background, Border, Text, Title, Button background and Button text |
| **Corner radius**, **Inner spacing**, **Title size**, **Space above & below**, **Width** | Size and spacing |

Blocks use your theme’s font and text size.

The Announcement Bar and Toast use less of this table. On the bar, **Color** sets the bar’s color, **Card background** replaces it, and **Text** sets the message, icon and close button; the other settings don’t change it. On the Toast, Color tints the icon, and Card background, Text and Corner radius also apply.

![Hype Discounts progress-bar block shown in three design styles](/blog/hype/block-design.webp)

*Image: Hype Discounts App Store listing. Its style names (Fresh & natural, Clean & bold, Soft & playful) predate the Theme and Color options in the table above.*

## Where do the blocks show?

With **Position** set to **Automatic**, the Announcement Bar sits at the very top of every page, the Toast floats in the corner you chose, and every other block shows on product pages above the add to cart button.

For an exact spot, set **Position** to **At a placement anchor** and add the **Hype: Placement anchor** block in the theme editor with the same **Anchor name**. For a cart drawer, paste the anchor code instead:

```html
<div data-hype-anchor="your-anchor-name"></div>
```

The Banner, Gift banner and volume blocks only show on product pages, even at an anchor. The Progress banner can use an anchor on any page, including the cart drawer. A block in the wrong place usually means a typo in the anchor name.

## Custom CSS, at a high level

Each block’s **Custom CSS** section shows its class. You change its look with CSS variables, such as `--hype-bar-bg`, and `::part()`, since normal selectors can’t reach inside a block. A value set in **Design** wins. If a sticky theme header overlaps the bar, `--hype-bar-z` decides which sits on top.

## Good to know

- Hype Discounts’ docs list no countdown timer block. The countdown in Hype Cart Drawer’s **Announcement bar** runs only inside the cart drawer, from when the first item goes in the cart.
- For a code campaign, blocks show once the code is on the cart. For a link campaign, they show after the link is opened.
- Duplicating a campaign doesn’t copy its blocks. Add them again to your Cyber Monday copy.

## How Dana uses it now

Dana added an Announcement Bar reading “Black Friday: 20% off beans, 10% off gear. No code needed.” in a dark roast brown set with **Color**, and a Banner on product pages. She put the free-shipping Progress banner in her cart drawer with an anchor. Next, she had to sort out the tasting counter and her UK and Canadian customers, which is part 13.

## FAQ

### How do I add a Black Friday banner to my Shopify store?

In Hype, open the campaign’s **Campaign blocks** step, choose the **Storewide** tab, add an **Announcement Bar** or **Toast (Pop-up)**, write the message and save.

### Does Hype Discounts have a countdown timer?

No. None of the block types in Hype Discounts’ docs is a countdown timer. Hype Cart Drawer’s cart **Announcement bar** has an optional countdown (`{timer}`, 1 to 720 minutes), but it shows only inside the drawer, not across your store.

### Can I show the discount code in my Shopify announcement bar?

Not as a variable. The bar’s message is plain text, so type the code out. The product-page Banner does accept `{{discount_code}}`.

### Why does my banner show “undefined”?

A variable is misspelled, has spaces inside the braces, or belongs to another block. Check it under **Variables & formatting**.

**Next:** [Shopify POS and International Discounts for BFCM](/blog/shopify-pos-and-international-discounts).
