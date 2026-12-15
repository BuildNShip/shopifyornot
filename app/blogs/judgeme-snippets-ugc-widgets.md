---
title: "Judge.me Review Snippets, UGC Instagram and Counter Widgets"
description: "How to set up Judge.me review snippets, the UGC Instagram Shopping grid, the Verified Reviews Counter and the reviews block in Shopify’s Customers admin page."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Widgets", "Instagram", "Product Reviews", "Shopify Apps"]
keywords: ["judge.me review snippets", "ugc instagram shopping widget", "verified reviews counter", "judge.me customer dashboard block"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-snippets-ugc-widgets.webp"
    alt: "Poster-style cover for Judge.me Review Snippets, UGC Instagram and Counter Widgets"
---

Not every page has room for a full review section. Judge.me review snippets put one short review at a time in a small sliding card, and three related tools cover the gaps around it: a shoppable Instagram grid, a badge that counts your verified reviews, and a block that shows a customer’s reviews inside your Shopify admin. This guide covers what each one shows, where it goes, which plan it needs and the settings worth changing.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

For the main Review Widget, carousels and the All Reviews Counter, see our [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her product pages already have the full Review Widget, but her cart page and blog posts have no social proof at all. Customers also tag her in latte photos on Instagram, and her support team keeps switching tabs to see what a caller has reviewed before.

## The four widgets at a glance

| Widget | What it shows | Where it goes | Plan |
|---|---|---|---|
| [Review Snippets](https://judge.me/help/en/articles/9823370-review-snippets-widget) | One short review at a time, with stars, name, optional photo and arrows | Any page on Online Store 2.0 and Horizon themes; not Vintage | Free to add and pick reviews; **Layout**, **Behavior** and **Styling** are Awesome |
| [UGC Instagram Shopping](https://judge.me/help/en/articles/8420861-ugc-instagram-shopping-widget) | A grid of your Instagram posts, linked to products and reviews | Home, product, collection, cart, blog and other pages, 2.0 and Vintage | Free |
| [Verified Reviews Counter](https://judge.me/help/en/articles/8420851-verified-reviews-counter) | Your total number of verified reviews as a badge | The same pages as above, 2.0 and Vintage | Free; custom CSS inside Judge.me is Awesome |
| [Customers admin block](https://judge.me/help/en/articles/10164449-adding-judge-me-reviews-block-in-shopify-customers-dashboard) | Reviews a customer has written, for your staff only | Shopify admin customer page | Not stated in the article |

All three storefront widgets need the **Judge.me** app embed turned on under **Online Store > Themes > Edit theme > App embeds**. The articles say it loads settings and styles but adds no widget by itself.

One conflict: Judge.me’s pricing table lists Review Snippets as Awesome only, while the newer help article (updated December 2, 2026) marks adding the block and **Reviews selection** as Free. Expect the Free version to use the default look either way.

## Judge.me review snippets

By default the snippet card shows the star rating, the customer’s name, any photo or video, the review text and arrows. It slides every 5 seconds. Only published reviews with text appear, up to **Maximum reviews** (5 by default), and it shows only 5-star reviews until you change **Star rating**.

![Judge.me Review Snippets card showing a five-star review with arrows and a Review for label](/blog/judgeme/judgeme-snippets-ugc-widgets-1.webp)

*Image: Judge.me help center.*

### Add the snippets block

1. Turn on the Judge.me app embed and click **Save**.
2. In the theme editor, pick a template from the drop-down, such as **Products > Default product**.
3. Click **Add section**, open the **Apps** tab, search “Judge.me Review Snippets” and select **Review Snippets**.
4. Drag it into place and click **Save**.

There’s no settings page for it in the Judge.me app. You change it in the theme editor, separately for each place you add it, so the cart page and a blog post can show different reviews.

### Choose which reviews show (Free)

Click the **Review Snippets** block and set **Reviews to show**:

- **Auto (based on page)**, the default: the current product on product pages, the collection’s products on collection pages, all reviews elsewhere.
- **All reviews**, **Product reviews** or **Store reviews**.
- **Current product** or **Current collection**.
- **Custom products**: pick up to 10 products under **Select products**.

Then narrow it down with **Only pinned reviews**, **Only featured reviews** or **Filter by tags**. If you turn on more than one, a review shows when it matches any of them. **Star rating** offers **All**, **5-star only**, **4 to 5-star only** and **3 to 5-star only**. **Show review media** adds photos, and **Maximum reviews** goes from 1 to 30.

On the cart page, the widget shows reviews for products in the cart. Dana put one there with **4 to 5-star only** and **Show review media** on, and another on her brewing-guide blog posts set to **Custom products** for her pour-over kits. Reviews shared through product groups, bundles or cross-store syndication can appear with a **Review for: [Product name]** label.

### Change the look (Awesome)

- **Layout:** **Review length** and **Text size** (Small, Medium, Large), **Maximum width** from 400 to 1600 (default 1100 px) and **Maximum image size**.
- **Behavior:** **Arrows visibility** (**Always shown**, **Hidden on mobile**, **Always hidden**) and **Transition speed** from 0 to 20 seconds. Set it to 0 to stop sliding.
- **Styling:** **Corner styling** and colors for text, card, stars and arrows.

For anything else, add CSS in **Theme settings > Custom CSS**, starting each selector with `#jdgm-review-snippet-wrapper`; cart-page class names differ, and the article lists both.

## UGC Instagram Shopping widget

The UGC Instagram Shopping widget (UGC Media Grid) is Free. Judge.me fetches up to 100 of your most recent Instagram posts, including posts you’re tagged in, and refreshes daily. You choose which to publish. The grid shows the first 9 in rows of 3 with a **Load more** button, and that layout is fixed. Customers can click a post to read related reviews or buy the linked product.

1. Make sure your professional Instagram account is linked to a Facebook Page.
2. In Judge.me, go to **Settings > Social sharing > Connect** and click **Continue with Facebook**, then **Activate** next to the Instagram account.
3. Go to **Settings > Widgets > UGC Instagram Shopping**. Click **Refresh posts** if you need new ones now.
4. Next to each post you want, choose **Publish post** from the status dropdown, and click **Link store product** to attach a product.
5. In the theme editor, add the **Instagram Shopping Grid** app block (search “Judge.me Instagram Shopping Grid”) and click **Save**. It only appears once at least one post is published.

Under **Manage Instagram**, you can change the **Title** and **Subtitle**, add timestamps, set **Widget max width** and style the three buttons.

The Facebook connection expires after 2 months. When it does, the grid is hidden, stops pulling new posts, or shows broken “User picture” images. Reconnect at least every 2 months by clicking **Sign out**, then **Continue with Facebook** again. To remove single posts with that error, set them to **Hide post**.

## Verified Reviews Counter

The Verified Reviews Counter shows your total verified reviews. You can only enable it after collecting more than 20 verified reviews. Add the **Verified Reviews Badge** app block in the theme editor, then style it at **Settings > Widgets > Verified Reviews Counter**:

- **Widget style:** **Branded**, with the Judge.me logo and colors, or **Classic**, a standalone badge.
- **Badge orientation** (Branded): **Horizontal** for headers and footers, **Vertical** for narrow spaces.
- **Widget theme:** **Default counter colors** or **Custom color**.
- **Design:** check **Link widget to All Reviews Page if available** and paste your **All Reviews Page URL**.

![Judge.me Verified Reviews Counter settings with Branded style and a live preview](/blog/judgeme/judgeme-snippets-ugc-widgets-2.webp)

*Image: Judge.me help center.*

The **Custom CSS** field under **Advanced** is Awesome and takes up to 500 characters. You can also add CSS in the Shopify theme editor, starting rules with `.jdgm-verified-badge` and ending values with `!important`. For what “verified” means, see [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified).

## Judge.me reviews block in the Shopify customer page

This one is for your team, not shoppers: it shows a customer’s reviews on their Shopify customer page.

1. In Shopify admin, go to **Customers** and open any customer.
2. Scroll to **App blocks**, click **App block** and choose **Judge.me Reviews**.
3. Click the **Pin** icon to keep it visible.

**View details** expands a review with its photos or videos, and **View review in Judge.me** opens it in the Reviews dashboard to publish, reply or pin.

## Mistakes to avoid

- **Adding snippets to a Vintage theme.** If the **Apps** tab says “You don’t have any apps installed”, the theme is Vintage and the widget can’t be added.
- **Expecting low ratings in snippets by default.** The default shows 5-star reviews only.
- **Changing Layout or Styling on Free.** The widget keeps its defaults even if you change them.
- **Letting the Instagram connection lapse.** The grid hides after 2 months without a reconnect.
- **Counting on star-only reviews in snippets.** Only published reviews with text show, and the widget doesn’t appear at all when no reviews match its settings.

## FAQ

### Are Judge.me review snippets free?

Per the help article, you can add the block and choose reviews on Free. **Layout**, **Behavior** and **Styling** need Awesome ($15/month). The pricing table lists the widget as Awesome only, so check your plan screen.

### Can I show snippets for specific products on my home page?

Yes. Set **Reviews to show** to **Custom products** and pick up to 10 products.

### Why did my UGC grid disappear?

Most likely the Facebook token expired. Judge.me says connections expire after 2 months, and the grid is hidden until you reconnect.

### Why can’t I turn on the Verified Reviews Counter?

The article says you need more than 20 verified reviews first.

**Related:** [Customize the Judge.me Review Widget: Layout and Placement](/blog/judgeme-review-widget-customize) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Share Shopify Reviews on Instagram, Facebook and X](/blog/judgeme-social-sharing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
