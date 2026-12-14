---
title: "How to Add an FAQ to a Shopify Product Page"
description: "Add product FAQs in Shopify with collapsible rows and metafields, so each product shows its own answers. Plus what Google no longer does with FAQ markup."
date: "2026-12-03"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Product Pages", "Metafields", "Shopify Themes", "SEO"]
readingTime: "5 min read"
cover:
    url: "/blog/add-faq-to-shopify-product-page.webp"
    alt: "Poster-style cover: product page questions on fit, shipping, returns and care, each marked answered"
---

You can add an FAQ to a Shopify product page without an app. The theme editor has a collapsible row block for the layout, and product metafields let each product show its own answers. The work is not in the setup. It is in choosing questions customers actually ask.

One thing has changed since many older guides were written, so we will say it early: **FAQ markup no longer earns you expandable FAQ results in Google.** More on that below. Add an FAQ to help shoppers decide, not to win search features.

**Documentation checked December 5, 2026.**

## Step 1: Pick the questions from real data

An FAQ written from imagination answers questions nobody has. Take the questions from places where customers already ask them:

- your support inbox and chat,
- product reviews, especially the three-star ones,
- your store’s search reports, including searches with no results.

Our guide to [using support questions to fix your pages](/blog/shopify-support-questions-page-fixes) shows how to count and rank them. If shoppers keep asking the same thing, a Q&A widget lets them ask on the page itself; see our guide to [Shopify product questions and answers with Judge.me](/blog/judgeme-questions-answers-widget). For one product, three to six questions is plenty. If a question comes up constantly, the answer belongs higher on the page, not hidden in an FAQ.

## Step 2: Add a collapsible row to the product template

According to [Shopify’s metafields documentation](https://help.shopify.com/en/manual/custom-data/metafields/using-metafields), the steps in the theme editor are:

1. Open the theme editor and go to **Products → Default product**.
2. In **Product information**, select **Add block**.
3. Choose **Collapsible row**.
4. Set a heading and, if you like, an icon.

The block may have a different name in some themes. Shopify’s instructions describe the collapsible row; if your theme does not offer it, check the theme’s own documentation.

## Step 3: Do not type the answer straight into the block

This is the mistake that catches people. Text typed directly into a collapsible row appears on **every** product that uses that template. Shopify’s [theme troubleshooting page](https://help.shopify.com/en/manual/online-store/themes/theme-support/troubleshooting) describes exactly this problem.

That is fine for an answer that is the same for everything, such as your returns policy. It is wrong for anything specific to one product.

## Step 4: Use a product metafield for per-product answers

A metafield is a custom field on a product. You create it once, fill it in per product, and connect the block to it.

1. In Shopify admin, go to **Settings → Metafields and metaobjects → Product metafields**.
2. Add a definition. Shopify offers standard ones, such as “Care guide”, or you can create your own with a multi-line text type.
3. Open a product and fill in the new field.
4. Back in the theme editor, select the collapsible row, and on the row content choose **Connect dynamic source**. Pick your metafield.

Now each product shows its own text in that row. A useful detail from Shopify’s documentation: when the metafield is empty for a product, nothing is shown. So you can add the block once and only fill it in where it applies.

### Which approach for which question?

| Question type | Where the answer goes |
| --- | --- |
| Same for every product (returns, shipping times) | Typed into the block, or a shared page you link to |
| Different per product (dimensions, care, compatibility) | A product metafield connected as a dynamic source |
| Several structured Q&A pairs per product | A metaobject, if you are comfortable with them |

For the third case, [Shopify’s guide to connecting metaobjects](https://help.shopify.com/en/manual/custom-data/metaobjects/connecting-to-your-online-store/connecting-metaobjects) explains that a metaobject can connect to a whole block, with its fields mapped automatically. It needs Storefronts access switched on. For most stores, two or three metafields are simpler and enough.

## What Google does with FAQ markup now

Older guides tell you to add FAQPage structured data to get expandable questions under your search result. That advice is out of date.

Google’s own [documentation updates page](https://developers.google.com/search/docs/appearance/structured-data/faqpage) records two changes in 2026: a notice added on May 8 that the FAQ rich result would stop appearing from May 7, 2026, and the removal of the FAQ rich result documentation on June 15 because the feature is no longer shown in Search. FAQ is also absent from Google’s [list of supported structured data features](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

So no site is currently eligible for FAQ rich results. We could not find a statement from Google on whether leaving old FAQ markup in place does any harm. Our practical advice: do not pay for an app whose main promise is FAQ rich results, and do not write FAQ answers for search engines. Write them for the shopper who is on the page with a doubt.

The content still helps with search in the ordinary way, because a clear answer on the page is text that matches what people look for.

## How to write an answer that helps

- **Answer in the first sentence.** “Yes, it fits laptops up to 15 inches.” Then add detail.
- **Use the customer’s words** for the question, not yours.
- **Be specific.** “Ships in 2 business days” beats “ships quickly”.
- **Keep it true.** An FAQ that promises something your operations do not deliver creates a support ticket and a refund.

## Check it on a phone

Open the product on a phone. Confirm the rows open and close, that the text is readable, and that the FAQ sits below the buy button, not above it. Then open a product with an empty metafield and confirm the row does not show. Add this to your [product page audit](/blog/shopify-product-page-audit).

## FAQs

### Can I add an FAQ to a Shopify product page without an app?

Yes. Use the collapsible row block in the theme editor, and product metafields for answers that differ by product.

### Why does my FAQ text show on every product?

Because it was typed directly into the block on a shared template. Connect the block to a product metafield as a dynamic source instead.

### Does FAQ schema still get rich results in Google?

No. Google’s documentation records that the FAQ rich result stopped appearing from May 7, 2026, and the documentation for it was removed in June 2026.

### How many questions should a product FAQ have?

Three to six for most products. If a question is asked constantly, put the answer higher on the page instead.
