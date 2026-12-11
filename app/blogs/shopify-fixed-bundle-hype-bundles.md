---
title: "How to Create a Fixed Product Bundle on Shopify"
description: "Create a Shopify fixed bundle with Hype Bundles: add products and quantities, price the set, see how it shows in the cart, then activate, turn off or delete it."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Fixed Bundle", "Tutorial"]
keywords: ["shopify fixed bundle", "shopify product bundle", "shopify bundle discount", "Hype Bundles fixed bundle"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-fixed-bundle-hype-bundles.webp"
    alt: "Poster-style cover: “Three products, one price” beside a coffee bag, dripper and mug adding up to an Everyday coffee set at $64.00, down from $80.00"
---

A Shopify fixed bundle sells a set of products you choose at one price, which is exactly what a gift set is. The shopper only picks variants, and the whole set lands in the cart as one line, so it reads like a single product.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Every December, Dana Whitfield gets the same question at Ridgeline Roasters: what to buy someone who’s just getting into pour-over? Her answer is always a bag of coffee, a dripper and a mug.

This year she wants that answer as one product: an “Everyday coffee set” at $64, a little under the three pieces’ separate total, with shoppers still choosing their roast and glaze. Since the set never changes, she decided on a fixed bundle.

## When to use it

- **Your set is always the same products,** like a gift box: use a fixed bundle.
- **Shoppers should choose which products go in:** see [mix and match bundles](/blog/shopify-mix-and-match-bundle).
- **You want to suggest extras beside one product:** see [frequently bought together](/blog/shopify-frequently-bought-together).

## Before you start

Nothing shows on your store until the **Hype: Bundles** app embed is on and the offer is **Active**. To turn on the embed, go to **Online Store → Themes**, click **Customize** on the theme your customers see, open **App embeds**, turn on **Hype: Bundles** and click **Save**. The app’s setup guide has an **Enable in theme** button that opens this screen.

## How to create a fixed bundle on Shopify

1. Click **Create offer** on the **Offers** page.
2. Click **Choose** on **Fixed bundle · Showcase** or **Fixed bundle · Lineup**.
3. Click **Add products** under **Bundle products** and pick at least two.
4. Set a **Quantity** for each product.
5. Click a row’s edit icon to limit its variants (optional).
6. Enter a **Bundle name**.
7. Choose the product pages under **Show on**: **Specific products**, **Specific collections** or **All products** (the default).
8. Set the discount and **Discount name** under **Bundle pricing**.
9. Click **Save**. The offer is saved as a **Draft** and you move to **Blocks**.
10. Choose where the block appears under **Placement**, and click **Save** if you changed it.
11. Click **Finish**, then **Activate now** (or **Keep as draft** to do it later).

The **Preview** panel shows the offer as you edit; click **Change** next to **Preview with** to try another product.

![Hype Bundles listing art showing volume discount, fixed bundle, mix & match and bought-together blocks in four styles](/blog/hype-bundles/listing-ways-to-bundle.webp)

*Image: Hype Bundles App Store listing.*

## Showcase or Lineup: which style?

Change the style under **Storefront style**. **Variant selection** sets how shoppers pick variants.

|  | Showcase | Lineup / Routine |
| --- | --- | --- |
| **Layout** | Product images side by side with one combined price | A vertical list, one row per product |
| **Variants** | **Popup on add to cart** | **Inline picker** (default) or **Popup on add to cart** |

## How to price a Shopify bundle

You price a bundle in **Bundle pricing**. The saving applies to the whole bundle line in the cart, not to each product.

| Discount type | Value field | What the shopper pays |
| --- | --- | --- |
| **Percentage discount** | **Percentage off** | The products’ total, less that percentage |
| **Fixed discount** | **Amount off** | The products’ total, less that amount |
| **Set price** | **Bundle price** | That price |
| **No discount** | None, and no **Discount name** | The products’ total, as one bundle line |

The docs’ example uses a kit whose products cost $100 in total:

| Discount type | Value | One bundle | Two bundles |
| --- | --- | --- | --- |
| Percentage discount | 20 | $80 | $160 |
| Fixed discount | 15 | $85 | $170 |
| Set price | 79 | $79 | $158 |

A **Set price** at or above the products’ total gives no saving, and a **Fixed discount** can’t take a bundle below zero. **Fixed discount** and **Set price** amounts can differ by market.

## How a fixed bundle shows in the cart and at checkout

A bundle’s products merge into one line in the cart, with the saving shown as a crossed-out price. A bundle has two names, and shoppers see both:

| On the bundle line | Comes from |
| --- | --- |
| Title | **Bundle name** |
| Image | **Bundle image**, which starts as the first product’s image |
| Crossed-out price and its label | Your price and **Discount name** |

Each time a shopper adds the bundle from its block, it gets its own line. Changing its quantity changes every product in it, and removing it removes every product. Shoppers can’t remove one product and keep the rest at the bundle price.

The **Bundle image** row appears under **Bundle products** once you’ve activated the bundle. Click **Edit product in Shopify** to change it.

## Sell every product with the same companions

To pair whatever product the shopper is viewing with the same extras, click **Add current product** under **Bundle products**. A **Current product** row uses the product on screen.

It counts as one of the two products, you can add it once, and shoppers can’t remove it. The bundle shows on the **Show on** pages, except its other products’ pages. With **Set price**, the price stays the same on every page, even when the current product costs more.

## Activate, turn off or delete a bundle

Only an **Active** offer shows on your storefront and gives its discount. All of these are in the **Actions** menu on **Offers**:

- **Enable** activates a saved draft.
- **Disable** takes the offer off your storefront and sets it back to **Draft**, with its settings kept.
- **Delete** removes the offer for good. The bundle’s hidden product is archived.

To change a live bundle, edit it and click **Save**. You don’t need to turn it off first.

Activation stops if your store already has Shopify’s limit of 25 active automatic discounts. All your bundles share one of them. Click **Open Discounts** in the banner, deactivate one you don’t need, then click **Enable** in the offer’s **Actions** menu ([docs](https://bundle-docs.usehype.com/docs/bundles-faq-1831d40a-e92b-4b02-a94e-974eea3bf606)).

## Good to know

- **Hype Bundles is its own app, separate from Hype Discounts.** It has its own install, plan and app embed. Before you approve a plan, the docs suggest comparing it with **Hype Suite**, one subscription for all four Hype apps ([docs](https://bundle-docs.usehype.com/docs/the-hype-apps-f591e016-385f-4a98-ae77-e01a5d7c6a93)).
- **Don’t delete the hidden product.** Activating a bundle creates a hidden product with the bundle’s name in **Products**, plus the shared **Hype Bundle Discount (Do not delete)** discount. Deleting, archiving or drafting the hidden product, or deleting or deactivating the discount, pauses the bundle. It gets a **Paused** badge on **Offers** and a **This bundle was paused** banner; click **Enable** in its **Actions** menu to bring it back ([docs](https://bundle-docs.usehype.com/docs/activate-turn-off-or-delete-an-offer-e2582288-6e8f-42ef-b294-dc2751673d23)).
- **Sold-out products block the set.** If none of the variants a bundle allows for a product is in stock, the block tags it **Sold out** and disables the button.
- **No dates, no POS.** The editor has no start or end dates, and bundles aren’t sold on POS.
- **Only the block’s button makes a bundle** by default. To bundle products added from other pages, see Hype’s “Bundle products added anywhere in your store” article.

## How Dana uses it now

Dana’s “Everyday coffee set” is a **Fixed bundle · Lineup** with a bag, a dripper and a mug, each at **Quantity** 1, priced with **Set price** at $64 and a **Discount name** of “Gift set saving”. It shows on the three products’ pages, and she swapped the **Bundle image** for a photo of the boxed set.

## FAQ

### How do I create a product bundle on Shopify?

With Hype Bundles, click **Create offer**, choose a **Fixed bundle** card, add at least two products, set the price under **Bundle pricing**, save and activate it.

### Can shoppers choose variants in a fixed bundle?

Yes. They pick variants only, and you can limit which variants each product allows with the row’s edit icon.

### How does a Shopify bundle show in the cart?

As one line named after the bundle, with the saving shown as a crossed-out price labeled with your **Discount name**.

### Can a shopper remove one item from a bundle?

No. Removing the bundle line removes every product in it.

### Why did my Shopify bundle stop showing?

It may be paused because its hidden product or the **Hype Bundle Discount (Do not delete)** discount was removed or turned off. See our [troubleshooting guide](/blog/shopify-bundle-not-showing), and test new bundles with our [pre-launch checklist](/blog/test-shopify-bundle-before-launch).

**Next:** [Set Up a Mix and Match Bundle on Shopify](/blog/shopify-mix-and-match-bundle).
