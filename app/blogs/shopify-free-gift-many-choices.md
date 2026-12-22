---
title: "Free Gift With 100+ Choices on Shopify: Keep It Working"
description: "Offering shopify free gift choices from 100+ products? Shopify caps hand-picked items at 100, so use a gift collection instead. Setup, limits and a short picker."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Free Gifts", "Buy X Get Y", "Collections", "Hype Discounts", "Discounts"]
keywords: ["shopify free gift choices", "shopify buy x get y 100 products limit", "free gift collection shopify", "item entitlements exceeded max number"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-free-gift-many-choices.webp"
    alt: "Poster reading “140 free gift choices” beside a checklist: products – 100 max; collections – 100 max; one collection – any size; app picker – 6-12 gifts"
---

To offer free gift choices from more than 100 products on Shopify, put the gifts in a collection and point the discount at that collection, not at individual products. Shopify’s Buy X get Y discount accepts up to 100 hand-picked products in each section, but up to 100 collections, and a collection can hold far more than 100 products.

The second half of the job is the shopper’s side: nobody scrolls through 140 gifts in a cart banner. This guide covers both.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 22, 2026.**

## Where the 100-item wall comes from

*Sophie is a fictional composite, not a real client: we made her up to show a problem many Shopify stores run into.*

Sophie sells stationery from Vancouver. For January she wanted shoppers who spend $40 to pick any one free item from her “under $8” range: pens, washi tape, sticky notes and mini notebooks, about 140 products. She started ticking them one by one in a Buy X get Y discount and hit a wall before she was done.

These are Shopify’s documented limits:

| What you select | Limit | Source |
| --- | --- | --- |
| Specific products in **Customer buys** or **Customer gets** (Buy X get Y) | 100 per section | [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) |
| Individually selected variants (Buy X get Y) | A separate 100 per section | Same page |
| Specific collections (Buy X get Y) | 100 per section | Same page |
| Specific customers, products and variants on one discount code | 100 combined | [Discount codes](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) |

The Buy X get Y limits apply to both discount codes and automatic discounts. Go over the discount code limit and Shopify shows the error “Item entitlements exceeded max number.”

The way round it is the third row. Select one gift collection and you’ve used one of your 100 slots, whatever the collection holds.

## Set up a free gift collection with Shopify’s own discount

No app needed for this part.

### 1. Tag the gifts and build a collection from the tag

Adding 140 products by hand works, but a collection that picks products by a condition keeps itself up to date.

1. Go to **Products**, give every gift item the same tag, for example `gift-choice`. The [bulk editor](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-editing) is quickest for many products.
2. Go to **Products > Collections** and click **Add collection**.
3. Click **Add title** and name it “Choose your free gift”.
4. In the default **Products** source, click **Add condition**, choose the product tag attribute and match it to `gift-choice`.
5. Click **Save**.

New gift items join when you tag them, and leave when you remove the tag. Shopify’s [guide to creating collections](https://help.shopify.com/en/manual/products/collections/create-collection) and its [conditions page](https://help.shopify.com/en/manual/products/collections/conditions) explain the options.

### 2. Create the Buy X get Y discount

1. Go to **Discounts**, click **Create discount** and choose **Buy X get Y**.
2. Choose **Automatic discount** (or a code if you want it private).
3. Under **Customer buys**, choose **Minimum purchase amount**, enter 40, and pick the products or collections that count.
4. Under **Customer gets**, enter quantity 1, choose **Specific collections** and select “Choose your free gift”.
5. Under the discounted value, choose **Free**.
6. Tick **Set the maximum number of uses per order** and enter 1.
7. Set start and end dates, then click **Save**.

Keep the buys side and the gift collection separate, so you know exactly what counts toward the $40.

Shopify says the “get” item is [never added to the cart automatically](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y). The shopper adds a gift from the collection and the discount makes it free at checkout. A second gift is charged, because of the per-order cap. Our [one gift per order guide](/blog/shopify-limit-free-gift-one-per-order) covers what else can let two through.

### 3. Test before you announce it

Use a private window and check:

| Cart | Expected result |
| --- | --- |
| $35 of products + 1 gift | Gift at full price |
| $45 of products + 1 gift | Gift free |
| $45 of products + 2 gifts | One gift free, one charged |
| $45 of products + 1 gift tagged after the discount was saved | Gift free (the tag condition adds it) |

## Make 140 choices easy to browse

A long list is a browsing problem, not a discount problem. Give the gift collection a proper page and help people narrow it down.

- **Link to it where shoppers decide.** Your announcement bar, the cart and the product pages that count toward the offer. Write an instruction: “Spent $40? Pick one free item from our gift range.”
- **Add filters.** Shopify Search & Discovery can add filters such as product type or colour to collection pages. Our [filters guide](/blog/shopify-search-filters) shows how. “Pens”, “Tape” and “Notebooks” turn 140 items into three short lists.
- **Sort the best first.** Set the collection’s sort to **Manually** and drag your favourite ten to the top, as Shopify’s [collection layout page](https://help.shopify.com/en/manual/products/collections/collection-layout) shows.
- **Keep gift items out of search if they clutter it.** Shopify’s `seo.hidden` metafield set to `1` hides a product from store search and search engines but, unlike the Unlisted status, keeps it in collections. Our [predictive search guide](/blog/shopify-predictive-search) explains both. Don’t use **Unlisted** here: it hides the product from collections too.

## Using an app picker? Keep it short

If you want the shopper to choose without leaving the cart or product page, an app can show a picker. We use Hype Discounts as the example.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

What its [Gift with Purchase docs](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857) say:

- With **Let the customer choose**, the shopper claims the gift in the **Gift banner**, which shows only on product pages of the products under **Customer buys**.
- You add gifts with **Add Products**. The docs describe picking products for the gift list, not a collection, and don’t state a maximum number of gifts.
- **products max** sets how many the shopper can take, and can’t be more than the gifts you added. At the limit, a new pick replaces the oldest.

Hype also warns that a [long list of individual products](https://discount-docs.usehype.com/docs/a-discount-doesn-t-apply-at-checkout-or-pos-d3898b95-37f5-4400-88dd-ff7940474792) can pass Shopify’s limit on a discount’s rules, and the discount then stops with no error. Its fix, for the products a discount covers, is to put them in a collection and select that instead.

So with an app picker, curate. Put 6 to 12 gifts in the banner and link the rest through a Shopify discount and gift collection as above. If you use Hype Cart Drawer’s [Free gifts module](https://cart-docs.usehype.com/docs/free-gifts-23d1e038-3305-4a62-9e33-5545ab1a6e81), its **Carousel** layout shows one gift at a time, which suits a short list better than **List** does. That module shows gifts from Cart Goals campaigns, not Gift with Purchase ones.

Don’t run the app picker and the Shopify discount on the same gifts. Pick one tool per gift, so one free item can’t become two.

## Decide by number of choices

| How many gift choices | Best set-up |
| --- | --- |
| 1 | Auto-add with an app, or Buy X get Y with one product |
| 2–12 | App picker in the cart or on product pages |
| 13–100 | Buy X get Y with specific products, or a collection |
| 100+ | Buy X get Y with a gift collection and a filtered gift page |

Sophie tagged her 140 items, pointed one automatic Buy X get Y at the collection and added filters for pens, tape and notebooks.

## FAQ

### What does “Item entitlements exceeded max number” mean?

Your discount code selects more than 100 specific customers, products and variants combined. Select collections instead of individual products.

### Can Shopify add a free gift from a collection automatically?

Not with its own Buy X get Y: Shopify says the “get” item is never added for the shopper. Apps can auto-add, but auto-adding suits one gift, not a choice.

### Do new products in the gift collection get the discount straight away?

The discount points at the collection, so a product that joins it is covered. Test with one newly tagged item.

**Related:** [Let Shoppers Choose a Free Gift Before Checkout on Shopify](/blog/shopify-choose-free-gift-popup) · [Free Gift Not Added to Cart on Shopify? Fix It](/blog/shopify-free-gift-not-added-to-cart) · [Limit a Free Gift to One per Order on Shopify](/blog/shopify-limit-free-gift-one-per-order)
