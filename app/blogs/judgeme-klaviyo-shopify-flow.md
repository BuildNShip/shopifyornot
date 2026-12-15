---
title: "Judge.me Klaviyo Integration and Shopify Flow Guide"
description: "Set up the Judge.me Klaviyo integration for review requests and follow-ups, use Judge.me in Shopify Flow, and see which other integrations Judge.me supports."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Klaviyo", "Shopify Flow", "Integrations", "Product Reviews"]
keywords: ["judge.me klaviyo integration", "judge.me shopify flow", "review request klaviyo", "judge.me integrations"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-klaviyo-shopify-flow.webp"
    alt: "Poster-style cover for Judge.me Klaviyo Integration and Shopify Flow Guide"
---

The Judge.me Klaviyo integration lets Klaviyo send your review requests, react to new reviews and show star ratings in your marketing emails. This guide covers how that works, how Judge.me plugs into Shopify Flow, and which other integration groups are worth knowing about.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her newsletters and abandoned cart emails already come from Klaviyo, but her review requests use Judge.me’s own template. She wants one look across every email, a heads-up on low ratings, and loyalty points for reviewers.

## What the Judge.me Klaviyo integration does

The help center splits the Klaviyo work into four jobs. All four are marked **Available on the Awesome plan**.

| Job | What Judge.me sends to Klaviyo | Help article |
|---|---|---|
| Review requests | An **Eligible for Judge.me Review Request** event when an order is ready for a request | [Sending review requests via Klaviyo](https://judge.me/help/en/articles/8259593-sending-review-requests-via-klaviyo) |
| Follow-ups | Events when a review or question is submitted | [Sending review follow-up emails via Klaviyo](https://judge.me/help/en/articles/8262703-sending-review-follow-up-emails-via-klaviyo) |
| Featured reviews | A testimonials web feed | [Adding featured reviews in Klaviyo marketing emails](https://judge.me/help/en/articles/8262784-adding-featured-reviews-in-klaviyo-marketing-emails) |
| Star ratings and UGC | A review information feed and a UGC feed | [Star Rating Badge in Klaviyo](https://judge.me/help/en/articles/8262746-adding-the-star-rating-badge-in-klaviyo-marketing-emails), [UGC Media Grid in Klaviyo](https://judge.me/help/en/articles/8311597-adding-the-ugc-media-grid-in-klaviyo-marketing-emails) |

If you’re on the Free plan, the docs say the integration won’t activate, even after you log in to Klaviyo.

## How to send review requests through Klaviyo

Once you turn on the trigger, Judge.me stops sending its own review request emails and sends an event to Klaviyo instead. Klaviyo then sends the email. Reviews only count as **Verified** if the customer uses the `{{ event.products.0.review_rating_url }}` link from that event ([source](https://judge.me/help/en/articles/8259593-sending-review-requests-via-klaviyo)).

1. In Judge.me, go to **Settings > Integrations > Klaviyo**. In the **Authentication** section, click **Connect**, then click **Allow** in the pop-up.
2. In the **Review requests** section, check **Send trigger when it’s time to send a review request** and click **Save**. Judge.me’s own request and reminder settings stay visible but locked.
3. Create and fulfill a test order in Shopify. Judge.me only sends the event for new fulfilled orders.
4. In Klaviyo, go to **Analytics > Metrics** and search for **Eligible for Judge.me Review Request**.
5. In Klaviyo, go to **Flows**, click **Create flow**, then **Build your own**.
6. Under **Your metrics**, choose “Judge.me”, then “Eligible for Judge.me Review Request” as the trigger. The docs say this event only works as a flow’s main trigger, not as a step inside another flow.
7. Add a **Time delay**, then an **Email** action. You can use **SMS** or **Whatsapp** instead.
8. In the email, put `{{ event.products.0.review_rating_url }}` in a **Button** block, then click **Review and turn on**.

The article lists other template variables, such as product title, image and first name.

### Reminders and duplicate requests

Reminders are built in Klaviyo, not Judge.me. The docs’ pattern is a second wait, then a **Conditional split** on whether the person has done Judge.me’s “SubmittedReview” event. Only people who haven’t reviewed get the reminder. That event only exists once the follow-up integration below is set up.

## How to send review follow-ups through Klaviyo

With the follow-up trigger on, Judge.me sends Klaviyo an event each time a review or question comes in ([source](https://judge.me/help/en/articles/8262703-sending-review-follow-up-emails-via-klaviyo)). The events are **SubmittedReview**, **SubmittedReviewPositive**, **SubmittedReviewNegative**, **SubmittedQuestion** and **SubmittedAnswer**.

1. Go to **Settings > Integrations > Klaviyo** in Judge.me.
2. In the **Review Triggers** section, check **Send trigger when a new review or question is submitted**.
3. Choose a **Threshold for positive reviews**, such as **At least 4 stars**, and click **Save**.
4. Submit a genuinely new test review from a product page with your own email.
5. In Klaviyo, build a flow with “SubmittedReview” or one of the other Judge.me events as the trigger.

Variables like `{{ event.rating }}` and `{{ event.review_body }}` let you personalize the email. A negative-review flow can offer help. A positive one can say thank you.

## Reviews and stars inside Klaviyo marketing emails

The three feeds work the same way. You enable a feed in the **Review feeds** section of Judge.me’s Klaviyo settings, add it in Klaviyo under **Settings > Other > Web feeds**, then paste Judge.me’s code into a **Text** block.

- **Enable review testimonials feed** shows up to 5 reviews, picked by the **Review curation** setting of the **Reviews Carousel (Classic)** widget.
- **Enable review information feed** adds stars and a review count. Its code works in Placed Order and Checkout Started flows; other flows need `event.ProductID`.
- **Enable UGC feed** shows an image grid and needs a connected Instagram account.

## Using Judge.me in Shopify Flow

The Judge.me Shopify Flow integration is marked **Available on the Free plan** ([source](https://judge.me/help/en/articles/8630762-using-judge-me-as-a-trigger-or-action-in-shopify-flow)). To turn it on, go to **Settings > Integrations > Shopify Flow**, check **Use Shopify Flow to create workflows based on Judge.me events**, and click **Save**.

You then get these in Flow:

- **Review received from request**: fires when a review comes from a Judge.me review request. Reviews written straight into the Review Widget don’t trigger it.
- **Review received from any source**: fires for new reviews from any source except imports.
- **Send review requests for order** and **Skip review requests for order**: actions you can attach to any Flow trigger. The docs say they override Judge.me’s own send and skip rules.
- **Review request ready**: hands the request to another email, SMS or WhatsApp app. It’s marked Awesome and is in early access for stores in Judge.me’s early user program.

![Shopify Flow workflow: Order fulfilled, wait for 10 days, then the Judge.me action Send review requests for order](/blog/judgeme/judgeme-klaviyo-shopify-flow-1.webp)
*Image: Judge.me help center.*

The help center’s example flows include a Gorgias ticket for ratings of 2 or less, a Smile reward for 5-star reviews, and a “first review only” reward. That last one uses a `judgeme_rewarded` customer tag to avoid paying twice.

To test **Review received from request**, send yourself a review request manually and review from that email. A review written on the product page won’t fire it.

If you’d rather build the review request email yourself with a native Flow email action, see our walkthrough of a [Shopify review request email with a delay](/blog/shopify-review-request-email-flow), part of our [Shopify Flow email guides](/blogs/shopify-flow-email-guides).

## Other Judge.me integrations

Judge.me’s help center groups its other integrations by job. Here are two examples from each group we checked:

| Group | Examples from the docs | Plan noted in the docs |
|---|---|---|
| Helpdesk | [Gorgias](https://judge.me/help/en/articles/8356036-integrating-with-gorgias-to-manage-new-reviews-directly-from-tickets) creates tickets from new reviews; [Tidio](https://judge.me/help/en/articles/8356070-setting-up-tidio-integration) connects from Tidio’s settings | Awesome |
| Loyalty and rewards | [Smile](https://judge.me/help/en/articles/8434695-integrating-with-smile-to-reward-reviews-with-loyalty-points) and [LoyaltyLion](https://judge.me/help/en/articles/8434718-integrating-with-loyaltylion-to-reward-reviews-with-loyalty-points) give points for qualifying reviews | Awesome |
| Search and discovery | [Boost Commerce](https://judge.me/help/en/articles/8266435-showing-product-reviews-in-smart-search-with-boost-commerce) and [Searchanise](https://judge.me/help/en/articles/8266404-showing-product-reviews-with-searchanise) show ratings and rating filters in search | Awesome |
| Translation | [Weglot](https://judge.me/help/en/articles/8355847-integrating-with-weglot-to-translate-judge-me-widgets) translates review content; [Langify](https://judge.me/help/en/articles/8420624-using-langify-for-judge-me-translation-tips) has tips but no official integration | Not stated |
| Notifications | [Slack](https://judge.me/help/en/articles/8355824-integrating-with-slack-to-receive-notifications-for-new-reviews) posts new web or email reviews; [Zapier](https://judge.me/help/en/articles/8355740-integrating-with-zapier-to-automate-workflows-from-submitted-reviews) passes review data to other apps | Awesome |

For the loyalty side, see our [Shopify loyalty programs guide](/blog/shopify-loyalty-programs-guide).

For SMS, WhatsApp and other email tools, see [Judge.me Review Requests by SMS, WhatsApp and Push](/blog/judgeme-review-requests-sms-whatsapp). For Zapier, Make and Slack, see [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack).

## Mistakes to avoid

These come from the notes and warnings in Judge.me’s own articles:

- **Testing with an old order.** The review request event only fires for new fulfilled orders, so create a fresh test order.
- **Using the wrong link.** Reviews left through any link other than `review_rating_url` aren’t verified, even inside the same template.
- **Expecting Judge.me’s blocklist to apply.** Blocklists, manual scheduling, and actions like **Skip this request** don’t work with Klaviyo review requests. Filter in Klaviyo instead.
- **Forgetting repeat buyers.** Judge.me sends an event for every qualifying order, even if the customer already reviewed that product. Add the “SubmittedReview zero times” profile filter.
- **Archiving products too soon.** If a product is archived or deleted after the event goes out, the review link leads to a 404. Turn off review requests for that product in **Settings > Product management** first.
- **Expecting coupons in Klaviyo.** Judge.me-generated coupons can’t be sent to Klaviyo. Create those in Klaviyo instead.

## How Dana set it up

Dana upgraded to Awesome and connected Klaviyo. She built one flow with a wait, the request and a reminder split, and set a 4-star follow-up threshold so low ratings get a support email. In Shopify Flow, she rewards a customer’s first 5-star review with loyalty points. For other tools she’s weighing, see our [must-have Shopify apps](/blog/must-have-shopify-apps) list.

Klaviyo also has its own reviews product; our [Klaviyo Reviews guide](/blog/klaviyo-reviews-shopify) compares it with Judge.me on the points both document.

## FAQ

### Is the Judge.me Klaviyo integration free?

No. Every Klaviyo article in the help center is marked as an Awesome plan feature. Judge.me says it works with any Klaviyo plan.

### Does Judge.me stop sending its own review requests when Klaviyo is on?

Yes. Once you check **Send trigger when it’s time to send a review request**, Judge.me sends events to Klaviyo instead. Requests scheduled before you enabled it still go out from Judge.me.

### Does Judge.me work with Shopify Flow on the Free plan?

Yes, the Flow integration is marked Free. The **Review request ready** trigger is the exception: it’s Awesome-only and in early access.

### Why didn’t my Klaviyo SubmittedReview event appear?

It only fires for brand-new reviews. Edits, archived and resubmitted reviews, and imported reviews don’t send it.

### Can Klaviyo unsubscribes sync to Judge.me?

No. The docs say unsubscribing in either app leaves the other app’s status unchanged.

**Related:** [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails) · [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify) · [Judge.me Email Review: Free Email Marketing for Shopify](/blog/judgeme-email-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
