---
title: "Discount When Two Products Are Bought Together on Shopify"
description: "Set up a Shopify discount when two products are bought together: the Buy X get Y sums, a Shopify Bundles set, and a cart rule that needs both items to apply."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Buy X Get Y", "Shopify Bundles", "Hype Bundles", "Product Bundles"]
keywords: ["shopify discount when two products bought together", "shopify discount two different products", "shopify buy together discount", "shopify discount if both products in cart"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-two-products-together.webp"
    alt: "Poster reading “Chair + desk 20% off” beside a checklist: chair only – full price; desk only – full price; both – 20% off; test – each cart"
---

For a Shopify discount when two products are bought together, use a **Buy X get Y** discount and put the whole saving on the second product. Shopify has no built-in “20% off both, only if both are in the cart” rule, but one line of arithmetic gets the shopper to the same total.

If you want to sell the pair as one item instead, the free Shopify Bundles app does that. If you need a true 20% off both, wherever they’re added, you’ll need a bundle app. All three are below, with test carts.

**Steps checked against Shopify’s Help Center, Shopify’s developer docs, and the Hype Discounts and Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells a $120 coffee grinder and an $80 kettle at Ridgeline Roasters. She wanted “Buy both, save 20%”, which makes the pair $160 instead of $200.

She put both in a collection and set 20% off with a minimum of two items. It looked right in her test cart. Then an order came in for two grinders and no kettle, at 20% off. The rule had counted two items, and it didn’t care which two.

## Option 1: Buy X get Y, with the saving on one item

In a [Buy X get Y discount](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y), the shopper buys one product and gets a discount on another. Only the “get” item is reduced. So work out the total saving first, then take all of it off that item.

**The sum:** saving ÷ price of the “get” item = the percentage to enter.

| | Dana’s pair |
| --- | --- |
| Full price | $120 + $80 = $200 |
| Saving at 20% | $40 |
| Taken off the kettle | $40 ÷ $80 = 50% |
| Shopper pays | $120 + $40 = $160 |

Now set it up:

1. Go to **Discounts**, click **Create discount** and choose **Buy X get Y**.
2. Under **Method**, choose **Automatic discount** and enter a title, such as “Grinder and kettle set”.
3. Under **Customer buys**, set a **Minimum quantity of items** of 1 and add the grinder.
4. Under **Customer gets**, set a quantity of 1 and add the kettle.
5. Under **At a discounted value**, choose **Percentage** and enter 50. Or choose **Amount off each** and enter 40.
6. To allow one set per order, tick **Set the maximum number of uses per order** and enter 1.
7. Set **Eligibility** and dates, then click **Save**.

Say it honestly on the page: “Buy the grinder and kettle together and save $40.” Don’t write “20% off each”, because the cart will show the whole saving on the kettle.

### What to watch for

- **Shopify doesn’t add the second product.** The shopper has to add both, so link to the kettle from the grinder’s page.
- **Changing prices breaks the sum.** 50% off the kettle is only right at these two prices. With a $100 grinder, the same setting works out at about 22% off the pair.
- **Collections make it approximate.** You can choose collections on both sides. One percentage can’t equal 20% off every pairing, though, so price the most likely one.
- **Other discounts may be blocked.** Unless you’re on Shopify Plus, products in a Buy X get Y discount [can’t take another product discount](https://help.shopify.com/en/manual/discounts/discount-combinations).
- **Plan for returns.** The saving sits on the kettle. Decide what you’ll refund if someone returns only the grinder, and put it in your returns policy.

## Option 2: Sell the pair as one product

[Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) is a free app from Shopify. It makes a new product that contains both items, with its own price.

1. Go to **Apps > Bundles** and click **Create bundle**.
2. Enter a title, click **Select products** and pick both.
3. Click **Save and continue**.
4. On the product page, set the price, such as $160.
5. Set the status to **Active** and click **Save**.

Stock comes from the two items, so a set can’t be sold when one of them runs out.

The limit is simple: only the set has the set price. Someone who adds the grinder and kettle separately pays $200. Also, the set’s price doesn’t follow its parts, so update it when either price changes. See our [Shopify Bundles review](/blog/shopify-bundles-app) for the rest.

## Option 3: A real discount on both items

We’re a Shopify agency, and we don’t build Hype Bundles or Hype Discounts. This section is based on [Hype’s public documentation](https://bundle-docs.usehype.com/).

**Hype Discounts can’t do this one.** Its docs list [all-or-nothing offers](https://discount-docs.usehype.com/docs/which-discount-type-should-i-use-d5a49cb8-d16c-4963-9d28-21df5113a437), such as a bike and helmet together for $10 off, among the things it can’t do, and point to a fixed bundle in Hype Bundles. We also found no documented setting that requires one item from each of two collections.

**Hype Bundles can**, in one of three ways:

| Offer | Good for |
| --- | --- |
| [Fixed bundle](/blog/shopify-fixed-bundle-hype-bundles) | The same two products every time |
| [Mix & match](/blog/shopify-mix-and-match-bundle) with two categories, each min 1 and max 1 | Any grinder plus any kettle |
| [Frequently bought together](/blog/shopify-frequently-bought-together), **Bought together** style | Suggesting the kettle on the grinder’s page |

With a **Percentage discount** of 20, the saving covers the whole set. The two products merge into one line in the cart, with the old price crossed out.

By default, only products added with the bundle’s own button count. To cover people who add each item separately, open **Advanced** and tick [**Also bundle products added outside the bundle block**](https://bundle-docs.usehype.com/docs/bundle-products-added-anywhere-in-your-store-ceda4d3f-eb8b-4a86-a034-3a76b4dd785f). Our guide to [bundle discounts without a block](/blog/shopify-bundle-discount-without-block) covers that setup.

Hype’s docs say its bundles aren’t sold on POS, so this option is for your online store only.

## Last resort: a custom discount

A developer can write your exact rule with Shopify Functions. Shopify says [only Plus stores can use custom apps with functions](https://shopify.dev/docs/apps/build/functions), while stores on any plan can use App Store apps that contain them. So if you’re not on Plus, look for an app first.

## Test carts for two products bought together

Build these five carts before you launch. The totals use a $120 grinder and an $80 kettle, with each item added separately and no cap per order.

| Cart | Full price | Buy X get Y (50% off kettle) | Shopify Bundles | 20% off, minimum 2 items | Hype fixed bundle, outside setting on |
| --- | --- | --- | --- | --- | --- |
| Grinder only | $120 | $120 | $120 | $120 | $120 |
| Kettle only | $80 | $80 | $80 | $80 | $80 |
| Both | $200 | $160 | $200, or $160 if they buy the set | $160 | $160 |
| 2 grinders, no kettle | $240 | $240 | $240 | **$192** | $240 |
| 2 grinders, 1 kettle | $320 | $280 | $320 | **$256** | $280 |

These are worked out from each tool’s documented rules, so check them in your own cart. The bold figures show Dana’s mistake. A minimum quantity counts items, not which items.

## Which one should you pick?

- **Two fixed products, no app:** Buy X get Y.
- **A gift set or kit with its own page:** Shopify Bundles.
- **Any item from one group plus any from another, at a true percentage off:** a bundle app.

## How Dana handles it now

Dana deleted the minimum-quantity discount and set up Buy X get Y, with 50% off the kettle when a grinder is in the cart. The grinder’s page says “Add the matching kettle and save $40”, with a link.

She ran the five test carts and all of them matched her table. She also wrote “Check the set discount” on her price-change checklist, since the 50% only works while the grinder is $120 and the kettle is $80.

## FAQ

### Can Shopify discount both products only when they’re bought together?

Not with a built-in discount. Buy X get Y reduces only the second item. You can put the full saving there, sell the pair as one product with Shopify Bundles, or use a bundle app.

### How do I give 20% off a chair and desk bought together?

Add the prices, take 20%, then divide that by the price of the item you’ll discount. For a $100 chair and a $300 desk, the saving is $80. That’s about 26.67% off the desk, or exactly $80 with **Amount off each**.

### Why did my discount apply to two of the same product?

You probably used a minimum quantity on a collection. It counts any two eligible items. Use Buy X get Y with a different product on each side.

### Does Shopify add the second product to the cart?

No. With Buy X get Y the shopper adds both items. Put a link or a product recommendation on the first product’s page.

**Related:** [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo) · [How to Create a Fixed Product Bundle on Shopify](/blog/shopify-fixed-bundle-hype-bundles) · [Add Frequently Bought Together on Shopify](/blog/shopify-frequently-bought-together) · [Shopify Bundle Discount Without a Bundle Block](/blog/shopify-bundle-discount-without-block)
