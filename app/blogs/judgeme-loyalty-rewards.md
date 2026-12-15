---
title: "Reward Shopify Reviews With Loyalty Points via Judge.me"
description: "How to reward customers for reviews on Shopify with Judge.me: Smile and LoyaltyLion setup, 27 documented loyalty apps, and the docs’ rules on incentivized reviews."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Judge.me", "Loyalty Programs", "Product Reviews", "Integrations", "Tutorial"]
keywords: ["reward customers for reviews shopify", "loyalty points for reviews", "judge.me smile integration", "judge.me loyaltylion"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-loyalty-rewards.webp"
    alt: "Poster-style cover for Reward Shopify Reviews With Loyalty Points via Judge.me"
---

If you already run a points program, the simplest way to reward customers for reviews on Shopify is to let your reviews app tell your loyalty app when someone leaves one. Judge.me documents integrations with 27 loyalty and rewards apps. This guide explains how review rewards work, lists what each app gives, walks through Smile and LoyaltyLion step by step, and covers the transparency rules in the docs.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Judge.me help center on December 15, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her subscribers already earn Smile points for orders, and she’d rather give points for reviews than hand out more discount codes. She wants photo reviews of her pour-over setups to earn a bit more.

## How review rewards work in Judge.me

Judge.me has two ways to reward a review. Its own [coupons](https://judge.me/help/en/articles/8379747-offering-judge-me-generated-coupon-codes-for-reviews) (Awesome plan) generate a unique code 30 minutes after the review. A loyalty integration instead tells another app to add points, store credit, stamps or entries.

For the built-in integrations like Smile, LoyaltyLion, Flits, Beans and Yotpo Loyalty, the docs describe the same check. A review qualifies when:

- it matches your **Who can receive coupons** and **Which reviews trigger a discount** settings in **Settings > Coupons**;
- it hasn’t earned before (each product reviewed earns separately, but edits or added photos don’t earn again);
- it wasn’t imported or synced from another platform.

The review doesn’t need to be published. **Who can receive coupons** offers **Any reviewer**, **Only verified buyers**, **Only verified buyers of the product they reviewed** and **Only reviewers who have received a review request**.

Other apps connect differently. Rivo, Gameball, Gratisfaction and ViralSweep use your Judge.me private API token; Rise runs through Shopify Flow; Growave is a custom webhook build.

## Loyalty apps you can use to reward customers for reviews

The plan column is the badge on each Judge.me article. Several articles also name a required plan in the other app; check that app’s listing for its plans and prices.

| App | What a review earns | Judge.me plan badge |
| --- | --- | --- |
| [Smile](https://judge.me/help/en/articles/8434695-integrating-with-smile-to-reward-reviews-with-loyalty-points) | Points (separate photo and video rules optional) | Awesome |
| [LoyaltyLion](https://judge.me/help/en/articles/8434718-integrating-with-loyaltylion-to-reward-reviews-with-loyalty-points) | Points | Awesome |
| [Flits](https://judge.me/help/en/articles/8434726-integrating-with-flits-to-reward-reviews-with-loyalty-points), [Yotpo Loyalty](https://judge.me/help/en/articles/8434789-integrating-with-yotpo-loyalty-to-reward-reviews-with-loyalty-points), [Beans](https://judge.me/help/en/articles/8434796-integrating-with-beans-to-reward-reviews-with-loyalty-points), [Gratisfaction](https://judge.me/help/en/articles/8434802-integrating-with-gratisfaction-to-reward-reviews-with-loyalty-points), [Line Loyalty](https://judge.me/help/en/articles/13225257-incentivizing-reviews-with-line-loyalty-points), [Love Loyalty](https://judge.me/help/en/articles/12807437-awarding-loyalty-points-with-love-loyalty-after-reviews), [Amplify Loyalty](https://judge.me/help/en/articles/12807821-rewarding-reviews-with-amplify-loyalty) | Points | Awesome |
| [Gameball](https://judge.me/help/en/articles/8434733-integrating-with-gameball-to-reward-reviews-with-loyalty-points-and-badges) | Points and badges | Awesome |
| [Redeemly](https://judge.me/help/en/articles/14169987-rewarding-customer-reviews-with-store-credit-using-redeemly) | Store credit | Awesome |
| [Joy](https://judge.me/help/en/articles/9520888-integrating-with-joy-to-reward-reviews-with-loyalty-points), [Appstle Loyalty](https://judge.me/help/en/articles/8434822-integrating-with-appstle-loyalty-to-reward-reviews-with-loyalty-points), [Froonze](https://judge.me/help/en/articles/8443585-integrating-with-froonze-to-reward-reviews-with-loyalty-points), [Leat](https://judge.me/help/en/articles/14486887-integrating-with-leat-to-reward-reviews-with-loyalty-points), [Mage Loyalty](https://judge.me/help/en/articles/15000527-integrating-with-mage-loyalty-to-reward-reviews-with-loyalty-points), [Yuko Loyalty](https://judge.me/help/en/articles/17027681-integrating-with-yuko-loyalty-to-reward-reviews-with-loyalty-points) | Points | Free |
| [Essential Loyalty](https://judge.me/help/en/articles/17336036-integrating-with-essential-loyalty-to-reward-reviews-with-loyalty-points-or-store-credit) | Points or store credit | Free |
| [Kangaroo Rewards](https://judge.me/help/en/articles/8434830-integrating-with-kangaroo-rewards-to-reward-reviews-with-loyalty-points-or-coupons) | Points or coupons | Free |
| [Ako Marketing](https://judge.me/help/en/articles/8612612-integrating-with-ako-marketing-to-reward-reviews-with-loyalty-points-or-discount-codes) | Points or discount codes | Free |
| [Dollarback](https://judge.me/help/en/articles/11641601-integrating-with-dollarback-to-reward-reviews-with-store-credit), [Rise](https://judge.me/help/en/articles/12066959-automating-loyalty-rewards-with-rise-and-judge-me) | Store credit | Free |
| [Appy Stamp](https://judge.me/help/en/articles/8434837-integrating-with-appy-stamp-to-reward-reviews-with-stamps) | Stamps | Free |
| [ViralSweep](https://judge.me/help/en/articles/8434805-integrating-with-viralsweep-to-reward-reviews-with-giveaway-entries) | Giveaway entries | Free |
| [Greenspark](https://judge.me/help/en/articles/13954513-incentivizing-reviews-with-positive-impact-using-greenspark) | An impact action, such as planting a tree | Free |
| [Rivo](https://judge.me/help/en/articles/12067916-rewarding-customers-with-points-for-judge-me-reviews-in-rivo), [Growave](https://judge.me/help/en/articles/14606343-rewarding-customers-for-judge-me-reviews-in-growave) | Points | Not stated |

The [pricing page](https://judge.me/pricing) also lists **Loyalty & Rewards: Smile, LoyaltyLion** under Awesome only.

## Set up Smile

The [Smile article](https://judge.me/help/en/articles/8434695-integrating-with-smile-to-reward-reviews-with-loyalty-points) says you need the Judge.me Awesome plan and a paid Smile plan.

1. In Judge.me, go to **Settings > Integrations > Smile.io** and click **Connect**.
2. Optional: check **Flexible review rewards** to give different points for photo and video reviews. It saves as soon as you check it.
3. In Smile, go to **Integrations**, click the **Judge.me** card, then **Connect**.
4. In Smile, go to **Program > Points** and click **Add ways to earn**.
5. Under **Smile Apps**, click **Write a Product Review**, enter the **Earning value** and click **Create**.
6. With flexible rewards on, repeat for **Leave a Photo Review** and **Leave a Video Review**.

![Judge.me’s Flexible review rewards checkbox, which awards different loyalty point amounts for text, photo and video reviews](/blog/judgeme/judgeme-loyalty-rewards-1.webp)
*Image: Judge.me help center.*

With flexible rewards on, Judge.me waits up to 5 minutes before sending a review without a video, so an upload in progress still counts. If no Smile customer has the reviewer’s email, no points are added.

## Set up LoyaltyLion

The [LoyaltyLion article](https://judge.me/help/en/articles/8434718-integrating-with-loyaltylion-to-reward-reviews-with-loyalty-points) says you need Judge.me Awesome and LoyaltyLion’s Classic plan or higher.

1. In LoyaltyLion, go to **Manage > Rules > Create new rule** and choose **Custom rule**.
2. Set **Identifier** to “judgeme_review” and enter the **Points**.
3. Pick an **Approval method**: **Immediate**, or **Trigger** to hold points until you approve them. Set a **Limit**, then click **Create rule**.
4. Under **Manage > API keys**, click **Create API key**, name it “Judge.me”, select **read_customers** and **write_customers**, click **Create** and copy the key.
5. In Judge.me, go to **Settings > Integrations > LoyaltyLion** and select **Enable LoyaltyLion**. If you send Judge.me coupons, click **Continue** in the **Disable Judge.me coupons** message.
6. Paste the key into **LoyaltyLion API key**, add a **LoyaltyLion Site ID** if you run several sites, and click **Save**.

![Judge.me’s LoyaltyLion settings with the LoyaltyLion API key and optional LoyaltyLion Site ID fields](/blog/judgeme/judgeme-loyalty-rewards-2.webp)
*Image: Judge.me help center.*

To stop, select **Disabled** on the same page and click **Save**. New reviews stop earning, and Judge.me coupons resume if they’re enabled.

## Incentivized reviews: what the docs say

- **No rating-based rewards.** The coupons article says Judge.me removed the option to reward only 4- or 5-star reviews to comply with Shopify’s Product Review Policy.
- **Google Shopping tags them.** The [Google Shopping article](https://judge.me/help/en/articles/13845576-syncing-product-reviews-to-google-shopping) says the `is_incentivized_review` attribute covers rewards such as a discount, gift card or points, and can’t be edited or removed.
- **Transparency badges.** Per the [badges article](https://judge.me/help/en/articles/11136451-review-transparency-badges), reviews that qualify for a Judge.me coupon are marked incentivized automatically. You can mark any other review from **Reviews** with the three-dot menu and **Mark review as incentivized**. The article doesn’t say loyalty-point reviews are marked for you, so check yours.
- **On the Judge.me Reviews Site**, discount-rewarded reviews carry a badge reading “Review rewarded with discount on future purchases”, per [this FAQ](https://judge.me/help/en/articles/8288666-can-businesses-give-rewards-for-submitting-a-review).

The badges article links these tools to FTC guidelines and other consumer protection laws. That’s Judge.me’s framing, not legal advice; check the rules where you sell.

## Mistakes to avoid

- **Running coupons and points by accident.** Smile, LoyaltyLion, Flits, Beans and Yotpo Loyalty switch Judge.me coupons off. Dollarback and Essential Loyalty don’t, so one review can earn both.
- **Leaving the coupon banner on.** With Smile or LoyaltyLion, turn off **Show coupon in smart review request emails** in **Settings > Coupons**, and mention points in your email text instead.
- **Expecting old reviews to earn.** Imported reviews never qualify, and Love Loyalty and Amplify only count reviews made after setup.
- **Assuming the publish rule.** Smile and LoyaltyLion don’t need a published review, but Essential Loyalty only rewards published ones.

## How Dana set it up

Dana upgraded to Awesome, connected Smile, and turned on **Flexible review rewards** so photo and video reviews earn more. She set **Who can receive coupons** to **Only verified buyers**, turned off the coupon banner, and added a line about points to her [review request email](/blog/judgeme-review-request-emails). For ideas on point values, see our [earning rules guide](/blog/shopify-loyalty-points-earning-rules).

## FAQ

### Can I reward reviews on Judge.me’s Free plan?

Yes, through integrations with a Free badge, like Joy, Appstle Loyalty, Dollarback or Rise. Judge.me coupons, Smile and LoyaltyLion need Awesome.

### Do reviews have to be positive to earn points?

Not for Judge.me’s own checks. It removed rating-based coupon conditions to comply with Shopify’s Product Review Policy, and the Smile and LoyaltyLion checks don’t use the star rating. Rules you build inside another app are that app’s settings, so review them too.

### Can photo reviews earn more?

Yes. Smile’s **Flexible review rewards** sends photo and video reviews as separate activities, and Love Loyalty offers bonus points for them.

### Does a customer need a loyalty account?

For Smile, yes: no points are added if no Smile customer has that email. Amplify’s article says its rewards apply whether or not the customer has a store profile.

**Related:** [Shopify Photo Reviews: Judge.me Photos, Videos, Coupons](/blog/judgeme-photo-video-reviews) · [Shopify Loyalty Programs: The Complete Guide](/blog/shopify-loyalty-programs-guide) · [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
