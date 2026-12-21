---
title: "Build a Shopify Bundle Builder Page"
description: "Make a Shopify bundle builder page with Hype Bundles: set up categories and pick limits, price the box, create the page, add it to your menu and avoid common gaps."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Bundles", "Bundle Builder", "Tutorial"]
keywords: ["shopify bundle builder", "shopify build a box", "build your own box shopify", "Hype Bundles bundle builder"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bundle-builder-page.webp"
    alt: "Poster-style cover: “Build your own box” beside a build your coffee box page with three steps and three coffee bags"
---

A Shopify bundle builder lets shoppers put together their own box, one step at a time, on a page of its own. In Hype Bundles, a bundle builder is an offer type with categories as steps, and it gets its own Shopify page that you can link from your menu.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 10, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Every December, Dana Whitfield gets the same question at the Ridgeline Roasters tasting counter: “Can I pick two coffees and a mug for my brother?” Her ready-made gift sets don’t cover every combination.

She decided to build a “Build your coffee box” page: shoppers pick two coffees, then a mug if they want one, and the box gets 10% off. She wanted it in her main menu so holiday shoppers could find it.

## When to use it

- **Shoppers want to assemble a box in steps,** like a gift box or a sampler.
- **Your choices come from collections** that change over time.
- **You’d rather keep the choice on the product page:** see [mix and match bundles](/blog/shopify-mix-and-match-bundle).
- **Not sure a bundle is right yet?** Read [when to use Shopify bundles](/blog/when-to-use-shopify-bundles).

## Step 1: Create the bundle builder offer

1. On **Create an offer**, click **Choose** on **Bundle builder**.
2. Under **Bundle categories**, enter a **Category name**, **Min picks** (0 = optional) and **Max picks**.
3. Click **Add products / collections…**, then **Products** or **Collections**. Repeat to include both.
4. Click **Add category** for another step.
5. Set the **Bundle name** and **Bundle pricing**.
6. Click **Save**, then set up the builder page.

The docs’ example is two coffees and one mug: a Coffee category with both pick limits set to 2, then a Mugs category with both set to 1, with a 10% percentage discount on the bundle.

## How to price a build-your-own box

Pricing lives in **Bundle pricing**. The saving applies to the whole bundle line in the cart, not to each product.

| Discount type | Value field | What the shopper pays |
| --- | --- | --- |
| **Percentage discount** | Percentage off | The products’ total, less that percentage |
| **Fixed discount** | Amount off | The products’ total, less that amount |
| **Set price** | Bundle price | That price |
| **No discount** | None, and no Discount name | The products’ total, as one bundle line |

Shoppers see two names. The **Bundle name** labels the bundle line in the cart and at checkout. The **Discount name** labels the crossed-out price at checkout.

A Set price at or above the products’ total gives no saving, and a Fixed discount can’t take a bundle below zero. Fixed discount and Set price amounts can differ by market.

## Step 2: Set up the bundle builder page

A bundle builder doesn’t use **Show on** or product-page **Placement**. It uses its own Shopify page instead.

1. Open the bundle’s **Blocks** step and find **Builder page**.
2. Click **Allow page access** if shown, and approve the permission in Shopify.
3. Enter **Page title** and **URL handle**, then click **Create page** if the page doesn’t exist yet.
4. Click **Enable Hype embed** if shown, then **Save** in Shopify’s theme editor.
5. Return to Hype. Setup checks automatically when you return.
6. Click **Add builder block** if shown to add **Hype: Bundle builder** in the theme editor.
7. Click **Save** in Shopify, then return to Hype.
8. Click **View page** when available to check the builder.

![Hype Bundles builder page settings with Page title, URL handle, Redirect the previous URL and a desktop preview of the builder](/blog/hype-bundles/builder-page-settings.webp)

*Screenshot: [Hype Bundles docs](https://bundle-docs.usehype.com/docs/set-up-a-bundle-builder-page-97d965a2-41e1-4d0a-8208-9c0b94de39c0).*

If setup can’t be checked, click **Retry**.

## Changing the page title or URL

Edit **Page title** or **URL handle** under **Builder page**, then click **Save** in the bar at the top. If a URL is taken, Hype shows the error beneath the field, and you choose another handle.

When you change the URL, leave **Redirect the previous URL** selected to keep existing links working.

## Step 3: Add the builder to your main menu

The page is published when it’s created, but it isn’t added to any menu automatically.

1. Click **Copy link** under **Builder page**.
2. In Shopify, open **Content > Menus > Main menu**.
3. Click **Add menu item**.
4. Enter a **Label**, such as Build your coffee box.
5. Paste the copied URL into **Link**, then select that URL from the dropdown.
6. Confirm the item with the checkmark or **Add**.
7. Click **Save**, then test the menu link on your store.

![Shopify main menu with a Build your coffee box item linking to /pages/coffee](/blog/hype-bundles/builder-page-menu.webp)

*Screenshot: [Hype Bundles docs](https://bundle-docs.usehype.com/docs/set-up-a-bundle-builder-page-97d965a2-41e1-4d0a-8208-9c0b94de39c0).*

You can copy a draft bundle’s link once its page exists, but shoppers need an **Active** bundle.

## Collections in a builder: what to expect

- **Each category supports up to 20 collections.** New collection products are included automatically without saving the builder again. Refresh an open builder page after changing collection contents.
- **Collections include all variants** unless you select that product individually in the same category; your individual variant selection takes priority. Overlapping products appear once per category.
- **The admin preview shows a sample** of collection products and can include active products not yet published. Shoppers can use **Load more products** on the builder page.
- **Collection products must be active and published to Online Store** to appear for shoppers. Sold-out variants can’t be selected.

## Good to know

- **Hype Bundles is its own app,** separate from Hype Discounts, with its own setup and permissions.
- **A minimum of 0 makes a category optional.**
- **Only an Active builder is available to shoppers.**
- **Wording and look:** use **Design** and **Text & translations**. Our [design guide](/blog/shopify-bundle-design-ab-test) covers both.
- **Test it before launch** with our [bundle testing checklist](/blog/test-shopify-bundle-before-launch).

## How Dana uses it now

Dana’s builder has a Coffee step with **Min picks** and **Max picks** of 2, pulling from her whole-bean collection, and an optional Mugs step with a minimum of 0 and a maximum of 1. It uses a 10% **Percentage discount**, lives at /pages/coffee, and sits in her main menu as “Build your coffee box.”

## FAQ

### How do I make a build-your-own-box page on Shopify?

With Hype Bundles, create a **Bundle builder** offer, then use **Builder page** on its **Blocks** step to create the page and add the **Hype: Bundle builder** block.

### Is the bundle builder page added to my menu automatically?

No. The page is published when created, but you add it to a menu yourself in **Content > Menus**.

### Can a bundle builder category be optional?

Yes. Set **Min picks** to 0.

### Do new products in a collection show up in the builder?

Yes. New collection products are included automatically, as long as they’re active and published to Online Store.

### What happens to old links if I change the builder’s URL?

Leave **Redirect the previous URL** selected and existing links keep working.

**Next:** [Style and A/B Test Shopify Bundle Blocks](/blog/shopify-bundle-design-ab-test).
