---
title: "Shopify Product Reviews: The Complete Guide"
description: "A guide to Shopify product reviews: how review apps work, collecting and showing reviews, Google stars, the FTC fake reviews rule and how to choose a reviews app."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Product Reviews", "Shopify Apps", "SEO", "Guide"]
keywords: ["shopify product reviews", "shopify reviews app", "product reviews on shopify", "how to get reviews on shopify"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-product-reviews-guide.webp"
    alt: "Poster-style cover: Shopify product reviews, from collecting and showing them to Google stars and honest-review rules"
---

Shopify product reviews are the star ratings and written feedback customers leave on the things they bought, shown on your product pages and, if you set it up, in Google. This guide covers the whole job: how reviews work on Shopify, what a reviews setup needs, how to collect and show reviews, how they reach Google, the FTC rules on honest reviews, and how to choose a reviews app.

It’s app-neutral. Where we show a feature in practice, we use Judge.me, because it’s the app we’ve covered in a 13-part series. It’s one option among many, not the subject of this guide.

**Checked against Shopify’s Help Center, Google’s documentation, the FTC and Judge.me’s help center and pricing page on December 14, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store on Shopify selling whole beans, drippers and gift sets. She has a few hundred past orders, some reviews in an old spreadsheet and no stars on her product pages. She wants a reviews setup that collects feedback after the coffee arrives, shows it on the store and plays by the rules, without paying for features she won’t use yet.

## How reviews work on Shopify

Shopify’s theme editor has no built-in product reviews feature, and Shopify doesn’t list its own reviews app on the App Store today. So merchants add a reviews app, which plugs into the theme in two ways that Shopify documents in [Extending themes with apps](https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps):

- **App blocks** add the app’s features “exactly where you want to use it in your theme”. You find them under **Add block** in the **Apps** section of the theme editor sidebar. A review widget or star rating is usually an app block. Blocks only work with compatible themes.
- **App embeds** are elements that float or overlay the theme, or run code without showing anything. You turn them on from the **App embeds** icon in the theme editor. Most review apps need their embed turned on before anything appears.

Because the widgets live in theme blocks, a theme change can make reviews disappear until you re-add them. Our [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify) walks through installing, turning on the embed and placing the blocks, and [Judge.me Reviews Not Showing?](/blog/judgeme-widget-not-showing) covers the fixes when they vanish.

## What a reviews setup needs

Whatever app you choose, a working reviews setup covers six jobs. Here’s what each means and where our series covers it with Judge.me.

| Job | What it means | Series post |
|---|---|---|
| Collect | Email customers after their order and give them a form to review | [Review request emails](/blog/judgeme-review-request-emails) |
| Display | Show a review widget and star ratings on product pages, collections and elsewhere | [Reviews widget guide](/blog/judgeme-review-widgets) |
| Moderate | Decide what publishes, reply to reviews and handle suspicious ones | [Manage reviews](/blog/judgeme-manage-reviews) |
| Google | Send stars to Search with structured data and to Google Shopping with a feed | [Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews) |
| Import | Bring in reviews from a CSV, another app or a marketplace | [Import reviews](/blog/judgeme-import-reviews) |
| Q&A | Let shoppers ask product questions and show the answers | [Questions and answers](/blog/judgeme-questions-answers-widget) |

## Collecting reviews

Most reviews come from a request email, so timing matters more than wording. Some practical points:

- **Time it after delivery.** A request that lands before the parcel does gets ignored. Apps usually trigger on fulfillment plus a delay, or on delivery if your carrier updates tracking. Our [Judge.me review request email guide](/blog/judgeme-review-request-emails) covers triggers and delays.
- **Send one reminder.** A single follow-up catches people who missed the first email. In Judge.me, automatic reminders are on the $15 Awesome plan.
- **Ask for photos and video.** Customer photos show what a product really looks like. Most apps let you add image and video upload to the review form. See [Shopify photo reviews with Judge.me](/blog/judgeme-photo-video-reviews).
- **Don’t forget past orders.** New installs only email new orders. Many apps can schedule requests for orders placed before you installed.
- **Know store reviews from product reviews.** Product reviews are about an item. Store reviews are about buying from you: shipping, service and packaging.
- **Use links and QR codes.** A review link in a packing slip or a QR code on a counter card reaches customers outside email. Our [store reviews guide](/blog/judgeme-store-reviews) covers both.

Using Shopify Flow and a separate email app instead? Our [Shopify review request email with a delay](/blog/shopify-review-request-email-flow) builds the same request in FlowSend.

## Showing reviews

Reviews only help if shoppers see them. The usual places:

- **Product page widget.** The full list of reviews with ratings, photos, sorting and filters, typically placed below the product description.
- **Stars under the product title.** A small star rating near the price, linking down to the reviews.
- **Stars on collection pages.** Ratings on product cards let shoppers compare before they click.
- **Carousels.** A strip of review cards, testimonials or customer videos on the home page or a landing page.
- **A reviews page.** One page that collects all reviews, useful as a link from your footer or emails.

The [reviews widget guide](/blog/judgeme-review-widgets) covers every Judge.me display, and many shoppers’ pre-purchase questions belong in an FAQ instead: see [how to add an FAQ to a Shopify product page](/blog/add-faq-to-shopify-product-page).

## Reviews and Google

There are two separate places your ratings can appear on Google, and they work differently.

**Stars in Google Search** come from structured data on your product page. Google’s [review snippet documentation](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) describes a review snippet as a short excerpt of a review or rating that may show in search results, and lists Product among the supported types. The same page says the marked-up reviews must be readily available to users on the page, and it prohibits fake reviews and reviews given for incentives that aren’t clearly disclosed. Google’s [intro to product structured data](https://developers.google.com/search/docs/appearance/structured-data/product) notes that reviews and ratings can enhance a result, but enhancements are at Google’s discretion.

**Product ratings in Google Shopping** come from Merchant Center, not your page markup. Google’s [How to submit product reviews data](https://support.google.com/merchants/answer/14620732) explains that you need a product reviews data source, sent either by an approved third-party reviews aggregator or by uploading an XML file yourself. It says you need at least 50 collected product reviews before signing up, and that new reviews can take 2 to 4 weeks to go live.

Most review apps handle the structured data for you. Fewer handle the Merchant Center feed, and some only on paid plans. In Judge.me, Google Shopping sync is on the Awesome plan; our [Shopify reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews) guide covers the eligibility rules.

## Honest reviews and the rules

In the US, the FTC’s [rule on consumer reviews and testimonials](https://www.ftc.gov/legal-library/browse/federal-register-notices/16-cfr-part-465-trade-regulation-rule-use-consumer-reviews-testimonials-final-rule) took effect on October 21, 2024, according to the FTC’s [questions and answers page](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers). The FTC’s [announcement](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials) says it lets the agency seek civil penalties against knowing violators. Here’s what the FTC’s pages say on the points that matter most to a Shopify store:

- **No fake reviews.** The rule bans reviews from people who don’t exist or who had no real experience with the product, including AI-generated fake reviews. Don’t write reviews for your own products, and don’t buy them.
- **No suppressing negative reviews.** The rule bars using threats, intimidation or certain false accusations to get negative reviews removed, and bars presenting the reviews you show as all or most of them when you’re suppressing some by rating or sentiment. The Q&A page says sorting reviews, such as by rating, isn’t suppression under the rule, but ordering that makes negative reviews hard to find could be unfair or deceptive.
- **Incentives can’t buy a sentiment.** The Q&A page says the rule doesn’t ban incentives for reviews, as long as there’s no express or implied condition that the review be positive. Paying for five-star reviews is prohibited even if the reviewer discloses it.
- **Disclose incentives.** The Q&A page warns that not disclosing incentives could violate the FTC Act. Google’s review snippet guidelines also require incentives to be clearly disclosed.
- **Insiders must disclose.** Reviews from employees and other insiders need a clear disclosure of their connection to the business.

In practice: publish your critical reviews, reply to them, and if you offer a coupon for a photo review, offer it for any honest review and label it. This isn’t legal advice, and the rules differ outside the US, so check with your lawyer. For the Judge.me side, see [how to manage reviews](/blog/judgeme-manage-reviews) for moderation and replies, and [photo and video reviews](/blog/judgeme-photo-video-reviews) for coupons and disclosure.

## Choosing a reviews app

The Shopify App Store has many review apps. Compare them on the jobs you actually need:

- **Free plan limits.** Check whether reviews, review requests or orders are capped, and which widgets are free.
- **Google Shopping sync.** Whether the app is a Merchant Center aggregator, and on which plan.
- **Imports.** CSV import, migration from your current app and marketplace imports, if you sell on Amazon, Etsy or AliExpress.
- **Photo and video.** Upload in the review form, media reminders and how media shows in widgets.
- **Integrations.** Your email platform, Shopify Flow, loyalty app and helpdesk.
- **Theme compatibility.** App blocks for your theme, and support for any page builder you use.

Judge.me is the app we’ve covered in depth, in our [Judge.me review](/blog/judgeme-review-shopify). Its [pricing page](https://judge.me/pricing) lists a Free plan at $0 and an Awesome plan at $15 per month, which it calls “the most you can ever pay us”. The Free plan includes unlimited product and store reviews and unlimited photo and video reviews. Awesome adds things like Google Shopping, reminders, coupons, Q&A and all integrations.

Other review apps exist. We haven’t reviewed them, so we won’t rank them; check each one’s listing and pricing against the list above.

We don’t build Judge.me or any review app, and we aren’t paid for placement.

Dana chose Judge.me’s Free plan to start: request emails after fulfillment, the review widget and star ratings on product and collection pages, and an import of her spreadsheet reviews. She’ll revisit Awesome when she has 50 reviews and wants Google Shopping ratings.

For side-by-side pricing and features, see [Best Shopify Product Review Apps Compared](/blog/best-shopify-review-apps), or a head-to-head: [Judge.me vs Loox](/blog/judgeme-vs-loox), [Okendo](/blog/judgeme-vs-okendo), [Yotpo](/blog/judgeme-vs-yotpo), [Stamped](/blog/judgeme-vs-stamped), [REVIEWS.io](/blog/judgeme-vs-reviews-io) or [Klaviyo Reviews](/blog/judgeme-vs-klaviyo-reviews).

## All our product review guides

1. [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify): what each plan includes and where the app stops.
2. [How to Add Reviews to Shopify With Judge.me](/blog/judgeme-setup-shopify): install, app embed, review widget and star ratings.
3. [Judge.me Reviews Not Showing?](/blog/judgeme-widget-not-showing): symptom-to-fix checks for missing widgets.
4. [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails): triggers, delays, reminders and past orders.
5. [Shopify Photo Reviews: Judge.me Photos, Videos, Coupons](/blog/judgeme-photo-video-reviews): media in the review form, coupons and disclosure.
6. [Shopify Store Reviews With Judge.me](/blog/judgeme-store-reviews): store reviews, review links and QR codes.
7. [Shopify Reviews Widget Guide](/blog/judgeme-review-widgets): carousels, the Happy Customers page, badges and pop-ups.
8. [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews): auto-publish rules, replies and suspicious reviews.
9. [Import Reviews to Shopify With Judge.me](/blog/judgeme-import-reviews): CSV, other apps and marketplaces.
10. [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews): rich snippets and the Google Shopping feed.
11. [Shopify Product Questions and Answers With Judge.me](/blog/judgeme-questions-answers-widget): the Q&A widget and FAQs.
12. [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow): review data in Klaviyo and Flow.
13. [Judge.me Email Review](/blog/judgeme-email-review): the separate email marketing app.
14. [Klaviyo Reviews for Shopify: Setup and Features](/blog/klaviyo-reviews-shopify): Klaviyo’s own reviews product, and how it compares with Judge.me.
15. [Switch to Judge.me From Yotpo, Loox, Stamped or Okendo](/blog/judgeme-migrate-reviews): step-by-step moves from Yotpo, Loox, Stamped, Okendo and more.
16. [Reward Shopify Reviews With Loyalty Points via Judge.me](/blog/judgeme-loyalty-rewards): points for reviews through Smile, LoyaltyLion and other apps.
17. [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified): how verification works and what the badges show.
18. [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders): widgets in PageFly, GemPages, Vintage themes and mobile apps.
19. [Shopify Reviews at Checkout and in Upsells With Judge.me](/blog/judgeme-reviews-checkout-upsells): stars at checkout, in upsells and in bundles.
20. [Judge.me Reviews in Gorgias, Tidio and AI Chat Agents](/blog/judgeme-helpdesk-ai-chat): reviews in support tickets and AI chat agents.
21. [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows): Judge.me Email’s automated flows.
22. [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns): Judge.me Email campaigns, segments and the signup popup.
23. [Sync Judge.me Reviews to Shop App, TikTok Shop and Meta](/blog/judgeme-review-syndication): Shop app, TikTok Shop, Meta and cross-store syncing.
24. [Judge.me Review Email Templates: Design, Variables, Tests](/blog/judgeme-review-email-templates): review request email design, variables and A/B tests.
25. [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics): collection rate, benchmarks and admin alerts.
26. [Share Shopify Reviews on Instagram, Facebook and X](/blog/judgeme-social-sharing): reviews as Instagram, Facebook and X posts, banners and pop-ups.
27. [Judge.me Review Requests by SMS, WhatsApp and Push](/blog/judgeme-review-requests-sms-whatsapp): review requests by SMS, WhatsApp, push and other email tools.
28. [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack): Zapier, Make, Slack and Google Business Profile automations.
29. [Translate Judge.me Reviews for a Multilingual Shopify Store](/blog/judgeme-translate-reviews): translating reviews and widgets.
30. [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance): GDPR, CCPA, SOC 2, accessibility and AI labels.
31. [Filter and Sort Shopify Products by Star Rating](/blog/judgeme-search-filter-ratings): filtering and sorting products by star rating.
32. [Customize the Judge.me Review Widget: Layout and Placement](/blog/judgeme-review-widget-customize): customizing the Review Widget's layout and placement.
33. [Customize Judge.me Carousels and the Happy Customers Page](/blog/judgeme-carousel-happy-customers): customizing carousels and the Happy Customers page.
34. [Judge.me AI Review Insights and Summaries in Widgets](/blog/judgeme-ai-review-insights): AI review summaries and insights in widgets.
35. [Judge.me Review Snippets, UGC Instagram and Counter Widgets](/blog/judgeme-snippets-ugc-widgets): review snippets, UGC Instagram and counter widgets.
36. [Organize Judge.me Reviews: Product Groups, Moves, Dates](/blog/judgeme-organize-reviews): product groups, moving reviews and review dates.
37. [Judge.me Profanity Filter, PII Censoring and Blocklists](/blog/judgeme-profanity-filter-blocklist): the profanity filter, PII censoring and blocklists.
38. [Judge.me Dashboards: Reviews, Requests and Products](/blog/judgeme-admin-dashboards): the reviews, requests and product dashboards.
39. [Judge.me API, Webhooks and OAuth for App Developers](/blog/judgeme-api-webhooks): the API, webhooks and OAuth for developers.
40. [Judge.me Reviews Site: How It Works for Stores and Shoppers](/blog/judgeme-reviews-site): the Judge.me Reviews site for stores and shoppers.
41. [Import Contacts to Judge.me Email From Mailchimp and More](/blog/judgeme-email-import-contacts): importing contacts into Judge.me Email.
42. [Judge.me Email Segment Conditions and Performance Reports](/blog/judgeme-email-segment-conditions): Judge.me Email segment conditions and reports.
43. [Judge.me Email Design: Product, Columns and Tiles Blocks](/blog/judgeme-email-design-blocks): Judge.me Email design blocks.
44. [Judge.me Email With Claude, Sidekick and API Tokens](/blog/judgeme-email-ai-integrations): Judge.me Email with Claude, Sidekick and API tokens.
45. [Apps That Use Judge.me Reviews: Size Charts, Copy, Ads](/blog/judgeme-review-powered-apps): apps that put your reviews to work.
46. [Judge.me Signup Popup: Styles, Unique Codes, Languages](/blog/judgeme-signup-popup-codes): signup popup styles, unique codes and languages.

**Related:** [Shopify review request email with a delay](/blog/shopify-review-request-email-flow) (the FlowSend alternative) · [How to add an FAQ to a Shopify product page](/blog/add-faq-to-shopify-product-page) · [Shopify loyalty programs guide](/blog/shopify-loyalty-programs-guide) (points for reviews)


## FAQ

### Does Shopify have built-in product reviews?

No. The theme editor has no reviews feature, and Shopify doesn’t list its own reviews app on the App Store today. You add a reviews app, which places its widget and stars through app blocks and app embeds.

### How do I get reviews on Shopify?

Install a reviews app, then turn on automatic review request emails timed after delivery. Add one reminder, ask for photos, send requests for past orders and put a review link or QR code in your packaging.

### How do I get star ratings in Google?

For Search, your product pages need review structured data, which most review apps add; Google decides whether to show stars. For Google Shopping, ratings come from a product reviews feed in Merchant Center, which needs at least 50 reviews.

### Can I offer a discount for a review?

The FTC says the rule doesn’t ban incentives, as long as you don’t require a positive review. Disclose the incentive, and offer it for honest reviews whatever the rating. Check with your lawyer for your situation.

### Can I hide negative reviews?

Hiding reviews because they’re negative risks breaking the FTC rule if your page implies it shows all or most reviews. You can remove spam, abuse or reviews about the wrong store under a policy applied equally to every rating.

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
