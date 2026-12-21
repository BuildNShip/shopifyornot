---
title: "Discount Applying to Excluded Products? Fix It"
description: "Your Shopify discount still applies to excluded products, counts them toward the minimum or hits one variant? Here’s why in Hype Discounts and how to fix it."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Exclusions", "Troubleshooting"]
keywords: ["shopify discount applying to excluded products", "exclude products from discount shopify", "variant discount shopify", "exclude customers from discount"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-applying-to-excluded-products.webp"
    alt: "Poster-style cover: “Excluded, but still discounted?” beside a 25% off discount with excluded gift boxes still discounted and other discounts combining"
---

You excluded your gift sets from the sale, saved, and a test cart still takes 20% off them. Or the discount skips them but still counts them toward “buy 3”. Either way, the cause is usually one of a few settings, and one test order finds it.

We’re a Shopify agency, and we don’t build Hype Discounts. This is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the [Hype Discounts documentation](https://discount-docs.usehype.com/) on December 11, 2026.**

If the discount isn’t applying at all, see our [Shopify discount not working fix list](/blog/shopify-discount-not-working) instead.

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

For December, Dana set up one campaign with two discounts: 15% off everything, and 25% off her single-origin beans. Gift boxes were already priced low, so she excluded them from the 25% discount.

The next morning, a test cart showed 15% off a gift box she had excluded.

## Why is the discount still applying to excluded items?

**1. The exclusion is on a different discount.** In a campaign with several discounts, [exclusions belong to one discount](https://discount-docs.usehype.com/docs/multi-products-discount-cdaac5fb-37ce-4b89-921b-c62f42568a00). Excluding a collection in Discount #1 doesn’t exclude it from Discount #2. If one discount covers **All products and collections**, the product is still in that one. Hype’s advice: keep each product in one discount, and in the “everything” discount, exclude what the others cover.

**2. Another campaign or Shopify discount is on the line.** An exclusion only stops its own discount. If another Hype campaign or a Shopify discount includes the product and the two are set to combine, that one still applies. In a test order, look at the discount’s name on the line. An automatic campaign shows its **Title** in the cart and at checkout, which tells you which discount to open. For how combining works, see [our guide to combining discounts](/blog/shopify-combine-multiple-discounts).

**3. A smart collection hasn’t refreshed in Hype.** Hype refreshes smart collections for its blocks and live prices every 4 hours, but checkout always uses the collection’s current products. So a product page can show a discount the checkout won’t give, or the other way round. Go to **Settings**, click **Sync Now** under **Sync smart collections**, wait a few minutes and reload. If a product is still wrong, check that Shopify lists it in the collection and that the discount doesn’t exclude it.

**4. Your change hasn’t shown yet.** [Saved changes can take up to 10 minutes to show](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949). To see them sooner, click **Clear Cache** under **Cache** in **Settings** and reload your store in a private window.

**5. You expected one variant to be left out.** See the variant section below: a campaign that matches a product covers every variant.

## Where exclusions are in each discount type

| Discount type | Where to exclude |
| --- | --- |
| Order Discount | **Exclude products** or **Exclude collections** |
| Multi Products Discount | **Exclude Products / Collections**, per discount |
| Volume Discount | **Exclude Products / Collections**, per discount |
| Cart Goals | **Exclude Products / Collections**, under **Customer buys from** |

Two things worth knowing. With an Order Discount, if every item in the cart is excluded, no discount applies. And a collection discount skips gift cards; to discount a gift card, select the product itself.

## It counts non-eligible products toward the minimum

Whether excluded items count toward the minimum depends on the discount type:

- **Order Discount:** the minimum purchase counts the whole cart, including excluded products. The docs don’t show a setting to change that.
- **Multi Products Discount:** **Minimum purchase requirements** counts every product in the cart. Turn on **Only count the products this discount applies to** to leave the others out. You can’t set a different minimum per group.
- **Cart Goals:** only products under **Customer buys from** count toward the goals. To count excluded products too, tick **Include excluded products in cart goal calculation**.
- **Volume Discount:** the docs don’t say how excluded products are counted. With **Buy more of the same product**, each product’s quantity counts on its own; with **Buy any mix of selected products**, the selected products count together. Check your setup with a test cart.

In a campaign with several discounts, each minimum spend also counts the product discounts listed above it. Shipping never counts toward a minimum. For quantity tiers in general, see our [volume discount guide](/blog/shopify-volume-quantity-discounts).

## Excluding more than 100 products isn’t working

Shopify sets limits that Hype can’t change. The ones that matter here, from Hype’s [Shopify discount limits](https://discount-docs.usehype.com/docs/shopify-discount-limits-a106bf9c-09f5-4b4e-a77e-c2358af9f05a) page:

- A campaign can hold 100 collections, included and excluded, across all its discounts.
- A discount code can name 100 specific customers, products and variants. Products you pick in a Hype campaign don’t count toward that limit.
- A long list of individual products can pass Shopify’s limit on a discount’s rules. The discount then stops with no error, though your store may still show discounted prices.

The fix for a long list: put those products in a collection in Shopify, replace the products with that collection in Hype, click **Save** and place a test order.

## I need the discount on only one variant

Hype’s [discount type guide](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437) is clear: Hype can’t discount a single variant or SKU. Campaigns target products and collections, so a match covers every variant. The documented workaround is to make that variant its own product.

Exclusions also pick products and collections; the docs don’t describe excluding one variant.

The exception is gifts. In Gift with Purchase and Cart Goals, click the edit icon on a gift to make only some of its variants free. A variant you didn’t pick is charged at its regular price. **Track by variant** on buy X get Y also counts each variant on its own.

## Exclude certain customers from getting the discount

The docs don’t show an “exclude customers” list. What you can do, under **Customer eligibility** in **Common settings**:

- Limit the campaign to **Segments** or **Customers** that leave those buyers out. These pick from what already exists in Shopify, so create the segment there first.
- Turn on **Logged-in customers only**, so Shopify knows who the customer is.
- Set **B2B customers** to **Excluded** to keep company buyers out, or **Only B2B customers** for the opposite.

Shopify allows 100 segments on one discount code, but only 5 on one automatic discount. And Shopify adds a customer to a segment only after their first order, so a first-time buyer may not match yet.

If those customers are wholesale buyers, see [keeping retail discounts off B2B customers](/blog/shopify-exclude-b2b-from-discounts).

## How Dana uses it now

Dana opened the 15% discount, the one covering **All products and collections**, and excluded the gift box collection and the single-origin beans there too. Each product was now in one discount. She cleared Hype’s cache, placed a second test order in a private window, and the gift box came through at full price. Her rule now: anything in two discounts gets excluded from the broader one.

If the wrong size is discounted, see [discounting only one variant](/blog/shopify-discount-one-variant-only).

## FAQ

### Why is my discount still applying to excluded products?

Usually the exclusion sits on one discount while another discount in the campaign, or another campaign, still covers the product. Exclude it from every discount that includes it, then clear Hype’s cache and test.

### Why does my discount count non-eligible products toward the minimum quantity?

An Order Discount’s minimum counts the whole cart, including excluded items. On a Multi Products Discount, turn on **Only count the products this discount applies to**. On Cart Goals, excluded products don’t count unless you tick the include option.

### Can I give a discount on only one variant?

Not in Hype: a campaign that matches a product covers all its variants. Make the variant its own product, or use variant picking on a gift.

### How do I exclude certain customers from a discount?

Limit **Customer eligibility** to a segment or list of customers that leaves them out, created in Shopify first. Company buyers can be excluded with the **B2B customers** setting.

### I excluded a product but the product page still shows the sale price. Why?

Changes can take up to 10 minutes to show, and smart collections refresh every 4 hours for blocks. Click **Clear Cache** and **Sync Now** in Hype’s **Settings**.
