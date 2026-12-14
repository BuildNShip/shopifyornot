---
title: "Style and A/B Test Shopify Bundle Blocks"
description: "Shopify bundle design with Hype Bundles: block placement, Design themes and colors, text and translations, CSS variables and parts, and A/B testing an offer’s look."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Design", "Tutorial"]
keywords: ["shopify bundle design", "shopify bundle css", "shopify a/b test bundles", "Hype Bundles design"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bundle-design-ab-test.webp"
    alt: "Poster-style cover: “Two looks, one winner” beside variant A, stacked, and variant B, tiles, each shown to 50% of visitors"
---

Shopify bundle design decides whether a bundle block looks like part of your store or like something bolted on. Hype Bundles gives you no-code **Design** settings, editable text and Custom CSS, and it can A/B test different looks of one offer.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 10, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s Ridgeline Roasters theme uses squared corners and an earthy brown, and her new bundle blocks looked rounder and brighter. She also wasn’t sure whether her quantity breaks read better as tiles or a list.

She decided to match the blocks with **Design** first, ask Theo, her freelance developer, to handle the few CSS tweaks Design couldn’t, and run an A/B test on the volume block’s layout.

## When to use it

- **Your blocks don’t match your theme:** start with **Design**, no code needed.
- **You need a change Design doesn’t offer:** use Custom CSS with the documented variables and parts.
- **You sell in more than one language:** translate block text in **Text & translations**.
- **You want to compare looks:** A/B test an offer, such as [quantity breaks](/blog/shopify-quantity-breaks-hype-bundles).

## Where bundle blocks appear on the product page

**Show on** chooses the pages (**Applies to** on a volume discount), and **Placement** on the **Blocks** step chooses the spot. Offers in the same spot stack.

| Position | What it does |
| --- | --- |
| **Automatically, near Add to cart** | Puts the block by your theme’s add-to-cart form, above or below it |
| **At a placement anchor** | Puts the block where you added an anchor |
| **Don’t show on the storefront** | Shows no block (bundles only) |

To use an anchor, add the **Hype: Placement anchor** block in the theme editor, set its **Placement name**, and type the same name in **Anchor name** in Hype. In custom Liquid, the docs’ element works too:

```html
<div data-hype-anchor="Under description"></div>
```

## How to customize the bundle design without code

1. Open the offer.
2. Pick a **Theme** and a **Color** at the top of **Design**.
3. Click **Design** to open the other settings.
4. Change the settings you want, then click **Save**.

| Setting | Options |
| --- | --- |
| **Theme** | **Inline** (no card, the default), **Card**, **Dark**, **Editorial** or **Soft** |
| **Color** | The accent for badges, selected options and the button: **Ink**, **Cobalt**, **Teal**, **Amber**, **Berry**, **Violet** or a custom color |
| **Fine-tune colors** | Card background, Border, Text, Title, Button background and Button text |
| **Size & shape** | Corner radius (0 to 40 px), Inner spacing (0 to 48 px), Title size (10 to 32 px) |
| **Layout** | Space above & below (0 to 64 px); Width: **Full width** or **Contained** (Maximum width 320 to 1,200 px) |

![Hype Bundles Design panel with theme, color and size controls beside a bundle block](/blog/hype-bundles/listing-design-editor.webp)

*Image: Hype Bundles App Store listing.*

Blocks use your theme’s font and text size. **Reset to default** clears everything you set.

## Change the block’s text and translations

**Text & translations** sits at the bottom of the **Bundle** step (the **Offer** step for a volume discount). Edit a field such as **Title** or **CTA label** and click **Save**. Empty fields use defaults, and an empty Title uses the bundle or offer name. Keep placeholders such as `{price}`; each field’s hint lists the ones it accepts.

Each published language other than your default gets its own tab next to **Default**; an empty translated field uses the Default text. **Bundle name** and **Discount name** aren’t in this section: they’re set on the **Bundle** step and in **Bundle pricing**. For the quantity break block’s own fields, defaults and events, see [customize the quantity break block](/blog/hype-bundles-volume-block-customize).

## Styling bundle blocks with CSS

For changes beyond Design, the docs’ steps are:

1. Open and save your offer.
2. On **Offer** (**Bundle** for bundles), open **Advanced** below **Design**.
3. Copy the full value under **CSS class**, including the leading dot.
4. Replace every `.hype-offer-YOUR_OFFER_ID` in the example with that value.
5. Paste into **Custom CSS** and click **Save**.

The docs’ example:

```css
.hype-offer-YOUR_OFFER_ID {
  --hype-cta-radius: 999px;
  --hype-tile-radius: 8px;
}
.hype-offer-YOUR_OFFER_ID::part(title) {
  text-transform: uppercase;
}
```

Custom CSS allows up to 20,000 characters. For all offers, set variables on `body` in the **Hype: Bundles** app-embed Custom CSS.

A few of the documented variables:

| Variable | Changes | Default |
| --- | --- | --- |
| `--hype-card-radius` | Card corners | 18px |
| `--hype-tile-radius` | Option tile corners | 14px |
| `--hype-cta-radius` | Button corners | 12px |
| `--hype-cta-shadow` | Button shadow; use `none` for flat buttons | A soft shadow in Color |

And a few named parts, used with `::part()`:

| Part | What it is |
| --- | --- |
| `card`, `head`, `title` | The outer card, the header and the block title |
| `cta` | The add to cart button |
| `option`, `option-selected` | A selectable row or tile, and the selected one |
| `save-badge` | Tiles and Stacked list: a tier’s savings badge |

The rules Theo needed to know:

- **A value set in Design, or by a Theme, wins** over the same variable in Custom CSS. Clear the setting, or add `!important`.
- **CSS selectors can’t reach inside a block.** Use the variables and `::part()`.
- **Change the accent with Color,** not a CSS variable, so its tints follow.
- **Hiding `cta` with CSS doesn’t connect your theme’s button.** Use **Placement** for that.

## How to A/B test a bundle’s look

An A/B test shows visitors different looks of one offer and counts orders and revenue for each; the deal stays the same. It works for bundles and volume discounts.

1. Open the offer and click **Set up A/B test** at the top of the **Preview** panel.
2. Turn on **Test different looks**. Variants A (Original) and B appear.
3. Click **Variant** to add more, up to E.
4. Choose a **Traffic split**: **Even split**, or **Custom** with percentages that add up to 100.
5. Click **Save** (or **Done** on an offer you haven’t saved yet).
6. Click a variant’s letter at the top of the **Preview** panel, change what you want to test, and click **Save**.

| Set per variant | Shared by every variant |
| --- | --- |
| Storefront style, Design, text, category names, and Position on the Blocks step | Products, pricing, Show on or Applies to, Target markets, Advanced |

![Two looks of one volume offer split between visitors: a stacked layout and a tile layout](/blog/hype-bundles/listing-ab-test.webp)

*Image: Hype Bundles App Store listing.*

**A/B test results** appear in the **Preview** panel as orders come in, with **Orders**, **Revenue** and **Avg. per order** for each variant. Revenue counts only this offer’s items. Hype shows the numbers and doesn’t pick a winner.

To end the test, click **A/B test · On**, turn off **Test different looks** and click **Save**. Everyone then sees A, so copy any look you want to keep onto A.

## Good to know

- **Hype Bundles is its own app,** separate from Hype Discounts.
- **A visitor sees the same variant** each time they return on the same browser.
- **While you edit a variant,** the text section is called **Text**, with no language tabs, and changes that variant only.
- **No A/B test on hidden bundles:** **Set up A/B test** doesn’t show on a bundle set to **Don’t show on the storefront**.

## How Dana uses it now

Dana set her blocks to the **Editorial** theme with a custom brown **Color** and a lower corner radius. Theo set `--hype-cta-radius` in the offer’s Custom CSS to match her square buttons, then checked the live store, because a Design or Theme value wins over the same variable unless the CSS adds `!important`. Her coffee quantity-break offer now runs an even split between Tiles and Stacked list while she watches the **Orders** and **Revenue** numbers.

## FAQ

### How do I change the design of a Shopify bundle block?

In Hype Bundles, open the offer and use **Design** to pick a **Theme**, a **Color**, corner radius, spacing and width, then click **Save**.

### Why isn’t my bundle CSS working?

A **Design** or **Theme** value wins over the same variable in Custom CSS. Clear the setting or add `!important`, and use the variables and `::part()`.

### Can I A/B test a bundle’s price?

No. Pricing, products and targeting are shared by every variant. You test the look: style, design, text and position.

### Does Hype Bundles pick the winning A/B variant?

No. It shows Orders, Revenue and Avg. per order for each variant, and you decide.

**Next:** [Shopify Bundle Not Showing or Wrong Price? Fixes](/blog/shopify-bundle-not-showing).
