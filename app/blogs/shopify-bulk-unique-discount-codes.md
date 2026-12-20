---
title: "Bulk Discount Codes on Shopify: Generate Thousands"
description: "Create bulk discount codes on Shopify with Cody: thousands of unique promo codes on one discount, with length, prefix, look-alikes and the 10× rule."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Shopify Sidekick", "Tutorial"]
keywords: ["bulk discount code", "bulk promo code", "create discount code", "how to create coupon code", "shopify unique discount codes"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-bulk-unique-discount-codes.webp"
    alt: "Poster-style cover: “2,000 codes, no two alike” beside Cody settings: 2,000 codes, length 8, prefix THANKS, look-alikes left out and codes shaped THANKS-XXXX-XXXX"
---

A bulk discount code batch gives each customer their own code, so one shared code can’t spread around the internet. Shopify’s own **Generate code** button gives you one code at a time. This guide walks through creating hundreds or thousands of unique codes at once with Cody: picking the discount, each setting, the rule that limits short codes, and how to let Sidekick fill in the form. For every free way to generate codes, including without an app, see our [discount code generator guide](/blog/shopify-discount-code-generator).

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** This is one of our [Cody guides](/blog/cody-bulk-discount-codes-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield tucks a printed thank-you card into every Ridgeline Roasters order. She wants each card to carry its own code for 15% off the next bag, so she can tell a card code from one copied off a forum.

Her worry is the printing. A customer reading `8` as `B`, or `0` as `O`, gets an error at checkout and gives up. She needs codes that are hard to misread.

## When to use it

- **You need new codes in a format you choose:** this guide.
- **You already have a list of codes:** go to [import discount codes from a CSV](/blog/shopify-import-discount-codes-csv).
- **You need just one code:** use Shopify’s own **Generate code** button (see below).
- **You haven’t installed Cody yet:** start with our [Cody review](/blog/cody-bulk-discount-codes-review).
- **Your discount runs as a Hype Discounts campaign:** see [bulk redeem codes in a Hype campaign](/blog/shopify-bulk-redeem-codes-campaign).
- **Your offer is free shipping over an amount, not a code:** see our [free shipping bar guide](/blog/shopify-free-shipping-progress-bar).

## Before you start: the discount

Cody adds codes to a discount you already have. It never creates one or changes its value, rules or dates. So set those up in Shopify first, under **Discounts**, as a discount customers apply with a code. Automatic discounts can’t hold codes. If you’re unsure which kind fits, see [automatic discount vs discount code](/blog/shopify-automatic-discount-vs-code).

Every code in the batch follows that discount’s settings, including its usage limits. Read [make unique discount codes single-use](/blog/shopify-unique-code-usage-limits) before you send codes out.

## Step 1: Choose the discount

1. Open Cody and click **Create discount codes** on **Code batches**.
2. Type part of the discount’s name in **Search discounts**, or page through the list. Cody lists code discounts newest first, 10 to a page.
3. Clear **Active only** if you want to include scheduled or expired discounts.
4. Click **Select** next to the discount.

The heading changes to **Adding codes to** and the discount’s name. **Change discount** lets you pick another.

Codes on a scheduled or expired discount work only while it’s active. An empty list means you have no code discounts yet.

## Step 2: Set the number, length, prefix and suffix

Keep **Generate random codes** selected under **Choose method**, then fill in:

| Setting | What it does | Range |
| --- | --- | --- |
| **Number of codes** | How many codes the batch makes | 1 to 20,000,000 |
| **Code length** | Random characters per code, not counting prefix or suffix | 1 to 50 |
| **Prefix** | Text before the random part, kept as you type it | Up to 50 characters |
| **Suffix** | Text after the random part, kept as you type it | Up to 50 characters |

The random part always uses capital letters. A prefix like `THANKS` helps you spot where a code came from on an order.

Shopify allows 20,000,000 discount codes per store in total, per its [discount codes help page](https://help.shopify.com/en/manual/discounts/discount-types/discount-codes). Codes you already have lower what a batch can add.

## Step 3: Pick the characters

Click **Show advanced options**:

| Advanced option | What it does | Default |
| --- | --- | --- |
| **Character set** | **Letters and numbers** (A to Z, 0 to 9), **Letters only** or **Numbers only** | **Letters and numbers** |
| **Exclude look-alike characters** | Leaves out 0/O, 1/I/L, 2/Z, 5/S and 8/B, so codes typed from print aren’t misread | On |
| **Group characters with dashes** | Splits the random part into even blocks of up to 4, with the prefix and suffix as their own blocks | Off |

For printed codes, leave look-alikes excluded. Dashes make long codes easier to type.

## Step 4: Check the possible codes

**Preview** shows samples (click **Shuffle** for new ones) and a **Possible codes** count for your settings.

The docs set a rule here: you need at least 10 times as many possible codes as you ask for. If you don’t have enough, Cody asks you to raise the length or choose a wider character set.

This bites hardest with **Numbers only** and look-alikes excluded. The docs note that leaves only 3, 4, 6, 7 and 9, so codes need to be longer. As a rough illustration, five digits at length 4 give 625 combinations, enough for only 62 codes under the 10× rule.

The preview samples aren’t real codes. Your codes come from the download once the batch finishes.

Planning a very large batch? Check [how many discount codes Shopify allows](/blog/shopify-discount-code-limits).

## Step 5: Generate and download

1. Click **Generate codes**. Cody takes you back to **Code batches**, where the batch shows its progress.
2. Wait until it shows **Complete** or **Partial**. You can close Cody meanwhile.
3. Click **Download** to get a CSV with `code` on the first line and one code per line.

The file has only the codes Shopify confirmed. Codes are unique within a batch, but if one already exists in your store, Shopify rejects it. If a batch ends **Partial** or **Failed**, see [discount codes not created](/blog/shopify-discount-codes-not-created).

## The docs’ example

Number of codes `5000`, length `8`, prefix `VIP`, with dashes on, gives codes like `VIP-A3K9-XM7Q`.

## Let Sidekick fill in the form

Sidekick, Shopify’s AI assistant in your admin, can fill in Cody’s form when Cody is installed. Ask in your own words, for example: “Add 500 unique codes to my Summer sale discount, 10 characters with a VIP- prefix.”

1. Sidekick opens Cody’s code form.
2. It picks the discount and fills in the number, length, prefix, suffix and character options.
3. Check the form and the **Preview**.
4. Click **Generate codes** yourself.

Sidekick never creates codes, so nothing happens until you click. A few tips from the [Sidekick doc](https://cody.rldocs.com/docs/0375ec3b-07f9-453a-abd5-68b823d6b37a):

- If Sidekick doesn’t use Cody, name Cody in your question.
- If it says it can’t open the form for your discount, ask it for the link to Cody’s code generator, open it, then ask again.
- It can’t upload a CSV. Pick files in Cody.

You can also ask it how a batch is going. For Sidekick and Shopify discounts more broadly, see [Shopify Sidekick discounts](/blog/shopify-sidekick-discounts).

## How to create a coupon code in Shopify, one at a time

If you need a single code, you don’t need an app. When you create an amount off discount in Shopify, the [Help Center](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) says you can type a code name or click **Generate code** on desktop (tap the refresh icon on mobile) for a random one. That gives you one code. Cody is for when you need many codes on the same discount.

## How Dana uses it now

Dana created a 15% off code discount in Shopify for thank-you cards. In Cody she asked for 2,000 codes, length 8, prefix `THANKS`, with look-alikes excluded and dashes on. The preview showed codes in the `THANKS-XXXX-XXXX` shape, and the possible-codes count cleared the 10× rule easily. She sent the downloaded CSV to her print shop for the cards.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

## FAQ

### How do I create a bulk discount code batch in Shopify?

Create a code discount in Shopify, then use an app like Cody to add many unique codes to it. Shopify’s own **Generate code** button makes a single random code.

### Why does Cody say I need a longer code length?

Your settings don’t allow 10 times as many possible codes as you asked for. Raise **Code length** or choose a wider **Character set**.

### Can I create a bulk promo code batch without an app?

Shopify’s admin creates one code at a time with **Generate code**. Developers can add codes through Shopify’s API. Our [discount code generator guide](/blog/shopify-discount-code-generator) compares the options.

### Can I make codes that are only numbers?

Yes. Pick **Numbers only**. With look-alikes excluded, only 3, 4, 6, 7 and 9 are used, so make the codes longer.

### Can Sidekick create discount codes for me?

It can fill in Cody’s form, but it never creates codes. You check the preview and click **Generate codes** yourself.

**Next:** [Import Discount Codes Into Shopify From a CSV](/blog/shopify-import-discount-codes-csv).
