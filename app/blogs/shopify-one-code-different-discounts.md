---
title: "One Discount Code, Different Percentages by Product"
description: "Can one discount code give different discounts on Shopify? Not natively: a discount has one value. Here’s how to do it with Hype Discounts, with a worked cart."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discount Codes", "Discounts", "Tutorial"]
keywords: ["one discount code different discounts shopify", "shopify discount code different percentages", "shopify multiple discounts one code", "different discount per collection shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-one-code-different-discounts.webp"
    alt: "Poster reading “One code many deals” beside a checklist: code – one; coffee – 20% off; mugs – 15% off; gear – 10% off"
---

Shopify’s own discount codes can’t take 20% off one collection and 10% off another: each amount off discount has one value. To get one discount code with different discounts on Shopify, you need an app that puts several rules behind a single code, and Hype Discounts is one that documents how.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs and the Shopify Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

A local radio show offered to read out a code for Dana Whitfield’s store, Ridgeline Roasters. She had time for one code on air: `MORNING`.

Her margins wanted three answers. Coffee could take 20% off, mugs 15% and brewing gear only 10%. In Shopify she could type just one percentage, and nobody driving to work was going to remember three codes.

## What Shopify’s own codes can do

When you create an amount off discount, Shopify’s [guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) has you pick **Percentage** or **Fixed amount**, enter one value, then choose the products or collections it applies to. That one value covers everything you select.

You have two ways to get close without an app:

| Approach | What the shopper does | The catch |
| --- | --- | --- |
| One automatic discount per collection, set to combine | Nothing | Everyone gets it, and each uses one of your [25 active automatic discounts](https://help.shopify.com/en/manual/discounts/discount-combinations) |
| One code per collection, set to combine | Enters each code | Up to 5 product or order codes per order, and they have to know them all |

Either way, tick **Product discounts** under **Combinations** on every discount. Shopify says product discounts can then apply to different items in the same cart. On the same line item they combine only on Shopify Plus.

If the offer is for everybody, separate automatic discounts may be all you need. If it has to be one code, read on.

## One discount code, different discounts: two ways on Shopify

Hype Discounts documents both:

| You want | Use |
| --- | --- |
| A different percentage or amount per product group | One [Multi Products Discount](https://discount-docs.usehype.com/docs/multi-products-discount-cdaac5fb-37ce-4b89-921b-c62f42568a00) with several groups |
| Different kinds of offer, such as a product discount plus money off the order | [Several discounts in one campaign](https://discount-docs.usehype.com/docs/several-discounts-in-one-campaign-aa203b67-ab26-49fd-89b4-2a395513ff6b) |
| A different minimum spend for each group | Several discounts in one campaign, because a Multi Products Discount has one minimum for all its groups |

Dana needs only the first. Everything in the campaign shares one code either way.

## Set up one code with different percentages

1. In Hype, open **Home** and click **Create New Campaign**.
2. Type a **Campaign name** and pick **Multi Products Discount**.
3. Choose **Public campaign**, then **Discount code**, and click **Save**.
4. On **Common settings**, type your **Discount code**. Check **Active dates** and **Maximum discount rules**, then click **Save**.
5. On the **Discount** step, choose your **Target markets** and **Minimum purchase requirements**.
6. Click **Add discount** under **Discounts**. Pick **Percentage** and type the first **Discount value**.
7. Untick **All products and collections**, click **Add Products / Collections** and choose the first group.
8. Repeat steps 6 and 7 for each group, then click **Save**.
9. Place a test order with one item from each group, and check the totals before you pay.

To offer dollars off instead, pick **Amount**. By default it comes off each eligible item; turn on **Once per order** to split one amount across them.

Our [sitewide and collection discounts guide](/blog/shopify-sitewide-and-collection-discounts) explains the limits on items and exclusions in more depth.

## A worked example

Dana’s test cart, with the code `MORNING`:

| Item | Price | Group | Discount | Shopper pays |
| --- | --- | --- | --- | --- |
| Coffee | $40 | 20% off | $8 | $32 |
| Grinder | $60 | 10% off | $6 | $54 |
| Mug | $20 | 15% off | $3 | $17 |
| **Total** | **$120** | | **$17** | **$103** |

A single 20% code would have taken $24 off the same cart, with half of it coming off the grinder.

## Keep each product in one group

A “gift set” can easily sit in both your Coffee and Gear collections. Hype’s docs say to keep each product in one discount, and to exclude the products another discount covers.

- Check for products that belong to two of the collections you chose.
- Click **Exclude Products / Collections** in the group that shouldn’t cover them.
- Remember that an exclusion belongs to one discount only. Excluding a product from one group doesn’t exclude it from the others.
- If you have a “10% off everything else” group, exclude the collections that already have their own discount.

## Can one code discount one variant more than another?

Not in Hype. Its [discount type page](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437) says campaigns target products and collections, so a match covers every variant. Its workaround is to make that variant its own product.

Shopify’s own codes are more flexible here. The [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) says a code can apply to specific variants. It’s still one value per code, though. So for “20% off the 5 lb bag only”, a native code does the job without an app.

## Add a second kind of discount to the same code

Say Dana also wants $10 off orders of $100 or more. That’s an Order Discount, so she’d put both in one campaign:

1. On **Campaign name & type**, turn on **Multiple discounts**. A campaign you’ve already saved shows its **Discounts** list instead.
2. Click **Add Discount**, pick the type and click **Save**.
3. Fill in **Discount #1** and **Discount #2**, saving each.

**The order matters.** Each minimum spend counts the product discounts listed above it. With the product discount first, Dana’s $120 cart counts as $103 and still passes the $100 minimum. A $110 cart of coffee would count as $88 and miss it. List the Order Discount first and that cart counts as $110.

Discounts in one campaign apply together whatever **Combinations** says. For the rules across campaigns, see [combine several Shopify discounts](/blog/shopify-combine-multiple-discounts).

## Tell shoppers what they’ll get

“Up to 20% off with MORNING” is honest. “20% off with MORNING” isn’t, if gear gets 10%.

On product pages, Hype’s **Banner** block can show the discount and the code, with a message such as `Get {{discount}} off with code {{discount_code}}`. In a code campaign, blocks show only once the code is on the cart, so put the code in your ad or email too. See [discount banner text and variables](/blog/shopify-discount-banner-text-variables).

## How Dana handles it now

Dana built one code campaign with three groups. Her first test order showed why testing matters: a gift box sat in both Coffee and Gear, so she excluded it from Gear and ran the cart again.

The radio script now says “up to 20% off with MORNING”. Before each new offer, she lists her collections and their percentages on paper, looks for products that appear twice, and only then opens the app.

For one size or color only, see [discounting a single variant](/blog/shopify-discount-one-variant-only).

## FAQ

### Can one Shopify discount code have different percentages?

Not with Shopify’s own amount off discounts, which take one value. An app such as Hype Discounts can put a different discount for each product group behind one code.

### Can customers use two discount codes on one Shopify order?

Yes, if each discount allows the other under **Combinations**. Shopify allows up to 5 product or order codes and 1 shipping code per order.

### What if a product is in two of my discounted collections?

Keep it in one. Exclude it from the other group with **Exclude Products / Collections**, then test a cart with that product.

### Can I set a different minimum spend for each collection?

Not inside one Multi Products Discount. Add separate discounts to the campaign instead, since the minimum is set per discount.

### Can the discounts apply without a code?

Yes. Choose **Automatic** instead of **Discount code** when you create the campaign. See [automatic discount vs code vs link](/blog/shopify-automatic-discount-vs-code).

**Related:** [Combine Several Shopify Discounts in One BFCM Sale](/blog/shopify-combine-multiple-discounts) · [Run a Private Sale on Shopify With a Secret Link](/blog/shopify-private-sale-link) · [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits) · [Shopify Discounts: The Complete Guide](/blog/shopify-discounts-guide)
