---
title: "Shopify Store Reviews With Judge.me: Links and QR Codes"
description: "Collect Shopify store reviews with Judge.me: review links, QR codes, manual and CSV requests, customer segments, Shopify Bundles, Shop sign-in and custom questions."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Store Reviews", "QR Codes", "Shopify Apps", "Tutorial"]
keywords: ["shopify store reviews", "collect reviews with qr code", "review link shopify", "web reviews"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-store-reviews.webp"
    alt: "Poster-style cover for Shopify Store Reviews With Judge.me: Links and QR Codes"
---

Shopify store reviews tell shoppers what it’s like to buy from you: delivery, support and the site itself, not just one product. Judge.me collects them next to product reviews, and it gives you several ways to ask beyond the automatic email: review links, QR codes, manual and CSV requests, and customer segments. This guide covers each one, plus Shopify Bundles reviews, Sign in with Shop and customizing the review form.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s offline customers

Dana runs Ridgeline Roasters, a US coffee store. She also sells bags at a weekend farmers’ market through Shopify POS, and she ships wholesale orders she takes over the phone. Neither group gets Judge.me’s automatic review emails, and her product pages say nothing about her fast shipping. She wants store reviews, and a way to reach every customer.

## Store reviews vs product reviews

A product review is about one item and shows on that product’s page. A store review is about the whole experience. The [store reviews article](https://judge.me/help/en/articles/8384957-collecting-and-displaying-store-reviews) lists these ways to collect them:

| Method | Plan |
| --- | --- |
| Prompt after a product review (**Request store review after product review is submitted**) | Free |
| **Shop review** block in a Custom styling review request email | Awesome |
| Store review block in confirmation, reply, media reminder, Q&A, coupon and referral emails | Awesome |
| Store review link and QR code | Free |
| Fallback store request for orders with custom items or removed products | Free |

To show store reviews on the Free plan, use the Reviews Carousel (up to 15) or the Cards, Testimonials or Videos Carousel (up to 30). You can also enable **Show store reviews** in the product page Review Widget block (new version). On Awesome, the Happy Customers widget and Floating Reviews Tab show store and product reviews together. Our [Shopify reviews widget guide](/blog/judgeme-review-widgets) compares them.

## Turn on the post-review store prompt

1. In your Judge.me admin, go to **Settings > Widgets > Write a Review**.
2. In the **Flow** section, find **Post review submission**.
3. Check **Request store review after product review is submitted**.
4. Click **Save**.

The [review form article](https://judge.me/help/en/articles/11419250-customizing-your-review-form) says this prompt works with every channel and both review forms.

## Collect Shopify store reviews with links and QR codes

Both tools are on the Free plan and live in one place. Per the [QR code article](https://judge.me/help/en/articles/9685536-collecting-reviews-using-a-qr-code) and the [review link article](https://judge.me/help/en/articles/11994357-collecting-reviews-using-a-review-link):

1. Go to **Settings > Request reviews > Links, QR codes and point of sale review collection**.
2. Optionally, pick a QR **Color** in **QR code styling** (Black, Golden, Green, Grey or Navy) and click **Save**.
3. Choose a section:
   - **Product review collection link:** search for one product.
   - **All products page link:** shoppers pick the product themselves.
   - **Store review collection link:** for a store review.
4. Click **Download PNG** for the QR code, or **Copy link to clipboard** for the link.

The help center suggests QR codes for parcel inserts, in-store displays and event handouts. It suggests links for support follow-ups, newsletters and launches. For Shopify POS receipts, go to **Point of Sale > Settings > Receipts > Footer** in Shopify. Enable **Custom QR code** and paste the all-products or store review link. That’s how Dana reaches her market customers.

Two things to know. First, links and QR codes are public: anyone can submit a review, even without buying. Second, those reviews are only verified once the customer confirms an email that matches an order for the product. Store review links always open Judge.me’s hosted page. To send a link in another language, add `&template_locale=xx` to the URL, with the language code in place of xx.

## Send manual and CSV review requests

For orders outside Shopify, use **Settings > Request reviews**, then **Get started** next to **Request reviews from customer segments or lists**. Both options below are on the Free plan.

**One customer** ([manual request article](https://judge.me/help/en/articles/8385008-adding-a-review-request-manually)):

1. In **Customer selection**, choose **Enter customer details**.
2. Choose **Enter a customer email manually** and fill in the name, email and **Order fulfillment date**.
3. Pick a **Type of review**: **Product review only**, **Product review then store review** or **Store review only**.
4. Choose **Same as automatic requests** or **Pick a template**, then click **Schedule request**.

The email goes out after 10 minutes, or you can use **Send request now**.

**Many customers** ([CSV request article](https://judge.me/help/en/articles/8380091-adding-review-requests-manually-using-a-csv-file)): copy Judge.me’s CSV template. Fill in **reviewer_name**, **reviewer_email**, **product_id** or **product_handle**, and **fulfilled_at** as dd/mm/yyyy. Then choose **Upload a spreadsheet file with order history**. Each row sends one email. Uploading the same file again within an hour is blocked, and customers who already reviewed the product are skipped.

Manual and CSV requests don’t trigger Klaviyo review events. They send with Judge.me templates.

## Request reviews from customer segments

On Awesome, the [segments article](https://judge.me/help/en/articles/15350802-request-reviews-from-customer-segments) lets you pick an **Audience** from the last 12 months: **Customers who have never left a review** or **Customers who left a 5-star review**. Each customer is asked about their most recent fulfilled order only. Your request frequency limit still applies. Judge.me emails a report about 10 minutes later, and that email is the only record of the run.

## Reviews for Shopify Bundles

If you use Shopify’s Bundles app, the [Bundles article](https://judge.me/help/en/articles/13671134-collecting-and-displaying-reviews-for-shopify-bundles) explains how to turn on **Bundle sync and review settings** in **Settings > Bundles** (Awesome). You then choose **Request reviews for bundle**, **Request reviews for bundled products** or both. **Display bundled product reviews on the bundle page** shows component reviews on the bundle page with product thumbnails. If component requests show “Skipped, bundle review settings disabled”, turn on requests for bundled products.

## Sign in with Shop

The [Shop sign-in article](https://judge.me/help/en/articles/15860057-signing-in-with-shop-to-write-reviews) describes a Free option. Go to **Settings > Widgets**, click **Customize** on the **Review Widget**, then open **Widget header**. Check **Show the Sign in with Shop option**. Shoppers can then choose **Continue with Shop** instead of typing their name and email, and no confirmation email is needed. Per that article, a review gets the verified buyer badge if the Shop account email belongs to someone who has bought from your store. The setting also covers the Ask a question form and the Happy Customers widget.

For web reviews in general, the [web reviews article](https://judge.me/help/en/articles/11960176-collecting-web-reviews) lets you limit who sees the **Write a review** button. Under **Settings > Collection flow**, the **Who can see a button to write reviews in widgets** options are **Everyone (no restrictions)**, signed-in Shopify customers, or **No one**.

## Customize the review form and add custom questions

In **Settings > Widgets > Write a Review**, the Free plan lets you:

- Turn on **Enable quick star ratings** and **Ask for review title**.
- Allow images and videos: up to 5 images and 1 video per review.
- Switch **Form theme** between **Multi-step** and **Compact**.
- Check **Ask reviewer to review other products in the order**.

Text changes and most custom colors are Awesome features. An email address is always required.

[Custom questions](https://judge.me/help/en/articles/8420790-collecting-more-insights-with-custom-questions) (Awesome) add questions such as fit or how likely someone is to recommend you. Go to **Write a Review > Custom questions** and click **Create template**. Then choose **Tagged products**, **Products without tags** or **Store reviews**, and select **Activate**. Answers can be public or kept internal with **Hide answers from widgets**. You can have up to 10 templates.

![Judge.me custom questions template settings with Activate selected and options for tagged products, products without tags or store reviews](/blog/judgeme/judgeme-store-reviews-1.webp)

*Image: Judge.me help center.*

Dana added a store-review template with one question: “How did your coffee arrive?” Now her answers show whether her new packaging works.

## Tips from the docs

- **Use the external form for multi-language stores.** The help center recommends it, because it matches the email’s language automatically.
- **Don’t use the Legacy styling email template with the external form.** It can show placeholder text instead of labels.
- **Check for a duplicate Review Widget** if shoppers see “This field is required” after filling in the form.
- **Deleting a custom questions template** also deletes its answers, and that can’t be undone.
- **Mark incentivized reviews.** If a “review and win” link campaign offers rewards, see our [Judge.me moderation guide](/blog/judgeme-manage-reviews) for transparency badges.

To track how many orders turn into reviews, see [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics).

## FAQ

### Are Judge.me store reviews free?

Yes. Store reviews, the post-review prompt, links and QR codes are on the Free plan. The email blocks and Happy Customers widget need Awesome.

### Can anyone leave a review through my QR code?

Yes. The help center says QR codes and links are public by design, but unconfirmed reviews aren’t verified.

### Can I request reviews for POS or phone orders?

Yes. Add them one at a time or upload a CSV, and put the review link on POS receipts.

### Do manual requests use my Klaviyo flow?

No. They send with Judge.me templates and don’t trigger Klaviyo review events. See our [Klaviyo and Shopify Flow guide](/blog/judgeme-klaviyo-shopify-flow).

### Where do I see store reviews?

In your Judge.me admin, under **Reviews > Store Reviews**.

**Related:** [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify) · [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails) · [Shopify Photo Reviews: Judge.me Photos, Videos, Coupons](/blog/judgeme-photo-video-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
