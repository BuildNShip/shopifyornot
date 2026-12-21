---
title: "Shopify Discounts: The Complete Guide"
description: "Shopify discounts explained: the discount types, codes vs automatic discounts, combining and limits, plus guides to bulk codes, bundles, upsells and BFCM sales."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Shopify", "Guide"]
keywords: ["shopify discounts", "how to create discount code on shopify", "shopify discount types", "shopify automatic discount", "shopify bulk discount codes"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-discounts-guide.webp"
    alt: "Poster-style cover: Shopify discount types, from amount off to buy X get Y and free shipping, as codes or automatic"
---

Shopify discounts come in a few types, and each one can work as a code that shoppers type in or as an automatic discount that applies on its own. Once you know which type you need, how they combine and where the limits sit, most sale problems get much easier to plan and to fix.

This page is a hub. The first part explains how discounts work on Shopify, using only the [Shopify Help Center](https://help.shopify.com/en/manual/discounts). The rest routes you to our deeper guides, grouped by the job you’re trying to do.

Some of the guides below cover third-party apps; we’re a Shopify agency and don’t build them.

**Shopify facts checked against the Shopify Help Center on December 14, 2026.**

## How Shopify discounts work

### Shopify discount types

Shopify gives you four built-in discount types, listed on its [discount types page](https://help.shopify.com/en/manual/discounts/discount-types). Each discount is also one of three classes: product, order or shipping. The class matters later, when you combine discounts.

| Type | What it does | Code or automatic |
| --- | --- | --- |
| Amount off products | A percentage or fixed amount off selected products or collections | Either |
| Amount off orders | A percentage or fixed amount off the whole order | Either |
| Buy X get Y | Discounts or frees items once the customer buys a set quantity or amount | Either |
| Free shipping | Removes shipping cost, for all countries or chosen ones | Either |

Neither amount-off type applies to shipping. With [buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y), Shopify says the free or discounted “get” item is never added to the cart for the customer: they add it themselves. A [free shipping discount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) can also exclude shipping rates over a set amount.

Discount apps from the Shopify App Store can add other types, such as tiers or bundles. For a full Black Friday plan that maps offers to types, start with our [Shopify Black Friday sale playbook](/blog/shopify-black-friday-sale-guide).

### Discount codes vs automatic discounts

Shopify’s [discount methods page](https://help.shopify.com/en/manual/discounts/discount-methods) describes the trade-off. Codes are typed in at checkout and suit targeted marketing like emails and partnerships, but a forgotten code can lead to an abandoned cart. Automatic discounts apply in the cart and at checkout when the conditions are met, which suits sitewide and collection sales, though shoppers may not notice the saving.

You choose the method when you create the discount, under **Method**. For a side-by-side look that also covers discount links, read [automatic discount vs code vs link](/blog/shopify-automatic-discount-vs-code).

### Combining discounts

Each discount has **Combinations** settings, and two discounts only stack when both allow it. Per Shopify’s [combining discounts page](https://help.shopify.com/en/manual/discounts/discount-combinations), product discounts apply first, then order discounts on the new subtotal, then shipping. Two shipping discounts can’t combine on one order, and if discounts can’t combine, Shopify applies the best discount or combination for the cart.

Shopify also says discounts combine only on orders placed through the Online Store, the Storefront API and Shopify POS. To plan several offers in one sale, see [combining several Shopify discounts](/blog/shopify-combine-multiple-discounts) and the [spend more, save more tiered discount](/blog/shopify-tiered-discount-spend-more-save-more).

### Eligibility and limits

Under **Eligibility**, you can offer a discount to all customers, specific customers, customer segments or markets. You can also set a minimum purchase amount or quantity, cap total uses, limit each customer to one use and set active dates in your store’s time zone, per the [amount off discount page](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount).

The hard limits worth knowing:

- **20,000,000 unique codes per store,** cumulative, per the [discount codes page](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes). Apps can’t raise it.
- **25 automatic discounts** active or scheduled in the same period, app discounts included, per the [automatic discounts page](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts).
- **5 product or order codes and 1 shipping code** per order.
- **100 specific customers, products and variants** per code.

For what limits mean on a batch of codes, read [making unique codes single-use](/blog/shopify-unique-code-usage-limits). For counter and per-market sales, see [Shopify POS and international discounts](/blog/shopify-pos-and-international-discounts).

## Create discount codes: one, bulk or unique

In the admin, go to **Discounts**, click **Create discount**, pick a type, choose **Discount code** and type a code or click **Generate code**. That works for one shared code. When every customer needs their own code, you need a bulk tool.

- [Discount code generator for Shopify](/blog/shopify-discount-code-generator): the free ways to make codes, from the Generate code button to bulk apps.
- [Bulk discount codes on Shopify](/blog/shopify-bulk-unique-discount-codes): generate thousands of unique codes on one discount with Cody.
- [Import discount codes from a CSV](/blog/shopify-import-discount-codes-csv): bring codes from another system, with the file rules.
- [Send unique discount codes to customers](/blog/shopify-send-unique-discount-codes): get codes into email, SMS or printed cards and track use.
- [Bulk redeem codes in a Hype Discounts campaign](/blog/shopify-bulk-redeem-codes-campaign): put hundreds of unique codes on one campaign.
- [Discount codes not created?](/blog/shopify-discount-codes-not-created): read batch statuses and retry failed codes.
- [Cody review](/blog/cody-bulk-discount-codes-review): what the bulk code app does and won’t do.

If codes are leaking to coupon sites, single-use codes are the usual answer: the [usage limits guide](/blog/shopify-unique-code-usage-limits) shows how one setting covers every code in a batch.

## Automatic and sitewide discounts, live prices and banners

Automatic discounts do the work for broad sales, but shoppers only respond to a saving they can see. Shopify’s [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) says showing discounted prices on product pages needs a third-party app or a custom build.

- [Sitewide and collection sales](/blog/shopify-sitewide-and-collection-discounts): one sale across the store, or a different percentage per collection.
- [Schedule a Black Friday sale](/blog/shopify-schedule-black-friday-sale): start and end times, and duplicating for Cyber Monday.
- [Show sale prices on product pages](/blog/shopify-show-sale-price-product-page): live pricing, who sees it and the catches.
- [Live discount prices on a custom theme](/blog/shopify-live-prices-custom-theme): selector rules when your theme isn’t standard.
- [Announcement bar and sale banners](/blog/shopify-black-friday-announcement-bar): bars, toasts and product-page banners.
- [Discount banner text and variables](/blog/shopify-discount-banner-text-variables): banner copy that fills in live values.
- [Create discounts with Sidekick](/blog/shopify-sidekick-discounts): draft and check campaigns in plain words.
- [Hype Discounts review](/blog/hype-discounts-review): the app behind most of these guides, with pricing and limits.

## Bundles and quantity breaks

Shopify’s automatic discounts page notes that when an app changes cart prices, such as a bundles app, automatic discounts are calculated from the changed prices. Keep that in mind before you stack a bundle with a sitewide sale.

- [Shopify volume discounts and quantity breaks](/blog/shopify-volume-quantity-discounts): quantity tiers, same product or any mix.
- [Buy X get Y and BOGO offers](/blog/shopify-buy-x-get-y-bogo): deals where an app adds the free item for the shopper.
- [Quantity breaks with Hype Bundles](/blog/shopify-quantity-breaks-hype-bundles): tiers and block layouts.
- [Mix and match bundles](/blog/shopify-mix-and-match-bundle): categories, picks and one bundle price.
- [Fixed product bundles](/blog/shopify-fixed-bundle-hype-bundles): a set of products sold at one price.
- [Bundle prices by market](/blog/shopify-bundle-pricing-by-market): different amounts for each market.
- [Bundle not showing or wrong price](/blog/shopify-bundle-not-showing): the checks to run first.

## Cart drawer offers: free shipping bars, gifts and upsells

The cart is where a shopper decides whether to add one more thing. These guides cover the offers that live there.

- [Free shipping bar that matches the real rule](/blog/shopify-free-shipping-progress-bar): build the bar from the same discount checkout uses.
- [Cart drawer progress bar from Cart Goals](/blog/shopify-cart-drawer-progress-bar): show tiered goals in the drawer.
- [Free gift with purchase](/blog/shopify-free-gift-with-purchase): a gift that lands in the cart by itself.
- [Upsells and free gifts in the cart](/blog/shopify-cart-upsells-free-gifts): an upsell carousel and gift lines in a slide cart.
- [Add a slide-out cart drawer](/blog/shopify-slide-cart-drawer): install, build and replace your theme’s cart.

## Upsells: post-purchase, thank-you and checkout

Shopify says discounts created in the admin don’t apply to the post-purchase page, so upsell discounts there come from the upsell app itself.

- [Post-purchase upsells](/blog/shopify-post-purchase-upsell): the one-click offer after payment.
- [Thank-you page upsells](/blog/shopify-thank-you-page-upsell): an offer on the order confirmation page.
- [Checkout upsells on Shopify Plus](/blog/shopify-checkout-upsell): the checkout block, and options if you’re not on Plus.
- [Upsell discounts, targeting and wording](/blog/shopify-upsell-targeting-discounts): set the discount and trigger products.
- [Track upsell revenue](/blog/shopify-track-upsell-revenue): measure results without a reports page.

## Checkout links and QR codes

A checkout link can fill the cart and apply a discount in one click, which helps for emails, ads and printed material.

- [Create a Shopify checkout link](/blog/shopify-checkout-link): products, quantities and a discount, plus Shopify’s own cart permalinks.
- [QR codes that open checkout](/blog/shopify-qr-code-checkout): printable codes for packaging, flyers and stands.
- [Checkout link not working?](/blog/shopify-checkout-link-not-working): fixes when the discount won’t apply.

## Planning a sale (BFCM)

Our Black Friday series walks a sale from set-up to results. These are the parts most stores need beyond the ones linked above.

- [Shopify Black Friday sale playbook](/blog/shopify-black-friday-sale-guide): the checklist and the full series.
- [Reading your BFCM discount results](/blog/shopify-bfcm-results-discount-report): avoid double counts when you review the sale.
- [AI discount ideas from your store data](/blog/shopify-ai-discount-ideas): turn a scan into a draft offer.

## When discounts don’t work

Shopify’s FAQ lists a few common causes. A code can show as already used while an unfinished checkout still holds it, and the code field can be missing when no codes are active. Codes that can’t combine trigger a message that the best combination was applied.

- [Shopify discount not working? A fix list](/blog/shopify-discount-not-working): symptoms, causes and fixes.
- [Discount applying to excluded products](/blog/shopify-discount-applying-to-excluded-products): exclusions, minimums and variant gaps.
- [App discounts on draft orders and subscriptions](/blog/shopify-discounts-draft-orders-subscriptions): what applies outside a normal checkout.
- [Upsell not showing](/blog/shopify-upsell-not-showing): fixes for post-purchase, thank-you and checkout offers.

For planning, see the [2027 sale calendar](/blog/shopify-sale-calendar-2027) and [percent off or dollars off](/blog/shopify-percentage-vs-dollar-off).

Before any launch, [test the discount with 10 carts](/blog/shopify-test-discount-before-launch). Choosing an app? See [which Hype app you need](/blog/which-hype-app-do-you-need).

## FAQ

### How do I create a discount code on Shopify?

In your Shopify admin, go to **Discounts** and click **Create discount**. Pick the discount type, choose **Discount code** under **Method**, then type a code or click **Generate code**. Set the value, eligibility, minimums, limits and dates, then click **Save**.

### Can you combine discounts on Shopify?

Yes, if each discount’s **Combinations** settings allow it and the cart meets their conditions. Product, order and shipping discounts can combine in most pairings, but two shipping discounts can’t combine on one order. If discounts can’t combine, Shopify applies the best discount or combination for the cart.

### How many discount codes can Shopify have?

There’s a cumulative limit of 20,000,000 unique discount codes per store, and apps can’t raise it. On a single order, customers can use up to 5 product or order discount codes and 1 shipping discount code.

### How many automatic discounts can be active at once?

You can have up to 25 automatic discounts active or scheduled in the same period, and that count includes app discounts. Up to 25 automatic discounts can apply to the same order.

### Do automatic discounts apply at POS?

Only in some cases. Shopify’s FAQ says automatic discounts apply at POS only at POS Pro locations, or to valid Retail markets when eligibility is set to Markets. Discount codes work on all the sales channels you’ve set up.

### Do I need an app, or are Shopify’s free discounts enough?

Shopify’s built-in types cover amount off, buy X get Y and free shipping, by code or automatically. The Help Center points to App Store apps for things like tiered discounts and multi-step logic, and says showing discounted prices on product pages needs a third-party app or a custom build.
