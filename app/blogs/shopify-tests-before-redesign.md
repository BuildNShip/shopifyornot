---
title: "Shopify Tests to Run Before You Redesign Your Store"
description: "Before paying for a Shopify redesign, test the specific changes it is supposed to deliver. Here are the tests we would run with Rollouts, and how to read them."
date: "2026-11-24"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["A/B Testing", "Shopify Rollouts", "Product Pages", "Conversion Optimization"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-tests-before-redesign.webp"
    alt: "Poster-style cover: small tests to run on headlines, shipping notes and photos before a full redesign"
---

A redesign changes everything at once. If sales go up afterwards, you do not know which change did it. If they go down, you do not know what to undo. We work with merchants on their stores, and our advice before any redesign is the same: first test the handful of specific changes the redesign is meant to deliver.

If a small test wins, you have learned something you can keep even if the redesign never happens. If it loses, you have just saved yourself from building it into a new theme.

**Shopify documentation checked December 5, 2026.** The test ideas below are suggestions. They contain no measured results.

## What Shopify gives you for testing

Shopify’s built-in tool is Rollouts, under **Markets → Rollouts**. An Experiment shows a control and a treatment to different visitors and compares them. Our [Shopify Rollouts guide](/blog/shopify-rollouts) covers setup; here is what matters for planning tests, from [Shopify’s requirements](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations) and its [setup documentation](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout):

- **Plan:** Experiments need the Grow plan or higher.
- **What you can change:** the theme, the checkout and accounts configuration, market catalogs, and existing discounts.
- **One theme change per rollout.** You cannot stack several theme tests in one.
- **No device or segment targeting.** Assignment is random, and you only choose what share of traffic takes part.
- **Defaults:** a 50/50 split and an end date 90 days after the start. Both can be edited.

For a theme experiment, [Shopify’s rollout analytics](https://help.shopify.com/en/manual/markets/rollouts/analytics) report four metrics: conversion rate, added to cart rate, reached checkout rate, and bounce rate. Checkout experiments report checkout conversion rate. Bots, and visitors who ended up in both groups, are excluded.

## How we would write up each test

Before starting any test, write four lines:

1. **The question.** One sentence, answerable with yes or no.
2. **The single change.** What is different in the treatment, and nothing else.
3. **The metric that decides it.** Chosen before you look at any data.
4. **The stop rule.** The date you will read the result, and what you will do in each case.

The fourth line is the one people leave out, and it matters most. Without it, the temptation is to stop the test on the first good day.

## Four tests worth running first

These are changes a redesign brief typically promises. Each one can be tested on your current theme.

### Test 1: Delivery information next to the buy button

- **Question:** Do more visitors buy when they can see the delivery estimate before adding to cart?
- **Change:** Move the existing delivery information directly above or below the buy button. Do not rewrite it.
- **Metric:** Conversion rate. Watch added to cart rate for a clue about where the change happened.

### Test 2: A shorter product page

- **Question:** Does removing sections below the buy box help or hurt?
- **Change:** Remove the sections that do not help a shopper decide. Keep the price, images, and description identical.
- **Metric:** Added to cart rate, with conversion rate as the check.

This one is worth running because a redesign tends to add sections. If a shorter page performs the same, you have learned that the extra sections were not doing anything.

### Test 3: The first image

- **Question:** Does a different lead image change how many visitors add to cart?
- **Change:** Swap only the first image, for example from a plain product shot to the product in use.
- **Metric:** Added to cart rate.

### Test 4: Returns information on the product page

- **Question:** Does showing the returns policy on the product page reduce hesitation?
- **Change:** Add a short returns summary near the buy button, linking to the full policy.
- **Metric:** Conversion rate.

## How to read the result honestly

Shopify shows a control and treatment table and a confidence interval chart for each metric. Its Help Center does not state a minimum sample size, a recommended duration, or a rule for when a result is conclusive. So that judgment is yours.

Our rules:

- **Look at the interval, not just the difference.** If the interval still includes both a meaningful gain and a meaningful loss, the honest result is “we don’t know yet”.
- **Do not edit the test while it runs.** Shopify warns that editing mid-experiment, or overlapping experiments, can skew results.
- **Change one thing.** A new image, a new price, and a new layout tested together can tell you the package won, but not why.
- **Accept “no difference”.** It is a real finding. It means the redesign should not spend money on that change.

If your store does not get enough orders to reach a clear answer, do not force it. Fix the problems you can reproduce instead, using the [product page audit](/blog/shopify-product-page-audit), and treat testing as something to return to when traffic allows.

## What to take into the redesign brief

After the tests, your brief changes from “make it look modern” to a short list:

- changes that won, which the new design must keep;
- changes that made no difference, which are optional;
- changes that lost, which the new design must not include.

That list is worth more to a designer or agency than a mood board, and it gives you a way to hold the finished design to account. When the new theme is ready, Rollouts can also test it against the old one before you switch.

## FAQs

### Can I A/B test on any Shopify plan?

No. Rollouts is available on Basic and higher, but Experiments need the Grow plan or higher.

### Can I test a change only on mobile visitors?

No. Rollouts does not target by device, customer segment, or tag. Assignment is random.

### How long should a Shopify A/B test run?

Shopify’s Help Center does not give a recommended duration. The default end date is 90 days after the start, and you can change it. Decide your review date before you start.

### Should I test before every redesign?

Yes, if you have the traffic for it. Testing the redesign’s main ideas first is cheaper than discovering after launch that one of them hurts sales.
