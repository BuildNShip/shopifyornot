---
title: "Customize Judge.me Carousels and the Happy Customers Page"
description: "Judge.me carousel customization explained: Reviews Carousel themes, curation and CSS, Cards Carousel options, and every setting for the Happy Customers page."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Reviews Carousel", "Happy Customers", "Product Reviews", "Shopify Themes"]
keywords: ["judge.me carousel customization", "judge.me happy customers page", "customize reviews carousel shopify", "judge.me testimonials page"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-carousel-happy-customers.webp"
    alt: "Poster-style cover for Customize Judge.me Carousels and the Happy Customers Page"
---

A carousel on the home page and a full reviews page are the two places where Judge.me shows your store’s reputation rather than one product’s. Judge.me carousel customization is mostly free, while the Happy Customers page needs the Awesome plan and has its own long list of settings. This guide covers how to style and curate the Reviews Carousel, what you can change in the newer Cards Carousel, and how to set up and customize the Happy Customers Widget in its new version, with a short note on the legacy one.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

For a tour of every Judge.me widget and where each fits, see [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She wants a carousel of photo reviews on her home page that matches her brown and cream theme, and a “Happy Customers” page linked from her footer that works as a testimonials page for both coffee and store reviews.

## Judge.me carousel customization: the Reviews Carousel

The [Reviews Carousel](https://judge.me/help/en/articles/11553616-reviews-carousel) is Free and works in both 2.0 and Vintage themes. It shows up to 15 reviews, the same ones on every page. Its header count and average rating include all published product and store reviews, whichever reviews you feature.

![Judge.me Reviews Carousel settings with Review curation, Theme, AI review summary, Color, Design, Header and Advanced panels beside a sample preview](/blog/judgeme/judgeme-carousel-happy-customers-1.webp)

*Image: Judge.me help center.*

### Choose which reviews appear

1. Go to **Settings > Widgets > Reviews Carousel (Classic)**.
2. Open **Review curation**.
3. Under **Set how reviews show in the Carousel**, choose **Recent 5-star reviews**, **Recent reviews with pictures** or **Choose reviews manually**.
4. Click **Save**.

“Recent reviews with pictures” fills any gap with recent 5-star reviews if you have fewer than 15 with photos. Manual mode shows reviews you’ve featured; how to feature one is in [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews). The carousel stays hidden if nothing matches, for example manual mode with no featured reviews.

### Style it

All of these are in the same settings page ([customizing article](https://judge.me/help/en/articles/8415813-customizing-the-reviews-carousel)):

1. **Theme**: **Compact without pictures** (default), **Cards**, **Centered**, **Compact with pictures**, **Focused view** and **Vertical sliding** are Free. **Gallery** needs Awesome, and it’s the only theme that shows the verified badge.
2. Slider arrows: **Show arrows on the sides of the carousel** or **Show arrows below the carousel**, and a **Slider navigation arrows** color under **Color**.
3. Under **Design**, pick **Review details** (rating, title, body, date) and **Reviewer information** (name, product name and URL).
4. Set **Pictures** to **Disabled**, **Show product pictures** or **Show review pictures if available**. This option doesn’t appear on the Compact without pictures and Cards themes.
5. Set **Number of reviews on desktop** (1–5, default 3), **Autoslide interval** (0–20 seconds), **Block height** (default 250px) and **Page width** (default 80%).
6. Under **Header**, uncheck **Show the header**, or edit **Header title** (“Let customers speak for us”) and **Text** (“from {{ n }} reviews”). You can also check **Link text to All Reviews Page if available** and paste your reviews page link.
7. Click **Save**.

Some settings are theme-specific. Gallery has square or round corners, a **Review length** in lines and a **Read more reviews** button. Cards has **Full star color** and **Empty star color**; other themes take star color from **Primary color** in **Settings > Branding**. Vertical sliding has its own header and block colors.

Dana chose **Compact with pictures**, **Recent reviews with pictures** and her brand brown for the arrows, all on Free.

### Custom CSS

In-app **Custom CSS** is Awesome and capped at 500 characters. Judge.me adds `.jdgm-carousel-wrapper` in front of each selector, so leave it out there. Shopify’s **Theme settings > Custom CSS** is Free; there, start selectors with `.jdgm-carousel-wrapper`. Vertical sliding ignores the in-app editor, so use the theme editor for that theme.

## The Cards Carousel

The [Cards Carousel](https://judge.me/help/en/articles/12930379-cards-carousel) is Free but works only in 2.0 themes, and it has no **Customize** button in Judge.me. Click its block in the Shopify theme editor instead:

- **REVIEWS SELECTION**: **All**, **Product reviews**, **Store reviews**, **Current product**, **Current collection**, **Featured**, **Custom products** (up to 10) or **Cart**, plus **Only pinned reviews**, **Only featured reviews**, **Filter by tags**, star rating and a **Maximum review number** of 1–30.
- **LAYOUT**: review length, text size, image ratio, **Reviews shown on desktop** (3–5), arrows and a maximum width of 600–1600px.
- **STYLING**: corner styling and colors.
- **HEADER**: edit “Customers are saying”.

Star-only reviews are left out, and the article lists the AI Review Summary as unsupported here.

## The Judge.me Happy Customers page

The [Happy Customers Widget](https://judge.me/help/en/articles/8201189-happy-customers-widget), formerly the All Reviews Widget, is on the Awesome plan. It shows product and store reviews in two tabs. Reviews written through it count as store reviews and can’t be reassigned to products.

To build the page:

1. Turn on the **Judge.me** app embed in **Online Store > Themes > Edit theme > App embeds**.
2. In **Online Store > Pages**, click **Add page**, name it (for example, Happy Customers) and save.
3. In the theme editor, under **Pages**, click **Create template**, name it `judgeme_reviews`, base it on **Default page**, add a section and select **Happy Customers (paid)** from **Apps**.
4. Assign the **judgeme_reviews** template to your page.
5. Add the page to a menu under **Content > Menus**.

## Customize the Happy Customers Widget (new version)

The [new-version article](https://judge.me/help/en/articles/13653546-customizing-the-happy-customers-widget-new-version) says the upgrade from **Settings > Widgets > Happy Customers Widget** (**Upgrade now**, then **Upgrade Widget**) takes about 5 minutes with no downtime. It isn’t available on page-builder pages, and pinning isn’t supported yet.

Its in-app settings mirror the Review Widget’s:

| Section | What you can change |
| --- | --- |
| **Color and styling** | Star, button, text and lighter text colors; **Corner styling** |
| **Text** | **No reviews text**, **Show widget title**, **Widget title** |
| **Widget header** | **Theme** (**Default**, **Minimal**, **Sidebar**), title size and weight, **Average rating style**, bar chart, media gallery, search bar, **Default sorting method** |
| **Review section** | **Theme** (**Default**, **Cards**, **Align**, **Carousel**), reviews per page (1–15), pagination, columns, size, transition speed, image style, stars, verified badge, text size and length, content display, **Show review date** |
| **Advanced** | **Custom CSS** (1,000 characters) |

The media gallery starts with 10 images, or 13 larger ones with **Show expanded media gallery**, and loads more as shoppers scroll.

![Happy Customers Widget header with a rating breakdown, a row of review photos and a Write a review button](/blog/judgeme/judgeme-carousel-happy-customers-2.webp)

*Image: Judge.me help center.*

In the Shopify theme editor, the block adds **Maximum width**, **Show and filter reviews by** (**All reviews**, **Product reviews**, **Store reviews** or **Current collection**), **Show all reviews on the same tab**, **Show first** and **If no reviews show**. Dana kept two tabs and set **Show first** to **Store reviews**.

For CSS in the in-app editor, the article says to write one selector per rule, skip `@media`, add `!important`, and use the theme editor for pop-ups, which sit outside the widget.

## The legacy Happy Customers Widget, briefly

The [legacy article](https://judge.me/help/en/articles/8420830-customizing-the-happy-customers-widget-legacy-version) shares one **Widget theme** with the legacy Review Widget and Floating Reviews Tab. It loads a fixed 25 reviews at a time, by scrolling or a **Load more** button. You can set **Subtab order**, rename the tabs and edit the **Write a store review** button text.

For AI summaries in carousels and on this page, see [Judge.me AI Review Insights and Summaries in Widgets](/blog/judgeme-ai-review-insights).

## Mistakes to avoid

- **Expecting verified badges in most carousel themes.** Only Gallery shows them in the Reviews Carousel.
- **Leaving the app embed off.** A Reviews Carousel showing only its header usually means a disabled app embed.
- **Broken carousel images.** The docs point to reviews of out-of-store products, or recently changed product images; toggling **Pictures** to **Disabled** and back refreshes them.
- **Writing combined selectors in the Happy Customers CSS editor.** Only the first selector gets the prefix, so the second can restyle your whole store.
- **Reusing the same reviews.** With automatic curation, duplicated reviews can repeat; switch to manual.

## FAQ

### Is the Judge.me Reviews Carousel free?

Yes, apart from the Gallery theme and in-app custom CSS, which need Awesome.

### Can the carousel show reviews for the current product?

The Reviews Carousel can’t. The Cards Carousel can, with **Current product** on a product template.

### Is the Happy Customers page free?

No. The docs list the Happy Customers Widget on the Awesome plan.

### Can I make the Happy Customers page show store reviews first?

Yes. In the new version, set **Show first** to **Store reviews** in the theme editor block.

**Related:** [Customize the Judge.me Review Widget: Layout and Placement](/blog/judgeme-review-widget-customize) · [Shopify Store Reviews With Judge.me: Links and QR Codes](/blog/judgeme-store-reviews) · [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
