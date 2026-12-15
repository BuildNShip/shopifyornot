---
title: "Manage Reviews on Shopify With Judge.me Moderation"
description: "Manage reviews on Shopify with Judge.me: auto-publish rules, hiding with a reason, tags and pinning, public and private replies, verified badges and fake reviews."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Moderation", "Verified Reviews", "Shopify Apps", "Tutorial"]
keywords: ["manage reviews on shopify", "respond to negative reviews shopify", "verified reviews shopify", "judge.me moderation"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-manage-reviews.webp"
    alt: "Poster-style cover for Manage Reviews on Shopify With Judge.me Moderation"
---

Once reviews start arriving, you need a way to manage reviews on Shopify: deciding what publishes, replying, organizing the good ones and handling the occasional fake. Judge.me has tools for all of this, and its help center is clear about what you can’t do, such as deleting a customer’s review.
We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s first two-star review

Dana runs Ridgeline Roasters, a US coffee store. After a heat wave delayed a shipment, she got her first two-star review: “Beans arrived stale.” Her first instinct was to hide it. Her second was to find out what Judge.me actually allows, and what would look honest to the next shopper.

## How review statuses work

According to the [publishing and hiding article](https://judge.me/help/en/articles/8368681-publishing-and-hiding-reviews), every review has one of four statuses:

- **Published:** live on your store.
- **Pending** (also called **To Curate**): waiting for you. It isn’t shown until you publish it, or until it publishes itself after 14 days.
- **Hidden:** not shown, and left out of your ratings, counts and Star Rating Badge.
- **Archived:** hidden and moved to the **Archive** tab.

By default, new reviews publish automatically. The help center opens by saying that publishing all reviews, negative ones included, shows shoppers your brand values honesty.

## Set moderation rules to manage reviews on Shopify

To moderate everything by hand (Free plan):

1. In your Judge.me admin, go to **Settings > Publishing and moderation**.
2. In **Auto-publish reviews**, open **Auto-publish criteria**.
3. Select **Manually moderate all incoming reviews**.
4. Click **Save**.

On the Awesome plan, you can keep **Automatically publish new reviews** on and add rules. Reviews that don’t meet them become **Pending**:

- **Review rating:** for example **At least 3 stars**.
- **Review sentiment (Beta):** **Neutral or positive** or **Positive only**. Sentiment rules only apply when your store’s primary language is English.
- **Review verification:** **Verified reviews only**.
- **Reviews with photos and videos:** **Only reviews without photos or videos**.

The 14-day rule matters here. The help center says that to comply with Shopify’s regulations, pending reviews you don’t moderate within 14 days publish automatically, and pending reviews can’t be hidden automatically. So a rating rule doesn’t quietly bury low-star reviews. It only gives you two weeks to look at them first. Judge.me “strongly” encourages publishing all valid reviews quickly.

The Awesome plan also adds an [automatic spam filter](https://judge.me/help/en/articles/8370219-automatic-spam-filter). Turn it on with **Filter out spam reviews and questions** in the **Review restriction** section. It checks only new web reviews and questions, and sends flagged ones to a **Spam** tab, where **Not Spam** restores them.

To censor swear words or personal details, or block known spam emails, see [Judge.me Profanity Filter, PII Censoring and Blocklists](/blog/judgeme-profanity-filter-blocklist).

## Hide, archive or delete: what’s allowed

Hiding is on the Free plan, but you must pick a reason. The help center says this is to align with review transparency policies and consumer protection laws. The reasons are: Fake, Duplicated review, Spam, Unrelated to the product, Legal reasons, Inappropriate language, Foreign language, Contains private information, and False or misleading. “I don’t like it” isn’t on the list.

1. Go to **Reviews** and find the review.
2. Open the status dropdown.
3. Select a reason. The review becomes **Hidden** with that reason.

Deleting is narrower, per the [deleting reviews article](https://judge.me/help/en/articles/8368409-deleting-reviews). You can permanently delete only imported reviews, such as test imports or duplicates. Reviews customers wrote can only be deleted by the customers themselves, from the Judge.me Reviews site. Reviews synced from the Shop app can’t be hidden, archived or deleted at all.

Hiding has knock-on effects. Hiding or archiving verified reviews may lower your Transparency medal, and publishing unverified reviews may affect your Authenticity medal. Hidden reviews still go to Google Shopping: the help center says the Product Ratings feed includes reviews from eligible sources whatever their status.

## Reply publicly or privately

The [replying to reviews article](https://judge.me/help/en/articles/8375131-replying-to-reviews) covers both options, and both are on the Free plan.

**To reply publicly:**

1. Go to **Reviews** and click **Reply** on the review.
2. Make sure **Publicly in widgets** is selected.
3. Write your response, then click **Send reply**.

Public replies show under the review in the Review Widget, Happy Customers widget and Floating Reviews Tab, and they sync to the Shop app. They aren’t included in the Google Shopping feed. The customer gets a reply notification email if you’ve enabled **Notify reviewer about new replies**.

**To reply privately:** select **Privately by email** in the same pop-up, add a subject and message, then click **Send reply**. Private replies send immediately and can’t be unsent or edited.

On Awesome, an AI reply is drafted when the pop-up opens, with a **Tone of Voice** you can change.

Dana replied publicly, apologized for the delay, and explained her new insulated packaging. She also emailed the customer privately with a replacement offer.

### Before and after a negative review

Two Free-plan tools help here:

- **A help screen before a low rating.** In **Settings > Widgets > Write a review > Flow settings**, check **Show a help screen before a negative review is submitted**. Set **Negative review condition** to 1, 2 or 3 stars or less. Shoppers see a **Contact us** button that opens an email to your support address. They can still go on and submit their review. The [help screen article](https://judge.me/help/en/articles/12136303-offering-a-contact-us-option-before-a-negative-review-is-submitted) notes that this exposes your notification email in the widget script.
- **Ask for an update.** After you fix the problem, use **Ask customer to update review** from the 3-dot menu. The customer can then edit their own rating and text ([update request article](https://judge.me/help/en/articles/8368457-asking-customers-to-update-their-reviews)).

You can [edit a review](https://judge.me/help/en/articles/8370197-editing-reviews) yourself only lightly. Body edits are limited to 30 characters of difference. For reviews collected through Judge.me, you can’t change the name, rating or date. The reviewer is emailed and can revert your edit.

If your team works in Gorgias or Tidio, see [Judge.me Reviews in Gorgias, Tidio and AI Chat Agents](/blog/judgeme-helpdesk-ai-chat).

## Organize with tags, featuring and pinning

The [tags article](https://judge.me/help/en/articles/14841392-managing-reviews-with-tags) explains that featuring and pinning now run through tags (Free plan):

1. In **Reviews**, click **Add tags** on a review.
2. Select **Feature review** or **Pin review on the Reviews Widget**, or create a custom tag.
3. Click **Save**.

Pinned reviews sit at the top of the Review Widget, up to 5 per product, whatever the sort order. Featured reviews feed carousels, the Reviews Grid and the Pop-up when those are set to featured or manual selection. Custom tags such as **Needs follow-up** help you filter the dashboard.

To share reviews across similar products, move a review to the right product or change how dates show, see [Organize Judge.me Reviews: Product Groups, Moves, Dates](/blog/judgeme-organize-reviews).

## Verification and trust

The [verified reviews article](https://judge.me/help/en/articles/8376284-verified-reviews) says Judge.me marks reviews **Verified** automatically. Reviews from its review request emails are verified, and so are Klaviyo integration requests and Shopify customer accounts. Web, QR code and review link reviews are verified once the customer confirms their email and has bought from your store before. The newer [review confirmation emails article](https://judge.me/help/en/articles/14167848-review-confirmation-emails) says that purchase doesn’t have to be the product they reviewed. Imported reviews, including spreadsheet, AliExpress and Amazon imports, aren’t verified. Judge.me doesn’t mark reviews as verified by hand, and editing a review doesn’t change its status.

![Judge.me Review Widget from Judge.me’s demo store showing review cards with Verified badges and review source labels](/blog/judgeme/judgeme-manage-reviews-1.webp)

*Image: Judge.me help center.*

[Review transparency badges](https://judge.me/help/en/articles/11136451-review-transparency-badges) (Free) label each review’s source, such as **Review collected via store invitation** or **Review collected from another provider**. They can also add a **How reviews are collected?** link. The help center says this helps you follow FTC guidelines. If you give coupons for reviews, mark those reviews as incentivized. If you gave someone the product free, use **Mark as received for free**. More on collecting reviews this way is in our [photo and video reviews guide](/blog/judgeme-photo-video-reviews).

For more on confirmation emails, transparency badges and the Trust Badge, see [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified).

## What Judge.me says about fake reviews

Judge.me’s [account suspension policy](https://judge.me/help/en/articles/11389219-judge-me-account-suspension-policy-and-fraud-prevention-procedures) lists review manipulation or fabrication as grounds for investigation, alongside spam, phishing and excessive review requests. It describes AI checks on email templates and rate limits based on a store trust score. Penalties range from pausing review requests to suspending or ending the account. When fraud is confirmed, Judge.me reports the merchant to Shopify.

## Mistakes to avoid

- **Letting pending reviews pile up.** After 14 days they publish anyway, so check **To Curate** regularly.
- **Clicking the “Hide review” heading.** It does nothing. Choose a reason under it.
- **Expecting hidden reviews to disappear instantly.** Changes can take up to 5 minutes to show on your store.
- **Hiding verified reviews to tidy your rating.** It may lower your Transparency medal, and the reasons list is built for genuine problems.
- **Assuming you can verify a review by hand.** Verification is automatic only.

For what the FTC’s fake reviews rule means for a Shopify store, see the honest reviews section of our [Shopify product reviews guide](/blog/shopify-product-reviews-guide).

## FAQ

### Can I delete a bad review in Judge.me?

Only imported reviews can be deleted. Customer-written reviews can be hidden or archived with a reason, and only the customer can delete their own.

### Can I auto-hide low-star reviews?

No. Rating rules on Awesome send reviews to **Pending**, and pending reviews publish after 14 days unless you act.

### Do my replies show on Google Shopping?

No. The help center says store replies aren’t part of Google’s review data format.

### How do I get the Verified badge on more reviews?

Collect through Judge.me’s review requests, confirmed web reviews or Shopify customer accounts. See our [review request email guide](/blog/judgeme-review-request-emails).

### Can customers change their review after I fix the issue?

Yes. Send **Ask customer to update review**, or they can edit it from their Judge.me profile at any time.

**Related:** [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails) · [Shopify Store Reviews With Judge.me: Links and QR Codes](/blog/judgeme-store-reviews) · [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
