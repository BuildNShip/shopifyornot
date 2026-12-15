---
title: "Customize the Judge.me Review Widget: Layout and Placement"
description: "A guide to Judge.me review widget customization: colors, header, sorting, themes, CSS, theme editor options, a product-page tab and a product on your home page."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Widget", "Product Reviews", "Shopify Themes", "Tutorial"]
keywords: ["judge.me review widget customization", "customize judge.me reviews widget", "judge.me widget in product tab", "judge.me widget on home page"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-review-widget-customize.webp"
    alt: "Poster-style cover for Customize the Judge.me Review Widget: Layout and Placement"
---

The Review Widget is the block most shoppers see on your product pages, so it’s worth making it look like your store. Judge.me review widget customization covers colors, the header, sorting, the review layout and custom CSS, and you can also move the widget into a product-page tab or onto your home page. This guide walks through each setting in the new version, notes which ones need the Awesome plan, and flags what works differently in the legacy version.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

If you haven’t installed the widget yet, start with [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her Review Widget still uses Judge.me’s default blue, which clashes with her brown and cream theme. She wants photo reviews first, a cleaner header, the reviews tucked into the “Details” tab her theme already has, and her best-selling espresso blend’s reviews on the home page.

## Which version you have

The [new-version customization article](https://judge.me/help/en/articles/12460582-customizing-the-review-widget-new-version) says stores that installed Judge.me on or after December 9, 2025 likely have the new Review Widget already. Earlier installs can switch from the in-app banner:

1. Screenshot your current settings and copy any custom CSS.
2. Go to **Settings > Widgets > Review Widget**.
3. Click **Upgrade now**, then **Upgrade widget**.

Widgets stay visible while products update; the article says it usually takes about 15 minutes for 500 products. Your old configuration is kept for 14 days, so you can revert. Two catches: old custom CSS doesn’t carry over, and the new version isn’t available if your product pages are built with a third-party page builder (see [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders)).

![Judge.me Review Widget settings with Widget header, Reviews section, Color and styling, Text and Advanced panels beside a live preview set to Sample data](/blog/judgeme/judgeme-review-widget-customize-1.webp)

*Image: Judge.me help center.*

The settings screen shows a live preview. You can switch between **Sample data**, **Real data** and **No reviews**, and between desktop and mobile.

## Judge.me review widget customization, setting by setting

Everything below lives in **Settings > Widgets > Review Widget**. Click **Save** after each change.

### Colors, corners and text (mostly Free)

1. Open **Color and styling** and set **Star and bar chart color**, **Button color**, **Button text color**, **Text color** and **Lighter text color** (Free). The lighter color covers dates, the review count in the filter, the “Helpful?” label and share icons.
2. Pick a **Corner styling** of **Square**, **Soft**, **Rounded** or **Extra round** (Awesome).
3. Open **Text** to change **Review word (singular)**, **Review word (plural)** and **No reviews text** (Free).
4. Check **Show widget title** and edit the **Widget title** field (Free).

Dana set her stars and button to her brand brown on Free and left corners alone.

### The widget header

Under **Widget header**:

- **Theme**: **Standard**, **Minimal** or **Sidebar** (Awesome). Sidebar only works with the Standard review section theme.
- **Header text size** and **Header text weight** (Awesome).
- **Average rating style**: **Minimal**, **Compact**, **Bold**, **Extra bold** or **Stars only** (Awesome).
- **Show bar chart**, with **Bar chart type** (**Numbers** or **Stars**) and **Bar chart style** (**Standard** or **Bold**) (Awesome). The bar chart doubles as a rating filter.
- **Show media gallery** (Free) and **Show expanded media gallery**, which shows larger thumbnails once a product has at least 3 photos or videos. You can’t choose which images appear.
- **Show search bar** (Awesome). It searches only the current product’s reviews, not grouped ones.

![Expanded media gallery in the Judge.me Review Widget, with large photo and video thumbnails below the rating bars and Write a review button](/blog/judgeme/judgeme-review-widget-customize-2.webp)

*Image: Judge.me help center.*

### Sorting

The widget shows newest reviews first. On Awesome, **Default sorting method** offers **Most relevant**, **Most recent**, **Highest rating**, **Lowest rating**, **Only pictures**, **Pictures first**, **Videos first** and **Most helpful**. Dana chose **Pictures first**, since photos of latte art sell her beans better than text.

### The review list

Open **Review section** (all Awesome):

| Setting | Options | Applies to |
| --- | --- | --- |
| **Theme** | **Standard**, **Cards**, **Align**, **Carousel** | All |
| **Reviews per page** | 1–30 (1–4 for Carousel) | Standard, Align, Carousel |
| **Pagination type** | **Load more button** or **Page number** | Standard, Align |
| **Number of columns (desktop)** | 1–4 | Cards |
| **Review section size** | **Small**, **Medium**, **Tall** | Cards |
| **Transition speed** | 0–60 seconds | Carousel |

Cards loads 15 reviews at a time with a **Show more** button and always shows one column on mobile.

Under **Styling** you can set **Image style** (**Thumbnails** or **Highlight**, with a **Review image ratio** for Highlight), **Stars size**, the **Verified badge** style, and **Review title text size**, **Review text size** and **Review text length**. Under **Content display**, check **Show reviewer avatar**, **Show reviewer location**, **Show reviewer country flag** or **Show social share buttons** (Facebook, X, Pinterest, LinkedIn). Location isn’t available for AliExpress imports.

## Options in the Shopify theme editor (Free)

Some settings sit on the block itself. Go to **Online Store > Themes > Edit theme**, choose **Products > Default product**, and click the Review Widget block:

- **(Preview only)**: **Sample data**, **Real data** or **No reviews**, for the editor only.
- **Maximum width**: 200–1200 px.
- **Show store reviews**: adds a **Store reviews** tab next to **Product reviews**.
- **If no reviews show**: **Show empty widget**, **Reviews for other products** or **Hide widget**. Hiding also hides published questions, since the Questions tab lives in the same widget.

**Show store reviews** and **If no reviews show** only work in the new version.

## Custom CSS

You can add CSS in **Advanced > Custom CSS** (Awesome, 1,000 characters) or in Shopify’s **Theme settings > Custom CSS** (Free). The article says to start selectors with `.jm-review-widget` and add `!important`. It lists class names for each part, such as `.jm-review-item` for one review (`.jdgm-review-card` in Cards). Change colors and corners in the app first, since those are CSS variables.

## Add the Judge.me widget in a product tab

The [tab article](https://judge.me/help/en/articles/11570967-adding-the-review-widget-in-a-tab-on-the-product-page) says there’s no built-in tab feature, but you can place the widget inside a tab or collapsible section your theme or another app already has:

1. In **Online Store > Themes > Edit theme**, open **App embeds** and turn on **Judge.me**. Click **Save**.
2. Select **Products > Default product**.
3. Under **Template**, open the tab section you want.
4. Paste the Review Widget code from the article into its **Custom liquid** field.
5. Click **Save**.

Copy the code from the help article itself, as it handles both widget versions.

## Show a Judge.me widget on the home page

The [home page article](https://judge.me/help/en/articles/8545178-adding-the-review-widget-for-a-specific-product-on-your-home-page) shows a featured product’s reviews anywhere:

1. Turn on the **Judge.me** app embed, which every Judge.me widget needs.
2. In the theme editor, pick the template, for example your home page.
3. Click **Add section**, open **Apps** and select **Review Widget**.
4. Click **Select product** and choose the product.
5. Drag the block into place and click **Save**.

Dana did this for her espresso blend. The [Review Widget overview](https://judge.me/help/en/articles/11821934-review-widget) adds that on the cart page, the widget shows reviews for the products in the cart.

## Legacy version differences

The [legacy article](https://judge.me/help/en/articles/8420649-customizing-the-review-widget-legacy-version) organizes things differently:

- One **Widget theme** (**Default**, **Cards**, **Align**, **Slider**) applies to the legacy Review Widget, the legacy Happy Customers Widget and the Floating Reviews Tab together.
- It has **Enable keyword search** (Awesome): up to 10 clickable keywords, generated for products with more than 10 verified reviews, English only, and not for products in a product group.
- If the theme editor layout looks wrong, switch **(Preview only)** to **Real data**; **Sample data** loads a simplified demo.

For AI-generated summaries and topics inside the widget, see [Judge.me AI Review Insights and Summaries in Widgets](/blog/judgeme-ai-review-insights).

## Mistakes to avoid

- **Upgrading without saving your CSS.** Custom CSS doesn’t carry over to the new version.
- **Choosing Sidebar with Cards.** The Sidebar header only works with the Standard review section.
- **Hiding the widget on products with no reviews** if you rely on questions there; they disappear too.
- **Expecting store reviews in the legacy widget.** **Show store reviews** is new-version only.
- **A missing Write a review button.** The article says to check your review collection setting; if it’s **No one**, the button is hidden everywhere.

## FAQ

### Is Judge.me review widget customization free?

Colors, widget text, the title, the media gallery and the theme editor options are Free. Header themes, sorting, review section layouts, styling and in-app custom CSS need Awesome.

### Can I choose which photos appear in the media gallery?

No. The article says it shows all images and videos from published reviews.

### Can I put the reviews in a product tab?

Yes, by pasting the widget code into a tab section’s **Custom liquid** field. There’s no built-in tab option.

### Can I go back to the legacy widget?

Yes. The old configuration is kept for 14 days after upgrading, and reverting takes a few minutes.

**Related:** [Customize Judge.me Carousels and the Happy Customers Page](/blog/judgeme-carousel-happy-customers) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me Reviews Not Showing? Fixes for Shopify Stores](/blog/judgeme-widget-not-showing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
