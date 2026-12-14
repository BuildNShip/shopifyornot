---
title: "Cody Review: Free Bulk Discount Codes for Shopify"
description: "A docs-based Cody review: how it adds bulk unique codes to a Shopify discount, the 20,000,000-code limit, its one permission, Sidekick and what it won’t do."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Review", "Bulk Discounts"]
keywords: ["cody bulk discount codes review", "shopify bulk discount codes app", "free unique discount code generator shopify", "shopify unique discount codes"]
readingTime: "6 min read"
cover:
    url: "/blog/cody-bulk-discount-codes-review.webp"
    alt: "Poster-style cover: “Cody, read closely” beside Cody’s basics: free, up to 20,000,000 codes per batch, discount permissions only, it doesn’t send codes, and it works with Sidekick"
---

This Cody review is for Shopify merchants who need hundreds or thousands of unique discount codes instead of one shared code. It’s built from Cody’s help center rather than hands-on testing, and covers what the app does, what it costs, what it can see and where it stops.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** Cody is on the [Shopify App Store](https://apps.shopify.com/cody-bulk-discount-codes).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a small-batch coffee roastery in Asheville, North Carolina, selling whole-bean coffee, brewing gear and gift sets.

Her newsletter welcome code, one code shared by everyone, turned up on a coupon site. She wants each subscriber to get their own code instead. Before installing anything, she checked what a bulk code app would cost, what it could read and what it would leave for her to do.

## When to use it

- **You’re deciding whether to install Cody:** read this review first.
- **You want random codes like `VIP-A3K9-XM7Q`:** go to [generate thousands of unique discount codes](/blog/shopify-bulk-unique-discount-codes).
- **You already have a list of codes:** go to [import discount codes from a CSV](/blog/shopify-import-discount-codes-csv).
- **A batch shows Partial or Failed:** go to [discount codes not created](/blog/shopify-discount-codes-not-created).
- **You’re comparing free ways to make codes:** see our [free discount code generator options](/blog/shopify-discount-code-generator).
- **Your codes are for a Hype Discounts campaign:** see [bulk redeem codes in a Hype campaign](/blog/shopify-bulk-redeem-codes-campaign).

## What Cody does

Cody adds unique codes to a discount you already have in Shopify. That’s the whole job.

You create a code discount in your Shopify admin under **Discounts** first, with the value, rules and dates you want. Then, in Cody, you pick that discount and either generate random codes or upload a file of codes. Each run is a **batch**, and **Code batches** shows its progress.

The docs are firm on one point: Cody never creates a discount or changes one. The value, rules and dates stay as you set them in Shopify, and every code Cody adds follows them. To change what a code gives, edit the discount in Shopify.

| Method | Use it when | Guide |
| --- | --- | --- |
| **Generate random codes** | You need new codes in a format you choose | [Generate unique codes](/blog/shopify-bulk-unique-discount-codes) |
| **Upload codes from CSV** | You have codes from a partner or an old platform | [Import codes from a CSV](/blog/shopify-import-discount-codes-csv) |

## What Cody costs

Cody is free. The [Cody FAQ](https://cody.rldocs.com/docs/9cd8f967-8853-46c0-b3f4-af54cf0b64d6) says it has no plans or charges, and every feature is free. There’s no subscription to approve at install and none to cancel later.

## How many codes you can make

One batch can hold up to 20,000,000 codes.

That number has a ceiling on Shopify’s side too. Shopify’s [discount codes help page](https://help.shopify.com/en/manual/discounts/discount-types/discount-codes) sets a cumulative limit of 20,000,000 unique discount codes per store, and says apps can’t raise it. So codes your store already has lower what a batch can add. Once a store hits the limit, you delete codes in Shopify to make room.

Big batches take a while. Cody sends codes to Shopify and then checks which ones Shopify created, and the docs call the time remaining an estimate. You can close the app while a batch runs, and it keeps going.

## What data Cody can access

Cody asks for two permissions, both about discounts:

| Permission | What Cody does with it |
| --- | --- |
| Read discounts | Lists your code discounts so you can pick one |
| Edit discounts | Adds codes to the discount you pick |

The docs say it can’t see your products, orders or customers, can’t take payments and can’t see card details. Like every Shopify app, it sees basic store details: your store’s name and contact email, and the name and email of the staff member using it. Cody shows only in your Shopify admin and in Sidekick, and nothing changes on your storefront or theme. See [what data Cody can access](https://cody.rldocs.com/docs/3fd8ed1f-0358-475e-9dc4-21452c6cdbeb).

## Sidekick support

Sidekick is Shopify’s AI assistant in your admin. With Cody installed, you can ask it about your batches, like progress or how many codes were created, and have it fill in Cody’s code form in your own words. Sidekick never creates codes: nothing happens until you click **Generate codes** yourself. It can’t upload a CSV file. Our [unique codes guide](/blog/shopify-bulk-unique-discount-codes) has the steps.

## What Cody doesn’t do

- **It doesn’t send or show codes to customers.** Cody makes codes and gives you a CSV download. Getting them into an email, a text message or a printed card is up to you. See [send unique discount codes to customers](/blog/shopify-send-unique-discount-codes).
- **It doesn’t work with automatic discounts.** Automatic discounts can’t hold codes, so Cody doesn’t list them. If you’re unsure which kind you need, see [automatic discount vs discount code](/blog/shopify-automatic-discount-vs-code).
- **It doesn’t remove codes.** Deleting a batch in Cody removes Cody’s record only, and the codes keep working. To remove codes, delete them in your Shopify admin under **Discounts**.
- **It doesn’t set usage limits per code.** Limits come from the parent discount. Read [make unique discount codes single-use](/blog/shopify-unique-code-usage-limits) before you send a batch out.

## Uninstalling

Wait until no batch is still **Queued**, **Generating**, **Sending** or **Confirming**, since Cody can’t finish a batch once it’s gone. Download any batches you want a list of. Then go to **Settings > Apps** in your Shopify admin, click the horizontal ellipsis icon for Cody, select **Uninstall** and confirm.

The codes Cody created stay on your discounts and keep working. Uninstalling doesn’t change your discounts.

## Pros and cons from the docs

These come from the documentation, not from running the app.

**Pros**

- Free, with no plans.
- Only discount permissions, and nothing on your storefront.
- Large batches, up to Shopify’s own store limit.
- Codes survive uninstalling.

**Cons**

- You need a separate tool or process to get codes to customers.
- No way to remove codes or mark one as used from inside the app.
- Usage limits live on the parent discount, which takes some care to set up.

## The guides

1. [Generate Thousands of Unique Discount Codes on Shopify](/blog/shopify-bulk-unique-discount-codes)
2. [Import Discount Codes Into Shopify From a CSV](/blog/shopify-import-discount-codes-csv)
3. [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits)
4. [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes)
5. [Shopify Discount Codes Not Created? Fix Cody Batches](/blog/shopify-discount-codes-not-created)

Worried about a shared code spreading online? See [Shopify discount code leaks](/blog/shopify-discount-code-leaks).

## How Dana uses it now

Dana created a new code discount in Shopify for her welcome offer, then installed Cody and approved its two discount permissions. She generated a batch of codes for new subscribers and downloaded the CSV for her email tool. She retired the old shared welcome code in Shopify, since Cody doesn’t remove codes for her.

## FAQ

### Is Cody really free?

Yes. The docs say Cody has no plans or charges, and every feature is free.

### How many discount codes can I create at once?

Up to 20,000,000 in one batch. Shopify allows 20,000,000 discount codes per store in total, so codes you already have lower that number.

### Can Cody create the discount for me?

No. Create a code discount in Shopify first, with its value, rules and dates. Cody only adds codes to it.

### Does Cody email the codes to my customers?

No. Cody gives you a CSV of the created codes. You load it into the tool you use to reach customers.

### Do my codes stop working if I uninstall Cody?

No. Codes Cody created stay on your discounts in Shopify and keep working.

**Next:** [Generate Thousands of Unique Discount Codes on Shopify](/blog/shopify-bulk-unique-discount-codes).
