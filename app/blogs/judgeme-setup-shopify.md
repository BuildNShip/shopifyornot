---
title: "How to Add Reviews to Shopify With Judge.me"
description: "How to add reviews to Shopify with Judge.me: install the app, turn on the app embed, add the Review Widget and star ratings, and re-add widgets after a theme change."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Product Reviews", "Theme Editor", "Star Ratings"]
keywords: ["how to add reviews to shopify", "judge.me setup", "shopify product reviews app", "star rating badge"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-setup-shopify.webp"
    alt: "Poster-style cover for How to Add Reviews to Shopify With Judge.me"
---

If you’re wondering how to add reviews to Shopify, the short answer is a reviews app plus two blocks in your theme. This guide uses Judge.me’s Free plan: install the app, turn on its app embed, add the Review Widget to your product page, and add star ratings to product and collection pages. It also covers what to do when you change themes.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

**Steps checked against the Judge.me help center on December 14, 2026.** Not sure Judge.me is the right app? Read our [Judge.me review](/blog/judgeme-review-shopify) first.

## Dana’s goal

Dana runs Ridgeline Roasters, a US coffee store on an Online Store 2.0 theme. She wants a reviews section under each coffee, stars under each product title, and stars on her collection grid, so shoppers can compare roasts at a glance.

## Step 1: Install Judge.me and use the Setup guide

Go to [Judge.me’s Shopify App Store listing](https://apps.shopify.com/judgeme), click **Install** and follow the steps ([getting started](https://judge.me/help/en/articles/8389728-getting-started-with-judge-me)).

In the new app design, the **Setup guide** on the **Home** page walks you through setup and checks off each task once it’s done ([getting started, new app design](https://judge.me/help/en/articles/11632753-getting-started-with-judge-me-new-app-design-2025)). It starts with two tasks:

1. **Enable Judge.me on your store:** turn on the Judge.me app embed in your theme.
2. **Enable Reviews Widget:** add the Review Widget to your product page. This unlocks once the first task is done.

After those, it shows the rest: customizing the widget, importing reviews if you have them, adding your logo and email styling, and requesting reviews from past orders. You can dismiss the guide once the first two tasks are done.

![Judge.me Setup guide card on the app’s Home page, listing setup tasks with checkmarks and an Edit email template styling button](/blog/judgeme/judgeme-setup-shopify-1.webp)
*Image: Judge.me help center.*

If you prefer the old layout, the new-design article says you can switch back in **Settings > Advanced** by unchecking **Join Judge.me Early User Program**.

## How to add reviews to Shopify product pages

Online Store 2.0 themes add the Review Widget through the Shopify theme editor, with no code ([Adding the Review Widget on your product page](https://judge.me/help/en/articles/11424925-adding-the-review-widget-on-your-product-page)). It’s on the Free plan.

### Turn on the Judge.me app embed

The app embed loads your widget settings and styles. It doesn’t add a widget by itself, but every Judge.me widget needs it.

1. From your Shopify admin, go to **Online Store > Themes**.
2. Click **Edit theme** on the theme you want.
3. Click the **App embeds** icon, the third icon on the top left.
4. Search for “Judge.me”.
5. Turn on the **Judge.me** toggle.
6. Click **Save**.

### Add the Review Widget block

1. In the theme editor, open the template dropdown at the top and select **Products > Default product**.
2. In the sidebar, click **Add section** where you want reviews to appear.
3. Click the **Apps** tab.
4. Search for “Judge.me Review Widget” and select **Review Widget**.
5. Optional: drag the block up or down with its ⋮⋮ handle.
6. Click **Save**.

The **Write a review** button lives inside the Review Widget, so there’s no separate block for it. If you don’t see the Review Widget in the **Apps** tab at all, you’re on a Vintage theme and need Liquid code instead.

## Add the Star Rating Badge to product pages

The Star Rating Badge shows a product’s average rating, usually under the title ([Adding the Star Rating Badge on your product page](https://judge.me/help/en/articles/11508932-adding-the-star-rating-badge-on-your-product-page)). With the app embed on:

1. In the theme editor, select **Products > Default product**.
2. In the sidebar, inside **Template**, find **Product information** and click the **>** arrow to open it.
3. Find the **Title** or **Product title** block, hover under it and click **+**.
4. Open the **Apps** tab and select **Star Ratings**.
5. Optional: drag it into position.
6. Click **Save**.

By default, the badge is hidden on products with no reviews; you can [change that in the badge settings](https://judge.me/help/en/articles/8415777-star-rating-badge). Clicking the stars jumps to the reviews only if the Review Widget is installed on that page.

## Add star ratings to collection pages

How you add stars to product cards depends on your theme ([Adding the Star Rating Badge to your collection page](https://judge.me/help/en/articles/8263435-adding-the-star-rating-badge-to-your-collection-page)). All three routes are on the Free plan and need the app embed on.

| Your theme | How to add collection stars |
| --- | --- |
| Horizon themes (built on theme blocks, such as Horizon, Fabric and Dwell) | Theme editor: add the **Star Ratings** block inside the product card |
| Other themes Judge.me supports | **Install** button in the Judge.me app |
| Themes without an Install button | Liquid code in your product card file |

**On a Horizon theme:**

1. In the theme editor, select **Collections > Default collection**.
2. Click **>** next to the section that shows your products, such as **Collection**.
3. Click **Add block** at the top of the product card block, such as **Product card**.
4. Open **Apps**, search “Judge.me Star Ratings” and select **Star Ratings**.
5. Click **Save**. Repeat for other templates with product cards, like search results.

On other themes, a Star Ratings block added to a collection shows **No product found** in the editor and nothing on your store, so use the next option.

**With the Install button:** in the Judge.me app, go to **Settings > Widgets > Star Rating Badge**, and in the **Install** section click **Install** under **Add the Star Rating Badge on collection pages (optional)**. It adds the badge to all collections in your published theme. If you see **Update app permissions**, approve it, since Judge.me needs permission to edit theme files.

**With Liquid code:** the article gives a snippet to paste into your product card file, such as **snippets/card-product.liquid** in Dawn. If the file names the product something other than `product` (Dawn uses `card_product`), change both references.

To let shoppers filter or sort by rating, see [Filter and Sort Shopify Products by Star Rating](/blog/judgeme-search-filter-ratings).

## Reinstall widgets after a theme change

When you publish a new theme, your Judge.me widgets don’t move with it ([Reinstalling widgets when changing your theme](https://judge.me/help/en/articles/8200629-reinstalling-judge-me-widgets-when-changing-your-theme)). Widgets are blocks and app embeds, so each theme has its own. Settings you made in the Judge.me app stay; settings you changed on a block in the theme editor don’t. Judge.me emails your admin notification addresses if the new theme is missing the app embed or old widgets, at most once every 24 hours.

1. Turn on the Judge.me app embed in the new theme.
2. Optional: open your old theme in the editor and note each Judge.me app embed that’s on and each block with the green Judge.me logo, on **Home page** and **Products > Default product**.
3. Add each widget to the new theme. If you’re not sure what you had, Judge.me suggests the Star Rating Badge and the Review Widget.

This check skips widgets added with Liquid code and doesn’t work on **Canvas** themes.

## Mistakes to avoid

These come from the troubleshooting notes in the articles above.

- **Two sets of stars.** Many themes have their own black star rating. Judge.me settings don’t affect it, and with Judge.me’s badge on too you’ll see duplicates. Remove the theme’s **Product rating** block on product pages, or turn off **Show product rating** in the collection’s product card.
- **Duplicate Review Widgets.** Two Review Widget blocks show the widget twice. Delete one in the **Default product** template.
- **“Not added” errors from the Install button.** Messages like *“review_widget” not added* mean the automatic install failed. Add the block manually in the theme editor.
- **Panicking about sample reviews.** Before you have reviews, the editor shows 4 sample reviews from “John Smith”. They don’t appear on your live store.
- **Widget hidden on products with no reviews.** If **Review collection** has the **Write a review** button set to **No one**, the widget hides on products without reviews. Choose **Everyone (no restrictions)** to show it.

If widgets still don’t show, see [Judge.me reviews not showing](/blog/judgeme-widget-not-showing).

## What’s next

Next, collect reviews: our [review request email guide](/blog/judgeme-review-request-emails) covers timing and past orders, and [the widgets guide](/blog/judgeme-review-widgets) covers carousels and more. For common questions, see [adding an FAQ to Shopify product pages](/blog/add-faq-to-shopify-product-page).

Dana added the Review Widget and stars to her default product template, used the **Install** button for collection stars on her non-Horizon theme, and removed her theme’s own star block to stop the duplicates.

Before you pick an app, our [Shopify product reviews guide](/blog/shopify-product-reviews-guide) covers what a full reviews setup needs and the rules on honest reviews.

## FAQ

### Is the Judge.me Review Widget free?

Yes. The Review Widget and Star Rating Badge are both on the Free plan.

### Why doesn’t the Review Widget show in my theme editor’s Apps tab?

You’re likely on a Vintage theme. Those don’t take app blocks, so Judge.me widgets are added with Liquid code.

### Do I need the Judge.me app embed?

Yes. It doesn’t show anything by itself, but every Judge.me widget needs it turned on to work.

### Will my reviews disappear if I change themes?

No. Your reviews and app settings stay, but the widgets don’t move. Turn on the app embed and add the blocks again in the new theme.

### Why do I see two sets of stars?

Usually your theme’s own rating stars are showing next to Judge.me’s, or the Star Ratings block was added twice. Remove the extra one in the theme editor.

**Related:** [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me Reviews Not Showing? Fixes for Shopify Stores](/blog/judgeme-widget-not-showing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
