---
title: "Shopify Discount Banner Text, Variables and Styling"
description: "Write Shopify discount banner text that fills in live values: every Hype Discounts block variable, where each one works, plus the Design and placement options."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Banners", "Tutorial"]
keywords: ["shopify discount banner", "shopify promo banner text", "shopify banner customization", "Hype Discounts block variables"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-banner-text-variables.webp"
    alt: "Poster-style cover: “Banners that fill themselves” in maroon beside a variable turning into a live amount."
---

A Shopify discount banner goes stale fast when its amounts are typed in by hand. Hype Discounts lets you write banner text with variables that fill in live values for each shopper, like how much more they need to spend. This guide lists every variable the docs give, where each works, and how to style and place the block.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield of Ridgeline Roasters wrote her Black Friday banners in a hurry. For the holiday gift push she wanted them to sound like gifts, not a doorbuster: “Add $18.50 more and the mug’s on us” rather than “FREE MUG OVER $100!!”

She also wanted the numbers to stay right if she changed a goal, and a calmer look than November’s bright accent.

She decided to rewrite each block with variables and restyle it in **Design**, without CSS.

## When to use it

- **You want a product-page banner, gift banner, progress banner or volume block to show live amounts.** Use the variables below.
- **You only need a sitewide strip of text:** our [announcement bar guide](/blog/shopify-black-friday-announcement-bar) covers the Announcement Bar and Toast, which take plain text only.
- **Your banner is about free shipping:** set the goal first with the [free shipping progress bar guide](/blog/shopify-free-shipping-progress-bar).
- **You want Cart Goals inside Hype Cart’s drawer:** that’s the **Hype progress bar (in Hype Cart)** block. Hype’s docs list no variables for it; see our [cart drawer progress bar guide](/blog/shopify-cart-drawer-progress-bar).

## How block variables work

You write a block’s wording under **Content**. Most text fields accept variables: type `{{name}}` and Hype fills in the live value for each shopper. The docs’ own example: `Add {{pending_amount}} more for free shipping` shows as “Add $18.50 more for free shipping.”

To see a block’s variables while you edit, click **Variables & formatting**.

Every block below also takes `{{discount_code}}`: the campaign’s code, such as SAVE20. On an automatic campaign it shows the **Title** from **Common settings**, so pick a title shoppers can read.

## Every Shopify discount banner variable, by block

### Banner (product page)

| Variable | Shows |
| --- | --- |
| `{{discount}}` | The discount, such as 10% or $10 |

The docs’ example message: `Get {{discount}} off with code {{discount_code}}`.

### Gift banner

| Variable | Shows |
| --- | --- |
| `{{eligibility_total}}` | The minimum to qualify, such as $100 or 4 |
| `{{eligibility_pending}}` | The spend still needed, such as $40. With a minimum quantity, it shows the full minimum |
| `{{discount}}` | The gift’s value, such as Free, 10% or $25 |
| `{{quantity_total}}` | The most gifts a shopper can add |
| `{{quantity_pending}}` | The gifts a shopper can still add |

### Progress banner

These work in any text field:

| Variable | Shows |
| --- | --- |
| `{{pending_amount}}` | The amount left to reach the next goal |
| `{{next_discount}}` | The next goal’s **Goal name** |

Leave `{{next_discount}}` out of **Final success message** and the last goal’s text, which have no next goal.

These work only in a goal’s **Goal name**, **Label** and **Success message**:

| Variable | Goal type | Shows |
| --- | --- | --- |
| `{{min_cart_amount}}` | Any | The goal’s minimum cart value, such as $100 |
| `{{discount}}` | Free Gift | The gift’s value, such as Free, 10% or $25 |
| `{{total_gift_quantity}}` | Free Gift | The most gifts a shopper can add |
| `{{pending_gift_quantity}}` | Free Gift | The gifts still to add |
| `{{shipping_limit}}` | Free Shipping | The highest shipping rate covered, as a number such as 25 |
| `{{discount}}` | Order Discount | The amount off, such as $10 or 15% |

### Volume discount selector and table

Both volume blocks take these:

| Variable | Shows |
| --- | --- |
| `{{eligibility}}` | The tier’s minimum purchase, such as $100 or 5 |
| `{{discount}}` | The tier’s discount, such as 10% or $10 |

The **Volume discount table** also takes:

| Variable | Shows |
| --- | --- |
| `{{discount_amount}}` | The discount as an amount, such as $20 |
| `{{discount_percentage}}` | The discount as a percentage, such as 25% |
| `{{min_quantity}}` | The quantity the tier needs, such as 3 |
| `{{unit_discounted_price}}` | The price per unit after the discount, such as $8.00 |
| `{{final_discounted_price}}` | The total for the tier after the discount, such as $24.00 |

## Where variables don’t work

The Announcement Bar and Toast **Message**, a volume block’s **Header** and the Gift banner’s **Button Text** are plain text. Even `{{discount_code}}` won’t fill in there.

## Why does my banner show “undefined”?

Spell a variable exactly as listed, with no spaces inside the braces. A typo, or a variable from another block, puts stray text on your store, such as “discout” or “undefined.” 

Money values use your store’s money format and the shopper’s market currency.

## How to style a discount banner without code

Each block has its own **Design** section. **Theme** and **Color** are always visible; open **Design** for the rest, then click **Save**. The preview updates as you go.

| Setting | What it does |
| --- | --- |
| **Theme** | Inline (no card, the default), Card, Dark, Editorial or Soft |
| **Color** | The accent color: Ink, Cobalt, Teal, Amber, Berry, Violet or a custom color |
| **Fine-tune colors** | Card background, Border, Text, Title, Button background and Button text |
| **Corner radius** | 0 to 40 px |
| **Inner spacing** | 0 to 48 px |
| **Title size** | 10 to 32 px |
| **Space above & below** | 0 to 64 px |
| **Width** | Full width, or Contained with a Maximum width of 320 to 1200 px |

A new block starts with the design of the last block you styled in that campaign, and **Reset to default** clears a block’s settings. Blocks use your theme’s font.

## Where does the banner show?

Each block’s **Placement** section sets this. With **Position** set to **Automatic**, the Banner, Gift banner and volume blocks show on product pages above the add to cart button. Set **Position relative to the product form** to **Below the add to cart button** to move them down.

For an exact spot:

1. Set **Position** to **At a placement anchor** and keep or enter an **Anchor name**.
2. Click **Add a placement anchor in the theme editor** and add the **Hype: Placement anchor** block.
3. Drag it into place and type the same name into its **Placement name** setting.
4. Click **Save** in the theme editor, then **Save** in Hype.

If no anchor with that name is on the page, the block falls back to its automatic position.

The Banner, Gift banner and volume blocks only show on product pages, even at an anchor. The Progress banner can use an anchor on any page.

## Custom CSS, briefly

Each block also has a **Custom CSS** section with its own class, CSS variables such as `--hype-card-radius`, and `::part()` names. A value set in **Design** wins over the same variable in Custom CSS, and the preview doesn’t show Custom CSS, so check your store after saving.

## Good to know

- **Copy text between blocks:** use **Copy form values** and **Paste form values** in a block’s **More actions** menu to reuse text in another block of the same type.
- **One bar and one Toast per campaign.** Only the Announcement Bar and Toast are limited to one per campaign.
- **A banner shows only while the discount under Discount this block is for is running.**
- **Changes can take a few minutes** to show on your store.
- **Translations:** block text can be shown in each shopper’s storefront language. See [translating discount banners](/blog/shopify-translate-discount-banners).

## How Dana uses it now

Dana’s Progress banner header now reads “Add {{pending_amount}} more for {{next_discount}}”, with goal names written as gifts. She moved the gift banner to the Soft theme with the Teal accent, and copied her Banner text into another Banner with **Copy form values**.

If the bar pushes the page down as it loads, here’s [how to fix the layout shift](/blog/shopify-promo-bar-layout-shift).

## FAQ

### How do I show the discount code in a Shopify banner?

Use `{{discount_code}}` in a block’s text. On an automatic campaign it shows the campaign **Title** instead.

### Why does my Shopify discount banner say “undefined”?

A variable is misspelled, has spaces inside the braces, or belongs to a different block.

### Can I use variables in the Hype announcement bar?

No. The Announcement Bar and Toast **Message** is plain text.

### How do I show “spend $X more” on Shopify?

In a Progress banner, use `{{pending_amount}}`. In a Gift banner, use `{{eligibility_pending}}`.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
