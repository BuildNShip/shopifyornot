---
title: "Shopify Reviews at Checkout and in Upsells With Judge.me"
description: "Show Shopify reviews at checkout, in upsells, bundles, cart drawers and Instagram feeds with Judge.me. Each documented app grouped, plus setup steps and plan limits."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Checkout", "Upsells", "Product Bundles", "Shopify Apps"]
keywords: ["shopify reviews at checkout", "judge.me star ratings upsell", "reviews in product recommendations", "judge.me bundles reviews"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-reviews-checkout-upsells.webp"
    alt: "Poster-style cover for Shopify Reviews at Checkout and in Upsells With Judge.me"
---

Your Judge.me stars usually stop at the product page. But shoppers also decide in other places: the checkout, a “frequently bought together” box, a bundle builder, a cart drawer, an Instagram feed. Judge.me’s help center documents dozens of apps that can show your ratings there, including several that put Shopify reviews at checkout. This guide groups them, then walks through three setups.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her best review scores are on a hand grinder and a three-bag sampler bundle, but shoppers only see them on those product pages. Her checkout offers the grinder as an add-on with no stars at all. She also wants the sampler itself to collect its own reviews, not just the coffees inside it.

## How these integrations work

Most of these apps are built by the partner, not Judge.me. Their articles say so and point you to the partner’s support. The apps read ratings you’ve already collected. Many articles repeat the same rule: a product with no reviews in Judge.me shows no stars.

The connection method varies. Some apps ask for your **Public API token** or **Private API token**. You find both in Judge.me under **Settings > Integrations > View API token**, per the [API article](https://judge.me/help/en/articles/8409180-using-judge-me-api). Others send you to a Judge.me **Authorization required** page. Some need only both app embeds turned on in your theme.

## Every documented app, grouped

The plan column is the Judge.me plan each article states. A blank means the article lists no plan. Partner apps have their own plans and prices, so check that app’s listing.

| Placement | Apps (Judge.me article) | Judge.me plan |
| --- | --- | --- |
| Checkout | [Checkout Review](https://judge.me/help/en/articles/13671602-displaying-judge-me-reviews-at-checkout-with-checkout-review), [Checkout Plus](https://judge.me/help/en/articles/15777818-integrating-with-checkout-plus-to-display-reviews-at-checkout), [Checkout Extender](https://judge.me/help/en/articles/16001316-integrating-with-checkout-extender-to-display-reviews-at-checkout) | Free |
| Checkout upsells (Shopify Plus only) | [Qikify Checkout Plus](https://judge.me/help/en/articles/8348871-displaying-judge-me-stars-and-ratings-on-qikify-checkout-plus) | Not stated |
| Post-purchase and thank you | [ReConvert](https://judge.me/help/en/articles/8340827-adding-star-ratings-in-reconvert-thank-you-page-product-recommendations), [Checkout Promotions & Upsells](https://judge.me/help/en/articles/8348831-displaying-product-offers-and-reviews-after-purchase-with-checkout-promotions-upsells) | Not stated |
| Order editing | [Revize](https://judge.me/help/en/articles/16941634-showing-judge-me-star-ratings-in-revize-post-purchase-order-editing) | Awesome |
| Upsells and recommendations | [Upsell & Cross Sell by SSC](https://judge.me/help/en/articles/11667783-adding-star-ratings-in-upsell-cross-sell-by-ssc-product-recommendations), [Frequently Bought Together](https://judge.me/help/en/articles/8341341-adding-star-ratings-in-frequently-bought-together-cbb-product-recommendations), [Also Bought](https://judge.me/help/en/articles/8344595-adding-star-ratings-in-also-bought-cbb-product-recommendations), [PRO Frequently Bought Together](https://judge.me/help/en/articles/8344853-adding-star-ratings-in-pro-frequently-bought-together-product-recommendations), [LimeSpot](https://judge.me/help/en/articles/8341283-displaying-product-reviews-with-limespot-personalizer), [Wiser](https://judge.me/help/en/articles/8341432-displaying-product-reviews-with-wiser), [Frankie](https://judge.me/help/en/articles/8344579-enabling-product-reviews-in-frankie-for-personalized-recommendations), [Obviyo](https://judge.me/help/en/articles/8345403-adding-star-ratings-in-obviyo-product-recommendations), [EL Recently Viewed](https://judge.me/help/en/articles/15757949-displaying-judge-me-ratings-in-el-recently-viewed-products), [Buy Again](https://judge.me/help/en/articles/13169642-displaying-judge-me-star-ratings-in-buy-again-app), [EasyDisplay](https://judge.me/help/en/articles/11668373-displaying-judge-me-reviews-on-easydisplay-dynamic-products), [Daily Deals](https://judge.me/help/en/articles/8344682-enabling-judge-me-integration-for-daily-deals) | Free where stated |
| Quizzes and quick view | [Brandye](https://judge.me/help/en/articles/13879626-display-judge-me-star-ratings-in-brandye-ai-powered-product-recommendations), [Lantern](https://judge.me/help/en/articles/9127853-adding-star-ratings-on-lantern-quiz-product-recommendations); [Quick View Plus](https://judge.me/help/en/articles/8344699-adding-star-ratings-in-quick-view-plus-product-preview-pop-ups) | Brandye Free; Quick View Plus Awesome |
| Bundles and gifts | [Simple Bundles 2.0](https://judge.me/help/en/articles/13762202-collecting-reviews-for-bundle-products-with-simple-bundles-2-0), [Pumper Bundles](https://judge.me/help/en/articles/12689659-displaying-star-ratings-in-pumper-bundles), [BYOB](https://judge.me/help/en/articles/14488231-integrating-with-byob-build-your-own-bundles-to-display-reviews-on-bundle-pages), [MBC Bundles](https://judge.me/help/en/articles/8345446-adding-star-ratings-in-mbc-bundles-product-bundles); [BOGOS](https://judge.me/help/en/articles/12689504-syncing-reviews-and-showing-star-ratings-in-bogos) | Free; BOGOS Awesome |
| Cart drawer | [iCart](https://judge.me/help/en/articles/8344803-enhancing-cart-experience-with-icart-cart-drawer-cart-upsell) | Not stated |
| Shoppable video and Instagram | [Moast](https://judge.me/help/en/articles/11653663-displaying-judge-me-reviews-on-moast-shoppable-videos), [Libautech](https://judge.me/help/en/articles/14063859-display-judge-me-review-stars-in-libautech-shoppable-videos-ugc), [Instafeed](https://judge.me/help/en/articles/16758645-integrating-with-instafeed-to-display-reviews-on-instagram-feeds-and-stories), [Mintt Instafeed](https://judge.me/help/en/articles/15375604-showing-judge-me-reviews-in-mintt-instafeed), [MP Instagram Feed](https://judge.me/help/en/articles/16985692-integrating-with-mp-instagram-feed-to-display-reviews-in-shoppable-feeds), [LinkShop](https://judge.me/help/en/articles/14168278-showcasing-judge-me-reviews-on-your-linkshop-page), [Zvid](https://judge.me/help/en/articles/18541943-integrating-with-zvid-to-turn-reviews-into-testimonial-videos) | Free |
| Wishlists | [MP Wishlist & Favorites](https://judge.me/help/en/articles/18541945-showing-judge-me-star-ratings-in-mp-wishlist-favorites-wishlist-pages) | Free |
| Other | [Recurpay](https://judge.me/help/en/articles/13954455-display-judge-me-product-ratings-in-the-recurpay-customer-portal) portal, [ShopQuotes](https://judge.me/help/en/articles/18554985-adding-judge-me-star-ratings-and-reviews-in-shopquotes-quotes) quotes, [OneMobile](https://judge.me/help/en/articles/15163567-integrating-with-onemobile-to-display-reviews-in-your-mobile-app) mobile app, [Boomerang](https://judge.me/help/en/articles/14167642-recovering-abandoning-visitors-using-boomerang-bounce-back) exit landing pages | Free |

## Shopify reviews at checkout with Checkout Extender

[Checkout Extender: All in 1](https://judge.me/help/en/articles/16001316-integrating-with-checkout-extender-to-display-reviews-at-checkout) covers two jobs. A **Testimonials** block shows full reviews for the products in the cart, with a verified badge. **Ratings on upsell cards** add stars and review counts to upsell products on checkout, post-purchase and thank you/order status pages. The article notes both need paid Checkout Extender plans.

1. In Shopify, open **Checkout Extender: All in 1** and click **Checkout extensions**.
2. Under the **Customer trust** tab, select **Testimonials**.
3. In **Select Review Source**, turn on the **Judge.me** card. Only one source can be active.
4. Turn on **Testimonials Status**, set a heading and choose 1–5 reviews per product.
5. Pick **Stacked** (up to 4 reviews with pagination) or **Carousel**.
6. In **Show Ratings on Upsell Widgets**, turn on each placement and set **Position**: below the title or below the price.
7. Click **Save**, then **Open checkout editor**. Click **Add block**, add **Testimonials**, and save the editor.

This is the setup Dana used for her grinder add-on: stars on the upsell card, reviews under the order.

## Checkout Plus in three steps

[Checkout Plus](https://judge.me/help/en/articles/15777818-integrating-with-checkout-plus-to-display-reviews-at-checkout) is a shorter route.

1. Open **Checkout Plus**, go to the **Integrations** page, find **Judge.me** and click **Connect**.
2. In **Checkout Customizations**, select the **Benefits, Reviews & Testimonials** card. Under **Reviews Integration**, select **JudgeMe** and click **Save**.
3. In Shopify, go to **Settings > Checkout** and click **Customize**. Add the **Benefits, Reviews & Testimonials** block and click **Save**.

![Shopify checkout example with Judge.me review cards shown below the order total](/blog/judgeme/judgeme-reviews-checkout-upsells-1.webp)

*Image: Judge.me help center.*

The [Checkout Review article](https://judge.me/help/en/articles/13671602-displaying-judge-me-reviews-at-checkout-with-checkout-review) adds a caveat that applies to any checkout block. Checkout page customization is only on the Shopify Advanced and Shopify Plus plans. On other plans, it suggests adding its block to the cart page instead.

## Judge.me bundles reviews with Simple Bundles 2.0

Bundle apps mostly add stars per item. Pumper Bundles shows each component’s average rating inside the bundle widget once both app embeds are on. BYOB adds stars to product cards in its bundle builder.

![Pumper Bundles widget example showing star ratings next to each product in a three-item bundle](/blog/judgeme/judgeme-reviews-checkout-upsells-2.webp)

*Image: Judge.me help center.*

[Simple Bundles 2.0](https://judge.me/help/en/articles/13762202-collecting-reviews-for-bundle-products-with-simple-bundles-2-0) solves a different problem. Its parent bundle doesn’t appear in the Shopify order, so Judge.me can’t request a review for it on its own. The integration triggers that request after fulfillment.

1. Get your **private** API token from the API guide.
2. In Simple Bundles 2.0, open **Settings > Integrations > View integrations**.
3. Find **Judge.me Reviews**, click **Connect** and paste the token.
4. Optionally set **Days after fulfillment**. If empty, your Judge.me timing settings apply.
5. Enable **Use unique email addresses**, then save. This adds +simplebundles to the email so Judge.me’s duplicate check doesn’t skip the request.

Bundle requests show as **Manual** in Judge.me and aren’t tied to order numbers. Dana’s sampler now gets its own reviews. If you sell bundles with Shopify’s own app instead, our [Shopify Bundles app review](/blog/shopify-bundles-app) explains how those bundles work, and Judge.me has separate bundle settings for them.

## Mistakes to avoid

- **Mixing up tokens.** Buy Again, Checkout Review, OneMobile and Simple Bundles ask for the private token. Daily Deals, MBC Bundles, PRO Frequently Bought Together, Wiser, Quick View Plus and Revize ask for the public one. Recurpay asks for both.
- **Missing the platform-independent widgets step.** Revize, Quick View Plus and Wiser tell you to select **Enable platform-independent widgets** in **Settings > Advanced**. Judge.me’s [platform-independent widgets article](https://judge.me/help/en/articles/8394958-platform-independent-widgets) marks that feature Awesome.
- **Using Pumper Bundles with quantity breaks.** Its article says the integration doesn’t work with quantity break bundles.
- **Turning off child-product requests lightly.** In Judge.me, **Turn off review requests** on a product stops them everywhere, bought alone or in a bundle.
- **Editing Judge.me metafields.** Brandye reads the `reviews.rating` metafield. Change or remove it and ratings disappear.
- **Wrong BYOB layout or order.** BYOB works only with the **Full Page Layout**, and the **BYOB Reviews Widget** block must sit before **BYOB Product Selection**.

## FAQ

### Can I show Judge.me reviews at checkout on a basic Shopify plan?

Per the Checkout Review article, checkout customization needs Shopify Advanced or Plus. On other plans it suggests the cart page.

### Do I need Judge.me Awesome for these integrations?

Mostly not. Revize, Quick View Plus and BOGOS are marked Awesome, and Wiser needs platform-independent widgets. Obviyo’s confirmation-page ratings need Shopify Plus or Awesome. Partner apps may need their own paid plans.

### Why don’t some products show stars?

Products need published reviews in Judge.me first. Several articles say products without reviews simply show no stars.

### Can bundles collect their own reviews?

Yes, with Simple Bundles 2.0. BOGOS can also sync reviews from cloned gift products back to the original product.

**Related:** [Judge.me Reviews in Gorgias, Tidio and AI Chat Agents](/blog/judgeme-helpdesk-ai-chat) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
