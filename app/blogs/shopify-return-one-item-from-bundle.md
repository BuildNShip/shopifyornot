---
title: "Customer Wants to Return One Item From a Bundle on Shopify"
description: "How to return one item from a bundle on Shopify: where the item appears on the order, how much to refund, exchanges, restocking and wording for your policy."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Bundles", "Returns", "Refunds", "Shopify Bundles", "Hype Bundles"]
keywords: ["return one item from bundle shopify", "refund part of a bundle shopify", "shopify bundle return policy", "exchange item in shopify bundle"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-return-one-item-from-bundle.webp"
    alt: "Poster reading “One item comes back” beside a checklist: dripper – $20.16; coffee – $15.12; filters – $6.72; whole kit – $42"
---

Yes, a customer can return one item from a bundle on Shopify. With Shopify Bundles, each item shows as its own line in returns, so you can take back the dripper and leave the coffee. How much you refund is your decision, and it shouldn’t be the item’s full single price by default.

This guide covers where to find the item, two ways to price it, and what to write in your policy.

We’re a Shopify agency, and we don’t build Shopify Bundles or Hype Bundles, the two apps used as examples. This guide is an independent walkthrough based on Shopify’s Help Center and [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells a Pour-Over Kit at Ridgeline Roasters for $42: a $24 dripper, an $18 bag of coffee and an $8 pack of filters, $50 if bought separately.

A customer was given a dripper for their birthday and wanted to send Dana’s back. “It’s $24 on your site,” they wrote, “so please refund $24.” That would leave them with $26 of coffee and filters for $18. Dana wasn’t sure if the answer was $24, $16 or something between.

## How the bundle looks on the order

It depends on how you built it:

| How you built it | What you see | Returning one item |
| --- | --- | --- |
| **Shopify Bundles** | A [nested group](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations) with the bundle’s title and price, and the items below | Items become separate lines in returns and exchanges |
| **Hype Bundles**, fixed or mix and match | [One line in the cart](https://bundle-docs.usehype.com/docs/bundles-in-the-cart-and-at-checkout-93d408d4-dcba-477e-8719-17e11228aa36), named after the bundle | The docs don’t cover returns. Test one order |
| **Hype Bundles**, volume discount | Each product stays on its own line | A normal line return |
| **One product called “Kit”** | One line, one SKU | You can’t pick a part. See below |

For bundle apps in general, Shopify’s developer docs say [order lines return the bundle’s components](https://shopify.dev/docs/apps/build/product-merchandising/bundles) with a reference to the bundle. That’s a good sign for returns, but it isn’t a promise about your app. Place a test order, mark it fulfilled and click **Return**. Two minutes now saves guessing in front of a customer.

## How much to refund when they return one item from a bundle

There are two honest methods. Both start from the same three prices.

**Fair share:** the item’s part of the bundle price.

> Item’s single price ÷ total of single prices × bundle price

**Recalculate:** what they paid, minus what they’d pay for the items they keep.

> Bundle price − single prices of the items kept

Here’s Dana’s $42 kit, without tax or shipping:

| Item returned | Single price | Share of kit | Fair share refund | Recalculated refund |
| --- | --- | --- | --- | --- |
| Dripper | $24 | 48% | **$20.16** | $16 |
| Coffee | $18 | 36% | **$15.12** | $10 |
| Filters | $8 | 16% | **$6.72** | $0 |
| All three | $50 | 100% | **$42** | $42 |

Fair share adds up: the three refunds make exactly $42. Recalculating treats the bundle saving as lost once the set is broken, and it gives $0 for the filters because the coffee and dripper alone cost $42.

Which one? Use fair share unless your bundle discount is large. It’s easy to explain and never produces a $0 refund on something the customer posted back. If your set is 40% off, recalculating protects you from people buying the bundle to get one cheap item, but say so on the product page.

Shopify works on shares too. When a discount applies to a bundle in Shopify Bundles, it’s [split across the items in proportion to each one’s share](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) of the bundle’s price. Its help pages don’t say what refund it will suggest for one item, so compare the **Refund amount** with your own figure every time.

### A spreadsheet formula

Put single prices in A2:A4 and the bundle price in C1:

`=ROUND(A2/SUM($A$2:$A$4)*$C$1,2)`

Copy it down three rows. If the results don’t add up to the bundle price by a cent, add the cent to the most expensive item.

## Process the return in Shopify

1. In **Orders**, open the order and click **Return** (or **More actions > Return** if something hasn’t shipped).
2. Enter a quantity for the returned item only. Leave the others at 0.
3. Choose a reason, check any fees, and click **Create return**.
4. When it arrives, click **Process return** and select the item.
5. Restock it to the right location only if you can sell it again.
6. Refund now, or choose **Later** to check the amount first.
7. Edit the **Refund amount** to match your method, then click **Refund**.

Create the return before you refund. Shopify allows returns only for [fulfilled items that haven’t been refunded](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns).

### If the kit is one ordinary product

There’s no dripper line to select, and returning a quantity of 1 would mean the whole kit. Instead:

1. Click **Refund** and leave the kit’s quantity at 0.
2. Type your worked-out figure in **Refund amount** and add a reason, such as “dripper from kit returned”.
3. Click **Refund**.
4. If you count drippers separately, add one back to that product’s stock by hand.

If this happens often, rebuild the set as a real bundle. Our [bundle SKU guide](/blog/shopify-bundle-sku-warehouse) shows what changes for your warehouse.

## Exchange one item instead

An exchange is often the better answer: they keep a complete set and you keep the sale.

Shopify says [bundles can’t be used in exchanges](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations), even for an identical bundle. A single product can. So return the white dripper and add a black dripper as the exchange item.

Watch the balance. The new dripper comes in at $24, and the returned one may be credited at its lower bundle share:

- New dripper: $24
- Credit at fair share: $20.16
- Shown as owed: $3.84

To make it an even swap, click the exchange item’s price and add a product discount for the difference. If your set comes in sizes, see [bundles with size options](/blog/shopify-bundle-size-variants).

## When one item arrives broken

Don’t use your returns arithmetic here. It wasn’t the customer’s choice to break up the set.

- **Send a replacement** if you have one. It’s the closest thing to what they ordered.
- **Refund the item’s single price** if you don’t. For Dana’s dripper that’s $24, not $20.16, because they now have to buy one elsewhere.
- **Offer to take back the whole set** if the broken part was the main reason for buying it.

Keep the broken unit out of sellable stock. The steps are in [sending a replacement](/blog/shopify-replacement-order-damaged-item).

## Policy wording to copy

> **Returning part of a set.** You can return a single unused item from a set. We refund its share of the set price, not the price it sells for alone. For example, if an item makes up half of the set’s separate prices, we refund half of what you paid for the set. If an item arrives damaged, tell us and we’ll replace it or refund it in full.

Prefer whole sets only? Then write: “Sets can be returned complete, not in parts, unless something is damaged.” Check it against your local consumer law first.

You can’t enforce this with a final sale setting on the bundle. Shopify doesn’t let you mark a bundle as final sale. Its return eligibility follows the items inside, so the coffee could be final sale while the dripper isn’t.

Add the policy’s example to the bundle’s product page, with your real numbers. It’s a line of text, and it prevents most of the “$24 on your site” emails.

## How Dana handles it now

Dana replied with the sum: the dripper is 48% of the kit, so $20.16. The customer agreed, sent it back unopened, and Dana restocked one dripper.

She keeps a small table of shares for each bundle, so whoever answers the email gives the same number. And before any new bundle goes live, she makes one test return from it.

## FAQ

### Can a customer return only part of a Shopify bundle?

Yes. In Shopify Bundles, the items show as individual lines in returns. Your policy decides whether you accept it and how much you refund.

### Should I refund the item’s full price?

Only as goodwill or when it arrived damaged. The customer paid less than full price for it, so its share of the bundle price is a fairer figure.

### What if they return everything except the cheap item?

Fair share still works. If Dana’s customer keeps only the filters, she refunds $42 − $6.72 = $35.28.

### Does the returned item go back into bundle stock?

Shopify Bundles calculates stock from the items, so restocking the dripper lets it count toward new kits again. For a kit sold as one product, adjust the stock yourself.

### I sell in India. Does this need a credit note?

Usually, when the order had a GST invoice. See [credit notes for Shopify refunds](/blog/gst-pro-credit-notes-refunds), and ask your CA how to split the set’s value.

**Related:** [Returns on Discounted Orders: How Much Do You Refund?](/blog/shopify-return-discounted-order) · [Shopify Bundles With Sizes: Let Shoppers Pick Variants](/blog/shopify-bundle-size-variants) · [How to Refund a Shopify Order: Full, Partial and Unpaid](/blog/how-to-refund-shopify-order) · [How to Price a Product Bundle on Shopify](/blog/shopify-bundle-pricing)
