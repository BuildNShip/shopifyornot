---
title: "Cart Add-Ons That Close the Free-Shipping Gap"
description: "Choose Shopify cart add-ons that help shoppers just below your free-shipping threshold cross it: price them to the real gap, check the margin, and show one or two."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Cart", "Free Shipping", "Upsells", "Store Economics"]
keywords: ["shopify cart add ons", "free shipping threshold add on products", "cart recommendations shopify", "small add-on products"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-cart-add-ons-free-shipping-gap.webp"
    alt: "Poster-style cover: “Close the shipping gap” beside a cart $8 away from free shipping offering two small add-ons"
---

Shopify cart add-ons work best when they solve one specific problem: a shopper is a few dollars short of free shipping and has nothing sensible to add. If the cart offers a small, useful item priced close to that gap, many of those shoppers can cross the line without hunting through your catalog.

The hard part isn’t the widget. It’s choosing which products to offer, at which price, and checking that the add-on plus the shipping you now give away still pays. This playbook assumes you’ve already set your threshold; if not, start with [how to choose a free-shipping threshold](/blog/shopify-free-shipping-threshold).

**Shopify documentation checked December 10, 2026.** Facts below come from Shopify’s [Search & Discovery product recommendations](https://help.shopify.com/en/manual/online-store/search-and-discovery/product-recommendations), [exporting orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders), [shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) and [free shipping discount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) pages.

## How big is your free-shipping gap?

Don’t guess the gap. Measure it from your own orders.

1. In **Orders**, click **Export**, choose **Orders by date**, and pick a recent period in one market. Shopify’s [export guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) says date exports are emailed to you and the store owner.
2. Open the CSV. Each extra line item sits on its own row with many fields blank, so keep one row per order before you count.
3. Shopify defines **Subtotal** as the order amount before shipping and taxes. Filter to orders between your threshold minus a range you choose (say $20) and the threshold.
4. For each of those orders, gap = threshold − subtotal. Count how many fall in each $5 or $10 band.

That count is your audience. Orders far below the threshold aren’t realistic targets for a small add-on, and orders already above it don’t need one.

This example is illustrative. A store with a $75 threshold looks at orders between $55 and $75 over the last 90 days and finds 67. Of those, 31 were within $10 of free shipping and 36 were $10 to $20 short. That says the useful add-on price band is roughly $8 to $20, with a few options near each end.

## Which products make good cart add-ons?

Once you know the gap, shortlist products that fit it. Look for:

| Trait | Why it matters in the cart |
| --- | --- |
| Price inside the gap band | It moves the shopper over the line without overshooting by much |
| Cheap to ship | Light, small items don’t push the parcel into a higher carrier band |
| Consumable or accessory | Refills, care products, spare parts and socks are easy “yes” items |
| No variants, or one sensible default | A one-tap add is easier than choosing size and color in a drawer |
| Steady stock | An add-on that sells out leaves an empty slot in the cart |
| Related to common carts | A refill next to the device it fits makes sense; a random item doesn’t |

Avoid substitutes for what’s already in the cart. Shopify’s own wording separates **related products** (similar, could replace each other) from **complementary products** (often bought in addition). Add-ons should be the second kind.

## Does the add-on still pay once shipping is free?

This is the check most stores skip. When the add-on pushes the order over the threshold, you gain the add-on’s profit but lose the shipping the shopper would have paid. The carrier cost is the same either way, so the comparison is simple:

**Change in contribution = add-on price − add-on cost − extra packing cost − shipping charge given up.**

This example is illustrative. The store charges $6.95 for shipping below the threshold, and each add-on adds $0.50 of packing cost.

| | Add-on A | Add-on B |
| --- | --- | --- |
| Price | $14.00 | $8.00 |
| Product cost | $4.50 | $3.20 |
| Extra packing cost | $0.50 | $0.50 |
| Add-on profit | $9.00 | $4.30 |
| Shipping charge given up | $6.95 | $6.95 |
| **Change in contribution** | **+$2.05** | **−$2.65** |

Add-on B is the more tempting price for a shopper $5 short, and it loses money on every order it tips over the line. That doesn’t mean cheap add-ons never work; it means a low price needs a high margin, or the shopper needs a reason beyond free shipping. Run the same sum with your own costs before you put a product in the cart. For the wider version of this check, see our [discount break-even guide](/blog/shopify-discount-break-even-math).

One more case: if the shopper would have paid for shipping anyway and checked out, the add-on cost you $6.95 in shipping revenue for a $9.00 sale. If they would otherwise have left, the add-on saved the whole order. You can’t tell those apart from one order, which is why you measure the period as a whole (below).

## How should you show add-ons in the cart?

Keep it small and specific:

- **A progress message with the exact amount left**, such as “You’re $12 from free shipping.” It should match the rule checkout uses; our guide to a [free shipping progress bar](/blog/shopify-free-shipping-progress-bar) covers that.
- **One or two items priced for that gap**, not a carousel of twelve. A long row asks the shopper to browse again at the moment they’re trying to pay.
- **A one-tap add button** that keeps them in the cart.
- **No add-on once the threshold is met**, or a quiet one at most. The job is done.

Check the threshold rule itself. Shopify lets you [offer free shipping above a minimum order amount](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) on a shipping rate. If you use a [free shipping discount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) instead, Shopify says its minimum counts product prices only, never taxes, and counts discounted prices only when the other discount can combine with free shipping. Test a cart near the line with your real promotion applied.

## What can Shopify do natively?

Shopify’s **Search & Discovery** app lets you set **complementary products**, up to 10 per product. Its [documentation](https://help.shopify.com/en/manual/online-store/search-and-discovery/product-recommendations) describes them showing on **product pages**, through a block that’s only available in compatible themes. It doesn’t describe a cart placement. It also notes that complementary products must be in stock and active, and that recommendations skip products priced at $0.00 or already in the visitor’s cart.

So whether add-ons appear in your cart depends on your theme or an app. Check your theme’s cart settings first. If it has no cart recommendations, you’ll need an app or theme code.

Hype’s apps are third-party; we don’t build them or have any tie to their developer. We cover one app option in our guide to [cart upsells and free gifts](/blog/shopify-cart-upsells-free-gifts). Whatever you use, the product choice and margin check above matter more than the tool.

For where add-ons fit alongside product-page and post-purchase offers, see our [upsell placement strategy](/blog/shopify-upsell-placement-strategy).

## How do you know it’s working?

Compare a period before and after, in the same market, and look at:

- the share of orders landing just above the threshold,
- the share sitting just below it (re-run the export above),
- how often the add-on products appear in orders,
- contribution per order after shipping, not just average order value.

If more orders cross the line but contribution per order falls, swap the add-on for one with a better margin, or revisit the threshold.

## Mistakes to avoid

- **Picking add-ons by what you want to clear.** A slow mover that doesn’t fit the cart won’t close the gap.
- **Pricing for the shopper and ignoring the shipping you give up.** Run the sum per product.
- **Showing a dozen items.** One or two well-priced products are easier to say yes to.
- **Offering items with many variants.** A size picker in the cart slows people down.
- **A progress message that disagrees with checkout.** Test with discounts applied.

For setting related and complementary products step by step, see [Shopify Product Recommendations: Related and Complementary](/blog/shopify-product-recommendations).

## FAQ

### How do I find the right price for a cart add-on?

Export recent orders, keep those just below your threshold, and count how far short they were. Price add-ons inside the most common gap band.

### Can Shopify show complementary products in the cart?

Shopify’s Search & Discovery docs describe complementary products on product pages in compatible themes. Cart recommendations depend on your theme or an app.

### Should add-ons be discounted?

Not usually. Free shipping is already the incentive, and a discount on top makes the margin check harder to pass.

### What if the add-on loses money once shipping is free?

Choose a product with a higher margin or a price closer to the gap, or reconsider the threshold.

### How many add-ons should I show?

One or two, chosen for the amount the shopper still needs, and none once they’ve qualified.

If shoppers still leave at checkout, read [abandoned cart vs abandoned checkout](/blog/shopify-abandoned-cart-vs-checkout). If small orders are the real problem, see [order minimums and purchase limits](/blog/shopify-order-minimums-purchase-limits).

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
