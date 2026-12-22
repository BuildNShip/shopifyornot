---
title: "Minimum Spend: Before or After Discounts on Shopify?"
description: "Does a Shopify minimum purchase discount count the price before or after other discounts? It depends on the type. See each rule and one cart worked through."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Minimum Purchase", "Free Shipping", "Hype Discounts"]
keywords: ["shopify minimum purchase discount", "shopify minimum purchase amount before or after discount", "shopify free shipping minimum after discount", "shopify discount code minimum not met"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-minimum-spend-before-after-discount.webp"
    alt: "Poster reading “Minimum spend” beside a checklist: cart – $110; discount – -$20; left – $90; $100 minimum – test it"
---

A Shopify minimum purchase discount usually counts the price *after* other product discounts, but not always. Free shipping, amount off products and amount off orders all look at discounted prices. Buy X get Y counts full prices, and ignores items that already have a product discount. Tax and shipping charges never help a shopper reach the minimum.

That’s why a $106 cart can miss a $100 minimum. Below is the rule for each discount type, then one cart worked through line by line.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield had two offers running at Ridgeline Roasters: 20% off brewing gear, applied automatically, and a code for 10% off orders of $100 or more. She had set the two to combine.

A shopper wrote to say the code wouldn’t work on their $106 cart. Dana added up the prices on the product pages and got $106 too. She couldn’t see what was missing.

## How each Shopify minimum purchase discount counts

These rules come from Shopify’s pages for [amount off](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) and [free shipping](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping) discounts.

| Discount type | Which products count | At which price |
| --- | --- | --- |
| Amount off products | Only the ones the discount applies to | After earlier product discounts |
| Amount off orders | The whole cart, with a second check below | Both before *and* after product discounts must reach the minimum |
| Buy X get Y | Only the **Customer buys** products | Full price, but an item with another product discount doesn’t count at all |
| Free shipping discount | Everything in the cart, including gift cards being bought | After product discounts |

The order discount has the strictest test. The total before product discounts has to reach the minimum, and so does the subtotal after them. The first total leaves out gift cards the shopper is buying, and counts only the purchase type you chose. The second includes everything.

### What about these?

- **Sale prices with a compare-at price:** the sale price counts. With a compare-at sale you [change the product’s actual price](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing), and the old price is only shown beside it.
- **Other order discounts:** they don’t lower the total used for an amount off minimum.
- **Tax and shipping:** not included.
- **Paying with a gift card or store credit:** no effect. Those come off the total after discounts.

### Only discounts that combine matter

All of this applies when two discounts are allowed to combine. If they aren’t, they never apply together, so one can’t change the other’s minimum. Shopify then [applies the best discount for the cart](https://help.shopify.com/en/manual/discounts/discount-combinations).

## One cart, worked through

This example is illustrative. The gear sale combines with every other offer.

| Item | Full price | After 20% off gear |
| --- | --- | --- |
| Two bags of coffee, $18 each | $36.00 | $36.00 |
| Dripper (gear) | $48.00 | $38.40 |
| Mug, was $28, now $22 | $22.00 | $22.00 |
| **Total** | **$106.00** | **$96.40** |

Now test a $100 minimum on each type of offer:

| Offer with a $100 minimum | What it counts | Result |
| --- | --- | --- |
| 10% off the order | $106.00 before, $96.40 after | No. Both must reach $100 |
| Free shipping discount | $96.40 | No |
| Buy X get Y on all three products | $36.00 + $22.00 = $58.00. The dripper is already discounted, so it’s left out | No |
| 10% off coffee and mugs only | $58.00 | No. The dripper isn’t part of the offer |

The mug counts as $22, not $28.

The Buy X get Y row surprises people most: the item doesn’t count at a lower price, it doesn’t count at all.

## Free shipping: a discount or a rate?

Shopify has two ways to give free shipping over an amount, set in different places.

- **A free shipping discount**, under **Discounts**. The rule above applies: products count at their discounted price.
- **A free shipping minimum on a rate**, under **Settings > Shipping and delivery**. Shopify’s [shipping rates page](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) calls it the minimum amount for an order. Its discount combinations page says the discounted cart value is used to calculate shipping options.

So expect a code to be able to push a cart below your free-shipping rate. Neither page spells out every combination, such as an order-level code with a free shipping discount. Test yours: fill a cart just over the threshold, apply the code, and see whether free shipping is still offered.

If you’d rather shoppers kept it, set the threshold a little lower to allow for your usual code. With a 10% code, a cart needs about $55.56 of products to stay at $50. Our [free-shipping threshold guide](/blog/shopify-free-shipping-threshold) helps you pick the number.

## How Hype Discounts counts a minimum

We’re a Shopify agency, and we don’t build Hype Discounts. This section is based on [Hype’s public documentation](https://discount-docs.usehype.com/). Apps can have their own rules, and Hype’s let you change the result.

When one campaign holds several discounts, [they apply from top to bottom](https://discount-docs.usehype.com/docs/several-discounts-in-one-campaign-aa203b67-ab26-49fd-89b4-2a395513ff6b):

- Each minimum spend counts the product discounts listed **above** it, not the ones below.
- Order discounts don’t lower the spend other discounts count.
- Free shipping minimums always use the original prices.
- Shipping doesn’t count toward a minimum.

Here’s the same $106 cart in one Hype campaign:

| Order of discounts | What the $100 minimum counts | Order discount applies? |
| --- | --- | --- |
| 20% off gear, then 10% off the order | $96.40 | No |
| 10% off the order, then 20% off gear | $106.00 | Yes |

To swap them, open **Campaign name & type**, drag one discount above the other and click **Save**.

A $100 free shipping goal in that campaign would count $106, because it uses original prices. That’s the opposite of Shopify’s own free shipping discount.

What counts also differs by type. An Order Discount’s minimum includes products you’ve excluded, while a Multi Products Discount has a setting to count only its own products. See [discounts and excluded products](/blog/shopify-discount-applying-to-excluded-products).

## When a shopper says the code doesn’t work

1. Ask for the items in the cart, or look at the abandoned checkout.
2. Write down each item’s price after any automatic discount.
3. Leave out tax and shipping.
4. Leave out products the offer doesn’t cover.
5. Compare the total with the minimum, using the table for that discount type.
6. Tell them the exact gap: “You’re $3.60 short after the gear sale.”

## Say it on the offer

Most complaints come from wording, not math. These lines settle it:

- “10% off orders of $100 or more, after other discounts.”
- “Free shipping over $50, based on your subtotal after discounts.”
- “Minimum applies to coffee only.”

A minimum on a discount never blocks an order. The shopper can still check out without the offer. To stop small orders, you need [a different tool](/blog/shopify-order-minimums-purchase-limits).

## How Dana handles it now

Dana replied that the cart came to $96.40 after the gear sale, and that a $3.60 item would unlock the code. She then added “after other discounts” to the banner and the email.

Now, when two offers will run together, she builds a cart just above the minimum with a discounted item in it. If the result would surprise a shopper, she changes the number or the wording before launch.

Need an item count as well? See [requiring both 3 items and a $100 spend](/blog/shopify-discount-minimum-quantity-and-spend).

For free shipping specifically, see [gift cards and the free shipping threshold](/blog/shopify-gift-cards-free-shipping-threshold).

## FAQ

### Is a Shopify minimum purchase amount before or after discounts?

After product discounts for amount off and free shipping discounts. An amount off order discount must also pass before them. Buy X get Y uses full prices and skips items that already have a product discount.

### Does tax count toward a minimum purchase?

No. Shopify says the minimum counts product prices only, and shipping charges don’t count either.

### Do sale items count toward the minimum?

Yes, at their sale price. The crossed-out compare-at price isn’t used.

### Why did free shipping disappear after I entered a discount code?

The code probably lowered the order below the free shipping amount. Shopify uses the discounted cart value to work out shipping options.

### Can I make the minimum count the original price?

There’s no switch for it on Shopify’s own discounts. In Hype Discounts, listing the discount with the minimum above the product discount has that effect inside one campaign.

**Related:** [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold) · [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits) · [Combine Several Shopify Discounts in One BFCM Sale](/blog/shopify-combine-multiple-discounts) · [Free Shipping Discount Not Applying? Check These](/blog/shopify-free-shipping-discount-not-working)
