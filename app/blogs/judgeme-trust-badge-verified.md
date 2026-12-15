---
title: "Judge.me Trust Badge and Verified Reviews Explained"
description: "How Judge.me verified reviews work: confirmation emails, Verified labels, review transparency badges, the Trust Badge, Trust Certification and badge downloads."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Verified Reviews", "Trust Badge", "Product Reviews", "Shopify Apps"]
keywords: ["judge.me verified reviews", "judge.me trust badge", "review transparency badge", "how judge.me verifies reviews"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-trust-badge-verified.webp"
    alt: "Poster-style cover for Judge.me Trust Badge and Verified Reviews Explained"
---

Judge.me verified reviews carry a **Verified** label that the app applies on its own, and you can’t add it by hand. That label feeds the Trust Badge, Trust Certification and the transparency badges shoppers see on each review. This guide explains how each piece works, what earns it, and how to use your badge outside the store.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Some of her reviews show **Verified** and some don’t, and she can’t see why. She also wants a badge she can print on bag inserts and wholesale line sheets. Our [Judge.me moderation guide](/blog/judgeme-manage-reviews) has a short summary of verification. This post goes deeper.

## How Judge.me verified reviews work

The [verified reviews article](https://judge.me/help/en/articles/8376284-verified-reviews) and [how we verify reviews](https://judge.me/help/en/articles/8287248-how-do-we-verify-reviews) list the sources. Verification is automatic, and Judge.me says it doesn’t mark reviews verified manually.

| Verified | Not verified |
| --- | --- |
| Judge.me review request emails | Imports from spreadsheets, AliExpress, Amazon (extension) or Etsy (JSON or Shuttle) |
| Klaviyo review requests through the official integration | Widget, QR code or link reviews the customer didn’t confirm |
| Shopify customer accounts | WhatsApp via Reviewbit |
| SMS requests via ConvertWay | The public Judge.me Reviews site |
| Widget, QR code and link reviews the customer confirms | Google Business Profile syncs |
| Etsy sync and Shop app syncs | |
| Loox, Yotpo or Stamped migrations linked in metaobjects to a **Customer ID**, **Order ID** and **Product ID** | |

Editing a review, or reverting an edit, doesn’t change its status. Status depends on the link to an order, not the text.

## Review confirmation emails

Reviews customers submit themselves are web reviews. The [review confirmation emails article](https://judge.me/help/en/articles/14167848-review-confirmation-emails) explains the check. Judge.me emails the reviewer a link from **support@judge.me**, even if you set up a custom sender. Clicking it proves they own the inbox. If they’ve bought from your store before, the review is verified. That article, the newest on this topic, says the purchase can be of a different product. A customer record with no orders isn’t enough.

To choose when the email goes out (Free plan):

1. In Judge.me, go to **Settings > Collection flow**.
2. Under **Verification process for reviews from widgets, QR codes and links**, open **When to confirm customer email to verify reviews**.
3. Pick **After review is submitted**, **Before review is submitted** or **Don’t verify**.
4. Click **Save**.

With **After review is submitted**, Judge.me only sends the link if the reviewer looks like a real buyer. For example, they’ve bought from you, or they’ve had a verified buyer review before. With **Don’t verify**, web reviews stay unverified even from real customers. You can’t resend the email yourself, so ask Judge.me support. Editing the template text is an Awesome feature under **Settings > Email templates > Review confirmation**.

## Review transparency badges

The [transparency badges article](https://judge.me/help/en/articles/11136451-review-transparency-badges) (Free) adds a source label to each review. In the new Review Widget:

1. Go to **Settings > Widgets > Review Widget**.
2. In the **Reviews section**, open **Customize** and scroll to **Transparency settings**.
3. Click **Manage review source tags**.
4. Under **Review transparency badges**, check **Show all (Recommended)** or pick badges one by one.
5. To link Judge.me’s Review Authenticity page, check **Show review collection policy information** under **Review collection policy**.
6. Click **Save**.

The badges include **Review collected via store invitation**, **Review collected from another provider**, **Review collected from a store visitor**, the Etsy, Google and Shop App labels, and **Review earned a reward for future purchase**. With that last badge on, reviews that qualify for a coupon are marked incentivized automatically. You can also mark one yourself from **Reviews** with **Mark review as incentivized**.

If you gave someone the product, use **Mark as received for free**, up to 100 reviews at a time. That badge shows even when other badges are hidden, and Judge.me sends those reviews to Google Shopping and Meta as incentivized. Carousels, the Review Snippets widget and pop-ups don’t show transparency badges.

## The Judge.me Trust Badge

The [Trust Badge](https://judge.me/help/en/articles/15281873-trust-badge) (Free) shows your average from published verified reviews and their count, next to the **Judge.me Reviews** logo. Clicking it opens a modal with the rating spread, an AI summary written only from verified reviews, sentiment keywords and verified customer photos.

1. Go to **Settings > Widgets > Judge.me Trust Badge** and toggle it on. You need at least 1 published verified review.
2. In the pop-up, check **Update widgets** if you want the Cards, Testimonials or Videos Carousel or Reviews Grid to use it too.
3. Click **Save**, and make sure the Judge.me app embed is on.
4. Click **Add to your storefront** for the home page, or add the **Trust Badge** block from **Apps** in the theme editor.

You can set **Structure**, **Color** and **Star**. The counts can’t be edited, and the badge and modal are English only. Vintage themes use **Generate Liquid code** instead. Our [page builders guide](/blog/judgeme-page-builders) covers Vintage themes.

![Judge.me Trust Badge modal on Judge.me’s demo store showing the CERTIFIED label, verified rating breakdown and the four certification checks](/blog/judgeme/judgeme-trust-badge-verified-1.webp)

*Image: Judge.me help center.*

## Trust Certification

[Trust Certification](https://judge.me/help/en/articles/16040877-trust-certification-in-the-trust-badge) (Free) adds **CERTIFIED** to the badge. There’s nothing to switch on. Once you have 5 verified reviews, Judge.me checks four pillars:

- **Transparent review practices:** at least 95% of verified reviews are published.
- **Offers secure payment methods:** recent orders used a gateway with a chargeback or dispute path. Cash on delivery or bank transfer alone doesn’t count.
- **Transparent shipping and refund policy:** both policies cover the basics.
- **Verified store history:** at least 3 months trading, in good standing.

It’s all or nothing: three out of four shows no mark. If a pillar slips, you keep the mark for 7 days. If verified reviews drop below 5, you keep it for up to 30 days. The **Trust Badge card** on Judge.me’s Home page shows statuses such as **Pending**, **At risk** and **Not certified**. After fixing a policy in Shopify, click **Recheck** on that tile, because changes aren’t picked up automatically. If a tile says **Pending - access revoked**, click **Update permissions** on the Trust Badge settings and approve them in Shopify.

## Using the Trust Badge outside your store

The [outside-your-store article](https://judge.me/help/en/articles/17769865-using-your-trust-badge-outside-your-store) (Free) lets you download a copy for emails, ads, social posts, slides and print.

1. Go to **Settings > Widgets > Judge.me Trust Badge** and click **Download badge**.
2. Pick **Structure**, **Color**, **Star color** and a **Layout** of **Wide** or **Narrow**.
3. Choose **PNG for web**, **PNG high resolution**, **SVG** or **All formats (.zip)**.
4. Click **Download badge**.

The file shows your rating and the month you downloaded it. It doesn’t update, so download a new one when your rating changes. Don’t crop the month line, recolor it, change the numbers or add **CERTIFIED**. If you lose certification, stop using old files that say **CERTIFIED**. On your store, use the live badge, not the file. All use falls under the Trust Badge license in Judge.me’s terms. For her bag inserts, Dana picked **Narrow** and **PNG high resolution**.

## What the docs say about regulation

We can’t give legal advice, but here’s what the help center states. The transparency badges article says the badges help you follow FTC guidelines and other consumer protection laws on review transparency. The [account suspension policy](https://judge.me/help/en/articles/11389219-judge-me-account-suspension-policy-and-fraud-prevention-procedures) lists review manipulation as grounds for investigation and says its fraud policies consider FTC and EU directives. The [EU AI Act article](https://judge.me/help/en/articles/17033233-labelling-ai-written-text-for-the-eu-ai-act) says Judge.me adds a hidden machine-written label to AI text such as review summaries and suggested replies. Customer reviews are never labelled. Ask your own counsel what applies to your store.

## Mistakes to avoid

- **Choosing Don’t verify.** Web reviews then can’t be verified at all.
- **Hiding too many verified reviews.** More than 5% hidden fails the review practices pillar.
- **Expecting imports to count.** Spreadsheet and marketplace imports stay unverified, so they don’t feed the Trust Badge. See our [import guide](/blog/judgeme-import-reviews).
- **Editing a downloaded badge.** The docs list cropping, recoloring and adding **CERTIFIED** as edits the license doesn’t allow.
- **Leaving free products unmarked.** Use **Mark as received for free** so the badge shows.

## FAQ

### Can I mark a review as verified myself?

No. Judge.me says verification is only automatic.

### Why isn’t my CERTIFIED mark showing?

Check that all four pillars are met and you have 5 verified reviews. The storefront can take a few minutes to update.

### Is the Trust Badge free?

Yes. The Trust Badge, Trust Certification and badge downloads are all on the Free plan.

### Do transparency badges show everywhere?

No. Carousels, the Review Snippets widget and pop-ups don’t show them.

**Related:** [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
