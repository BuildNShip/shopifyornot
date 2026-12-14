---
title: "Shopify Bundle Not Showing or Wrong Price? Fixes"
description: "Shopify bundle not showing, or the wrong price in the cart? The Hype Bundles checks for app embeds, paused offers, markets, Set price, cache delays and more."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Troubleshooting", "Tutorial"]
keywords: ["shopify bundle not showing", "shopify bundle wrong price in cart", "bundle discount not applying shopify", "Hype Bundles troubleshooting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bundle-not-showing.webp"
    alt: "Poster-style cover: “Where did my bundle go?” beside a faded bundle block and checks for the app embed, an active offer and the right market"
---

A Shopify bundle not showing on the product page, or showing the wrong price in the cart, is usually one setting away from working. This guide walks through the checks the Hype Bundles docs give for each problem.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Before her holiday launch, Dana Whitfield hit three snags. Her bundles didn’t show on a duplicated theme she had just published, a Canadian friend couldn’t see a gift bundle, and one gift set charged the full price in the cart.

Rather than uninstalling, she decided to work through the docs’ checks one at a time.

## When to use it

- **Nothing from Hype Bundles shows on your store,** or one offer is missing.
- **The cart shows separate lines at full price,** or a price you didn’t set.
- **The app won’t open,** or keeps sending you to Plan.
- **Before launch:** run our [bundle testing checklist](/blog/test-shopify-bundle-before-launch).

## First: did you just make the change?

Changes you save in Hype Bundles usually show on your store within a few minutes and can take up to 10 minutes. To see them sooner:

1. Open **Settings** in Hype Bundles.
2. Click **Clear Cache** under **Cache**.
3. Reload your store in a private browser window.

If it still doesn’t show, waiting won’t help: check that the offer isn’t a draft or **Paused**, the app embed is on, you edited the published theme, and the offer targets your market.

## Why is nothing from Hype Bundles showing on my store?

The **Hype: Bundles** app embed is off, or the app is checking a different theme.

1. On the **Offers** page, click the count on the **App Embeds** card.
2. Click **Enable** next to **Hype Bundles** if it’s off.
3. Go to **Settings** and select your published theme under **Theme**.
4. Click **Save**.

The theme in Settings only changes what the card reports on, not where the embed runs. After you publish a duplicate theme, select it again under **Theme**.

![Three bundle block styles, Soft, Dark and Editorial, showing the same coffee set](/blog/hype-bundles/listing-brand-styles.webp)

*Image: Hype Bundles App Store listing.*

## Why does my bundle say Draft or Paused?

Only **Active** offers show. **Paused** means something the offer needs is missing in Shopify: the **Hype Bundle Discount (Do not delete)** discount, or the hidden product each bundle creates in **Products**. Deleting, archiving or turning off either one pauses the bundles that use it, and saving doesn’t restore them.

1. Find the offer on the **Offers** page.
2. Open its **Actions** menu.
3. Click **Enable**. Hype creates or turns on what’s missing.

An offer also stays a draft at Shopify’s limit of 25 active automatic discounts (all bundles share one; each volume offer uses one). Deactivate one you don’t need, then click **Enable**.

## Why doesn’t the bundle show on one product?

1. Check that the product is in **Show on**, or **Applies to** for a volume discount.
2. For a volume discount, switch to an eligible variant, or click the pencil icon beside the product under **Applies to**. Excluded variants hide the offer.
3. Check that a frequently bought together offer has enough extras in stock. If fewer are in stock than the minimum, the block is hidden.
4. Check **Add current product**: that bundle hides on its other products’ pages.
5. If the offer shows a **No block** badge, change **Position** on the **Blocks** step and save.

## Why is my bundle builder page empty?

Page setup may be incomplete. On the bundle’s **Blocks** step, complete **Builder page**, save theme changes in Shopify and return to Hype; click **Retry** if verification fails. See our [bundle builder guide](/blog/shopify-bundle-builder-page).

## Why doesn’t the bundle show in one country?

Check the offer’s **Target markets**. With none chosen, all markets qualify.

1. Open the offer, find **Target markets** and click **Edit**.
2. Tick the market, click **Select**, then **Save**.
3. Open your store in that market to check.

For a bundle, **Target markets** controls who sees the block; a volume discount’s block and discount both follow it.

## Why are bundle products on separate lines at full price?

Products only merge into a bundle line when the cart meets the bundle’s rules.

1. Check that the cart has every product a fixed bundle needs, or each mix & match category’s minimum.
2. Add the products again with the block’s button.
3. Or turn on **Also bundle products added outside the bundle block** under **Advanced** → **Bundling in the cart**.

With that setting on, matching products added from anywhere in your store merge once the rules are met. A bundle needs at least two cart lines, so three units of one variant don’t merge. To run a bundle discount with no block at all, see [bundle discount without a bundle block](/blog/shopify-bundle-discount-without-block).

## Why doesn’t my Set price lower the price?

A Set price at or above the products’ combined price is skipped, so shoppers pay the normal total. A product’s price rise can cause this. Open the bundle, compare **Bundle price** under **Bundle pricing** with current prices, enter a lower price and click **Save**.

## Why is the bundle discount wrong in one market?

With **Customize amounts for each market** on, each market can have its own Fixed discount or Bundle price. A market without one uses the default, converted at checkout; a percentage is the same everywhere. Click the amount under **Bundle pricing**, check that market’s row, click **Save changes**, then **Save**.

One catch: when you reopen a bundle, the box is unticked but your amounts are kept. Tick it before you change the amount, or the per-market amounts are replaced. For the full setup, see [set bundle prices by market](/blog/shopify-bundle-pricing-by-market).

## Why is the price lower than I set?

Another discount applied as well, because **Hype Bundle Discount (Do not delete)** combines with any discount that allows it. Open **Discounts** in your Shopify admin, find other active discounts on those products, and turn off **Combinations** or deactivate them. A volume offer never stacks on a bundle line.

## Hype Bundles won’t open

Don’t uninstall first: uninstalling deletes your setup, and reinstalling doesn’t bring it back. Click **Apps** in your Shopify admin, then **Hype Bundles**, and wait for it to load. If it stays blank, try a private window and turn off ad blockers or privacy extensions. If every page opens **Plan**, approve a plan.

## Good to know

- **Hype Bundles is its own app,** separate from Hype Discounts, so check its own app embed, settings and offers.
- **Blocks only show on your online store,** so bundles aren’t sold on POS.
- **There are no start or end dates** in the offer editor, and no discount codes. Shopify Sidekick can set dates on a volume discount ([docs](https://bundle-docs.usehype.com/docs/use-hype-with-shopify-sidekick-4018ac38-48ed-4c8b-ae9d-15ad49aa1bbc)). See [schedule volume discounts with Sidekick](/blog/hype-bundles-sidekick-volume-discounts).

## How Dana uses it now

Dana reselected her duplicated theme under **Theme** in Settings, added Canada to her gift bundle’s **Target markets**, and set that gift set’s **Bundle price** below the products’ current total. Now she clicks **Clear Cache** before checking any change.

## FAQ

### Why is my Shopify bundle not showing?

In Hype Bundles, check that the **Hype: Bundles** app embed is on, the offer is Active, and the product is in **Show on**.

### Why is my bundle discount not applying in the cart?

The cart may not meet the bundle’s rules, the products may have been added outside the block, or a Set price may be at or above the products’ total.

### How long do Hype Bundles changes take to show?

Usually a few minutes, up to 10. **Clear Cache** in Settings shows them sooner.

### Why was my bundle paused?

Its hidden product or **Hype Bundle Discount (Do not delete)** was deleted, archived or turned off in Shopify. Click **Enable** in the offer’s **Actions** menu.

### Should I uninstall Hype Bundles if it won’t open?

No. Uninstalling deletes your setup. Open it from **Apps** in your Shopify admin first.

**More Hype Bundles guides:** [Hype Bundles review](/blog/hype-bundles-review).
