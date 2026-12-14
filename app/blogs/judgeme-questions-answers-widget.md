---
title: "Shopify Product Questions and Answers With Judge.me"
description: "Add Shopify product questions and answers with Judge.me: the Q&A widget, AI Product FAQs and Store FAQs, moderation, Ask community and importing Q&A by CSV."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Q&A", "Product FAQ", "Shopify Apps", "Tutorial"]
keywords: ["shopify product questions and answers", "shopify q&a app", "product faq shopify", "judge.me q&a"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-questions-answers-widget.webp"
    alt: "Poster-style cover for Shopify Product Questions and Answers With Judge.me"
---

Shopify product questions and answers give shoppers a place to ask what the product page doesn’t say, and give you a public record of the answers. Judge.me covers this with three tools: a Q&A widget where shoppers ask and you answer, a Product FAQs widget drafted from each product’s reviews, and a Store FAQs widget for store-wide questions such as shipping and returns. This guide shows how to set up each one, moderate questions and import Q&A from another app.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s question problem

Dana runs Ridgeline Roasters, a US coffee store. Her inbox fills with the same questions: is this roast good for espresso, how fresh are the beans when they ship, what grind should I pick for a pour-over? She wants those answers on the product page, where the next shopper will find them, and she wants a store-wide FAQ for shipping and subscriptions.

## Which Judge.me Q&A tool fits

| Tool | Where it shows | Who writes the content | Plan |
| --- | --- | --- | --- |
| Q&A widget | A **Questions** tab and **Ask a question** button in the Review Widget, plus a question count in the Star Rating Badge | Shoppers ask; you, and optionally other customers, answer | Awesome |
| Product FAQs | A block on product pages | AI drafts from the product’s reviews, plus FAQs you write | Awesome |
| Store FAQs | A block on any page, usually the home page | AI drafts from your product descriptions, plus FAQs you write | Awesome |

All three need the Awesome plan, according to the help center articles and the [Judge.me pricing page](https://judge.me/pricing). Awesome costs $15 a month, which the pricing page calls “the most you can ever pay”.

## How to add shopify product questions and answers with the Q&A widget

The Q&A widget lives inside the Review Widget, so [install the Review Widget on your product page](/blog/judgeme-setup-shopify) first. The steps below follow the [Q&A widget article](https://judge.me/help/en/articles/8420858-questions-and-answers-widget-q-a-widget) for the new widget version. If you installed Judge.me after December 9, 2025, you may already have it by default.

1. In your Judge.me admin, go to **Settings > Widgets > Questions and Answers**.
2. In the **Review Widget** section, check **Let customers ask questions**.
3. Click **Save**.

To show a question count next to the stars:

1. On the same page, open the **Star Rating Badge** section.
2. Check **Show questions count**.
3. For **Badge position**, choose **Show beneath the Star Rating Badge** or **Show next to the Star Rating Badge**.
4. Optionally, check **Show icon next to the badge** and pick a **Badge color**.
5. Click **Save**.

You can change the form wording, such as “Ask a question about this product”, in the **Text** section of the same page.

The legacy widget uses different settings: **Show Q&A Tab** and **Show Q&A Badge** in the **Install** section. To use the new version, the help center says you first need to upgrade to the new Review Widget.

## Answer and moderate questions

New questions are hidden until you publish them. Everything happens in **Reviews > Customer questions**, per the [Q&A widget article](https://judge.me/help/en/articles/8420858-questions-and-answers-widget-q-a-widget).

1. Click the **Reply** icon on a question, type in **Your answer**, then click **Send answer**.
2. Click the status button (**Pending** or **Published**) and choose **Publish question**. Replying alone doesn’t publish it.
3. To edit or delete a question, use the 3-dot menu: **Edit question** or **Delete question**.
4. To act on several questions, tick their boxes and click **Publish questions**, **Hide questions** or **Delete questions**.

When you or another customer answers, Judge.me emails the person who asked. On Awesome, you can customize that **Q&A notification** email under **Settings > Email templates**.

### Ask community

**Ask community** emails recent buyers of the product and asks them to answer a question. From the question’s 3-dot menu, select **Ask community**, choose how many recent orders to email (from **10 orders** to **100 orders**), then click **Send question**. Each customer can post one answer, and the link works for 30 days.

For Dana, that’s useful for questions like “How does this roast taste as cold brew?”, where a customer who has tried it can give a better answer than a product description.

## Set up AI Product FAQs

The [Product FAQs article](https://judge.me/help/en/articles/16598581-setting-up-and-managing-the-product-faqs-widget) describes a block that shows FAQs on each product page. AI drafts some of them from that product’s customer reviews, and you write the rest.

1. Go to **Settings > Widgets** and click the **Add a widget** tab.
2. In **Browse all widgets**, find the **Product FAQs** card and click **Install**.
3. Click **Go to theme editor**, drop the **Product FAQs (Paid)** block on your product template and click **Save**.
4. Wait for Judge.me’s email saying the first FAQs are ready. The first batch may take a few hours.
5. Open **Settings > Reviews > Products**, click a product, then click **Manage FAQs** in the **Product FAQs** section.
6. Read each AI FAQ, edit where needed, then **Publish all** or publish them one by one.

To add your own, click **Create FAQ**, write the question and answer, then click **Save FAQ**. Your own FAQs go live right away. Editing an AI FAQ moves it to **Your FAQs**.

![Judge.me Product FAQs widget in accordion layout with three questions and one expanded answer](/blog/judgeme/judgeme-questions-answers-widget-1.webp)

*Image: Judge.me help center.*

The help center notes that answers are written into the page HTML when it loads. The widget also adds **FAQPage** structured data, so search engines and AI shopping assistants can read the answers. For more on that, see our guide to [Shopify reviews in Google Shopping and search](/blog/judgeme-google-shopping-reviews).

## Set up Store FAQs

[Store FAQs](https://judge.me/help/en/articles/16187081-setting-up-and-managing-the-store-faqs-widget) works the same way, but for store-wide questions, and its AI drafts come from your product descriptions rather than reviews.

1. Go to **Settings > Widgets**, find the **Store FAQs** card and click **Install**.
2. Click **Go to theme editor**, drop the **Store FAQs** block where you want it and click **Save**.
3. When Judge.me emails you that the draft is ready, click **Manage FAQs** on the card.
4. Review, edit and publish the AI FAQs, or click **Create FAQ** to write your own.

You can have up to 50 of your own FAQs and up to 10 AI FAQs. Style both widgets in the Shopify theme editor: **Accordion** or **Badges** layout, colors, corners, text size, maximum width and the heading.

![Judge.me Store FAQs widget showing a list of store-wide questions in an accordion](/blog/judgeme/judgeme-questions-answers-widget-2.webp)

*Image: Judge.me help center.*

If you’d rather build a FAQ section without an app, our guide on [adding a FAQ to a Shopify product page](/blog/add-faq-to-shopify-product-page) covers theme-based options.

## Import Q&A from another app

The [Importing Q&A article](https://judge.me/help/en/articles/8223335-importing-q-a) uses a Google Sheet template. It doesn’t say which plan you need.

1. Open Judge.me’s Q&A Google Sheet template and click **Make a copy**.
2. Fill in **question_content** and either **product_id** or **product_handle**. Those are the only required columns. Add **answer_content** to include answers.
3. Use **curated**: “ok” publishes, “spam” hides, and blank publishes on import.
4. Download the sheet with **File > Download > Comma Separated Values (.csv)**.
5. In Judge.me, go to **Reviews > Customer questions**, click **Import**, then **Add files**, and upload a .csv, .xls or .xlsx file.
6. Click **Import**.

The import takes around 5 minutes. Judge.me then emails a summary, including a CSV of any rows that failed and why. Imports don’t send notification emails to customers.

## Mistakes to avoid

- **Replying without publishing.** A reply doesn’t make the question visible. Publish it from the status button.
- **Publishing AI FAQs unread.** The help center says to always read them first, because outdated reviews or vague descriptions produce outdated answers.
- **Expecting AI FAQs on new products.** Product FAQs need at least 2 verified reviews per product. Store FAQs need product descriptions with real detail.
- **Expecting guidance to add facts.** Generation guidance (up to 500 characters for Product FAQs) can only steer within what reviews or descriptions already say. If guidance both emphasizes and avoids an overlapping topic, “avoid” wins.
- **Switching themes and forgetting the block.** The FAQ blocks don’t carry across themes, and the Judge.me app embed must stay on.
- **Editing question text casually.** Changing a question’s wording emails the customer who asked it.
- **Bulk actions beyond one page.** Bulk selection covers only the current page, up to 50 questions.

## FAQ

### Is Judge.me Q&A free?

No. The help center and pricing page list Questions & Answers, Product FAQs and Store FAQs as Awesome features.

### Can I put the Questions tab first?

No. The Review Widget always opens on the **Reviews** tab, even if it’s empty, and **Questions** shows as a second tab.

### What happens to my FAQs if I downgrade?

They’re kept in your account, but the widgets stop showing and you lose access to FAQ management until you upgrade again.

### How often can I generate more AI FAQs?

The first **Generate more** runs immediately. After that, you wait 30 days between runs (per product for Product FAQs).

### Can I export my questions?

Yes. Click **Export** in **Customer questions**. With 250 or more questions, Judge.me emails the file to your admin notification address.

**Related:** [Judge.me Review: Free vs Awesome, Features and Limits](/blog/judgeme-review-shopify) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
