---
title: "Keep Gift Cards Out of Your Free Shipping Threshold"
description: "Shopify’s free shipping discount counts gift cards toward the minimum. See how a gift card free shipping threshold works, what you can change, and what to test."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Free Shipping", "Gift Cards", "Discounts", "Shipping Rates", "Hype Discounts"]
keywords: ["gift card free shipping threshold shopify", "exclude gift cards from free shipping shopify", "shopify free shipping minimum gift card", "gift card counts toward free shipping"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-gift-cards-free-shipping-threshold.webp"
    alt: "Poster reading “Gift cards + free shipping” beside a checklist: $24 wax – not enough; + $80 card – $104; free shipping – yes; card as payment – doesn't count"
---

Shopify’s free shipping discount counts gift cards that a shopper buys toward its minimum purchase amount, and the discount has no setting to leave them out. So a $24 tin of wax plus an $80 gift card clears a $100 threshold, and you pay to ship the wax. Gift cards used as *payment* are different: they don’t count toward the minimum at all.

This guide explains the gift card free shipping threshold rule on Shopify, what each fix really does, and when to just live with it. Prices are in Australian dollars and illustrative.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 22, 2026.**

## Buying a gift card vs paying with one

These two get mixed up, and Shopify treats them in opposite ways.

| What the shopper does | Counts toward a free shipping discount minimum? | Source |
| --- | --- | --- |
| Adds a gift card *product* to the cart | Yes | [Free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) |
| *Pays* with a gift card at checkout | No. Gift card payments come off after discounts are worked out | Same page |
| Pays with store credit | No | Same page |

Shopify’s free shipping page says the minimum counts product prices, “including any gift cards that the customer buys.” Products count at their discounted price.

So if a shopper says “I paid with a gift card and lost free shipping,” that isn’t the reason. Look at our [free shipping checks](/blog/shopify-free-shipping-discount-not-working) instead. This post is about the other case: gift cards being *bought*.

## A Brisbane surf shop pays to ship a tin of wax

*Ben is a fictional composite, not a real client: we invented him to show a problem many Shopify stores run into.*

Ben sells surf wax and boards from Brisbane. He runs a free shipping discount on orders of $100 or more. Before Christmas, his gift cards sold well, and so did a pattern he hadn’t expected.

| Cart | Counts toward $100 | Free shipping? |
| --- | --- | --- |
| 4 tins of wax at $6 | $24 | No |
| Same, plus an $80 gift card | $104 | Yes |
| 3 tins of wax, a $45 leash, an $80 gift card | $143 | Yes |

The gift card itself is digital. The only thing in the box is $24 of wax, shipped free. Later, when the card’s owner spends it, that order can qualify for free shipping again on its own merits.

It depends on your numbers. If a parcel costs you $12 to send, each of those wax orders costs $12 you planned to cover with a $100 basket. On a handful of orders, that’s noise. If gift cards are a big December seller, it adds up.

## Gift card free shipping threshold: can Shopify leave them out?

Not with the native discount. On desktop, a free shipping discount offers these settings: **Countries**, **Exclude shipping rates over a certain amount**, **Purchase type**, **Minimum requirements** (**Minimum purchase amount** or **Minimum quantity of items**), **Eligibility**, **Usage limits**, **Combinations** and **Schedule**. There’s no **Applies to** or product exclusion.

## Your options, compared

| Option | Keeps gift cards out? | Cost | Effort |
| --- | --- | --- | --- |
| Keep the native discount and accept it | No | Shipping on some small orders | None |
| Use a free shipping **rate** with a minimum instead | Not documented. Test it | Free | Low |
| A discount app that lets you exclude products from the goal | Yes, if the app documents it | App plan | Medium |
| Move the threshold away from your card values | No, but fewer card-plus-small-item carts qualify | Free | Low |

### Option 1: Accept it, and word the offer honestly

If gift cards are a small share of orders, the cheapest fix is none. Just don’t promise what checkout won’t enforce. Writing “Gift cards don’t count toward free shipping” on a banner, while the discount counts them anyway, creates a mismatch shoppers will notice. Either enforce the rule or leave the line out.

### Option 2: Test a free shipping rate instead of a discount

A free shipping rate lives in **Settings > Shipping and delivery**, not in **Discounts**. Shopify’s [shipping rates page](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) says order amount rates are based on the total value of the order. It doesn’t say whether gift card products are part of that total.

So test it before you switch:

1. Duplicate your threshold as a rate: a $0 rate with a minimum order of $100, and your paid rate below it.
2. Turn off the free shipping discount, or give it a schedule that ends.
3. Open a new cart with $24 of products and an $80 gift card.
4. Go to checkout with an address in your zone and see whether the free rate is offered.
5. Repeat with $104 of real products to confirm the free rate appears when it should.

If the free rate appears in step 4, the rate counts gift cards too, and this option doesn’t help. Keep your discount. A rate also loses things a discount has, such as a code or limiting it to [certain customers](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping).

### Option 3: Use an app that excludes products from the goal

Some discount apps give free shipping as a reward with their own rules. One documented example is Hype Discounts.

We’re a Shopify agency, and we don’t build Hype Discounts. This section is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

Hype’s [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) discount can give **Free shipping** at a spend goal. Its docs say only products under **Customer buys from** count toward the goals, and you can click **Exclude Products / Collections** to leave items out. To set it up for Ben’s offer:

1. Create a campaign with a **Cart Goals** discount.
2. Under **Customer buys from**, tick **All products and collections**.
3. Click **Exclude Products / Collections** and pick your gift card product.
4. Enter 100 as the **Minimum subtotal** for Tier 1.
5. Choose **Free shipping** as the reward, with **All countries** or your countries.
6. Leave **Include excluded products in cart goal calculation** unticked. Ticking it would count gift cards again.
7. Save, then turn off your native free shipping discount so the two don’t overlap.

Test with the same two carts as in Option 2. The docs also say Cart Goals free shipping always covers the full rate, and its progress bar needs the app embed. Hype Discounts has a [free tier and paid tiers](https://discount-docs.usehype.com/docs/how-pricing-works-90dd54cb-4e94-4248-b399-3fe3bdd478df) based on paid orders per cycle.

### Option 4: Move the threshold away from your card values

If you stay native, a different threshold doesn’t exclude gift cards, but it changes how often a card plus a small item qualifies. If your most popular card is $100 and your threshold is $100, any item added to that card ships free. A $120 threshold with a $100 card needs at least $20 of real products. Our [free shipping threshold guide](/blog/shopify-free-shipping-threshold) shows how to pick the number from your own orders.

## What to check before the holidays

- [ ] Do you know whether your free shipping is a **discount** or a **rate**?
- [ ] Does your banner match what checkout really does with gift cards?
- [ ] Have you tested a cart of small items plus a gift card?
- [ ] Is a common gift card value equal to or above your threshold?
- [ ] If you use a free shipping bar, does it count the same products as checkout? See our guide to a [free shipping bar that matches the real rule](/blog/shopify-free-shipping-progress-bar).

## Order discounts count gift cards differently

If you use an amount off order discount with a minimum, gift cards count only partly. Shopify’s [amount off page](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) checks two totals: the one before product discounts leaves purchased gift cards out, and the subtotal after them includes them. Both must reach the minimum. Our [minimum spend guide](/blog/shopify-minimum-spend-before-after-discount) works through an example.

**Related:** [Free Shipping Discount Not Applying? Check These](/blog/shopify-free-shipping-discount-not-working) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount) · [Can a Discount Code Buy a Gift Card on Shopify?](/blog/shopify-discount-code-gift-cards) · [Shopify Free Shipping Bar That Matches the Real Rule](/blog/shopify-free-shipping-progress-bar)
