---
title: "Discount Only One Variant on Shopify: 3 Ways"
description: "Need a Shopify discount for a specific variant, like only the 5 lb bag? Use a sale price, a native discount on that variant, or make it its own product."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Variants", "Compare-at Price", "Collections", "Hype Discounts"]
keywords: ["shopify discount specific variant", "discount one variant shopify", "shopify discount code for one variant", "shopify sale price on one variant"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-one-variant-only.webp"
    alt: "Poster reading “Discount one variant” beside a checklist: 12 oz – $18; 2 lb – $42; 5 lb – now $72; test – two sizes"
---

Yes, you can give one size or color a discount and leave the rest at full price, without an app. To set a Shopify discount for a specific variant, either lower that variant’s own price and fill in its compare-at price, or create an amount off discount and choose only that variant.

The third way, making the variant its own product, is for apps that can’t target variants. Here’s how to pick, with one example worked through.

**Steps checked against Shopify’s Help Center and the Hype docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield had roasted too much house blend at Ridgeline Roasters. The blend is one product with three sizes: 12 oz at $18, 2 lb at $42 and 5 lb at $90. She wanted 20% off the 5 lb bag only.

Her discount app offered products and collections, but no sizes. If she picked the house blend, the 12 oz bags would go on sale too.

## Which way fits?

| | Sale price on the variant | Shopify discount on the variant | Its own product |
| --- | --- | --- | --- |
| Shopper needs a code | No | Your choice: code or automatic | Depends on the discount |
| Crossed-out price on the product page | Yes, if your theme shows sale prices | No, only in the cart and at checkout | Depends on the method you use |
| Start and end dates | You change the price back yourself | Yes | Depends on the method you use |
| Limit who gets it | No | Yes, by customer, segment or market | Depends on the discount |
| Best for | A simple markdown everyone sees | A code, a set of dates or a chosen group | Apps that discount whole products |

## Way 1: Put the sale price on that variant

This is the simplest choice for a public sale.

1. In your Shopify admin, go to **Products** and click the product.
2. In the variant list, click the variant.
3. In the **Price** section, click **Compare-at** and enter the original price. For Dana, that’s $90.
4. In the **Price** field, enter the new price: $72.
5. Click **Save**.

These are the steps from Shopify’s [sale price guide](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing). The 5 lb bag shows $72 beside $90 once a shopper selects it, if your theme displays sale prices.

**The catch is the collection page.** Shopify says a product won’t show there as on sale when its variants have inconsistent compare-at prices, and one variant on sale is exactly that case. So don’t count on a sale badge on the product card. Say “5 lb bag on sale” in a banner instead. We cover this in [sale price not showing on collection pages](/blog/shopify-sale-price-collection-page).

Clear the compare-at field on the other sizes rather than typing 0.00. Shopify treats zero and empty as different things.

## Way 2: Set up a Shopify discount for a specific variant

Shopify’s [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) confirms that discount codes can apply to specific variants of a product.

1. Go to **Discounts** and click **Create discount**.
2. Click **Amount off products**.
3. Under **Method**, choose **Discount code** or **Automatic discount**.
4. Under **Discount value**, choose **Percentage** and enter 20.
5. Under **Applies to**, choose **Specific products** and add the product with only the variant you want selected.
6. Set **Minimum requirements**, **Eligibility**, **Combinations** and **Active dates**.
7. Click **Save**.
8. Build a cart with the sale size and another size, and check that only one line drops.

A percentage comes off every unit of that variant in the cart. A fixed amount works differently: **Only apply discount once per order** is on by default, so $18 off comes off once, not per bag. Untick it to take the amount off each one.

A discount code can cover [up to 100 specific customers, products and variants](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes). For more than that, use a collection.

### Same size, many products: use a variant collection

Say you want every 5 lb bag on sale, across 40 coffees. A collection can now hold single variants. Shopify’s [collections guide](https://help.shopify.com/en/manual/products/collections/create-collection) describes two kinds of source: **Products**, which brings in a product with all its variants, and **Variants**, which brings in only the ones you choose.

1. Go to **Products** > **Collections** and click **Add collection**.
2. Change the source’s drop-down menu from **Products** to **Variants**.
3. Click **Add variants** and pick them, or click **Add condition** and match on the variant title.
4. Leave the collection unpublished if you need it only for the discount. Click **Save**.
5. In your discount, under **Applies to**, choose **Specific collections** and add it.

Two things to check:

- **Loose matches.** “Contains 5 lb” also matches “15 lb” and “2.5 lb”. If size is the product’s only option, match the whole variant title instead.
- **Limits.** A store can have up to 100 collections with variants in them, and Shopify caps how many variants each can hold.

## Way 3: Make the variant its own product

Some discount apps work only at product or collection level. Hype Discounts is one. We’re a Shopify agency, and we don’t build Hype Discounts. This part is an independent summary of [Hype’s public documentation](https://discount-docs.usehype.com/).

Its [discount type page](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437) says it can’t discount a single variant or SKU, because a match covers every variant. Its own answer is to make that variant a separate product.

That works, but it costs you something:

- The new product has its own page, so reviews and links to the old one don’t carry over by themselves.
- Shoppers can’t switch sizes on one page any more.
- You need to move the stock and SKU, and remove the size from the original product.

Do it when the size really is a different offer, such as a wholesale sack. For a two-week sale, use Way 1 or 2.

If you want quantity breaks on one variant (“buy 2 of the 5 lb bag, save 10%”), Hype Bundles is a separate app whose [volume discount](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4) lets you choose eligible variants. The other variants stay at the regular price. We don’t build that one either.

## One cart, worked through

A shopper buys one 12 oz bag at $18 and one 5 lb bag at $90. That’s $108 at full price.

| Set-up | 12 oz | 5 lb | Total |
| --- | --- | --- | --- |
| Sale price of $72 on the 5 lb bag | $18.00 | $72.00 | $90.00 |
| 20% discount on the 5 lb variant | $18.00 | $72.00 | $90.00 |
| 20% discount on the whole product | $14.40 | $72.00 | $86.40 |
| Sale price **and** the 20% variant discount | $18.00 | $57.60 | $75.60 |

The first two charge the same. The last row is the mistake to avoid: a discount comes off the price you’ve already lowered. Use one or the other.

## Codes, subscriptions and customers

- **Subscriptions:** if you sell them, **Purchase type** on the discount lets you choose one-time purchases, subscriptions or both.
- **Certain customers only:** use **Eligibility** with a customer segment. A sale price can’t do that.
- **Different discounts per product on one code:** Shopify’s own codes take one value each. See [one code, different percentages](/blog/shopify-one-code-different-discounts).

## How Dana handles it now

Dana’s surplus was a public sale, so she chose Way 1. She set the 5 lb bag to $72 with a compare-at price of $90, cleared a stray 0.00 on the 12 oz bag, and added “5 lb house blend, now $72” to her home page.

For her email list the next month, she made a code for the 5 lb size across every coffee, using a variant collection. Before each offer she now builds a cart with the sale size and one other size. If both lines drop, something is set at product level.

## FAQ

### Can I create a discount code for one variant on Shopify?

Yes. Create an **Amount off products** discount, choose **Specific products**, and select only that variant. Shopify confirms that codes can apply to specific variants.

### Can I put one variant on sale without the others?

Yes. Each variant has its own **Price** and **Compare-at price**. Change them on that variant only.

### Can a Shopify collection contain a single variant?

Yes. Set the collection’s source to **Variants** instead of **Products**, then pick the variants or add a condition.

### Can Hype Discounts discount one variant?

No. Its docs say a campaign that matches a product covers every variant. Use a Shopify discount, or make the variant its own product.

**Related:** [Sale Price Not Showing on Collection Pages? Fix It](/blog/shopify-sale-price-collection-page) · [Discount Applying to Excluded Products? Fix It](/blog/shopify-discount-applying-to-excluded-products) · [One Discount Code, Different Percentages by Product](/blog/shopify-one-code-different-discounts)
