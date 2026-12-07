---
title: "How to Prioritize Shopify Conversion Work"
description: "When ad costs are high, fix the leak closest to the sale first. Here is how we would read Shopify’s conversion funnel and rank what to work on."
date: "2026-11-13"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Conversion Optimization", "Shopify Analytics", "Checkout", "Store Economics"]
readingTime: "5 min read"
cover:
    url: "/blog/prioritize-shopify-conversion-work.webp"
    alt: "Poster-style cover: a ranked list of conversion fixes from checkout errors to a new theme"
---

When every visitor costs money, the order in which you fix things matters as much as what you fix. Our rule is simple: work backwards from the sale. Fix what is broken at checkout before the cart, the cart before the product page, and the product page before the homepage.

The reason is arithmetic. A visitor at checkout has already cost you the click and survived every earlier step. Losing them there wastes the most money per person.

**Shopify documentation checked December 5, 2026.**

## Step 1: Read the funnel Shopify already gives you

Shopify’s **Conversion rate breakdown** report sits under **Analytics → Reports**, in the Behavior category. According to [Shopify’s behavior reports documentation](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports), it shows four stages:

1. All sessions
2. Sessions with cart additions
3. Sessions that reached checkout
4. Sessions that completed checkout

There is one detail in that documentation that changes how you read the report. **Each stage’s rate is divided by total sessions, not by the stage before it.** So the numbers always get smaller as you go down, and the smallest number is not automatically the biggest problem.

## Step 2: Work out the step-to-step rates yourself

To see where people actually drop out, divide each stage by the one before it. Here is an illustrative example, not real store data:

| Stage | Sessions | Share of all sessions | Share of previous stage |
| --- | --- | --- | --- |
| All sessions | 10,000 | 100% | |
| Added to cart | 600 | 6% | 6% |
| Reached checkout | 300 | 3% | 50% |
| Completed checkout | 150 | 1.5% | 50% |

Read the last column. Half of the people who add to cart never reach checkout, and half of those who reach checkout do not finish. The report’s own percentages (6%, 3%, 1.5%) make the product page look like the weak point. The step-to-step view shows two later steps each losing half of the people who were ready to pay.

## Step 3: Which step should you fix first?

Shopify’s own writers give two different answers. One [Shopify blog guide to funnel leaks](https://www.shopify.com/blog/conversion-funnel-leaks) says to fix the leaks closest to revenue first. A [Shopify enterprise guide to funnel analysis](https://www.shopify.com/enterprise/blog/conversion-funnel-analysis) says to start with the step furthest from its benchmark, and points out that the first drop, from session to product view, is usually the largest and often normal.

We side with the first when traffic is paid for, with one check borrowed from the second: make sure the step is actually worse than it should be. Our order of work:

1. **Anything broken.** A discount code that fails, a payment method that errors, a variant that adds the wrong item. Broken beats slow, at any stage.
2. **Checkout.** People here have decided to buy.
3. **Cart.** People here are close.
4. **Product page.** Where the decision is made.
5. **Collection and landing pages.**
6. **Homepage.** Last, despite being the page everyone has opinions about.

## Step 4: Split the funnel before you trust it

A blended funnel hides problems. Before picking a fix, split the same report by:

- **Device.** A checkout that works on desktop and fails on mobile will look like a mild problem in the blended number.
- **Traffic source.** Paid social visitors and returning email subscribers behave very differently. A “conversion problem” is sometimes a change in the traffic mix.
- **Landing page.** One campaign pointed at the wrong page can drag the whole store’s rate down.

If the drop is concentrated in one device or one source, that is your fix. If your overall rate fell and you are not sure the fall is real, check our guide to [telling a real conversion drop from a measurement change](/blog/shopify-conversion-drop-real-or-measurement) first.

## Step 5: Score each candidate fix

For every fix on the list, write down three things:

| Question | Why it matters |
| --- | --- |
| How close to the sale is it? | Closer means more wasted spend per lost visitor |
| How many sessions reach this step? | A fix on a step few people reach has a low ceiling |
| How hard is it to do and undo? | Cheap, reversible fixes go first |

A returns line added to the product page scores well: close to the decision, seen by everyone who considers buying, and done in ten minutes. A full navigation rebuild scores badly: far from the sale, slow, and hard to reverse.

## What we would not spend money on yet

Until the lower funnel is working, we would hold off on a homepage redesign, a new theme, and more ad spend. Sending more paid visitors into a checkout that loses half of them only makes the loss bigger.

For specific fixes at each stage, see the [cart fixes guide](/blog/shopify-cart-fixes) and the [30-minute product page audit](/blog/shopify-product-page-audit).

## FAQs

### What should I fix first to improve Shopify conversion?

Anything that is broken, then the step closest to the sale that is underperforming. For most stores that means checkout and cart before the product page.

### Where is the conversion funnel in Shopify?

In the Conversion rate breakdown report, under Analytics → Reports in the Behavior category.

### Why do the funnel percentages in Shopify look so small?

Because Shopify divides each stage by total sessions, not by the previous stage. Divide each stage by the one before it to see the real drop at each step.

### Should I increase ad spend or fix conversion first?

Fix the lower funnel first. More traffic into a leaking checkout increases the amount you lose.
