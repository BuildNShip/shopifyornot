---
title: "Judge.me Review Email Templates: Design, Variables, Tests"
description: "Customize your Judge.me review email template: Smart vs Custom styling, Email styling, variables, tone of voice, languages, product add-ons and A/B tests."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Request Emails", "Email Templates", "Product Reviews", "Shopify Apps"]
keywords: ["judge.me review email template", "customize review request email", "judge.me email variables", "review email a/b test"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-review-email-templates.webp"
    alt: "Poster-style cover for Judge.me Review Email Templates: Design, Variables, Tests"
---

The review request is the email that does most of the work in Judge.me, so its design and wording matter. This guide covers every part of the Judge.me review email template: the two template types, shared Email styling, variables, tone of voice, per-step and per-product templates, languages, product recommendations, and the two ways to test versions against each other.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

**Which app this is about.** These are the review request emails inside Judge.me Reviews. The separate Judge.me Email app, with its own newsletters and segments, is covered in [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns). When and how often requests go out lives in [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her requests still use the default wording, and she wants them to sound like her brand, show her logo, and ask for a store review after the product review. She’s on the Awesome plan, but we’ll flag what’s free.

## Smart vs Custom: pick your Judge.me review email template

Both types live under **Settings > Email templates** in **Review request and reminder emails**, from the **Create** dropdown.

| | Smart styling | Custom styling |
| --- | --- | --- |
| Editor | Form fields, one place for request and reminder | Drag-and-drop blocks, desktop only |
| Look | Follows global **Email styling** | Its own layout, colors and blocks |
| A/B testing (legacy tool) | Not supported | Supported |
| Optimize collection | Required | Not supported |
| Per-product templates | Yes, Awesome | No |
| Free plan edits | Type of review, email content, help text toggle | Preview text |

**Smart styling** ([article](https://judge.me/help/en/articles/11887051-customizing-your-review-request-emails-smart-styling-templates)):

1. Click **Create**, then **Create smart template**.
2. Under **Type of review**, pick **Product reviews only**, **Product reviews first, then store review**, **Store review only** or **Store review first, then product reviews**. If you include a store review, **Send a single request with multiple products** switches on automatically.
3. Open the **Initial request** or **Reminder** tab and set the **Review trigger** to “Stars”, “Button” or “In email form” (Awesome).
4. Edit the subject, preheader, title and content. On Free you can edit only the initial request’s content; the rest is Awesome.
5. Click **Save**.

The line telling customers how many days ago they bought is fixed on every plan. On Awesome, the ✨ sparkle icon or **Generate text** writes copy for you, up to 20 generations a day.

![Judge.me Write a review settings with the Type of review dropdown open](/blog/judgeme/judgeme-review-email-templates-1.webp)

*Image: Judge.me help center.*

**Custom styling** ([article](https://judge.me/help/en/articles/8385411-customizing-your-review-request-emails-custom-styling-templates)): click **Create**, choose **Create custom template**, then start blank or from **Modern**, **Colorful**, **Pet accessories**, **Dark theme** or **Default with Review Form (Classic)**. On Free you can change the **Preview text**; subject, layout, colors and blocks are Awesome. Blocks include **Picture**, **Text** (with **HTML mode**), **Button**, **Product review**, **Form (Classic)**, **Multi (Classic)**, **Shop review** and **Upsell**. The **Unsubscribe** block is required, or the template won’t save.

## Email styling: one look across all emails

[Email styling](https://judge.me/help/en/articles/11462070-personalizing-your-email-templates-with-email-styling) sits under **Settings > Email templates > Edit template styling**. It applies to Smart templates plus confirmation, reply, media reminder, Q&A, coupon and referral emails, but not to Custom or Legacy templates.

- **Store logo** (Free): under 1 MB, ideally 512 px wide.
- **Keep all email colors in dark mode** (Free).
- **Logo size**, **Alignment**, **Corner styling**, **Font**, custom **Colors** and **Footer text** (Awesome).

Click **Send sample email** to send a test to your admin notification addresses. If you submit a review through a sample, it shows as a verified “John Smith” review; hide it and Judge.me deletes it within about an hour.

## Judge.me email variables

[Variables](https://judge.me/help/en/articles/8385527-using-variables-in-your-review-request-emails) personalize text and subject lines:

- `{{ buyer_first_name }}`, `{{ buyer_name }}`: show “Customer” if no name is on file, always in English.
- `{{ product_title }}`, `{{ order_name }}`, `{{ shop_name }}`, `{{ n_days_ago }}`.
- `{{ smart_product_image }}`: the product image, or nothing if there isn’t one.
- `{{ bought_together_html }}`, `{{ most_reviewed_html }}`: six products to review.
- `{{ shop_review_href }}`, `{{ unsubscribe_href }}`: for links and buttons.

The advanced ones, such as `{{ random_products }}`, return raw data unless you wrap them in a loop; the article gives sample HTML.

## Tone of voice

[Tone of voice](https://judge.me/help/en/articles/8388144-email-tone-of-voice) offers **Friendly**, **Elegant**, **Direct** or **Custom**, in English only. The articles differ on plan: the tone article and Email styling say Awesome, while the Smart template article says the request’s tone is on Free for English. The pricing page lists tone of voice as “Free for some emails”. Applying a new tone to all emails wipes earlier text edits, so set tone before you write.

## Different templates per step and per product

**Request sequences** (Awesome, [article](https://judge.me/help/en/articles/8388105-using-different-templates-for-request-sequences)) apply to Custom templates. Build one each for “Initial Review Request” and “Reminder 1” to “Reminder 3”, click **Set as active** on each, and Judge.me uses the nearest template if one is missing.

**Per-product templates** (Awesome) apply to Smart templates. In **Settings > Request scheduling**, open **Per-product review request templates**, check **Send a different review request email per product** and choose a **Default template**. Then click **Assign products** inside each template. They don’t work if requests go through Klaviyo or Shopify Flow.

## Multi-language emails

[Multi-language emails](https://judge.me/help/en/articles/8385584-using-multi-language-emails-to-match-your-store-languages) (Awesome) send each customer the version matching the store language they ordered in. Publish the language in Shopify, then check **Enable multi-language emails** in **Settings > Language**. Smart templates have a **Currently editing in** dropdown; Custom templates need an “Any Language” default plus one duplicate per language. Product names follow your Shopify translations.

## Product recommendations

[Product recommendations](https://judge.me/help/en/articles/11829426-adding-product-recommendations-to-your-emails) (Awesome) add a **We think you’d like** block of up to 3 products. Check **Show product recommendations** under **Email add-ons** in each email, then pick **Bought together**, **Best selling**, **Most reviewed** or **Random selection** in Edit template styling. In confirmation, reply and media reminder emails, the block shows only after 4- or 5-star reviews.

## Review email A/B test options

Two tools, both Awesome, and they can’t run together:

1. **Legacy A/B testing** ([article](https://judge.me/help/en/articles/8385494-optimizing-your-email-design-with-a-b-testing)): **Create > Create A/B test**, set a **Stopping rule** by days or emails, and pick active templates. Judge.me picks templates at random, one test at a time. Compare results in **Reports**.
2. **Optimize collection** ([article](https://judge.me/help/en/articles/15804135-optimizing-your-review-request-email-content)): **Settings > Optimize collection > Email content**. Start from **Branded**, **Conversational**, **Personalized** or **A copy of the default**, edit the variant, and click **Start optimization**. Emails split evenly, and a **Winner** badge appears when one is statistically better. It tests only the initial Smart request, and per-product templates must be off.

![Judge.me Optimization in progress card showing a 50/50 split between Default and Variant with Apply buttons](/blog/judgeme/judgeme-review-email-templates-2.webp)

*Image: Judge.me help center.*

Dana starts a **Conversational** variant, since her bags already talk like a friend.

## Measuring results

The [monthly performance report](https://judge.me/help/en/articles/8384990-getting-monthly-performance-report-for-your-review-request-emails) emails revenue and orders from Judge.me, emails sent, reviews and average rating, once you have at least 2 verified reviews, $20 in Judge.me revenue and 1 order. Judge.me also tags links with source `judgeme` and medium `email`, so [Shopify’s sales reports](https://judge.me/help/en/articles/8385000-monitoring-judge-me-s-email-performance-via-shopify-marketing-api-integration) can show orders by campaign.

## Mistakes to avoid

- **Deleting the Unsubscribe block.** Custom templates won’t save without it.
- **Testing in Outlook only.** The docs say some clients strip styling, so logos and images can look huge.
- **Editing a Legacy template’s colors.** The docs note a known issue; switch to Smart.
- **Running two tests at once.** Only one optimization or A/B test runs at a time.
- **Leaving sample reviews up.** Hide the “John Smith” review.

## FAQ

### Can I edit the review email on the Free plan?

Partly. Free covers the Smart request’s body text and review type, and a Custom template’s preview text.

### Why don’t my Email styling colors apply?

Email styling doesn’t touch Custom or Legacy templates. Use a Smart template.

### Can I A/B test a Smart template?

Not with legacy A/B testing. Use **Optimize collection** instead.

### Do variables translate?

Product names follow your Shopify translations, but the “Customer” fallback is always English.

**Related:** [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails) · [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns) · [Translate Judge.me Reviews for a Multilingual Shopify Store](/blog/judgeme-translate-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
