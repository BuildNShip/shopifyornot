---
title: "Variant Swatches in Shopify Discount Blocks"
description: "Add Shopify variant swatches to Hype’s gift and volume discount pickers: set-up steps, the four swatch types, size and shape, and the name-matching rules."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Swatches", "Tutorial"]
keywords: ["shopify variant swatches", "shopify color swatches", "shopify swatches app", "Hype Discounts swatches"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-variant-swatches-discount-blocks.webp"
    alt: "Poster-style cover: “Pick a color, not a dropdown” in teal beside three round mug color swatches."
---

Shopify variant swatches let shoppers pick a color by tapping a circle instead of reading a dropdown, and that matters most when the choice is a free gift. In Hype Discounts, swatches can replace the dropdown inside the gift and volume discount blocks, so the picker in your offer can look like the one on your product page.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 10, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

For her holiday gift push, Dana Whitfield is giving a free Ridgeline Roasters mug with any order over $60. The mug comes in three glazes, and she wants shoppers to choose theirs.

Her Gift banner showed the glazes as a dropdown of words, and “Slate” didn’t mean much without seeing it. She decided to set up a new campaign with swatches, so shoppers could see each glaze before claiming the mug.

## When to use it

- **Your free gift comes in several colors or styles,** and shoppers choose one. See our [free gift with purchase guide](/blog/shopify-free-gift-with-purchase).
- **Your volume tiers let shoppers mix variants,** such as three mugs in different glazes. See [volume discounts](/blog/shopify-volume-quantity-discounts).
- **A Cart Goals tier rewards a gift** with variants. See [tiered discounts](/blog/shopify-tiered-discount-spend-more-save-more).
- **Your product has one variant:** you don’t need swatches.

## Where swatches show in Hype’s blocks

According to the docs, swatches replace the dropdown in a block’s variant picker with color circles, images or text chips. They show in two places:

- **Where a shopper picks a gift’s variant.**
- **In the popup where a shopper picks variants for a volume discount tier of two or more items.**

The **Add swatches** button shows when the campaign has one of these blocks:

| Block | Discount type | Where the picker is |
| --- | --- | --- |
| **Gift banner** | Gift with Purchase | Choosing a gift’s variant |
| **Progress banner** | Cart Goals | Choosing a gift’s variant |
| **Volume discount selector** | Volume Discount | The popup for tiers of 2 or more |

The **Volume discount table** is read-only and adds nothing to the cart, so it has no picker.

## When a shopper sees a picker at all

Swatches only help where a shopper chooses. From the Gift with Purchase and Volume Discount pages:

- **Gift with Purchase, Let the customer choose:** the shopper claims the gift in the Gift banner and picks one of the variants you selected for it.
- **Gift with Purchase, Auto-add to cart:** Hype adds the gift’s first variant, or the first in-stock variant you picked, so the shopper doesn’t choose.
- **Volume discount selector:** when the product has more than one variant in stock, tiers of 2 or more open a picker with one row per unit, so shoppers can mix variants. Each row starts on the variant chosen on the product page.

To make only some variants of a gift free, click the edit icon on the gift and pick those variants. A variant you didn’t pick is charged at its regular price.

## How to add swatches to a discount block

1. Open a campaign’s **Blocks** page.
2. Click **Add swatches**.
3. If asked, click **Choose product** and pick a product whose options you want to style.
4. Under **Option**, pick the option to style, such as Color.
5. Set **Display** to **Swatch**.
6. Under **Variants**, set the **Type** for each value.
7. Under **Settings**, set **Swatch size**, **Swatch shape** and **Sold-out values**.
8. Check the **Preview**, then click **Apply**.

## Swatch types, size and shape

Each value of the option gets its own **Type**, so one option can mix types:

| Setting | Choices |
| --- | --- |
| **Type** | **Text**, **Color**, **Image** or **Product image** |
| **Swatch size** | 8px to 96px; starts at 32px |
| **Swatch shape** | **Circle** or **Square** |
| **Sold-out values** | **Cross out** strikes a value through; **Hide** removes it |

**Sold-out values** decides how a value shows when it’s sold out with the options picked before it. For a mug that comes in three glazes and two sizes, picking Large first can cross out (or hide) a glaze that has no Large left.

The docs describe the result as color circles, images or text chips. They don’t go into more detail on each type, so check the **Preview** before you click **Apply**.

## Swatch settings are store-wide

An option you style in one campaign is styled in every campaign. If you set Color to circles for your mug gift, a later volume campaign on a product with a Color option uses the same styling. Plan your swatches as part of the store’s look, not one offer.

## Why your swatches don’t match: option and value names

Options and values are matched by name. In the docs’ examples, **Color** and **Colour** are two different options, and **Navy** and **Navy Blue** are two different values.

So if one product says “Color” and another says “Colour”, or one mug’s value is “Slate” and another’s is “Slate Grey”, you’ll style them separately. Tidy the names in Shopify first if you want one set of swatches to cover them all.

## Styling swatches with Custom CSS

Open the block’s **Custom CSS** section. It shows the block’s class, and your CSS goes there. CSS selectors can’t reach inside a block, so use the documented variables and `::part()` names.

| Variable | What it changes | Default |
| --- | --- | --- |
| `--hype-swatch-sold-out-opacity` | How faded a sold-out swatch is | 0.45 |
| `--hype-swatch-sold-out-line` | Color of the line across a sold-out swatch; use `transparent` for no line | The text color |

| Part | What it is |
| --- | --- |
| `swatches` | One option’s row of swatches |
| `swatch` | Every swatch |
| `swatch-fill`, `swatch-text` | A swatch with a color or image, and a swatch that shows text |
| `swatch-selected` | The chosen swatch |
| `swatch-sold-out` | A swatch that is crossed out |

The docs’ example, with a red sold-out line and a dashed border:

```css
.hype-block-k3v9x2p0ab {
  --hype-swatch-sold-out-line: #d92d20;
}
.hype-block-k3v9x2p0ab::part(swatch-sold-out) {
  border-style: dashed;
}
hype-bundle-options-modal {
  --hype-swatch-sold-out-line: #d92d20;
}
hype-bundle-options-modal::part(swatch-sold-out) {
  border-style: dashed;
}
```

Replace `k3v9x2p0ab` with the class shown in your block’s **Custom CSS**. The volume discount popup opens outside the block, so it’s styled with `hype-bundle-options-modal` instead of the block’s class.

The Gift with Purchase page also documents `--hype-control-radius` (default 8px) for the picker’s corners and a `select` part for the dropdown. For banner text and other styling, see our [announcement bar guide](/blog/shopify-black-friday-announcement-bar).

## Good to know

- **Swatches are for new campaigns.** An older campaign has no **Add swatches** button and keeps the dropdown.
- **Settings are store-wide,** across every campaign.
- **Names must match exactly,** for options and values.
- **The Gift banner only shows** on product pages of products under **Customer buys**.
- **Blocks need the Hype: Discounts app embed,** and run only on your online store. At POS, staff add the gift to the sale.

## How Dana uses it now

Because her old gift campaign kept the dropdown, Dana built a new Gift with Purchase campaign with **Let the customer choose**, picked the three glazes as the mug’s variants and added a Gift banner. She set each glaze to **Color**, chose **Circle** at the default 32px, and checked the **Preview** before clicking **Apply**. Then she disabled the old campaign.

## FAQ

### How do I add color swatches to a Shopify discount block?

In Hype Discounts, open the campaign’s **Blocks** page, click **Add swatches**, pick the option, set **Display** to **Swatch** and set each value’s **Type** to **Color**.

### Why is there no Add swatches button in my campaign?

The button shows only on newer campaigns with a Gift banner, Progress banner or Volume discount selector. An older campaign keeps the dropdown.

### Do swatch settings apply to every campaign?

Yes. Swatch settings are store-wide, so an option styled in one campaign is styled in every campaign.

### Why isn’t a swatch showing for one of my colors?

Options and values are matched by name, so “Navy” and “Navy Blue” count as different values.

### What size can variant swatches be?

From 8px to 96px, starting at 32px, in a Circle or Square shape.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
