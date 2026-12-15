---
title: "Shopify Photo Reviews: Judge.me Photos, Videos, Coupons"
description: "Collect Shopify photo reviews and video reviews with Judge.me: review form media settings, media reminder emails, coupons for reviews, disclosure and referrals."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Photo Reviews", "Video Reviews", "Coupons", "Product Reviews"]
keywords: ["shopify photo reviews", "video reviews shopify", "reviews for discount shopify", "judge.me coupons"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-photo-video-reviews.webp"
    alt: "Poster-style cover for Shopify Photo Reviews: Judge.me Photos, Videos, Coupons"
---

Shopify photo reviews show shoppers what a product really looks like in someone’s home, and Judge.me can collect them three ways: a photo and video step in the review form, a follow-up email for text-only reviews, and an optional coupon for reviews with media. This guide covers all three, how to disclose rewards honestly, and where referrals fit.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

**Steps checked against the Judge.me help center on December 14, 2026.** Plan gating comes from each article’s “Available on” note and Judge.me’s pricing page.

## Dana’s goal

Dana runs Ridgeline Roasters, a US coffee store. Shoppers keep asking what the gift box looks like and how fine to grind for a pour-over, which customer photos and short videos would answer better than her product copy.

## What’s free and what’s Awesome

| Feature | Plan | Help article |
| --- | --- | --- |
| Photo and video upload in the review form | Free | [Customizing your review form](https://judge.me/help/en/articles/11419250-customizing-your-review-form) |
| Media reminder email | Awesome | [Media reminder emails](https://judge.me/help/en/articles/8380115-media-reminder-emails) |
| Judge.me-generated coupons for reviews | Awesome | [Judge.me-generated coupon codes](https://judge.me/help/en/articles/8379747-offering-judge-me-generated-coupon-codes-for-reviews) |
| Your own static or dynamic discount codes | Awesome | [Custom discount codes](https://judge.me/help/en/articles/8379782-using-custom-discount-codes-for-reviews) |
| Review transparency badges | Free | [Review transparency badges](https://judge.me/help/en/articles/11136451-review-transparency-badges) |
| Referrals | Awesome | [Referrals](https://judge.me/help/en/articles/15192144-setting-up-referrals-with-widgets-and-emails) |

## Step 1: Ask for Shopify photo reviews in the review form

The review form has a media step where customers can upload photos or videos. To make sure both are on:

1. In Judge.me, go to **Settings > Widgets > Write a Review**.
2. Click the **Flow** tab and open **Review content**.
3. Check **Ask for review images** and **Ask for review videos**.
4. Click **Save**.

The docs set the limits at 5 images per review (10 MB each) and 1 video per review (100 MB). Customers can also paste a YouTube link in the standard `youtube.com/watch?v=` or `youtu.be/` format; Shorts links aren’t supported, so convert them to the watch format first.

The default **Multi-step** layout gives media its own screen; **Compact** puts it with the review text.

## Step 2: Send a media reminder for text-only reviews (Awesome)

When a customer leaves a review without a photo or video, the media reminder email invites them back to a dedicated upload page, so they add media without writing the review again.

1. Go to **Settings > Email templates > Media reminder**.
2. Select **Send a reminder if customers leave a review without a picture or video**.
3. In **Send reminder after**, enter 1 to 30 days.
4. Choose a **Minimum stars rating for reminders**: **Send reminder for all reviews**, or **At least 2 stars** up to **At least 5 stars**.
5. Click **Save**.

You can edit the subject, title, content and button text in the **Template** section.

![Judge.me media submission page on a demo knitwear store, with an Add photos/videos upload area, an uploaded photo and a Submit Review button](/blog/judgeme/judgeme-photo-video-reviews-1.webp)
*Image: Judge.me help center.*

Judge.me treats media reminders as service emails, so the [marketing consent](https://judge.me/help/en/articles/14288340-sending-review-requests-based-on-shopify-marketing-consent) setting doesn’t block them. For reminders to customers who haven’t reviewed at all, see our [review request email guide](/blog/judgeme-review-request-emails).

## Step 3: Offer coupons for reviews (Awesome)

Judge.me can email a unique coupon after a qualifying review. It waits 30 minutes after the review so the customer can add media and confirm, then checks your rules. Reviews don’t need to be published to qualify.

### Turn coupons on and set the reward

1. Go to **Settings > Coupons** and select **Enabled** in the **Coupons** section.
2. In **Coupon settings**, set **How to generate coupons** to **Automatically by Judge.me**, and optionally a **Coupon code** prefix (the default example is `THANKYOU-ABC123`).
3. In **Review reward**, click **Review type and discount** and choose:
   - **Same discount for all reviews**, triggered by **Any review**, **Reviews containing at least one photo or video** or **Reviews containing at least one video**; or
   - **Different discount depending on media upload**, with separate values for **Any**, **With photo** and **With a video**.
4. Pick **Percentage off** or **Fixed amount**, enter the value, and click **Save**.

Judge.me generates one coupon per review. If a customer adds a photo later through the media reminder, Judge.me checks again about 30 minutes after the upload: a review with no coupon yet gets one if it now qualifies, but an existing coupon isn’t upgraded.

### Control who gets one and how it’s used

- **Who can receive coupons:** **Any reviewer**, **Only verified buyers**, **Only verified buyers of the product they reviewed** or **Only reviewers who have received a review request**.
- **Limit coupon generation to:** **One coupon per review**, **One coupon per order** (default) or **One coupon per customer**.
- **Requirement and eligibility:** minimum order value or quantity, single use, reviewer-only use, purchase type, expiry, an expiry reminder email, and which Shopify discounts it can combine with.

In Shopify **Discounts**, search “Judge.me Coupons” to see them.

### Judge.me-generated codes vs your own codes

| | Judge.me-generated | Your own codes |
| --- | --- | --- |
| Codes | Unique per review | One static code, or a CSV list of dynamic codes |
| Discount value | Set in Judge.me, tiers by media allowed | Whatever you set in Shopify; no tiers |
| Expiry reminder email | Yes | No |
| Setup | All in **Settings > Coupons** | Create the discount in Shopify, then add or upload codes |

Judge.me uses dynamic codes first, then a static code, then its own generated codes, so remove old codes before switching back ([custom discount codes](https://judge.me/help/en/articles/8379782-using-custom-discount-codes-for-reviews)).

To reward reviews with loyalty points instead of coupons, see [Reward Shopify Reviews With Loyalty Points via Judge.me](/blog/judgeme-loyalty-rewards).

## Step 4: Tell shoppers about the reward, and disclose it

With Judge.me-generated coupons on, a coupon banner can appear in the new modal review form, the standalone review page, QR code and review link flows, and Shopify Customer Accounts. On the media upload step it can read, for example, “Add a photo or video and get a coupon for 10% off your next purchase.” For Smart styling request emails, check **Show coupon in smart review request emails (Recommended)** in **Settings > Coupons**.

The docs build in several disclosure rules:

- **No rating-based rewards.** Judge.me removed the option to send coupons only for 4- or 5-star reviews to comply with Shopify’s Product Review Policy.
- **Show a badge.** In the Review Widget’s **Transparency settings**, the **Review earned a reward for a future purchase** badge marks reviews that qualified for a coupon. Judge.me says you “can (and should)” mark incentivized reviews, and you can mark others manually with **Mark review as incentivized**.
- **Google sees it too.** Incentivized reviews are tagged `is_incentivized_review` in the Google Shopping feed, and that tag can’t be removed ([Google Shopping](https://judge.me/help/en/articles/13845576-syncing-product-reviews-to-google-shopping)).
- **Free products.** If you gave someone the product, use **Mark as received for free** so the review shows **Reviewer received this product for free**.
- **Consent.** Mentioning rewards in a request email may make it a marketing email in some regions, such as the EU, where you need consent first.

## Step 5: Add referrals (optional, Awesome)

Referrals are separate from review coupons. After an order, the customer gets a personal link in the Referrals Widget on the Thank you or Order status page, in a referral email sent 5 minutes after the order is paid, or both. Friends get a discount, and with a 2-way reward the customer gets one after the friend’s order is fulfilled. Turn it on in **Settings > Referrals**. Referral codes start with `JM-`, which keeps them apart from review coupons in Shopify **Discounts**.

## Tips from the docs

- **Wait 30 minutes before worrying.** A missing coupon may still be processing.
- **Watch stacking.** One customer can earn coupons for several reviews; turn off order discount combinations or add a minimum order to limit stacking.
- **Check the date format.** Dynamic code CSVs need `dd/mm/yyyy` in `expired_at`, or codes can show as “0 coupons left”.

To show off what you collect, the Videos Carousel and Reviews Grid are on the Free plan; see [the widgets guide](/blog/judgeme-review-widgets). Prefer points to coupons? Judge.me integrates with loyalty apps, covered in our [Shopify loyalty programs guide](/blog/shopify-loyalty-programs-guide).

Dana turned on images and videos in the review form, set a media reminder for 3-star-and-up reviews, and offered a small coupon only for reviews with a photo or video, with the reward badge switched on in her Review Widget.

## FAQ

### Can customers add photos to Judge.me reviews on the Free plan?

Yes. **Ask for review images** and **Ask for review videos** are on the Free plan, with up to 5 images and 1 video per review.

### Is the Judge.me media reminder email free?

No. It needs the Awesome plan.

### Can I give a coupon only for 5-star reviews?

No. Judge.me removed rating-based coupons to comply with Shopify’s Product Review Policy. You can reward any review, or only reviews with a photo or video.

### Can I give a bigger discount for video reviews?

Yes, with Judge.me-generated codes. Choose **Different discount depending on media upload** and set values for **Any**, **With photo** and **With a video**. Your own static or dynamic codes can’t be tiered.

### Do incentivized reviews get labeled?

They can. Turn on the **Review earned a reward for a future purchase** badge in **Transparency settings**. In the Google Shopping feed, they’re tagged as incentivized automatically.

**Related:** [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
