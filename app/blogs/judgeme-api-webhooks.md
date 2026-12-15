---
title: "Judge.me API, Webhooks and OAuth for App Developers"
description: "A developer’s guide to the Judge.me API: tokens, OAuth scopes, webhook HMAC checks, the cache server, verified review statuses and the integration partner program."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Judge.me", "API", "Webhooks", "Shopify Apps", "Developers"]
keywords: ["judge.me api", "judge.me webhooks", "judge.me oauth", "build a judge.me integration"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-api-webhooks.webp"
    alt: "Poster-style cover for Judge.me API, Webhooks and OAuth for App Developers"
---

If you build Shopify apps, sooner or later a merchant asks you to show or react to their Judge.me reviews. The Judge.me API covers that: tokens for a single store, OAuth for apps that serve many stores, signed webhooks and a faster cache server for widgets. This guide pulls the developer articles together, with the limits worth knowing before you write code.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

For no-code automations with Zapier, Make or Slack, see [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack). This post is for people writing their own integration.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her developer friend Sam offered to build a small private integration: pull recent reviews into the wholesale portal Dana runs for cafés, and get notified when a new review comes in. Sam needs to know which token to use, how to check that a webhook really came from Judge.me, and which reviews count as verified.

## Judge.me API basics

The [Using Judge.me API article](https://judge.me/help/en/articles/8409180-using-judge-me-api) says the API follows the OpenAPI specification, with docs and the YAML file at judge.me/api. The base URL is `https://judge.me/api/v1`.

Every call needs your **shop_domain** (the myshopify.com address) and a token. To find them:

1. In Judge.me, go to **Settings > Integrations**.
2. Click **View API token** on the top right.

![Judge.me View API token window showing masked public and private tokens and a test shop domain](/blog/judgeme/judgeme-api-webhooks-1.webp)

*Image: Judge.me help center.*

There are two tokens:

- **Public API Token:** for GET requests to the widget API, safe in public JavaScript.
- **Private API Token:** read and write access to your data. Use it only on the server.

You can’t regenerate the private token yourself. If it leaks, for example in a public repository, contact Judge.me support for a new one.

### Endpoints the article documents

| Task | Method and endpoint | Notes from the docs |
| --- | --- | --- |
| Retrieve reviews | GET `https://api.judge.me/api/v1/reviews` | `per_page` max 100; filter by `product_id`, `rating`, `published`, reviewer |
| Create a review | POST `https://judge.me/api/v1/reviews` | Needs name, email, rating, body; up to 5 image URLs |
| Add a manual review request | POST `https://judge.me/api/orders/send_manual_review_request` | Dates in dd/mm/yyyy |
| Look up an internal product ID | GET `https://api.judge.me/api/v1/products/-1` | Pass `external_id` or `handle` |

Products have two IDs: the Shopify ID (**external ID**) and Judge.me’s internal **ID**. The reviews endpoint’s `product_id` is the internal one. If you pass an ID that doesn’t belong to the store, the response falls back to all the store’s reviews. Use the product lookup first.

### Limits on the reviews endpoints

- Responses don’t include video URLs or replies.
- Reviews created through the API can’t be marked verified and can’t be deleted.
- Video upload isn’t supported, and base64 images are ignored. `picture_urls` needs public .jpg, .jpeg or .png links, up to 10 MB each.
- Sending non-empty `cf_answers` can create duplicate reviews from one request. The article suggests leaving it out or empty.

The [Integration Partner FAQs](https://judge.me/help/en/articles/8278477-integration-partner-faqs) add one more: there’s no endpoint for a single product’s average rating. Request the Star Ratings widget from the cache server instead; it returns the average inside the HTML.

## Judge.me OAuth for multi-store apps

For an app other merchants install, Judge.me [strongly recommends OAuth](https://judge.me/help/en/articles/8283047-setting-up-oauth), and says to request only the scopes you need for a better chance of approval.

1. **Create the app.** Log in as a reviewer at judge.me/login with a magic link, then open judge.me/profile/apps/new. Enter **App Name**, **Redirect URI**, **Logo URL** and **Link to**, and click **Create**. The edit icon shows your Client ID and Secret.
2. **Pick scopes.** The default is `public`. Optional scopes include `read_reviews`, `write_reviews`, `read_products`, `read_reviewers`, `read_orders`, `read_settings` and their write versions.
3. **Send the merchant to the authorization URL.** The article gives this format:

   `https://app.judge.me/oauth/authorize?client_id=[your_client_id]&redirect_uri=[your_redirect_uri]&response_type=code&scope=[list_of_permissions_you_are_asking]&state=[state]`

4. **Exchange the code.** POST the `client_id`, `client_secret`, `code` and `redirect_uri` with `"grant_type": "authorization_code"` to `https://judge.me/oauth/token`. The response returns a Bearer `access_token` and the granted scopes.

Calling an endpoint outside your scopes returns “You can’t access this resource.”

![Judge.me OAuth authorization screen asking the merchant to authorize App B to read and write products](/blog/judgeme/judgeme-api-webhooks-2.webp)

*Image: Judge.me help center.*

The [merchant-side article](https://judge.me/help/en/articles/8283322-accessing-judge-me-data-for-your-app) shows the screen above. The store logs in if needed, reviews the permissions and clicks Authorize.

## Verifying Judge.me webhooks

Webhooks are created through the API (see the Webhooks section of the API docs). Judge.me sends an HTTP POST to your HTTPS endpoint when an event happens. Per the [webhook verification article](https://judge.me/help/en/articles/8299679-verifying-webhooks-from-judge-me):

1. Use an HTTPS URL with a valid SSL certificate.
2. Read the raw request body and the `JUDGEME-HMAC-SHA256` header. Your server may rename it to `HTTP_X_JUDGEME_HMAC_SHA256` or `X-Judgeme-Hmac-SHA256`.
3. Compute an HMAC-SHA256 hex digest of the body with your secret, and compare it with the header in constant time.
4. Reject anything that doesn’t match (the examples return 401).

The secret depends on how the webhook was created. Webhooks made through an OAuth app use that app’s secret. Webhooks made with a store’s Private API token use that token. The article calls a mismatched secret a common reason verification fails.

The article’s Python example (Flask) checks it like this:

```python
def verify_webhook(data, hmac_header):
    computed_hmac = hmac.new(API_SECRET_KEY.encode('utf-8'), data, digestmod=hashlib.sha256).hexdigest()
    return hmac.compare_digest(computed_hmac, hmac_header)
```

It also gives Ruby (Sinatra) and PHP versions.

## Cached widgets and the widget API

To render review widgets in your own app, [Build integrations with Judge.me](https://judge.me/help/en/articles/8278390-build-integrations-with-judge-me) offers two routes:

- **[Cache server](https://judge.me/help/en/articles/8409211-retrieving-cached-widgets-from-the-judge-me-cache-server)** (Awesome only): `https://cache.judge.me/widgets/:shop_platform/:shop_domain`. Widgets update within minutes, and one request can load several of them. Pass the `public_token` plus parameters such as `review_widget_product_ids`, `preview_badge_product_ids` or `all_reviews_count=1`. For non-Shopify HTML pages, turn on **Settings > Advanced > Platform-independent Review Widget**.
- **Widget API** via cdn.judge.me (Free): fine for smaller stores, but updates can take up to 20 minutes.

The same article sorts integrations by app type:

| App type | Method the docs recommend |
| --- | --- |
| Recommendations, upsell, search, page builders | Cache server or widget API |
| Rewards, email, marketing automation, notifications | Webhooks plus OAuth with minimal scopes |
| SEO tools | Add the Judge.me `@id` snippet to product JSON-LD |
| Shipment tracking | Use Shopify’s delivery status |
| Translation apps | Only on-the-fly translation; don’t touch `judgeme` metafields |

## Verified status in API responses

The [verified status article](https://judge.me/help/en/articles/8403775-verified-status-of-judge-me-reviews) lists the values you’ll see. These count as verified: **confirmed-buyer**, **buyer**, **verified-purchase**, **semi-verified-purchase**, **customer-account** and **admin**. These don’t: **nothing**, **not-yet**, **unconfirmed-buyer** and **email**. A storefront review becomes **confirmed-buyer** once the reviewer clicks the verification link and their email matches an order. Reviews from request emails are **buyer**. For how merchants see these labels, read [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified).

## The Judge.me partner program

If you want your integration promoted, [Partner with Judge.me](https://judge.me/help/en/articles/8403959-partner-with-judge-me) sets out four steps: read the guidelines, build, submit the technical review form, then promote.

- **Build on a development store.** Shopify development stores can upgrade to Awesome free for testing.
- **Shopify only.** The article says Judge.me has sunset its other platform apps.
- **Technical review.** Include testing credentials, a 1–2 minute demo video and a help article written to Judge.me’s template.
- **After approval.** The [FAQs](https://judge.me/help/en/articles/8278477-integration-partner-faqs) say you get listed under Judge.me’s **Integrations** settings, and an NDA usually isn’t needed. [Co-marketing](https://judge.me/help/en/articles/8299417-co-marketing-with-judge-me) can include blog posts, newsletter mentions, social posts and an exclusive 45-day Awesome trial for partners.

Questions go to partnerships@judge.me.

Sam didn’t need any of that. He used Dana’s private token on the server, looked up internal product IDs once, and verified webhooks with the same token as the secret.

## Mistakes to avoid

- **Putting the private token in front-end code.** Only the public token belongs in the browser.
- **Passing a Shopify product ID as `product_id`.** You’ll get every review in the store; convert it first.
- **Verifying with the wrong secret.** Match it to how the webhook was created.
- **Translating `judgeme` metafields.** They hold widget HTML, and changing them breaks display.
- **Requesting broad scopes.** Judge.me says only the scopes you need improve approval odds.

## FAQ

### Is the Judge.me API free?

The docs don’t gate the API itself. The cache server is marked Awesome only, the widget API is Free, and some integrations need Awesome.

### Can I create verified reviews through the API?

No. The API article says reviews created through it can’t be verified or deleted.

### Why does my webhook verification fail?

The usual cause, per the docs, is the wrong secret. Also check for a renamed header such as `X-Judgeme-Hmac-SHA256`.

### Does Judge.me support WooCommerce integrations?

Not any more. The partner article says integrations must be built for Shopify stores.

**Related:** [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack) · [Judge.me Dashboards: Reviews, Requests and Products](/blog/judgeme-admin-dashboards) · [Judge.me With PageFly, GemPages and Other Page Builders](/blog/judgeme-page-builders)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
