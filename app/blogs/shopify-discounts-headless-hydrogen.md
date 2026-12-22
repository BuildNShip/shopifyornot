---
title: "Do Discount Apps Work on a Headless Shopify Store?"
description: "Shopify headless discounts still apply at checkout, but app blocks, banners and live prices don’t load on Hydrogen. See what works and how to show the discount."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Headless", "Hydrogen", "Discounts", "Storefront API", "Hype Discounts"]
keywords: ["shopify headless discounts", "hydrogen discount codes", "storefront api cart discount", "discount app headless shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discounts-headless-hydrogen.webp"
    alt: "Poster reading “Headless discounts” beside a checklist: discount – works; combinations – works; app banners – don't load; live prices – build them"
---

Yes, the discount itself works. Shopify’s native discounts and discounts built with Shopify Functions are worked out by Shopify in the cart and at checkout, so they apply on a headless store the same way they do on a theme. What doesn’t come across is everything the app draws on the page: banners, badges, progress bars and live sale prices. On a headless store, you build those yourself from the cart data.

This guide covers Shopify headless discounts on Hydrogen or any Storefront API front end: what carries over, what doesn’t, and the cart fields to use. We use Hype Discounts as the app example.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, shopify.dev and the Hype Discounts docs on December 22, 2026.**

## A headless audio store loses its sale banner

*Noah is a fictional composite, not a real client: we invented him to show a question many headless stores run into.*

Noah sells headphones and studio monitors from Seattle. His storefront is a custom React site on Shopify’s Storefront API. He set up a 15% off automatic campaign in a discount app, looked at his homepage and saw nothing: no banner, no struck-through prices. He assumed the app didn’t support headless stores and nearly uninstalled it.

Then he added a pair of $300 headphones to the cart and went to checkout. The 15% was there. The discount worked all along; only the display was missing.

## What works on a headless store, and what doesn’t

| Part of the offer | On a headless store | Why |
| --- | --- | --- |
| Native automatic discounts | Works | Shopify applies them [on all the sales channels you’ve set up](https://help.shopify.com/en/manual/discounts/sales-channel-discounts) |
| Native discount codes | Works | Codes can be redeemed on every channel you’ve set up |
| App discounts built on Shopify Functions | Works | The [Discount Function API](https://shopify.dev/docs/api/functions/latest/discount) lists Storefront, Cart and Checkout as supported |
| Discount combinations | Works | Shopify says [combinations work](https://help.shopify.com/en/manual/discounts/discount-combinations) on the Online Store, the Storefront API and POS |
| App blocks, banners, badges, progress bars | Doesn’t load | They’re theme app extensions, made for Online Store themes |
| Live sale prices drawn by the app | Doesn’t load | Same reason: they run inside your theme |
| Auto-adding a free gift | Depends on the app | Hype’s runs only on the online store; check other apps’ docs |

The split is simple. Anything Shopify calculates works. Anything the app paints onto a theme page doesn’t, because a headless store doesn’t render your theme.

Shopify’s docs say [theme app extensions](https://shopify.dev/docs/apps/build/online-store/theme-app-extensions) “integrate with Online Store 2.0 themes.” Its [headless overview](https://shopify.dev/docs/storefronts/headless/overview) describes headless as a front end that doesn’t use Liquid. So there’s no theme for the app block to sit in.

## Shopify headless discounts in Hype Discounts

Hype’s [Where Hype discounts work](https://discount-docs.usehype.com/docs/where-hype-discounts-work-3b1ebd61-d813-4180-a736-8fb47a68971d) page marks headless storefronts as supported. The same page says blocks, live pricing and gift auto-add run only on your online store. Its [JavaScript API](https://discount-docs.usehype.com/docs/hype-s-javascript-api-95d948c8-0e42-4d25-b1ae-e06a3b03a21d) comes from the app embed, so it isn’t available on a headless site either.

In practice, on a headless store:

- Order, product and volume discounts apply in the cart and at checkout.
- You show the offer in your own components: a banner you code, prices you read from the cart.
- For a gift offer, the shopper adds the gift product themselves, or your code adds it.

## How to show the discounted price in a headless cart

The Storefront API gives you the discount on the cart, line by line. The fields that matter are on [CartLineCost](https://shopify.dev/docs/api/storefront/latest/objects/CartLineCost) and [CartCost](https://shopify.dev/docs/api/storefront/latest/objects/CartCost):

| Field | What it holds |
| --- | --- |
| `lines.cost.subtotalAmount` | The line’s cost before line-level discounts |
| `lines.cost.totalAmount` | The line’s total cost |
| `lines.cost.compareAtAmountPerQuantity` | The compare-at price, for items on sale |
| `lines.discountAllocations.discountedAmount` | The amount each discount took off the line |
| `cost.subtotalAmount` | The cart before taxes and cart-level discounts |
| `cost.totalAmount` | What the shopper pays |
| `discountCodes.code`, `discountCodes.applicable` | Each code, and whether it applies to the cart right now |

Show `subtotalAmount` struck through and `totalAmount` beside it when the two differ.

Here’s Noah’s cart, worked through, before tax and shipping:

| Cart | Line subtotal | Line total | Cart subtotal | Cart total |
| --- | --- | --- | --- | --- |
| 2 × $300 headphones, 15% automatic product discount | $600.00 | $510.00 | $510.00 | $510.00 |
| Same, plus a 10% order code that combines | $600.00 | $510.00 | $510.00 | $459.00 |

The 15% is a line-level discount, so it shows on the line. The 10% order code is cart-level, so it shows in the cart total. By default, `discountAllocations` returns line-level discounts only. To see each line’s share of an order discount, pass `lineLevelOnly: false`, which Shopify’s [CartLine reference](https://shopify.dev/docs/api/storefront/latest/objects/CartLine) says returns all allocations.

This query reads all of it. Test it on a development store with one cart first: we haven’t run it against your store, and your API version may differ.

```graphql
# Read discount data for one cart (Storefront API).
query CartDiscounts($cartId: ID!) {
  cart(id: $cartId) {
    discountCodes {
      code        # the code the shopper entered
      applicable  # false if it no longer fits the cart
    }
    cost {
      subtotalAmount { amount currencyCode }  # before cart-level discounts and tax
      totalAmount { amount currencyCode }     # what the shopper pays
    }
    lines(first: 50) {
      nodes {
        quantity
        cost {
          subtotalAmount { amount currencyCode }  # before line discounts
          totalAmount { amount currencyCode }     # after line discounts
        }
        # lineLevelOnly: false also returns each line's share of order discounts
        discountAllocations(lineLevelOnly: false) {
          discountedAmount { amount currencyCode }
        }
      }
    }
  }
}
```

## Applying discount codes on Hydrogen

To add a code, call the [cartDiscountCodesUpdate](https://shopify.dev/docs/api/storefront/latest/mutations/cartDiscountCodesUpdate) mutation with `cartId` and `discountCodes`. Two things catch people out:

1. **It replaces the list.** Pass every code the shopper should keep, not just the new one. An empty list removes them all.
2. **Check `applicable` afterwards.** A code can be accepted onto the cart yet not apply to what’s in it. Tell the shopper, rather than leaving the code sitting there.

Hydrogen wraps this in its cart handler. Shopify’s [Hydrogen discount codes page](https://shopify.dev/docs/storefronts/headless/hydrogen/cart/discount-codes) uses a `CartForm` with the action `CartForm.ACTIONS.DiscountCodesUpdate`, and the route calls `cart.updateDiscountCodes()`. That page is marked as covering Hydrogen versions 2026-04 and earlier, so check the current Hydrogen docs if you’re on a newer version.

## What about prices on product pages?

On a theme, an app can repaint product prices to show the discount before anything is in the cart. On a headless store nothing does that for you. The discount data we found in Shopify’s docs is on the cart, not on the product.

Your options:

- **Compare-at price.** For a plain sale, lower the price and set a compare-at price. It’s part of the product data, so any front end can show it.
- **Your own label.** Read the campaign rules you set (say, 15% off headphones) and show the estimate in your component. Make sure it matches what checkout charges, or shoppers will notice.
- **A cart preview.** Show the discount as soon as an item is added, using the fields above.

## Questions to ask a discount app before you install it

Send these to the app’s developer if their docs don’t answer them:

1. Are your discounts built on Shopify Functions, and do they apply to Storefront API carts?
2. Which features need your theme app embed, and which work without a theme?
3. Do free gifts get added automatically on a headless store, or must my code add them?
4. Do you have an API or metafield I can read to show the offer in my own components?
5. Do your discounts combine with Shopify discounts, and where is that set?

One more check if you’re thinking of a custom-built discount app instead: Shopify says [only Shopify Plus stores can use custom apps](https://shopify.dev/docs/apps/build/functions) with Functions. Public App Store apps work on any plan.

Before launch, run your test carts the same way you would on a theme: our [10-cart test](/blog/shopify-test-discount-before-launch) works as well on a headless store.

**Related:** [Show Live Discount Prices on a Custom Shopify Theme](/blog/shopify-live-prices-custom-theme) · [Shopify Discount Stacking: Rules, Limits, and Margin](/blog/shopify-discount-stacking) · [Hype Discounts JavaScript API for Shopify Developers](/blog/shopify-discount-javascript-api) · [Test a Shopify Discount Before You Launch: 10 Carts](/blog/shopify-test-discount-before-launch)
