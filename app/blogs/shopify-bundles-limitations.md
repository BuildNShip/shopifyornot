---
title: "Shopify Bundles Limitations: Eligibility and Theme Updates"
description: "Shopify Bundles limitations from the Help Center: eligibility, features that don’t work with bundles, cart theme code and email template updates, plus a checklist."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Shopify Bundles", "Product Bundles", "Email Templates", "Theme Code", "Checklist"]
keywords: ["shopify bundles limitations", "shopify bundles eligibility", "shopify bundles theme update", "shopify bundles email template"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-bundles-limitations.webp"
    alt: "Poster-style cover for Shopify Bundles Limitations: Eligibility and Theme Updates"
---

Shopify Bundles limitations are easy to miss until a bundle drops to Draft, a discount doesn’t apply, or an order email lists items loose. This guide collects what Shopify’s Help Center says about eligibility, features that don’t work with bundles, the cart theme code, and the email templates you may need to update. It ends with a checklist.

Shopify Bundles is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/bundles/shopify-bundles), not on paid placement.

**Checked against the Shopify Help Center on December 14, 2026.** For setup, see [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She customized her order confirmation email two years ago and edited her theme’s cart drawer. Before launching a candle gift set, she wants to know what will break: which settings don’t work with bundles, and whether her cart and emails will show the set correctly.

## Shopify Bundles eligibility

The [eligibility requirements](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#eligibility-requirements-for-product-bundles) are short:

- Your store must use the Online Store sales channel or be a custom storefront.
- You must have a bundles app installed.

Shopify Bundles itself is free and available on all Shopify plans. If your store later becomes ineligible, fixed bundles are set to **Draft** and unpublished. Customized bundles stay visible, but their products go into the cart and checkout as separate items. You can sell bundles again once the store is eligible.

## Shopify Bundles limitations in the app

From the [considerations for the Shopify Bundles app](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#shopify-bundles-limitations):

| Area | What the docs say |
| --- | --- |
| Bundle types | Fixed bundles and multipacks only. The app doesn’t support mix-and-match. |
| Components | Up to 30 in a fixed bundle (the list gives dynamic bundles 150), and up to 2,000 units per component |
| Options and variants | At most 3 options and 100 variants per bundle |
| SKUs | Orders list the items’ SKUs, not a bundle SKU |
| Weight | Calculated from the items, not the bundle product |
| Inventory | Tracked as overall stock, not by location |
| Prices | A component price change doesn’t update the bundle price |
| Search & Discovery | Bundled products don’t appear under option filters |

## Features that don’t work with bundles

The [incompatibility considerations](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#incompatibility-considerations-for-product-bundles) apply to product bundles in general:

- **SKU changes.** A bundle has its own SKU. If a component’s SKU changes, you need to delete and recreate the whole bundle.
- **No own shipping profile.** Rates come from the items’ shipping profiles.
- **No custom products** in bundles.
- **No bundles inside bundles.**
- **No import, export or bulk editing.**
- **No exchanges**, even for an identical bundle.
- **Draft orders** might default to an older checkout version that doesn’t support bundles.
- **Plus trials.** The Cart Transform API’s update operation isn’t available on Shopify Plus trial stores.

### Returns, discounts and purchase options

- **Returns.** You can’t mark a bundle as final sale in return rules. Its return eligibility follows whether its items are final sale ([returns](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#returns)).
- **Discounts.** Product or collection discounts must include the parent bundle product, or they won’t apply ([discounts](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#product-bundles-and-discounts)).
- **Subscriptions.** Fixed bundles and multipacks can have purchase options, but subscriptions must be full bundle subscriptions. Pre-orders and try-before-you-buy need a compatible third-party app. The **Purchase options** section can list apps that don’t support bundles, so check with the developer ([bundles and purchase options](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#bundles-and-purchase-options)).
- **Stock math.** A product with tracking off or **Sell when out of stock** on is ignored when calculating bundle stock ([inventory](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#inventory)).

## Shopify Bundles theme update for the cart

Your theme controls how bundles show in the cart. Shopify’s [cart theme guide](https://help.shopify.com/en/manual/products/bundles/bundles-cart-theme-updates) shows how to edit the cart’s Liquid code to list a bundle’s items and the selected selling plan, such as a subscription frequency. It only changes the display. It doesn’t create selling plans, change charges or add purchase options to a bundles app.

The docs also note that native static bundles, such as those made with Shopify Bundles, don’t need a Cart Transform Function. For dynamic bundles created by a Cart Transform Function, Shopify says to confirm with your bundle app provider that the Function targets API version `2027-01` or later.

The short version of the steps:

1. [Duplicate your theme](https://help.shopify.com/en/manual/online-store/themes/managing-themes/duplicating-themes) and work on the unpublished copy.
2. Open the code editor and find the file that renders cart items. Shopify’s examples: Dawn can use `sections/main-cart-items.liquid` for the cart page and `snippets/cart-drawer.liquid` for the drawer; Horizon can use `snippets/cart-products.liquid` for both.
3. Find the loop over `cart.items` and the existing plan display, then adapt it to Shopify’s sample, which uses `item.item_components` and `selling_plan_allocation`.
4. Update every cart surface customers use, including the drawer.
5. Preview and test, then publish. Keep the old theme in case you need to roll back.

Editing theme code needs Liquid and HTML knowledge.

## Shopify Bundles email template updates

### Grouped view in order emails

Bundles show as a nested group in many notifications. Default templates do this automatically, but a template you customized before December 6, 2024, won’t until you update it ([grouped-view template updates](https://help.shopify.com/en/manual/products/bundles/bundles-grouped-view-email-template-updates)).

![An order summary before the update, with bundle items listed as separate lines marked “Part of”](/blog/shopify-apps/shopify-bundles-limitations-1.webp)

*Image: Shopify Help Center.*

![An order summary after the update, with the bundle on one line and its items nested underneath](/blog/shopify-apps/shopify-bundles-limitations-2.webp)

*Image: Shopify Help Center.*

You have two ways to update a template in **Settings** > **Notifications**:

- **Revert and reapply.** Click **Edit code**, copy your customizations somewhere safe, click **Revert to default**, confirm with **Revert changes**, then reapply your changes and click **Save**. Reverted customizations can’t be recovered, so back up first.
- **Edit the code.** Add the bundle Liquid to your existing template. Shopify gives separate steps for order emails and for draft order and abandoned checkout emails.

Not every template groups bundles. Order confirmation, order invoice, the pending payment emails, POS emails and the new order staff email show a nested group. Return emails, the new return request email and sales attribution edited list each item separately.

For abandoned checkout automations in Shopify Messaging, you instead edit the email in **Apps** > **Messaging** > **Automations**, for example by deleting the **Abandoned checkout** or **Abandoned cart** section and adding it again. More on those flows in [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations).

### Bundles with purchase options

If you sell bundles with subscriptions or other purchase options, customized templates may also need the [purchase-options update](https://help.shopify.com/en/manual/products/bundles/bundles-purchase-options-email-template-updates). Default templates already include it, even if you changed only the logo or accent color.

Back up the **Email subject**, **Email body (HTML)** and any custom translations first. Then either restore the default template, which can remove custom translations, or update the code. Templates to check include order confirmation, draft order invoice, abandoned checkout and the subscription emails, plus **Subscription billing 3D Secure authentication**, which isn’t listed in **Settings** > **Notifications**.

A preview without a bundle doesn’t check the update, so have your developer test with a bundle.

## Checklist before you launch a bundle

- [ ] Bundle is fixed or a multipack, not mix-and-match.
- [ ] Within 30 components, 3 options and 100 variants.
- [ ] No custom products and no nested bundles.
- [ ] Component SKUs are final.
- [ ] Inventory tracking set the way you want on every component.
- [ ] Discounts include the parent bundle product.
- [ ] Bundle price noted for manual updates when component prices change.
- [ ] Cart page and cart drawer show bundle items (customized themes).
- [ ] Customized email templates updated for the grouped view.
- [ ] Purchase-options templates updated, if you sell bundle subscriptions.

Maya’s order confirmation was customized before December 2024, so she backed up her code, reverted it and reapplied her branding. Her cart drawer already showed bundle items, so she left it alone.

For a size picker inside a bundle, see [Shopify bundles with sizes](/blog/shopify-bundle-size-variants).

If one part runs out, see [what to do when a bundle item is sold out](/blog/shopify-bundle-item-out-of-stock).

## FAQ

### What are the main Shopify Bundles limitations?

No mix-and-match, up to 30 components per fixed bundle, at most 3 options and 100 variants, no import or bulk editing, no exchanges, and bundle prices that don’t follow component prices.

### Do I need to edit my theme for Shopify Bundles?

Only if you want to change how your cart shows bundles. Shopify’s cart guide is for merchants and partners who customize Liquid themes.

### Why don’t bundles show grouped in my order emails?

If you customized the template before December 6, 2024, it needs updating. Revert it and reapply your changes, or edit the code.

### What happens to bundles if my store becomes ineligible?

Fixed bundles are set to **Draft** and unpublished. Customized bundles stay visible but go into the cart as separate items.

**Related:** [Shopify Bundles App Review: Fixed Bundles and Multipacks](/blog/shopify-bundles-app) · [How to Create a Bundle in Shopify Bundles](/blog/shopify-bundles-setup) · [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
