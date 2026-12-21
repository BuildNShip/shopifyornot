---
title: "How to Create a Bundle in Shopify Bundles"
description: "Create a bundle in Shopify with the free Shopify Bundles app: a fixed bundle, a multipack, combined options, price, publishing, inventory and orders, step by step."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Shopify Bundles", "Product Bundles", "Multipacks", "Inventory"]
keywords: ["create a bundle in shopify", "shopify bundles setup", "shopify multipack setup", "shopify bundle inventory"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-bundles-setup.webp"
    alt: "Poster-style cover for How to Create a Bundle in Shopify Bundles"
---

You can create a bundle in Shopify for free with Shopify’s own Bundles app. This guide walks through a fixed bundle and a multipack, combining options so shoppers pick a size once, setting the price, publishing the bundle, and how its stock and orders work once it’s live.

Shopify Bundles is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/products/bundles/shopify-bundles), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** Not sure the app fits? Start with the [Shopify Bundles App Review: Fixed Bundles and Multipacks](/blog/shopify-bundles-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She wants two bundles before the holidays: the “Cozy Evening Trio”, three different candles where each comes in two scents, and a 3-pack of the same votive. She needs stock to stay right, because she can’t sell a trio when one of the candles is gone.

## Before you start

- **Create the products first.** The bundle is built from existing products, so each candle must already exist ([create a bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#create-bundle-using-shopify-bundles)).
- **Install the app.** Get [Shopify Bundles](https://apps.shopify.com/shopify-bundles) from the App Store. It’s free and available on all plans.
- **Check eligibility.** Your store must use the Online Store sales channel or be a custom storefront ([eligibility requirements](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#eligibility-requirements-for-product-bundles)).
- **Check the type.** The app makes fixed bundles and multipacks. It doesn’t support mix-and-match, so a “pick any three” box needs another route. See [Set Up a Mix and Match Bundle on Shopify](/blog/shopify-mix-and-match-bundle), and [Is Shopify Bundles Enough for Your First Bundle?](/blog/when-to-use-shopify-bundles) if you’re still deciding.
- **Know the caps.** Up to 30 components in a fixed bundle, up to 2,000 units per component, and at most 3 options and 100 variants per bundle ([considerations](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#shopify-bundles-limitations)).

## How to create a bundle in Shopify, step by step

### 1. Create a fixed bundle

These are the desktop steps from [Create a bundle using Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#create-bundle-using-shopify-bundles):

1. From your Shopify admin, go to **Apps** > **Bundles**.
2. Click **Create bundle**.
3. In the **Title** field, enter a title, such as “Cozy Evening Trio”.
4. Click **Select products**.
5. In the **Add products** dialog, select the products for the bundle, then click **Select**.
6. To include more than one of a product, change the number in its quantity field.
7. To limit the variants on offer, click a variant name to select or deselect it.
8. Click **Save and continue**.

You land on the bundle’s product details page. Add the usual [product details](https://help.shopify.com/en/manual/products/details) there, then click **Save**. The same flow works in the Shopify mobile app under **Apps** > **Bundles** > **Create bundle**.

### 2. Create a multipack

A multipack is the same product more than once ([bundle types](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#bundle-types)). Follow step 1, but select one product. Then click the **⋯** menu next to it and select **Duplicate product**. Repeat for each unit in the pack.

Each copy keeps its own variant picker, so a 3-pack shopper can choose a different variant for each unit. If you’d rather sell the quantity as a choice, the same menu has **Add quantity as an option**.

### 3. Combine matching options

If several products share an option, such as size, you can let shoppers pick it once. Select **Combine options with matching names** when creating or editing the bundle, then click **Save and continue** ([combining bundle options](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#combining-bundle-options)).

Two rules apply: the option values must match, and the combined option counts as one of the bundle’s three options. To undo it, deselect the same checkbox.

### 4. Set the bundle price

The bundle is a separate product with its own price. Shopify’s docs list three ways to [discount a bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#product-bundles-and-discounts):

- Edit the bundle price manually.
- Create a discount code for the bundle.
- Use Cart Transform for customized bundles.

If you use a product or collection discount, include the parent bundle product. Picking only the component products means the discount won’t apply. The discount is then spread across the components by weighted price before tax. Shopify’s example: a product worth 80% of the bundle price gets 80% of the discount.

One catch: when a component’s price changes, by hand or by import, the bundle price doesn’t change. You need to update it yourself. For choosing the number, see [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing).

### 5. Publish the bundle

A new bundle starts as **Draft**. On its product page, open the **Manage publishing** dialog from the channels icon to pick sales channels, then set **Status** to **Active** and click **Save** ([create a bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#create-bundle-using-shopify-bundles)). Bundles can sell on the Online Store, Shop and Shopify POS, and on headless storefronts.

### 6. Check bundle inventory

You don’t stock bundles separately. Shopify works out how many you can sell from the components ([inventory calculation](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#inventory)):

1. For each product, divide its available stock by the quantity the bundle needs.
2. Round down. The lowest result is how many bundles you can sell.

Say Maya’s votive 3-pack uses 3 votives and she has 50: 50 ÷ 3 = 16.67, so 16 packs. In the trio, if one candle has 12 left and the others have 40, she can sell 12 trios.

Two settings change the math. A product with inventory tracking off, or with **Sell when out of stock** on, is left out of the calculation. Bundles also track overall stock, not stock by location.

### 7. See how bundles show on orders

Bundles appear on orders as a nested group, showing the bundle title and price, plus each item’s title and quantity ([identifying product bundles](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations#identify)). You’ll see this group in the checkout order summary, order notifications and abandoned checkouts in your admin.

![A Shopify order summary with a bundle shown as one line and its two items nested underneath](/blog/shopify-apps/shopify-bundles-setup-1.webp)

*Image: Shopify Help Center.*

A few order details to know:

- SKUs are listed for the individual items, not a bundle SKU.
- Shipping weight comes from the items’ weights, not the bundle product.
- With split fulfillments, returns and exchanges, items show as separate line items.

In **Products**, the **Inventory** column shows “Bundle with XX variants”, and the product page has a **Bundled products** block listing what’s inside. You can also filter your product list to show or hide bundles.

### 8. Edit or fix a bundle

To change what’s inside, go to **Apps** > **Bundles**, select the bundle, edit it, and click **Save and continue** ([edit a bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#edit-bundle-using-shopify-bundles)). You can also open it from the **Bundled products** section of its product page.

If a bundle keeps flipping from **Active** to **Draft**, a linked variant or option was probably removed or renamed. Open the bundle from **Bundled products**, look for the “Option values were updated…” message, and click **Save and continue** ([troubleshooting](https://help.shopify.com/en/manual/products/bundles/shopify-bundles#troubleshooting-bundles)).

## Mistakes to avoid

- **Forgetting the status.** New bundles are **Draft** and won’t show until you set them to **Active**.
- **Leaving a stale price.** Component price changes don’t carry over to the bundle.
- **Discounting components only.** Include the parent bundle product in product or collection discounts.
- **Renaming variants casually.** Renaming or deleting a linked variant or option sends the bundle back to **Draft**.
- **Changing a component SKU.** The docs say you then have to delete and recreate the whole bundle.
- **Planning a bulk upload.** Bundles don’t support import, export or bulk editing.

Shopify also suggests a fix for missing components or stock: change a component’s quantity up by one, save, then set it back to trigger a re-sync.

More limits, plus cart and email template updates, are in [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations).

Maya set up the trio as a fixed bundle and the votives as a 3-pack, both priced below buying separately. She added a calendar note to recheck bundle prices whenever candle prices change.

For packs of one product, see [selling singles, 2-packs and 4-packs from one stock count](/blog/shopify-multipacks-share-inventory).

Selling clothing? See [bundles with sizes](/blog/shopify-bundle-size-variants). Using a warehouse? See [which SKUs ship](/blog/shopify-bundle-sku-warehouse).

## FAQ

### How do I create a multipack in Shopify Bundles?

Select one product, then use **Duplicate product** from its **⋯** menu for each extra unit.

### Why is my Shopify bundle stuck in Draft?

New bundles start as **Draft**. If it keeps reverting, a linked variant or option was removed or renamed. Re-save it in the Bundles app.

### How is bundle inventory calculated?

Divide each product’s available stock by the quantity the bundle needs and round down. The lowest number is how many bundles you can sell.

### Does the bundle price update when product prices change?

No. You have to update the bundle price manually in your Shopify admin.

**Related:** [Shopify Bundles App Review: Fixed Bundles and Multipacks](/blog/shopify-bundles-app) · [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations) · [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
