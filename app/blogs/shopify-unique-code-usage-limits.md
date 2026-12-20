---
title: "Make Unique Discount Codes Single-Use on Shopify"
description: "How a Shopify discount’s usage limits apply to every unique code Cody adds: making each code single-use, one use per customer, stacking and the original code."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Usage Limits", "Discounts"]
keywords: ["shopify single use discount codes", "shopify unique discount code usage limit", "limit discount code to one use shopify", "cody discount code limits"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-unique-code-usage-limits.webp"
    alt: "Poster-style cover: “One code, one use” beside 2,000 codes on one discount, total uses set to 1, one use per customer ticked, the typed code deleted and a test order with one code"
---

Single-use discount codes on Shopify come from the parent discount, not from the codes themselves. When Cody adds thousands of unique codes to one discount, every code follows that discount’s settings. This guide covers which boxes to tick so each code works once, what “one use per customer” does, stacking and the code you typed when you made the discount.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** This is one of our [Cody guides](/blog/cody-bulk-discount-codes-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wanted to tuck a printed thank-you card into every Ridgeline Roasters order, each with its own 15% off code for the next bag. She had 2,000 cards ready to print.

Before sending the file to the printer, she had two worries. Could a customer pass their card to a friend and have it work twice? And would a usage limit of 1 on the discount mean only one card in the whole stack would ever work?

## When to use it

- **You’re about to create unique codes** and want each to work once.
- **A “unique” code was used on more than one order,** and you want to know why.
- **You haven’t made codes yet:** start with [generate thousands of unique discount codes](/blog/shopify-bulk-unique-discount-codes).
- **You’re still choosing between a code and an automatic discount:** see [automatic discounts vs codes](/blog/shopify-automatic-discount-vs-code).

## Every code follows the parent discount

Cody adds codes to a discount you already made in Shopify. Its [FAQ](https://cody.rldocs.com/docs/9cd8f967-8853-46c0-b3f4-af54cf0b64d6) says Cody doesn’t change the discount: the value, rules and dates stay as you set them, and every code follows them.

There’s no per-code setting in Cody. Limits, eligibility, dates and combinations live on the discount in your Shopify admin under **Discounts**, and a change there applies to every code on it.

That also means one discount can’t give different codes different values. If you want a 10% batch and a 20% batch, make two discounts and add codes to each.

## The two usage limits

Shopify’s [amount off discount guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) puts two options under **Maximum discount uses**:

| Setting | What it limits | Use it for |
| --- | --- | --- |
| **Limit number of times this discount can be used in total** | How many times each code can be redeemed, by anyone | Making each code single-use: set it to 1 |
| **Limit to one use per customer** | How many times one customer can use the discount | Stopping repeat use by the same person |

### “In total” counts each code

The Help Center describes this as a limit on how many times a code can be used, but doesn’t say what happens when a discount has many codes.

Shopify’s developer reference does. For the discount’s `usageLimit` field, the [DiscountCodeBasic reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountCodeBasic) says it’s “the maximum number of times that each code can be redeemed, counted across all customers.”

So a total limit of 1 doesn’t cap the whole batch at one order. It makes each code single-use. With 2,000 codes and a limit of 1, up to 2,000 orders can use a code, one per code.

### “One use per customer” doesn’t make a code single-use

On its own, **Limit to one use per customer** stops the same customer using the discount twice. It doesn’t stop a second customer using the same code.

If a code is passed around, each new customer can use it once, so a “unique” code with only this box ticked can end up on many orders.

Shopify’s reference describes this setting as whether “a customer can only use the discount once,” matched by account, or by email or phone for guests. It speaks of the discount, not each code. We read that as: a customer who used one code from the discount may be blocked from using a second code from the same discount. Shopify doesn’t spell this out, so test it before you rely on it.

### Which boxes to tick

- **One code, one order, no matter who uses it:** tick **Limit number of times this discount can be used in total** and set it to 1.
- **Also stop one person using several codes:** tick **Limit to one use per customer** as well, then test it as below.
- **A code a person can reuse, like a member perk:** leave the total limit off, or set it to the number of uses you allow per code.

## Test one code before you send them all

1. Set the limits on the discount in Shopify and save.
2. Create your codes in Cody and download them.
3. Pick one code and place a test order with it.
4. Try the same code again in a fresh checkout, ideally as a different customer. It should be turned down.
5. If you ticked one use per customer, try a second code from the batch as the first customer and see what happens.

Shopify’s [DiscountRedeemCode reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountRedeemCode) notes that a code’s usage count is updated asynchronously, so a count in the admin can lag a moment behind a fresh order.

## Stacking: what Combinations controls

Whether a code stacks with other discounts is set on the discount too. Shopify’s [combining discounts page](https://help.shopify.com/en/manual/discounts/discount-combinations) says discounts don’t combine by default, and that more than one discount applies only when the setting on each discount allows it. You choose which classes it combines with: product, order or shipping discounts.

The same page says a customer can use at most 5 product or order discount codes and 1 shipping discount code on one order.

Shopify’s pages don’t say whether two codes from the same discount can be used together on one order. If you don’t want that, leave **Combinations** unticked for the discount’s own class and test it with two codes from your batch.

## Decide what to do with the original code

The code you typed or generated when you made the discount stays on it, and Cody doesn’t remove it. If it’s guessable, like `THANKYOU15`, it works for anyone who types it, up to the same limits.

You have two options:

- **Delete it.** Cody’s docs say to remove codes in your Shopify admin under **Discounts**, since Cody can’t.
- **Make it hard to guess.** Before saving the discount, click **Generate code** so the first code is random, and treat it like the rest of the batch.

Our guide to [Shopify discount code leaks](/blog/shopify-discount-code-leaks) covers the other settings that contain a shared code.

To remove other codes or change what they’re worth, see [deleting or changing bulk discount codes](/blog/shopify-delete-change-bulk-discount-codes).

## How Dana uses it now

Dana set **Limit number of times this discount can be used in total** to 1 and ticked **Limit to one use per customer**. She deleted the `THANKYOU15` code she’d typed when creating the discount, then generated 2,000 codes in Cody.

She placed a test order with one code, then tried it again from a different email. Checkout turned it down. Only then did she send the CSV to her printer.

## FAQ

### Is each Cody code single-use?

Only if the discount says so. Set **Limit number of times this discount can be used in total** to 1, and Shopify’s reference says the limit counts each code.

### Will a total limit of 1 mean only one code in my batch works?

No. Shopify’s developer reference says the total limit is the maximum times each code can be redeemed, so every code gets one use.

### Why was one unique code used on several orders?

Most likely only **Limit to one use per customer** was ticked. That stops repeat use by one person but lets each new customer use the same code once.

### Can customers stack two codes from the same batch?

Stacking follows the discount’s **Combinations** setting. Shopify doesn’t say how two codes from the same discount behave, so leave combinations off for that class and test with two codes.

### Should I delete the code I made when I created the discount?

If it’s easy to guess, yes. It stays live alongside the codes Cody adds. Delete it in your Shopify admin under **Discounts**.

**Next:** [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes).
