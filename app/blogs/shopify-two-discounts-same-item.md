---
title: "Two Discounts on the Same Item in Shopify: What’s Possible"
description: "Want Shopify to give two discounts on the same product? See why only the best one applies, what Plus adds, and four workarounds with the math for each."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discount Combinations", "Discounts", "Shopify Plus", "Compare-at Price", "Hype Discounts"]
keywords: ["shopify two discounts on same product", "shopify stack discounts on same item", "shopify multiple product discounts same item", "shopify combine product discounts"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-two-discounts-same-item.webp"
    alt: "Poster reading “Two discounts one item” beside a checklist: kit – $40; 15% off – -$6; $5 off – -$5; total – $29"
---

You can put two discounts on the same product in Shopify only if one of them isn’t a product discount, or your store is on Shopify Plus. On other plans, when two product discounts match one item, the customer gets the better one and the other does nothing.

There are good ways around it, and most need no app. This guide shows four, with the same cart worked through each time so you can compare the totals.

We mention Hype Discounts in one section. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield launched a $40 cold brew kit at Ridgeline Roasters with an automatic 15% off. She also promised everyone at her Saturday brewing class $5 off the same kit with the code `CLASS5`.

A student ordered the kit and got $6 off. The code added nothing. Dana had expected both: $6, then $5, for a price of $29.

## Why two product discounts don’t add up

Shopify sorts discounts into product, order and shipping types. Its [combinations guide](https://help.shopify.com/en/manual/discounts/discount-combinations) says two product discounts can work on different items in one cart, but on the same line item they need Shopify Plus.

So ticking **Product discounts** under **Combinations** on both isn’t enough on a Basic store. It lets the kit have one discount and a bag of beans another. It doesn’t give the kit both.

When discounts can’t combine, Shopify applies the best result for the customer. Here 15% of $40 is $6, which beats $5.

## The options at a glance

Dana’s target is $29 for the kit. The second column is the kit alone. The third adds a $20 bag of beans, where the methods start to differ.

| Method | Kit only | Kit plus $20 beans | Plan |
| --- | --- | --- | --- |
| Two product discounts, no Plus | $34.00 | $54.00 | Any |
| 1. Product discount + order discount | $29.00 | $49.00 | Any |
| 2. Sale price + discount code | $29.00 | $49.00 | Any |
| 3. One bigger discount | $29.00 | $49.00 | Any |
| 4. Two order discounts | $29.00 | $46.00 | Any |
| Two product discounts with tags | $29.00 | $49.00 | Plus |

Method 4 costs $3 more on the mixed cart, because 15% comes off the beans too.

## 1. Make one of them an order discount

A product discount and an order discount can both reach the same item. Shopify takes the product discount first, then the order discount from what’s left.

1. Keep the 15% automatic discount as **Amount off products**.
2. Create the $5 code as **Amount off orders** instead.
3. In the product discount, under **Combinations**, tick **Order discounts**.
4. In the order code, under **Combinations**, tick **Product discounts**.
5. Save both and test the cart.

The math: $40.00 − $6.00 = $34.00, then − $5.00 = **$29.00**.

**The catch:** an order discount isn’t tied to the kit. Someone could use `CLASS5` on a bag of beans. A minimum purchase, a usage limit or an end date keeps that in check.

If the code were 10% instead of $5, it would come off everything. On the kit and beans, 10% of $54.00 is $5.40, so the total is $48.60.

## 2. Turn one of them into a sale price

A sale price isn’t a discount, so it doesn’t compete with one. Lower the kit’s price and let the code come off that.

1. On the kit’s product page, set **Compare-at price** to 40 and **Price** to 34.
2. Deactivate the 15% automatic discount.
3. Keep `CLASS5` as an amount off products code for the kit.

The math: $34.00 − $5.00 = **$29.00**.

This is the clearest for shoppers, since the sale shows on the product page. The catch is that a sale price has no end date, so you put it back by hand. Every other discount also comes off the lower price. The [compare-at price guide](/blog/shopify-compare-at-price-guide) has the steps and the way to keep other codes off sale items.

## 3. Make one discount worth the total

This one is often the simplest. If only the best discount wins, make the code the best one.

Dana wants class students to save $6 + $5, so the code should be $11 off the kit on its own. $11 beats $6, so Shopify uses the code and ignores the automatic discount.

The math: $40.00 − $11.00 = **$29.00**.

For two percentages, don’t add them. Work out what they come to one after the other:

**Combined % = 1 − (1 − first) × (1 − second)**

| First | Second | One after the other | Added together |
| --- | --- | --- | --- |
| 10% | 10% | 19% | 20% |
| 15% | 10% | 23.5% | 25% |
| 20% | 10% | 28% | 30% |
| 20% | 15% | 32% | 35% |
| 25% | 20% | 40% | 45% |

In a spreadsheet, with the two rates in A2 and B2: `=1-(1-A2)*(1-B2)`.

**The catch:** the code has to be updated when the automatic sale ends. Without the sale, $11 off is far more than the $5 Dana promised. Give both the same end date.

## 4. Use two order discounts

Two order discounts can combine if each allows **Order discounts**. Two rules from Shopify’s guide decide the total:

- Two percentages are both worked out on the original subtotal. So 10% and 15% take 25% off, not 23.5%.
- A percentage comes off before a fixed amount.

On the kit alone that’s 15% of $40 = $6, then $5, for $29.00. With the beans, it’s 15% of $60 = $9, then $5, for **$46.00**.

Use this only when you’re happy for both offers to cover the whole cart.

## Two discounts on the same product with Shopify Plus

On Plus, tags tell Shopify which product discounts may share an item.

1. Open the first discount in **Discounts** and add a tag under **Tags**, such as `launch`.
2. Under **Combinations**, choose **Product discounts**, then the option for multiple per product.
3. Pick the tag of the other discount, such as `class`.
4. Save, then do the same on the other discount, the other way round.

Both sides must name each other’s tag. If only one does, they don’t combine. Shopify applies the percentage before the fixed amount: $40.00 to $34.00, then **$29.00**.

If one of them is a Hype Discounts campaign, the same setting is in **Common settings** as **Multiple per product**. [Hype’s page on this](https://discount-docs.usehype.com/docs/stack-discounts-on-the-same-item-49ab9475-2bf1-445b-9b29-286eab89ed7a) says a discount can have up to 5 tags and combine with up to 10. It also needs Plus. The app can’t get round Shopify’s rule, and on other plans the option is locked to one per product.

## Which one should you pick?

- **The sale is public and lasts weeks:** a sale price plus a code (2).
- **The extra is a thank-you on any order:** product plus order discount (1).
- **The extra is for one product and a small group:** one bigger code (3).
- **Both offers cover the whole store:** two order discounts (4).
- **You’re on Plus and run many overlapping offers:** tags.

Whichever you choose, multiply it out on your lowest-margin product first. Our [break-even math](/blog/shopify-discount-break-even-math) shows how many more you’d need to sell.

## Test it before you announce it

1. The product alone, with the code.
2. Two of the product. A fixed amount comes off once per order by default, unless you untick **Only apply discount once per order**.
3. The product plus something else.
4. Something else alone, with the code. It should fail if the offer is for one product.

## How Dana handles it now

Dana chose method 3. `CLASS5` stayed as it was, and she made a new code, `BREWCLASS`, worth $11 off the kit. It ends the same night as the launch offer.

Her class handout now says what the student will pay, $29, instead of listing two discounts. She writes the final price first now, then picks the setting.

For the checkout message when codes won’t combine, see [fixing “discount couldn’t be used”](/blog/shopify-discount-couldnt-be-used-existing-discounts).

## FAQ

### Can Shopify apply two discount codes to the same product?

Two product codes on one item need Shopify Plus. A product code and an order code can both apply on any plan, if each allows the other under **Combinations**.

### Why does only one of my discounts apply?

Both are probably product discounts on the same item, or one doesn’t allow the other. Shopify keeps the best result. See [why a code takes nothing off](/blog/shopify-discount-code-accepted-no-discount).

### Is 20% off plus 10% off the same as 30% off?

Not when one follows the other. That gives 28%. Two percentage order discounts are the exception: Shopify works out both from the original subtotal, so they do add up to 30%.

### Does a discount apply to a product with a compare-at price?

Yes. It comes off the current price, so the shopper gets the markdown and the discount.

### Can an app stack two product discounts without Plus?

Not according to the Hype docs, which say same-item stacking needs Plus. Use a product discount with an order discount, or one combined discount.

**Related:** [Shopify Discount Stacking: Rules, Limits, and Margin](/blog/shopify-discount-stacking) · [Combine Several Shopify Discounts in One BFCM Sale](/blog/shopify-combine-multiple-discounts) · [Shopify Compare-at Price: Set It, Show It, Fix It](/blog/shopify-compare-at-price-guide)
