---
title: "Judge.me Reviews Not Showing? Fixes for Shopify Stores"
description: "Judge.me reviews not showing on your Shopify store? Check the app embed, theme changes, settings, page builders and Liquid code with this symptom-to-fix guide."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Troubleshooting", "Product Reviews", "Shopify Themes"]
keywords: ["judge.me reviews not showing", "judge.me star rating not showing", "judge.me widget not working", "reinstall judge.me widgets"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-widget-not-showing.webp"
    alt: "Poster-style cover for Judge.me Reviews Not Showing? Fixes for Shopify Stores"
---

When Judge.me reviews are not showing on a Shopify store, it’s rarely the reviews themselves. Usually the theme is missing a setting or a block, or a Judge.me setting is hiding the widget on purpose. This guide works through the causes Judge.me’s help center documents, from the app embed to page builders and Liquid code.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She switched to a new Shopify theme on a Monday morning. By lunch, the stars under her bag photos and the reviews below each product had vanished. Her reviews were still in the Judge.me dashboard. They just weren’t on the store.

## Judge.me reviews not showing: symptom to fix

| Symptom | Likely cause | Fix |
|---|---|---|
| No Judge.me widgets anywhere | App embed off | Turn on the **Judge.me** app embed |
| Widgets vanished after a theme change | Blocks don’t move between themes | Re-add the app embed and blocks |
| Stars missing only on unreviewed products | Default display setting | Choose **Always show the widget** |
| Review Widget missing on unreviewed products | **Write a review** set to **No one** | Pick **Everyone (no restrictions)** |
| Collection block says **No product found** | Theme isn’t a Horizon theme | Use the **Install** button or Liquid code |
| Two sets of stars or two Review Widgets | Duplicate block, or theme stars | Delete the duplicate, or turn off **Show product rating** |
| Only 1 review shows | `?judgeme_review_uuid=` in the URL | Remove it from the URL |
| Next page of reviews returns a 404 | JavaScript clash with the theme | Add Judge.me’s snippet to **theme.liquid** |
| Clicking stars doesn’t jump to reviews | No Review Widget on the page | Add the Review Widget |
| A new review isn’t on the product | Review is Pending or Hidden | Publish it, or check auto-publish criteria |
| Can’t add widgets at all | Theme has the **Canvas** badge | Use a theme you edit in the Shopify theme editor |

The sections below explain each fix, with the help article for it.

## 1. Check the Judge.me app embed

Judge.me says the app embed loads your widget settings and styles. It doesn’t add a widget itself, but every widget needs it ([source](https://judge.me/help/en/articles/8200629-reinstalling-judge-me-widgets-when-changing-your-theme)).

1. In Shopify, go to **Online Store > Themes** and click **Edit theme**.
2. Click the **App embeds** icon (the third icon) on the top left.
3. Search for “Judge.me” and turn on the **Judge.me** toggle.
4. Click **Save**.

If Judge.me’s **Widgets** page says “App embeds missing from live theme” but you’ve already turned it on, the docs say you can ignore or close the message ([source](https://judge.me/help/en/articles/11424925-adding-the-review-widget-on-your-product-page)).

## 2. Reinstall Judge.me widgets after a theme change

Judge.me widgets live in each theme as blocks and app embeds, so a new theme starts without them ([source](https://judge.me/help/en/articles/8200629-reinstalling-judge-me-widgets-when-changing-your-theme)). Your Judge.me app settings stay. Settings you changed on a block in the theme editor don’t carry over. When you publish a new theme with missing widgets, Judge.me emails your admin notification address, at most once every 24 hours.

To reinstall Judge.me widgets:

1. Turn on the app embed in the new theme, as above.
2. Optional: open your old theme in the editor. Note each Judge.me app embed that’s on, then check the **Home page** and **Products > Default product** templates for blocks with the green Judge.me logo.
3. Add the same blocks to the new theme. If you’re not sure what you had, the docs suggest starting with the **Star Rating Badge** and the **Review Widget**.

This check doesn’t find widgets added with Liquid code, such as on Vintage themes. For the first-time setup steps, see our [Judge.me setup guide](/blog/judgeme-setup-shopify).

## 3. Check the settings that hide widgets

Two defaults hide widgets on purpose:

- **Star Rating Badge.** In **Settings > Widgets > Star Rating Badge**, the **Display properties** default is **Hide the widget if the product has no reviews**. Choose **Always show the widget** to show it on every product ([source](https://judge.me/help/en/articles/8415777-star-rating-badge)).
- **Review Widget.** If your **Review collection** setting for the **Write a review** button is **No one**, the button is hidden everywhere. The Review Widget is then hidden on products with no reviews ([source](https://judge.me/help/en/articles/11424925-adding-the-review-widget-on-your-product-page)).

Also check the review itself. Pending reviews don’t show until you publish them or they auto-publish after 14 days. Hidden reviews don’t count toward stars or totals. With **Manually moderate all incoming reviews** on, every new review starts as Hidden ([source](https://judge.me/help/en/articles/8368681-publishing-and-hiding-reviews)).

## 4. Fix Judge.me star ratings not showing on collection pages

On a Horizon theme, such as Horizon, Fabric or Dwell, you add the **Star Ratings** block to the product card in the theme editor ([source](https://judge.me/help/en/articles/8263435-adding-the-star-rating-badge-to-your-collection-page)). Other themes’ product cards don’t take blocks, so the block shows **No product found** and nothing appears on the store.

On those themes:

1. Go to **Settings > Widgets > Star Rating Badge** in Judge.me.
2. In the **Install** section, click **Install** under **Add the Star Rating Badge on collection pages (optional)**.
3. If you see **Update app permissions**, click it and approve. If installation fails, click **Install** again.

If you don’t see the **Install** button, your theme isn’t supported for it, and the article points you to Liquid code instead.

Seeing black stars with a count in brackets? Those are your theme’s own ratings, not Judge.me’s. Turn off **Show product rating** in the collection’s **Product grid** settings.

## 5. Fix duplicates, single reviews and broken pagination

The Review Widget and Star Rating Badge articles cover these ([Review Widget](https://judge.me/help/en/articles/11424925-adding-the-review-widget-on-your-product-page), [Star Rating Badge](https://judge.me/help/en/articles/11508932-adding-the-star-rating-badge-on-your-product-page)):

- **Two widgets or two sets of stars.** Open **Products > Default product** in the theme editor and delete the extra block with the **Trash can** icon.
- **Only one review.** Links from the Reviews dashboard add `?judgeme_review_uuid=` to highlight one review. Remove it to see them all.
- **Pagination 404.** Add the JavaScript snippet from the Review Widget article above `</body>` in **theme.liquid**.
- **“review_widget” not added** or **“preview_badge” not added** errors. Judge.me couldn’t add the block automatically, so add it by hand in the theme editor.

## 6. Themes and builders where blocks don’t work

- **Canvas themes.** Shopify’s Canvas editor doesn’t support app blocks or app embeds yet, so you can’t add Judge.me widgets to a theme edited there. Use a theme you edit in the Shopify theme editor ([source](https://judge.me/help/en/articles/17771520-judge-me-reviews-and-the-shopify-canvas-editor)).
- **Vintage themes.** These use Liquid code. Cards Carousel, Testimonials Carousel, Videos Carousel, Review Snippets and Reviews Grid can’t be installed on them ([source](https://judge.me/help/en/articles/8205142-adding-judge-me-widgets-in-vintage-themes)).
- **Page builders.** The help center has guides for PageFly, GemPages, Shogun, EComposer, Zipify and others. Each builder supports its own set of widgets. [PageFly](https://judge.me/help/en/articles/8210086-adding-judge-me-widgets-to-pages-built-with-pagefly) lists the Star Rating Badge, Review Widget and Reviews Carousel. [Shogun](https://judge.me/help/en/articles/8210389-adding-judge-me-widgets-to-pages-built-with-shogun) needs your public Judge.me API token. Several articles note that the builder’s team maintains the integration, so ask them first.
- **Pages hosted off Shopify.** If your store is on Shopify but some pages live elsewhere, use platform-independent widgets. They’re marked **Available on the Awesome plan** and turned on in **Settings > Advanced** ([source](https://judge.me/help/en/articles/8394958-platform-independent-widgets)).

For builder-by-builder setup, including mobile app builders, see [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders).

## 7. Liquid code and metafields

For advanced users, Judge.me publishes Liquid snippets for seven widgets, including the Review Widget and Star Rating Badge ([source](https://judge.me/help/en/articles/12058208-liquid-code-for-judge-me-widgets)). To show just a rating or count, the metafields `product.metafields.reviews.rating.value` and `product.metafields.reviews.rating_count` return raw numbers ([source](https://judge.me/help/en/articles/8394936-displaying-product-ratings-and-review-counts-with-judge-me-metafields)).

Using Translate & Adapt? If Judge.me metafields like `judgeme.badge` and `judgeme.widget` get translated, widgets can stop updating on translated pages. Remove those translations ([source](https://judge.me/help/en/articles/11427161-excluding-judge-me-metafields-in-shopify-translate-adapt)).

## Tips from the docs

- **Speed scores.** Judge.me’s speed article says scripts load asynchronously and ratings come from Shopify metafields ([source](https://judge.me/help/en/articles/8415544-understanding-judge-me-loading-speed-and-performance)). If PageSpeed drops, check for a second review app still installed, and look at the trend over several runs.
- **Layout shift.** For CLS from the Star Rating Badge, the docs suggest `.jdgm-preview-badge { min-height: 24px; }` in your theme CSS.
- **Fewer new reviews.** If widgets show but new reviews slow down, compare requests sent with reviews received first. Then check recent changes to email content, timing, sender or the review form ([source](https://judge.me/help/en/articles/11823525-troubleshooting-why-review-conversion-might-be-dropping)). Our [review request email guide](/blog/judgeme-review-request-emails) covers those settings.

## How Dana fixed it

Dana turned on the Judge.me app embed in her new theme, which brought back nothing visible on its own. She then added the **Review Widget** and **Star Rating** blocks to the default product template. Her new theme wasn’t a Horizon theme, so she used the **Install** button for collection stars. Her best-sellers showed stars again, while two new single-origin coffees with no reviews stayed blank, which is the default setting.

## FAQ

### Why are Judge.me reviews not showing after I changed my theme?

Widgets are added per theme, so a new theme starts without them. Turn on the app embed and add the blocks again.

### Why is the Judge.me star rating not showing on some products?

By default, the Star Rating Badge hides on products with no reviews. Change **Display properties** to **Always show the widget**.

### Do I need the app embed if I added blocks?

Yes. Judge.me says every widget needs the app embed to work.

### Can I use Judge.me widgets with a page builder?

Yes, for supported builders such as PageFly, GemPages and Shogun, but each supports a different set of widgets.

### Why does a new review not appear on my product page?

It may be Pending or Hidden. Check its status in the Reviews dashboard and your auto-publish criteria.

**Related:** [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
