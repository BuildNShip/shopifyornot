---
title: "Shopify Compare-at Price: Set It, Show It, Fix It"
description: "Shopify compare at price explained: set it for one product, in bulk or by CSV, fix a missing strikethrough, and stop discounts stacking on sale items."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Compare-at Price", "Discounts", "Sale Pricing", "Smart Collections", "Troubleshooting"]
keywords: ["shopify compare at price", "shopify compare at price not showing", "shopify strikethrough price", "exclude sale items from discount shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-compare-at-price-guide.webp"
    alt: "Poster reading “Compare-at price” beside a checklist: price – $19; compare-at – $24; shows – sale; same price? – no sale"
---

The Shopify compare-at price is the old price that appears crossed out beside the price a customer pays now. To put a product on sale, type the original price in **Compare-at price** and the lower one in **Price**: the compare-at price must be the higher number, or no sale shows.

The trouble usually comes later, when a discount lands on top of a sale price or a finished sale leaves old numbers behind. This guide covers both, without an app.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield cut her Ethiopia beans at Ridgeline Roasters from $24 to $19 and set $24 as the compare-at price. It looked right on the page.

She also had an automatic discount running: 15% off all coffee. The first order for the beans came in at $16.15. She had planned a $5 markdown and given away $7.85, almost a third of the price.

## What the Shopify compare-at price does

It’s a label, not a discount. Customers pay whatever is in **Price**. The compare-at price only gives your theme a number to cross out.

| | Compare-at price | Discount |
| --- | --- | --- |
| What changes | The product’s own price | The cart or checkout total |
| Shows on product pages | Yes, if your theme supports it | Not without an app or custom work |
| Shows at checkout | Only the sale price | The saving, with a crossed-out price |
| Start and end dates | None. You change it back | Yes |
| Limit to a code or customer group | No | Yes |

Use a compare-at price for a markdown everyone should see. Use a discount when you need dates, a code or a minimum spend. To put a discount’s price on the page, see [showing discount prices on product pages](/blog/shopify-show-sale-price-product-page).

## Set it on one product

These are the steps in Shopify’s [sale price guide](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing):

1. In your Shopify admin, go to **Products** and click the product.
2. In the **Price** section, click **Compare-at**.
3. Enter the original price in **Compare-at price**.
4. Enter the sale price in **Price**.
5. Click **Save**.

If the product has variants, click each variant and do the same there.

## Set it on many products

**With the bulk editor**, for a few dozen products:

1. In **Products**, tick the products and click **Bulk edit**.
2. Click **Columns** and add the price and compare-at price columns if they aren’t there.
3. Type the values in the table, then click **Save**.

Shopify’s [bulk editing page](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-editing) suggests a CSV file for bigger edits.

**With a CSV**, for a whole-catalog sale:

1. Export your products and keep an untouched copy. That’s your undo file.
2. In a second copy, move each old price to **Compare-at price** and put the sale price in **Price**. Leave out the currency symbol.
3. Import it with **Overwrite products with matching handles** ticked.

Two warnings from the [CSV guide](https://help.shopify.com/en/manual/products/import-export/using-csv). A blank cell overwrites the value in your store with a blank. And if you delete columns to tidy the file, keep the option name and value columns: without them, Shopify can delete the existing variants. Try three products first.

## Compare-at price not showing? Check these

| What you see | Likely cause | Fix |
| --- | --- | --- |
| No crossed-out price anywhere | The compare-at price is equal to or below the price | Make it the higher number |
| Product page is right, collection isn’t | Variants have different, empty or zero values | Make them consistent, or clear them all |
| Only some sizes show a sale | Only those variants have a compare-at price | Set it on the others too |
| Numbers are right, still nothing | The theme controls where sale prices appear | Check the theme’s settings |
| Missing in one country | A fixed market price overrides your admin prices | Import fixed sale prices by CSV |

Zero isn’t the same as empty. A compare-at price of 0.00 still counts as a value, so clear the field completely. Our [collection page guide](/blog/shopify-sale-price-collection-page) goes through that case in detail.

## Stop a discount from applying to sale items

This was Dana’s problem. A discount comes off the price in **Price**, which is already reduced. Shopify’s [Launchpad notes](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/launchpad/considerations) say so plainly for codes: the code is applied to the sale price.

Shopify’s steps for an [amount off products discount](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) don’t list an “exclude sale items” option. You choose specific products or collections to include. So build a collection of full-price products and point the discount at that.

### Option 1: a collection by compare-at price

1. Go to **Products → Collections** and create a collection for full-price items.
2. In its **Products** source, click **Add condition**.
3. Choose **Compare at price**, then **is not set**, and save.
4. In your discount, under **Applies to**, choose **Specific collections** and pick it.

There’s a trap. Shopify checks each variant, so [a product with a mix of set and empty values matches both conditions](https://help.shopify.com/en/manual/products/collections/conditions). If only your 12 oz bag is on sale, the whole product still lands in the full-price collection, sale size included. This option works only when every variant of a product is on sale, or none is.

A leftover 0.00 causes the opposite problem: the product counts as **is set** and misses the discount.

### Option 2: a tag

Start with a condition that covers the range, such as a product type. A collection’s **Exclude** section accepts category, tag, type and vendor, but not compare-at price. So tag marked-down products `on-sale` and exclude that tag. This handles mixed variants, because the whole product stays out.

Whichever you choose, put one sale item and one full-price item in a test cart. If the sale item is still discounted, see [discounts applying to excluded products](/blog/shopify-discount-applying-to-excluded-products).

## If you do want both

Sometimes “an extra 15% off sale” is the plan. Work it out first.

| Step | Amount |
| --- | --- |
| Original price | $24.00 |
| Sale price | $19.00 |
| 15% off the sale price | −$2.85 |
| Customer pays | $16.15 |
| Total off the original | 32.7% |

## End the sale properly

Clearing the compare-at price doesn’t bring the old price back. You need both steps:

1. Put the original number back in **Price**.
2. Clear **Compare-at price** on every variant. Don’t type 0.
3. Save, then check the product page, the collection and the cart.

If you used a CSV, re-import your undo file. Check it first: it also holds every other column as it was before the sale, so it can undo edits you made since.

## Keep the “was” price honest

In the US, the FTC’s [Guides Against Deceptive Pricing](https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/xhtml/CFR-2026-title16-vol1-chapI-subchapB.html) (section 233.1) say a former price should be a genuine one: offered openly, in good faith, for a reasonably substantial period in the recent, regular course of business. Raising a price briefly so you can cross it out is the example they warn about.

So use the price you were really charging, and keep a note of when. State laws and other countries have their own rules; ask a lawyer about large or permanent sales. If you sell in India, read about the [e-commerce rules from January 2027](/blog/ecommerce-rules-2027-shopify-india) and the [30-day prior price rule](/blog/prior-price-rule-shopify-sale).

## How Dana handles it now

Dana’s bags come in two sizes, and she rarely marks down both, so she chose the tag. Her 15% discount now covers a collection that excludes `on-sale`. In a test cart, the Ethiopia beans stayed at $19 and a full-price blend got its 15% off.

She also has an end-of-sale list: restore the price, clear the compare-at price, remove the tag.

For tidy endings, see [keeping .99 prices after a discount](/blog/shopify-prices-ending-99-after-discount).

For a brand-new product, see [setting a launch price](/blog/shopify-introductory-price-new-product).

## FAQ

### Does the compare-at price change what customers pay?

No. They pay the amount in **Price**. The compare-at price is only shown for comparison.

### Can I schedule a compare-at price?

The product page has no start or end date for it. Use a discount if you need dates, or set a reminder to change the prices back.

### Can I exclude sale items from a discount code?

Not with a single setting. Apply the code to a collection that leaves sale items out, by compare-at price or by tag.

### Should I set the compare-at price to the same number as the price?

No. It must be higher for a sale to show. If the product isn’t on sale, leave the field empty.

Want the original price on your paperwork too? See [showing the compare-at price on an invoice](/blog/show-original-price-shopify-invoice).

**Related:** [Sale Price Not Showing on Collection Pages? Fix It](/blog/shopify-sale-price-collection-page) · [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [Discount Only One Variant on Shopify: 3 Ways](/blog/shopify-discount-one-variant-only)
