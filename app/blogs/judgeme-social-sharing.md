---
title: "Share Shopify Reviews on Instagram, Facebook and X"
description: "How to share reviews on Instagram, Facebook and X with Judge.me: social proof banners, manual and scheduled posts, review pop-up apps and the Judge.me Reviews site."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Social Proof", "Instagram", "Product Reviews", "Shopify Apps"]
keywords: ["share reviews on instagram", "share reviews on facebook", "social proof banners", "review pop-up notifications shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-social-sharing.webp"
    alt: "Poster-style cover for Share Shopify Reviews on Instagram, Facebook and X"
---

Your best reviews shouldn’t stay on your product pages. With Judge.me you can share reviews on Instagram, Facebook and X as posts, turn a single review into a branded image, and show new reviews in storefront pop-ups through partner apps. This guide covers each option, which plan it needs, and the setup steps from the help center.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her customers post lovely photos of pour-overs in their reviews, but her Instagram feed is mostly product shots. She wants a steady flow of review posts without screenshotting reviews by hand, plus a small pop-up on her store when a new review comes in.

One thing first: posting reviews to your social accounts isn’t the same as showing reviews inside your Facebook and Instagram shops. Judge.me’s social sharing articles point to [Meta syndication](https://judge.me/help/en/articles/8362521-syncing-product-reviews-to-facebook-and-instagram-shops-with-meta-syndication) for that, and we cover it in [Sync Judge.me Reviews to Shop App, TikTok Shop and Meta](/blog/judgeme-review-syndication).

## Create social proof banners

A [social proof banner](https://judge.me/help/en/articles/13860022-create-social-proof-banners-from-your-reviews) turns one review into a single image you can download. It’s on the Free plan. Only **Show Judge.me logo** and **Judge.me logo size** need the Awesome plan.

1. In Judge.me, go to **Settings > Social sharing**.
2. In the **Social proof banner** section, click **Create banner** and pick a review.
3. Under **Layout**, choose a **Banner size** of 1080 × 1080 px (square) or 1080 × 1350 px (portrait), then a **Background style**: **Review image**, **Product image**, one of 15 Judge.me backgrounds, **Solid color** or **Custom image**.
4. Set the **Review box** (color, transparency, corners, position) and the image overlay.
5. Under **Review content**, adjust the stars, the review text and whether to show the reviewer name, **Verified** badge and product name.
6. Under **Logo**, show your store logo as text or as your logo file.
7. Click **Save** to keep the template, then **Download image**.

You can also click **Share review** to post the banner to Facebook, Instagram, Pinterest or Tumblr. The article lists a few limits: one review per banner, no editing of the review text, and no shareable link, only a download.

![Judge.me social proof banner editor showing the Layout, Review content and Logo settings](/blog/judgeme/judgeme-social-sharing-1.webp)

*Image: Judge.me help center.*

## How to share reviews on Instagram, Facebook and X

All three platforms follow the same pattern: connect the account, then share by hand (Free) or automatically (Awesome). The Judge.me [pricing page](https://judge.me/pricing) lists **Social Media Push** as Awesome only.

### Step 1: Connect your accounts

- **Facebook:** go to **Settings > Integrations > Facebook and Instagram**, click **Continue with Facebook**, then **Activate** next to your page ([Facebook article](https://judge.me/help/en/articles/8314924-sharing-reviews-as-facebook-posts)).
- **Instagram:** you need a professional Instagram account linked to a Facebook Page first. Then use the same **Continue with Facebook** button and click **Activate** next to the Instagram account ([Instagram article](https://judge.me/help/en/articles/12674112-sharing-reviews-as-instagram-posts)).
- **X:** go to **Settings > Integrations > X**, click **Sign in with X**, then **Authorize app** ([X article](https://judge.me/help/en/articles/8957011-sharing-reviews-as-x-posts-formerly-twitter)).

The Facebook and Instagram connection expires after 2 months because of Facebook’s token policy, so reconnect at least that often.

### Step 2: Share a review manually (Free)

1. Go to **Reviews** and find the review.
2. Click the **...** icon and select **Share on social media**.
3. Pick the platform, edit the text for this post if you like, and click **Publish post**.

For Facebook, you can also choose the image: a social proof banner, the review photo or the product image.

### Step 3: Turn on automatic posting (Awesome)

There are two versions of this screen. The Facebook article only shows the newer one. The Instagram and X articles say the newer one is for stores in the Early users program, and other stores use the older **Automatic push criteria** section.

In the newer version:

1. Go to **Settings > Social sharing** and click **Manage settings** in the **Automatic social push** card.
2. Turn on **Automatically post reviews to your connected platforms**, and under **Post to**, turn on each platform.
3. In **Filters**, set a minimum **Review rating**, and optionally **Only reviews with photos** and **Only verified reviews**.
4. In **Schedule and volume**, add time slots per day (in your store’s timezone), and optionally check **Share my existing reviews**.
5. For Facebook, pick the image type and the post text, using variables such as {{ product_name }}. Click **Save**.

At each slot, Judge.me picks one qualifying review at random for each platform. If no review matches, the slot is skipped. In the older version, you set a percentage of new reviews to post, a minimum rating and a **Time interval** from “Right away” to “Every 24 hours”.

Editing the Instagram and X push templates is an Awesome feature, under **Settings > Social sharing > Automatic social push > Push Template**. The X template can include {{ product_url }}. The Instagram default ends with “Link in bio”.

### Step 4: Check the post activity log

Under **Manage settings**, click **Post activity** to see every post with its status: **Success**, **Failed** or **In progress**. Failed posts may have a **Retry** button. If a platform fails several times in a row, Judge.me pauses it until you reconnect and a post goes through. The Instagram and X articles mark this log as an Early users feature.

## Review pop-up notifications on Shopify

To show reviews in storefront pop-ups, Judge.me connects to five social proof apps. Each one is a separate app, so check that app’s listing for its own pricing.

| App | What it shows | How it connects | Judge.me plan (per the article) |
| --- | --- | --- | --- |
| [Fomo](https://judge.me/help/en/articles/8275219-integrating-fomo-with-judge-me) | New approved reviews as live notifications | Fomo webhook URL pasted in **Settings > Integrations > Fomo** | Awesome |
| [Nextsale](https://judge.me/help/en/articles/8275688-integrating-nextsale-with-judge-me) | Latest reviews, with a minimum rating | Shop domain and private API token in Nextsale | Free |
| [ProveSource](https://judge.me/help/en/articles/8275225-integrating-provesource-with-judge-me) | Recent reviews as a **Reviews** notification | Shop domain and private API token in ProveSource | Free |
| [Recently](https://judge.me/help/en/articles/8275377-integrating-recently-with-judge-me) | Recent product reviews and orders | **Enable Recently** in Judge.me, then **Enable Review Notifications** in Recently | Awesome |
| [qikify Sales Pop up & Proof](https://judge.me/help/en/articles/9026779-integrating-qikify-sales-pop-up-proof-with-judge-me) | Star ratings on sales pop-ups | **Show product rating** in qikify, plus a storefront metafield definition for **reviews.rating** | Not stated |

Two details from the docs: Fomo won’t pull in your older reviews automatically (the article says to contact Fomo for that), and qikify needs you to add a definition for the **reviews.rating** metafield in Shopify with storefront access turned on.

## The Judge.me Reviews site

The [Judge.me Reviews site](https://judge.me/help/en/articles/8403560-judge-me-reviews-site) is a public page for your store on Judge.me’s own site, with your store and product reviews and links back to your products. The article says it’s free for now. You qualify with at least 10 verified reviews and a transparency score of 80% or higher, then turn it on under **Settings > Google, SEO and AI**, in **Sell more with Judge.me**, with **Enable store listing**. If your score drops below 80%, the listing is switched off at week 12 unless you recover. The listing can include your social media links for Instagram, Facebook, X, Pinterest, TikTok and YouTube. To see the orders it sends you, read [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics).

For the full guide to listings, ranking and what reviewers see, read [Judge.me Reviews Site: How It Works for Stores and Shoppers](/blog/judgeme-reviews-site).

## Mistakes to avoid

- **Letting the Facebook connection lapse.** It expires after 2 months, and posts stop until you reconnect.
- **Expecting star-only reviews to post automatically.** The docs say reviews with only a rating aren’t shared automatically, but you can share them by hand.
- **Posting text-only store reviews to Instagram.** Only product reviews, or store reviews with customer photos, can go to Instagram.
- **Missing a store logo on banners.** Upload it under **Settings > Email templates > Edit template styling > Email layout > Store logo**, or the logo won’t show.
- **Confusing social posts with Meta shops.** Posts go to your page or feed. Showing reviews in Facebook and Instagram shops needs Meta syndication.

## How Dana set it up

Dana made two portrait banner templates in her brand colors, turned on Instagram and Facebook, and set a minimum of 4 stars with **Only reviews with photos**. She added one morning slot on weekdays and set a reminder to reconnect Facebook every two months.

## FAQ

### Can I share reviews on Instagram for free?

Yes, manually. Sharing one review at a time from **Reviews** is on the Free plan. Automatic posting and editing the push template need Awesome.

### Do social proof banners cost anything?

No. Banners are Free. Only the Judge.me logo options need Awesome.

### Can Judge.me post to Pinterest?

The banner editor’s **Share review** button lists Pinterest and Tumblr. Automatic posting covers Facebook, Instagram and X.

### Why did a scheduled slot not post?

Judge.me skips a slot when no new review meets your filters. Check **Post activity** for failed posts too.

**Related:** [Sync Judge.me Reviews to Shop App, TikTok Shop and Meta](/blog/judgeme-review-syndication) · [Shopify Photo Reviews: Judge.me Photos, Videos, Coupons](/blog/judgeme-photo-video-reviews) · [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
