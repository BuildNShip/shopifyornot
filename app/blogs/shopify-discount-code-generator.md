---
title: "Discount Code Generator for Shopify (Free Ways)"
description: "Free discount code generator options for Shopify: the built-in Generate code button, the API’s 250-code batches and free bulk apps, plus tips for code format."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discount Codes", "Cody", "Shopify Apps", "Tutorial"]
keywords: ["discount code generator", "promo code generator", "random discount code generator", "generate random coupon codes"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-code-generator.webp"
    alt: "Poster-style cover: generating random Shopify discount codes, one at a time or in bulk"
---

A discount code generator turns one Shopify discount into codes customers can type at checkout. If you need one random code, Shopify already has a button for it. If you need hundreds of unique codes, Shopify’s admin doesn’t do that on its own, so you’ll use a free app, the API, or a list you make yourself. This guide covers each free way, then how to shape the codes so they’re hard to guess and easy to type.

We’re a Shopify agency. None of the apps below are ours, and we have no tie to their developers. We haven’t run every app below on a live store; this comparison is based on each app’s public listing and docs.

**Checked against the Shopify Help Center, shopify.dev and each app’s App Store listing on December 14, 2026.**

## Which generator fits

| You need | Use | Cost |
| --- | --- | --- |
| One random code | Shopify’s **Generate code** button | Free, built in |
| Many codes, no coding | A bulk code app, such as Cody | Free or free plan |
| Many codes, from your own system | Shopify’s GraphQL Admin API | Free, needs a developer |
| Codes you already made elsewhere | An app that imports a CSV | Free or free plan |

## Shopify’s built-in random discount code generator

When you create an amount off discount, the [Help Center](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) says you can type your own code or click **Generate code** on desktop. On mobile, you tap the refresh icon to generate a random code.

That gives you one code per discount. Every customer who has it shares it, so its usage limits apply to everyone together. A shared code is fine for a newsletter or a sale banner. It’s the wrong tool when you want to tell customers apart or stop one code spreading, which is what [discount code leaks](/blog/shopify-discount-code-leaks) are about.

## Does Shopify have a bulk promo code generator?

Not in the admin. Shopify’s [discount codes help page](https://help.shopify.com/en/manual/discounts/discount-types/discount-codes) describes creating a single code and doesn’t mention generating or importing many. Its bulk actions on [managing discounts](https://help.shopify.com/en/manual/discounts/managing-discount-codes) are for deactivating, reactivating or deleting discounts, not making codes.

The same help page sets one limit that covers every method below: a store can have 20,000,000 unique discount codes in total, and it says third-party apps and custom solutions can’t raise it.

## Generate random coupon codes with the API

If you have a developer, Shopify’s [`discountRedeemCodeBulkAdd`](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) mutation adds codes to an existing code discount. Per shopify.dev:

- It accepts a maximum of 250 codes per request.
- It runs asynchronously, and you check progress with the `discountRedeemCodeBulkCreation` query.
- A request over 250 codes fails before it runs, so none of its codes are added. The docs recommend splitting codes into batches of 250 or fewer.

Your code makes the random strings; the API only stores them. This route suits stores that already sync with a CRM or a custom app. For everyone else, an app does the same job with a form.

## Free bulk discount code generator apps

All four apps below add codes to a discount you’ve set up in Shopify. Pricing and plans are from each app’s App Store listing, December 2026. Paid prices show in your store’s currency on the listing, so we’ve kept to what the free option includes.

| App | Free option, per its listing | Best if you need |
| --- | --- | --- |
| [Cody → Bulk Discount Codes](https://apps.shopify.com/cody-bulk-discount-codes) | Free | Many codes with control over format |
| [Bulk Discount Code Bot](https://apps.shopify.com/bulk-discount-generator) | Starter: three discount sets | Klaviyo or Gorgias links later |
| [Code Bulk Discounts](https://apps.shopify.com/code-bulk) | Up to 500 codes (lifetime) | A small one-off batch, or QR codes |
| [Bulk Discount Code Tool](https://apps.shopify.com/bulk-discount-code-tool) | Up to 3 discount sets, up to 500 codes per set | Small batches with Shopify Flow |

### Best if you want it free with no code cap: Cody

According to its App Store listing, December 2026, Cody is free and generates thousands of unique codes for any existing Shopify discount, with CSV upload and export. Its docs cover the format options: number, length, prefix, suffix, character set and leaving out look-alike characters. Our [Cody review](/blog/cody-bulk-discount-codes-review) covers what it does and doesn’t do, and the [bulk discount codes tutorial](/blog/shopify-bulk-unique-discount-codes) walks through every setting.

### Best if you plan to connect email or support tools: Bulk Discount Code Bot

According to its App Store listing, December 2026, it can generate or import unique codes for any Shopify discount and export them to CSV. The listing names Klaviyo sync and Gorgias lookup as features of its higher paid plan, and its free Starter plan gives three discount sets.

### Best for a one-off batch or QR codes: Code Bulk Discounts

According to its App Store listing, December 2026, its form takes count, characters, length, prefix and suffix, with a preview. You can download a set as a CSV or create QR codes that open your store with the discount applied. The free plan includes up to 500 codes over the life of the install. More codes come from paid bundles or a monthly plan.

### Best for small batches with Shopify Flow: Bulk Discount Code Tool

According to its App Store listing, December 2026, it offers custom code patterns with a prefix, suffix and preview, CSV or TXT import, and CSV export. The free plan allows up to 3 discount sets, up to 500 codes per set and 10 Shopify Flow runs a month.

## Make your own list, then import it

You can also generate random coupon codes outside Shopify and load the list with an app that imports a CSV, such as Cody. A short Python script is enough:

```python
import secrets

chars = "ACDEFGHJKMNPQRTUVWXY34679"  # no 0/O, 1/I/L, 2/Z, 5/S, 8/B
codes = set()
while len(codes) < 500:
    codes.add("THANKS-" + "".join(secrets.choice(chars) for _ in range(8)))

print("code")
print("\n".join(sorted(codes)))
```

It prints 500 different codes under a `code` header. Save the output as a `.csv` file and follow [import discount codes from a CSV](/blog/shopify-import-discount-codes-csv) for the file rules. Use `secrets` rather than `random` in Python, because it’s meant for values people shouldn’t be able to predict.

## Tips for the code format

These are suggestions, not Shopify rules:

- **Length.** Short codes are easy to guess by trying combinations. Eight random characters is a sensible floor for codes worth real money. With the 25 characters in the script above, that’s 25⁸, about 150 billion combinations.
- **Leave out look-alikes.** On printed cards or packaging, `0` and `O`, or `1`, `I` and `L`, get misread. Dropping them costs little.
- **One case.** Capital letters only keeps codes readable when someone types them from a card.
- **A prefix that says where it came from.** `THANKS-`, `VIP-` or `INFLU-` lets you spot the source on an order without a report. Keep the prefix short, because it adds nothing to how hard a code is to guess.
- **Dashes for long codes.** `THANKS-K7QM-XR4D` is easier to type than one long run of characters.
- **No counters or dates.** `SPRING001`, `SPRING002` and so on are easy to guess one from another. Keep the random part random.
- **Set limits on the discount.** Each unique code still follows its discount’s usage limits. See [make unique discount codes single-use](/blog/shopify-unique-code-usage-limits).

Once you have the codes, you still need to get them to customers. Our guide to [sending unique discount codes](/blog/shopify-send-unique-discount-codes) covers email, SMS and printed cards.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

Want a word instead of random letters? See [36 discount code names](/blog/shopify-discount-code-name-ideas).

## FAQ

### Is there a free discount code generator for Shopify?

Yes. Shopify’s **Generate code** button makes one random code for free. For many codes, Cody is listed as free, and the other apps above have free plans with limits.

### How do I generate a random discount code in Shopify?

While creating an amount off discount, click **Generate code** on desktop, or tap the refresh icon on mobile. Shopify fills in a random code.

### Can Shopify generate multiple discount codes at once?

Not from the admin. You need an app, or a developer using the `discountRedeemCodeBulkAdd` API, which takes up to 250 codes per request.

### How many discount codes can a Shopify store have?

Up to 20,000,000 unique codes in total, per Shopify’s Help Center. Apps can’t raise that limit.

### How long should a promo code be?

Long enough that guessing doesn’t pay. Eight random characters, without look-alikes, is a sensible starting point for unique codes; a prefix doesn’t count toward that.

**Next:** [Bulk Discount Codes on Shopify: Generate Thousands](/blog/shopify-bulk-unique-discount-codes).
