---
title: "Shopify Quantity Breaks With Hype Bundles"
description: "Set up Shopify quantity breaks with Hype Bundles’ volume discount: tiers, Tiles or Stacked list layouts, variant rules, cart lines and the limits to know first."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Volume Discounts", "Tutorial"]
keywords: ["shopify quantity breaks", "shopify volume discount", "buy more save more shopify", "Hype Bundles volume discount"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-quantity-breaks-hype-bundles.webp"
    alt: "Poster-style cover: “Buy more, save more” beside quantity tiles for 1, 3 and 6 bags, with 3 bags selected at 10% off"
---

Shopify quantity breaks reward a shopper for buying more of the same product: one bag at full price, three for a little less each, six for less again. Hype Bundles has a volume discount offer that shows those breaks as a block on the product page and applies the discount in the cart.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s regulars at Ridgeline Roasters often buy the same whole-bean coffee every few weeks. She wants to nudge them toward stocking up: a better price at 3 bags and a better one again at 6.

She already runs sales in Hype Discounts, which has its own volume discount. Since she’s adding Hype Bundles for gift sets, she decided to run her coffee quantity breaks there, and to keep those bags out of any Hype Discounts volume campaign.

## When to use it

- **Shoppers buy several of one product,** such as coffee, filters or refills.
- **You want “buy more, save more” on the product page,** not a separate bundle product.
- **You want a fixed set of different products:** see the [fixed bundle guide](/blog/shopify-fixed-bundle-hype-bundles) instead.
- **You run Hype Discounts too:** it has its own volume discount, covered in our [volume discounts guide](/blog/shopify-volume-quantity-discounts). Pick one app per product.

## Hype Bundles vs Hype Discounts volume discounts

Hype Bundles is its own app, separate from Hype Discounts, with its own install and setup. There’s no plan to approve. The [Hype docs](https://bundle-docs.usehype.com/docs/the-hype-apps-f591e016-385f-4a98-ae77-e01a5d7c6a93) say both apps can run volume discounts and advise using one app per product, so two discounts don’t target the same items.

## How to set up quantity breaks in Hype Bundles

1. Click **Create offer** on the **Offers** page.
2. Click **Choose** on **Volume discount · Tiles** or **Stacked volume discount**.
3. Under **Applies to**, choose the products or collections that get the discount and show the block, or **All products**.
4. For specific products, click the pencil icon beside a product in **Applies to** to choose eligible variants. Select every variant in the picker to remove a restriction.
5. Under **Quantity breaks**, set a different whole-number **Quantity** from 1 to 1,000 for each row. Choose a **Discount** and enter its value.
6. Click **Add quantity break** for another row.
7. Enter a **Name**, then click **Save**. The offer is saved as a **Draft** and you move to **Blocks**.
8. Choose where the block appears, click **Finish**, then **Activate now** (or **Keep as draft**).

The starting breaks are 1 at 0%, 2 at 10% and 3 at 15%. A 0% break shows the regular price.

## Discount types for each break

| Discount | Value to enter | How it applies |
| --- | --- | --- |
| **Percentage off** | Percentage | Discounts all eligible units when the quantity is reached |
| **Amount off** | Amount to subtract | Comes off once per product |
| **Set price** | Total price for [quantity] items | Repeats for complete packs; leftovers keep their regular price |

The docs’ Set price example uses $20 items with breaks of 3 for $50 and 5 for $75. Hype picks the lowest total across pack combinations and regular-price leftovers:

| Eligible quantity of one product | Lowest total |
| --- | --- |
| 4 | $70: one 3-pack + one regular item |
| 6 | $95: one 5-pack + one regular item |
| 7 | $115: one 5-pack + two regular items |
| 8 | $125: one 3-pack + one 5-pack |
| 10 | $150: two 5-packs |

Each product counts separately, and packs never raise the regular total.

With a Set price break, the **Discount label suffix** under the offer name starts as `· {quantity} for {price}`. You can edit it or clear it to show only the offer name, and custom wording is used in every checkout language.

## Tiles or Stacked list: choosing a layout

Both layouts use the same quantities and discounts. You switch between them with **Storefront style** on the **Offer** step.

![The volume block in Tiles and Stacked list layouts with each part labelled](/blog/hype-bundles/volume-block-parts.webp)

*Image: [Hype Bundles docs](https://bundle-docs.usehype.com/docs/style-bundles-with-css-fa77ddc4-6892-4ab1-83a1-6353dc028e4f).*

A few display rules from the docs:

- **Options appear in quantity order.** The starting breaks preselect 2, and there is no default-option setting.
- **Show savings badge** is on by default, so each option that saves money shows a badge such as SAVE 15% or SAVE $5.00.
- **Each option shows its quantity’s total.** Crossed-out prices use the regular selling price times quantity, not Shopify’s compare-at price.
- **Colors, corners, spacing and width** are in **Design**; block labels are in **Text & translations**. To change defaults, placeholders or the block’s JavaScript events, see [customize the quantity break block](/blog/hype-bundles-volume-block-customize).

If you or a developer style it with CSS, the parts differ by layout. For example, `grid` (the row of options) and `strip` (the selected summary) exist only in Tiles, while `radio` (the selection circle) exists only in Stacked. To hide one option’s savings badge, the docs use the numbered `save-badge-1`, `save-badge-2` parts. Our [design guide](/blog/shopify-bundle-design-ab-test) covers CSS in more detail.

## Do quantity breaks work across variants?

Yes, within one product. Eligible variants of one product can mix. When several eligible variants are in stock, quantities of 2 or more open a picker with one row per unit.

If you restrict variants with the pencil icon, only selected variants count and get the discount. Excluded variants hide the offer and stay available at regular price. Selecting every variant removes the restriction and includes future variants.

## What shoppers see in the cart

A volume discount leaves cart lines as they are. Each product stays on its own line, and the discount is labeled with the offer’s **Name**. A volume discount never applies to a bundle line, so a bundle isn’t discounted twice.

## Placement and the add-to-cart button

**Placement** on the **Blocks** step chooses where the block sits and which button adds to cart. With **Only the theme’s button**, the block makes the choice and your theme’s button adds the selected quantity. The docs note there’s no built-in two-way sync between the block and your theme’s own price or quantity fields; that needs a custom integration.

## Good to know

- **Hype Bundles is its own app,** separate from Hype Discounts. Use one app’s volume discount per product.
- **Each active volume discount uses one of Shopify’s 25 automatic discounts.**
- **Amount off and Set price can be customized by market;** a percentage is one number. An offer runs in every market unless you limit it with **Target markets**. Per-market amounts need **Customize amounts for each market** ticked, and unticking it on a volume discount removes them ([docs](https://bundle-docs.usehype.com/docs/sell-in-specific-markets-e244eec4-4e78-4cae-a546-ea6de6cd60f6)). Our guide to [bundle prices by market](/blog/shopify-bundle-pricing-by-market) walks through it.
- **To combine with other discounts,** tick the types under **Combinations**. Both discounts must allow each other’s type.
- **A volume discount doesn’t apply to bundles in the cart.**
- **The editor has no start or end dates.** To schedule a volume discount, ask Shopify Sidekick. It can create one or change its quantity breaks, name or dates, and pause or resume it. You confirm in Hype Bundles with **Create and activate**, **Create draft and continue** or **Save changes** ([docs](https://bundle-docs.usehype.com/docs/use-hype-with-shopify-sidekick-4018ac38-48ed-4c8b-ae9d-15ad49aa1bbc)). Our [Sidekick volume discount guide](/blog/hype-bundles-sidekick-volume-discounts) has prompts to copy.

## How Dana uses it now

Dana set **Applies to** on her whole-bean coffees with breaks of 1 at 0%, 3 at 10% and 6 at 15%, so on a $19 bag the 3-bag option shows $51.30. She picked Stacked list for her narrow product page and named the offer “Stock up and save” so the cart label reads clearly. Her coffee bags stay out of her Hype Discounts volume campaigns.

If shoppers get two without meaning to, see [wrong cart quantities](/blog/shopify-cart-adds-wrong-quantity).

## FAQ

### How do I add quantity breaks on Shopify with Hype Bundles?

Create a **Volume discount** offer, choose the products under **Applies to**, then set each row under **Quantity breaks** with a **Quantity**, **Discount** and value.

### Can I use Hype Discounts and Hype Bundles volume discounts together?

Both apps can run volume discounts, but the docs say to use one app per product so two discounts don’t target the same items.

### Can shoppers mix variants in a volume discount?

Yes. Eligible variants of one product can mix in a single tier.

### Why is the crossed-out price different from my compare-at price?

The volume block’s crossed-out price is the regular selling price times the quantity, not Shopify’s compare-at price.

### Does a volume discount stack on a bundle?

No. A volume discount never applies to a bundle line in the cart.

**Next:** [Build a Shopify Bundle Builder Page](/blog/shopify-bundle-builder-page).
