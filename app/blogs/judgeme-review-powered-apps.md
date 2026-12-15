---
title: "Apps That Use Judge.me Reviews: Size Charts, Copy, Ads"
description: "Apps that use product reviews on Shopify via Judge.me: Clean Size Charts, Descripio, Review Copilot, Forthcast, Securify, Shoelace, Webrex and how each connects."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Product Reviews", "Integrations", "Shopify Apps"]
keywords: ["apps that use product reviews shopify", "judge.me clean size charts", "review insights apps shopify", "judge.me schema app"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-review-powered-apps.webp"
    alt: "Poster-style cover for Apps That Use Judge.me Reviews: Size Charts, Copy, Ads"
---

Your reviews hold more than star ratings: sizing complaints, words customers use, products they love. A growing list of apps that use product reviews on Shopify can read your Judge.me reviews and turn them into fit notes, product copy, reorder points, fraud checks or ads. This guide covers the nine documented in Judge.me’s help center, how each connects, what it can touch, and which plan the docs list.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

Each of these apps is a separate product with its own pricing. We only repeat what the Judge.me article says about plans, so check that app’s listing before you install.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She has a few hundred Judge.me reviews and wants to put them to work: product descriptions that match what buyers praise, more stock on her best-rated beans, and a check on suspicious reviews. Sizing doesn’t apply to coffee, so she skips the size chart app.

## Apps that use product reviews on Shopify: the full list

| App | What it does with reviews | How it connects | Plan as stated |
| --- | --- | --- | --- |
| [Clean Size Charts](https://judge.me/help/en/articles/16941632-integrating-with-clean-size-charts-to-turn-reviews-into-sizing-insights) | Finds fit signals, shows fit notes and a Sizing Insights dashboard | Judge.me OAuth, read-only | Judge.me Free; needs a paid Clean Size Charts plan |
| [Descripio](https://judge.me/help/en/articles/17213617-integrating-with-descripio-to-rewrite-product-descriptions-from-reviews) | Rewrites product descriptions from review themes | OAuth or private API token | Judge.me Free; any Descripio plan |
| [Review Copilot](https://judge.me/help/en/articles/17297008-integrating-with-review-copilot-to-turn-reviews-into-a-product-action-plan) | Tags reviews by theme and ranks what to fix | Private API token or CSV export | Judge.me Free |
| [Prisma Reviews](https://judge.me/help/en/articles/18544624-integrating-with-prisma-reviews-to-read-and-reply-to-reviews-in-your-own-tools) | Sends reviews to your own tools and posts your replies back | Judge.me authorization page | Judge.me Free; any Prisma Reviews plan |
| [Shoelace](https://judge.me/help/en/articles/8355796-enhancing-retargeting-ads-with-shoelace) | Uses your latest 5-star reviews in Facebook ads | Token generated in Judge.me | Judge.me Awesome |
| [Forthcast](https://judge.me/help/en/articles/15763058-optimizing-inventory-replenishment-with-forthcast) | Adjusts reorder points by review quality | Private API token and shop domain | Judge.me Free or Awesome; needs a paid Forthcast plan |
| [Securify](https://judge.me/help/en/articles/15646240-verifying-review-authenticity-with-securify) | Checks the email behind each new review | Judge.me authorization, read-only | Free on both, per the article |
| [Solo Human Proof](https://judge.me/help/en/articles/18554984-integrating-with-solo-human-proof-to-verify-your-reviews-come-from-real-people) | Invites reviewers to prove they’re a real person | Judge.me authorization page | Judge.me Free; the article says Solo is free |
| [Webrex Schema](https://judge.me/help/en/articles/12942476-boosting-visibility-with-webrex-schema) | Adds review schema markup to product pages | Setting inside Webrex | Judge.me Free; Webrex Premium plan and above |

Most of these articles say the partner team builds and supports the integration, so setup questions go to them. The [Consentmo integration](https://judge.me/help/en/articles/15621347-connect-consentmo-with-judge-me-for-privacy-and-data-requests) sits in the same collection; we cover it in [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance).

## Review insights apps: size charts, copy and action plans

### Clean Size Charts

The docs describe a one-time backfill of published reviews, then a nightly poll. Text such as “runs small” becomes fit signals, and products with a clear consensus get a storefront fit note.

1. In Clean Size Charts, click **Integrations**, find the **Judge.me** card and click **Connect**.
2. Authorize the **read_reviews** and **read_products** scopes.
3. Check **Analytics > Sizing Insights**.
4. In the **Fit Notes** tab, choose a display, then add the **Fit Notes** app block in the theme editor and click **Save**.

Allow up to 24 hours for fit notes. The app never creates, edits or deletes anything in Judge.me.

### Descripio

Descripio pulls a product’s published reviews, finds recurring themes and shows what your description misses. Allow pop-ups, then in Descripio go to **Settings > Integrations** and click **Connect via OAuth**, or paste your private API token. To analyze, select a product, click **Analyze**, choose **Use Judge.me reviews**, pick the gaps and click **Generate Content**.

### Review Copilot

Review Copilot tags reviews by theme (fit, shipping, quality, packaging, price, service, accuracy) and builds a **Prioritized action plan**. Access is read-only, hidden reviews aren’t imported, and syncing is manual.

1. In Judge.me, go to **Settings > Integrations**, click **View API token** and copy the **Private API token**.
2. In Review Copilot, click **Connect your reviews**, paste it and click **Connect**.
3. Click **Sync products**, then **Generate summaries**.

Sync products first, or reviews show as “skipped — no matching product”.

## Inventory and ads

**Forthcast** syncs review data nightly and uses a Wilson Score lower bound, not a plain average. Its article says well-rated products with enough reviews become **Hero** products with a raised reorder point, new products with a review spike get **Launch** protection, and products under 3.5 stars get a modestly lower reorder point. It doesn’t place orders or change Shopify inventory. Copy your **Private API token** and **Shop domain** from **Settings > Integrations**, then paste both on the Judge.me card in Forthcast’s **Integrations** page and click **Connect Judge.me**.

**Shoelace** (Awesome) builds Facebook retargeting ads from your latest 5-star reviews. Judge.me shares the `title`, `body`, `reviewer_name`, `shopify_product_id` and `product_title`.

1. In Judge.me, go to **Settings > Integrations > Shoelace** and select **Enable Shoelace**.
2. Click **Generate token**, copy it and click **Save**.
3. In Shoelace, open **Apps**, find Judge.me, click **Install**, paste the token into **Judge.me Access Token** and click **Install**.

## Authenticity checks: Securify and Solo Human Proof

**Securify** checks whether the email behind each new review exists, is disposable or looks automated, then gives a verdict of **Real**, **Suspicious** or **Likely fake**. Open its dashboard, click **Connect Judge.me** and **Authorize**. Only reviews submitted after you connect are checked, and the article calls a flag “a strong signal, not proof”. It never hides or publishes reviews.

**Solo Human Proof** emails reviewers after they confirm their review and asks for a quick face check in the Solo app. Verified customers get the tag `solo-verified-<review ID>`, and repeat reviews of the same product in a week get `solo-duplicate-<review ID>`. Tags go on the customer, not the review. Connect from Solo’s Judge.me connect page and click **Authorize**; to disconnect, you email Solo support. For Judge.me’s own verified labels, see [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified).

## Reply from your own tools: Prisma Reviews

Prisma Reviews fetches your published reviews within 1–2 minutes, skipping hidden, spam and pending ones, and serves them through its API. Replies you send through it appear on the review in Judge.me and on your storefront. It can only add replies, not edit or delete them, and replies to Shop app reviews aren’t published. Connect from **Connections > Judge.me > Live** in Prisma Reviews, enter your myshopify.com domain and click **Authorize**.

## Judge.me schema app: Webrex Schema

Webrex adds Product Review Schema with Judge.me metafields already mapped.

1. Install Webrex AI SEO Optimizer Schema and enable its **app embeds** in the theme editor.
2. In Webrex, open the **Schema (JSON-LD)** tab.
3. Turn on **Product schema markup** first, then **Product Review Schema Markup**.
4. In **Search app**, choose **Judge.me Product Reviews** and click **Save**.

Stars in results depend on Google re-crawling your pages. For Judge.me’s own Google options, see [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews).

Dana connected Descripio and Forthcast with her private token and Securify by authorization, then left Shoelace for when she upgrades. For the token itself, see [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack).

## Mistakes to avoid

- **Expecting unpublished or hidden reviews to sync.** Descripio, Review Copilot and Prisma Reviews skip them.
- **Waiting for fit notes without the app block.** Clean Size Charts needs the **Fit Notes** block in your theme.
- **Treating Suspicious as fake.** Securify’s article says role addresses like info@ often land there.
- **Turning on review schema first.** Webrex needs **Product schema markup** enabled before it.
- **Forgetting manual syncs.** Review Copilot won’t pull new reviews until you re-sync.

## FAQ

### Do these apps change my Judge.me reviews?

Mostly no. Clean Size Charts, Review Copilot and Securify are read-only, Solo only adds customer tags, and Prisma Reviews only adds replies you write.

### Which integration needs Judge.me Awesome?

Of these nine, only Shoelace carries the Awesome badge. The others are marked Free on the Judge.me side.

### Where do I find my Judge.me private API token?

In **Settings > Integrations**, click **View API token** on the top right and copy the **Private API token**.

### Can I import a CSV instead of connecting?

Review Copilot accepts a Judge.me CSV export. The other articles don’t mention one.

**Related:** [Judge.me API, Webhooks and OAuth for App Developers](/blog/judgeme-api-webhooks) · [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance) · [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
