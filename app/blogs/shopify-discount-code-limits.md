---
title: "How Many Discount Codes Can Shopify Have?"
description: "The Shopify discount code limit is 20,000,000 unique codes per store. See the other caps on codes per order, automatic discounts, API requests and big batches."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Discounts", "Shopify Limits"]
keywords: ["shopify discount code limit", "how many discount codes can shopify have", "shopify 25 automatic discounts limit", "shopify bulk discount code limit"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-code-limits.webp"
    alt: "Poster reading “How many codes?” beside a checklist: per store – 20 million; per API call – 250; automatic – 25; per order – 5 + 1 shipping"
---

The Shopify discount code limit is 20,000,000 unique codes per store, counted across all your discounts. Most stores never get near it. The limits you’re more likely to hit are 25 active automatic discounts, 100 specific products on one code, and the time a large batch takes to create.

Below is each limit, where Shopify states it, and how to plan a big batch. We use Cody as the example app.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Cody docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield of Ridgeline Roasters agreed to put a unique code inside 100,000 sample packs for a subscription box partner. The printer needed the file on Friday. It was Wednesday.

She had two questions. Would Shopify let one store hold that many codes? And if it would, could they all be ready in time?

## Every Shopify discount code limit in one table

| Limit | Number | Source |
| --- | --- | --- |
| Unique discount codes per store | 20,000,000 | [Discount codes](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) |
| Specific customers, products and variants on one code | 100 | [Discount codes](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) |
| Customer segments on one discount code | 100 | [Managing discounts](https://help.shopify.com/en/manual/discounts/managing-discounts) |
| Customer segments on one automatic discount | 5 | [Managing discounts](https://help.shopify.com/en/manual/discounts/managing-discounts) |
| Codes a customer can use on one order | 5 product or order codes, plus 1 shipping code | [Combining discounts](https://help.shopify.com/en/manual/discounts/discount-combinations) |
| Automatic discounts, including those from apps | 25 | [Automatic discounts](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts) |
| Codes added in one API request | 250 | [`discountRedeemCodeBulkAdd`](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) |

## The 20 million store limit

Shopify calls this a cumulative limit, and says third-party apps and custom solutions can’t bypass or increase it. When a store reaches it, you can delete discount codes to make room for new ones.

In practice:

- **Every app shares it.** Codes from an email tool, a loyalty app and a bulk code app all sit in the same store.
- **Finished campaigns may still take up space.** An expired discount still holds its codes until you delete them.
- **We found no separate cap on codes per discount.** Shopify’s pages give the store limit only. Cody lets you put up to 20,000,000 in one batch, less whatever your store already has.

If you need to clear old ones, see [how to delete or change bulk codes](/blog/shopify-delete-change-bulk-discount-codes).

## The 25 automatic discount limit

This one catches small stores. You can have up to 25 automatic discounts [active or scheduled during the same period](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts), and app discounts count too.

Bulk codes don’t use those slots. A discount with 50,000 codes on it is a code discount, not an automatic one. If you’re out of slots, moving an offer from automatic to a code is one way around it. Our guide to [automatic discounts vs codes vs links](/blog/shopify-automatic-discount-vs-code) covers what you give up.

## The 100-item limit on one code

A code can apply to up to 100 specific customers, products and variants. Go over and Shopify shows the error “Item entitlements exceeded max number”.

Pick a collection instead of listing products one by one, or a customer segment instead of named customers. You can use up to 100 segments on one code discount.

## Codes per order

A customer can use at most five product or order codes and one shipping code on an order. They only stack if each discount’s **Combinations** settings allow it. Holding 100,000 codes on a discount doesn’t change that.

## Why large batches take hours

Shopify’s admin makes codes one at a time with **Generate code**. Apps add them through Shopify’s API, which takes at most 250 codes per request. Send more and the whole request fails, with none of them added.

So the number of requests grows with the batch:

| Codes in the batch | Requests needed, at 250 each |
| --- | --- |
| 1,000 | 4 |
| 10,000 | 40 |
| 100,000 | 400 |
| 1,000,000 | 4,000 |
| 20,000,000 | 80,000 |

Three things add to the wait:

- **Each request runs in the background.** Shopify accepts the codes, then adds them. The app has to go back and check what was created.
- **Shopify limits how fast an app can call it.** The [API rate limits](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits) depend on your Shopify plan. Standard restores 100 points a second, Advanced 200 and Plus 1,000.
- **Shopify can be busy.** It says it may lower API limits for a time to protect the platform.

Neither Shopify nor Cody publishes how long a given batch takes, so we won’t guess. Cody shows an estimate on the batch page, which [can grow when Shopify is slow or busy](https://cody.rldocs.com/docs/some-codes-weren-t-created-ea9607ee-37db-43df-a369-a51f0f3a15f2).

## How to plan a large batch

1. **Set up the discount first.** Choose the value, dates and usage limits in Shopify. Every code follows them, so check [the single-use setting](/blog/shopify-unique-code-usage-limits) now.
2. **Run a small test.** Create 10 codes, download them and try one in a test order.
3. **Make the codes long enough.** Cody needs at least [10 times as many possible codes](https://cody.rldocs.com/docs/generate-random-codes-4d0722d1-a0ee-4d31-8586-ffcd1c893c96) as you ask for. Check **Possible codes** under **Preview**.
4. **Start days ahead,** not the night before. You can close Cody while the batch runs.
5. **Wait for Complete or Partial,** then download the CSV. Cody’s preview samples aren’t real codes, so never print from them.
6. **Compare the Created count with what you need** before you send the file on.

A few habits help too:

- **Split by purpose, not by size.** Use a separate discount for each partner or event. You can then end one without touching the others.
- **Use a prefix for each campaign.** It makes codes easy to spot on an order, and clashes with older codes less likely.
- **Don’t upload the same file again** because a batch looks slow. A running batch keeps trying by itself. If it hasn’t moved for several hours, contact the app’s support.
- **Order what you’ll use.** A reserve for misprints is sensible. Millions of spare codes only use up your store’s limit.

For the settings screen by screen, see [how to generate thousands of codes](/blog/shopify-bulk-unique-discount-codes).

## How Dana handles it now

100,000 codes was well inside the store limit, at half of one percent. Time was the real risk. Dana created the discount, made 10 test codes, placed an order with one, then started the full batch on Wednesday afternoon. She also asked the printer for a later slot in case it ran long.

She sent the file only after the batch showed **Complete** and the **Created** count matched her order. For the next partner run, she’s asking for the print date two weeks ahead and starting the batch as soon as the discount is agreed.

Automatic discounts are different: see [one use per customer](/blog/shopify-automatic-discount-once-per-customer).

At 25 automatic discounts? See [how to free up a slot](/blog/shopify-25-automatic-discount-limit).

## FAQ

### How many discount codes can I create on Shopify?

Up to 20,000,000 unique codes per store in total. Apps can’t raise that.

### Is there a limit on codes for one discount?

We didn’t find a separate one in Shopify’s documentation. The store-wide limit still applies, and one Cody batch can have up to 20,000,000 codes.

### Do bulk codes count toward the 25 automatic discounts?

No. That limit is for automatic discounts. Codes belong to code discounts, which don’t use those slots.

### How long does it take to create 100,000 codes?

It varies, and there’s no published figure. That batch needs at least 400 requests to Shopify, and each one is processed in the background. Go by the estimate on the batch page, and leave spare days.

### What happens when my store reaches the limit?

You can’t add more until you delete some. Remove codes from old discounts in your Shopify admin, or have a developer bulk delete the unused ones.

**Related:** [Bulk Discount Codes on Shopify: Generate Thousands](/blog/shopify-bulk-unique-discount-codes) · [Shopify Discount Codes Not Created? Fix Cody Batches](/blog/shopify-discount-codes-not-created) · [Delete, Disable or Change Bulk Discount Codes on Shopify](/blog/shopify-delete-change-bulk-discount-codes) · [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code)
