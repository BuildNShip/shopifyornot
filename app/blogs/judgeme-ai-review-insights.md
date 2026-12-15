---
title: "Judge.me AI Review Insights and Summaries in Widgets"
description: "How the Judge.me AI review summary works in the Review Widget, Happy Customers Widget and Reviews Carousel, plus keywords, highlights, sentiment and topics."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "AI", "Product Reviews", "Review Widget", "Shopify Apps"]
keywords: ["judge.me ai review summary", "ai review insights shopify", "judge.me review topics", "ai product review summary"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-ai-review-insights.webp"
    alt: "Poster-style cover for Judge.me AI Review Insights and Summaries in Widgets"
---

Shoppers rarely read fifty reviews before buying a bag of coffee. The Judge.me AI review summary condenses recent reviews into a short paragraph, keyword chips with sentiment, and a quoted highlight, shown inside the widgets you already use. This guide covers the three places those AI review insights appear, what each needs, how Judge.me says it generates them, how to turn them on and off, and the free sentiment and topic tags you see in your admin.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

The standalone AI Reviews Summary Widget is covered in [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets). This post is about the AI features inside the Review Widget, the Happy Customers Widget and the Reviews Carousel.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her house blend has more than a hundred reviews, and many mention roast level and freshness. She wants a short summary above the reviews on that product page, and a way to see at a glance which reviews complain about shipping.

## Plans: what’s free and what isn’t

The help center is clear on gating:

| Feature | Where it shows | Plan |
| --- | --- | --- |
| AI product review summary, keywords and highlights | Review Widget (new version) | Awesome |
| AI review summary, keywords and highlights | Happy Customers Widget (new version) | Awesome |
| AI review summary | Reviews Carousel (Classic) | Awesome |
| Review sentiment and topics | Your Reviews dashboard only | Free |

The [Judge.me pricing page](https://judge.me/pricing) matches this: AI product review summary and AI review highlights and keywords are Awesome-only, while AI sentiment and topics are on both plans.

## How the Judge.me AI review summary is generated

Each article describes a slightly different input:

- **Review Widget** ([article](https://judge.me/help/en/articles/13002535-showing-ai-product-review-insights-in-the-review-widget)): once a product has at least 5 published reviews with body text, AI reads up to 100 of that product’s most recent published reviews, imports included. Rating-only reviews don’t count.
- **Happy Customers Widget** ([article](https://judge.me/help/en/articles/14623612-showing-ai-review-insights-in-the-happy-customers-widget)): AI reads up to 500 of the most recent published product and store reviews, imports included.
- **Reviews Carousel** ([article](https://judge.me/help/en/articles/9544270-showing-ai-review-summary-in-the-reviews-carousel)): with at least 5 published text reviews, AI reads up to 500 published reviews within a date range you pick.

From that, it writes a short summary in English and picks keywords from recurring topics (such as fit, quality or shipping). In the two widgets, keywords appear as up to 5 chips with a positive, neutral or negative marker, and highlights are short positive quotes from real reviews: one in the Review Widget, up to three in Happy Customers.

In the two widgets, insights refresh automatically every 30 days, and products that newly qualify join the next cycle. In the carousel, you regenerate the summary yourself, at most every 30 days.

![A Judge.me AI review summary headed “What customers think about the store”, with a summary paragraph, an AI-generated label and keyword chips](/blog/judgeme/judgeme-ai-review-insights-1.webp)

*Image: Judge.me help center.*

## Turn on AI review insights in the Review Widget

These work only in the new Review Widget. For its other settings, see [Customize the Judge.me Review Widget: Layout and Placement](/blog/judgeme-review-widget-customize).

1. Go to **Settings > Widgets > Review Widget**.
2. Open **Widget header** and scroll to **AI review insights**.
3. Check any of **Show product review summary**, **Show review keywords and sentiment** and **Show review highlights**.
4. Optionally check **Show summary text background**, or **Show sentiment markers in lighter colour** to make the green and red thumbs light grey.
5. Under **Text**, edit **AI product review summary title** (default “Customers say”, shared by the keyword section) or **Review highlights title**.
6. Click **Save**.

To turn a section off, uncheck it and save. If you re-enable the summary within 30 days, the same text returns.

![Judge.me review keyword chips such as Durability, Comfort and Size, each with a thumbs-up, neutral or thumbs-down marker under “Customers say”](/blog/judgeme/judgeme-ai-review-insights-2.webp)

*Image: Judge.me help center.*

Dana enabled the summary and highlights on her house blend first, since keywords matter less on a single-flavor product.

## Turn them on in the Happy Customers Widget

The steps are the same in **Settings > Widgets > Happy Customers Widget**, with **Show store review summary** in place of the product summary. The default title is “Customers say about this store”, edited in **AI store review summary title**. It needs the new version of the widget; see [Customize Judge.me Carousels and the Happy Customers Page](/blog/judgeme-carousel-happy-customers). If a block’s review type is **Current collection**, keywords don’t show there.

## Generate one for the Reviews Carousel

1. Go to **Settings > Widgets > Reviews Carousel (Classic)**.
2. Scroll to **AI review summary**.
3. Choose a date range and click **Generate summary**.

Judge.me then turns on **Show AI review summary**, and the summary and keywords appear at the bottom of the carousel under “What customers think about the store”. To remove it, uncheck **Show AI review summary** and save. This summary is English only.

## Limits that apply everywhere

The three articles share most of these:

- **You can’t edit** the summary, keywords or highlights, and the “Summarized and selected by AI from recent customer reviews” disclaimer is a fixed system label.
- **UK English** widgets get UK spelling in the summary, keywords and disclaimer. Switching between US and UK English regenerates them, at most once every 30 days.
- **Multi-language widgets** translate the summary and highlight; keywords show only when the widget is in English.
- **Product groups and cross-store syndication:** the summary and highlight use only that product’s or store’s own reviews, and keywords don’t show.

On the EU AI Act, Judge.me says it adds a hidden machine-written label to AI text such as summaries and highlights, with no setting to change. We cover that in [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance).

## Judge.me review topics and sentiment in your admin

Separate from the storefront, [Review sentiment and topics](https://judge.me/help/en/articles/14708276-review-sentiment-and-topics) (Free) tags every new or edited review using its title and body:

- **Sentiment:** **Positive**, **Neutral**, **Negative** or **No sentiment** (not enough text, such as rating-only reviews).
- **Topics:** up to 5 of **Product experience**, **Store experience**, **Packaging and delivery**, **Price and value** and **Returns and refunds**, shown as an “N topic(s)” badge you click to expand.

You can filter the Reviews dashboard by either. Each Monday, Dana filters by the **Packaging and delivery** topic and checks for red thumbs-down icons to catch shipping problems. The article warns the tags may not always be accurate, and you can’t edit or switch them off.

Sentiment can also drive auto-publishing on Awesome. That rule lives in moderation settings, covered in [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews).

## Mistakes to avoid

- **Expecting a summary on a new product.** The Review Widget needs at least 5 published reviews with text, and rating-only reviews don’t count.
- **Using the legacy widgets.** AI insights in the Review Widget and Happy Customers Widget need the new versions.
- **Hoping to fix a phrase.** Summaries can’t be edited; they change only on the next refresh.
- **Looking for keywords on grouped products.** They don’t show for product groups or syndicated reviews.
- **Treating sentiment tags as final.** The docs say they can be wrong, so read the review before acting.

## FAQ

### Is the Judge.me AI review summary free?

No. The summaries, keywords and highlights in widgets need the Awesome plan. Sentiment and topic tags in the admin are Free.

### How often does the AI summary update?

Every 30 days in the Review Widget and Happy Customers Widget. In the Reviews Carousel, you can regenerate it every 30 days.

### Does the AI summary include imported reviews?

Yes. The Review Widget and Happy Customers articles both say imported reviews are included.

### Can shoppers see review sentiment and topics?

The article places them in your Reviews dashboard. On the storefront, shoppers see the keyword chips only if you enable them.

**Related:** [Customize Judge.me Carousels and the Happy Customers Page](/blog/judgeme-carousel-happy-customers) · [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics) · [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
