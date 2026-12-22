---
title: "Boxing Day Sale on Shopify: Last-Minute Setup"
description: "Set up a Shopify Boxing Day sale in the last three days: schedule the discount in your store’s time zone, set compare-at prices, stock, returns and gift cards."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Boxing Day", "Discounts", "Scheduling", "Gift Cards", "Checklist"]
keywords: ["shopify boxing day sale", "shopify schedule discount boxing day", "shopify compare-at price sale", "shopify gift card redemption"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-boxing-day-sale.webp"
    alt: "Poster reading “Boxing Day sale” beside a checklist: Dec 23 – schedule it; Dec 24 – theme + banner; Dec 25 – do nothing; Dec 26 – 5-min check"
---

You can still set up a Shopify Boxing Day sale before Christmas: create an automatic discount with a start date of December 26 and an end date, after checking that your store’s time zone is right. If you want strikethrough prices instead, plan to change compare-at prices in the bulk editor, because Shopify doesn’t schedule those for you.

This checklist runs from Wednesday, December 23 to Saturday, December 26, 2026, with most of the work on Wednesday.

**Steps checked against Shopify’s Help Center on December 22, 2026.**

## A board game shop with three days left

*Oliver is a fictional composite, not a real client: we made him up to show what a last-minute Boxing Day setup looks like for a small store.*

Oliver sells board games from Manchester. On December 22 he decided to run 25% off family games from Boxing Day to the New Year. He has one evening to set it up, many early orders will be paid with Christmas gift cards, and he won’t be at his laptop at midnight on Christmas night.

## Discount or compare-at price: pick one first

Both make a sale, but they look different and only one can be scheduled.

| | Automatic discount | Compare-at price |
| --- | --- | --- |
| Starts and stops by itself | Yes, with a start and end date | No, you change prices yourself |
| Strikethrough on product and collection pages | Not by default: Shopify says this needs an app or a Partner | Yes, if your theme shows it |
| Price shown on the product page | Full price; the discount appears in the cart | The sale price |
| Best for | A sale you set and leave | Clearance where you want the old price crossed out |

The strikethrough note comes from Shopify’s [sale pricing page](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing). At the last minute, the automatic discount is the safer bet, because it switches off on time.

## Wednesday, December 23: schedule the Shopify Boxing Day sale

### 1. Check the store time zone

Discount start and end times [follow your store’s time zone](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), not your laptop’s. Go to **Settings > General**, find **Store defaults**, and check **Time zone** ([business settings](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings)). For Oliver it should be London. If a past sale started an hour out, read [which clock each part of a sale uses](/blog/shopify-sale-wrong-start-time).

### 2. Create the discount with dates

1. Go to **Discounts** and create an automatic amount-off discount for the products or collection on sale.
2. In the **Schedule** section, set the start date to December 26 and the start time to 12:00 am.
3. Click **Set end date** and pick the last day of the sale. Without an end date, the discount doesn’t expire.
4. Under **Combinations**, decide whether it can stack with other codes, such as a newsletter code.
5. Save.

If you also sell in a shop, automatic discounts only reach POS when **Apply on POS Pro locations** is selected.

### 3. Test it before Christmas

You can’t try a discount before it starts. Duplicate it, start the copy today, limit it to your own customer profile and run our [10-cart test](/blog/shopify-test-discount-before-launch). Delete the copy afterwards, so two discounts don’t run on the 26th.

Reusing last year’s Boxing Day discount? Shopify says a reactivated expired discount goes live with [no end date](https://help.shopify.com/en/manual/discounts/managing-discounts). Duplicate it and give the copy new dates instead.

### 4. If you’re using compare-at prices instead

Shopify’s [bulk editor](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-editing) is the fastest way:

1. Go to **Products**, tick the games on sale and click **Bulk edit**.
2. Click **Columns** and add **Price** and **Compare-at price**.
3. On the morning of the 26th, copy each old price into **Compare-at price** and type the sale price into **Price**.
4. Click **Save**.

Work out the new prices now so the morning edit takes minutes:

| Game | Price today | Compare-at on the 26th | Price on the 26th (25% off) |
| --- | --- | --- | --- |
| Family strategy game | £40.00 | £40.00 | £30.00 |
| Big-box co-op game | £60.00 | £60.00 | £45.00 |
| Card game | £18.00 | £18.00 | £13.50 |

Two traps from the sale pricing page: a collection page may not show the sale if a product’s variants have different compare-at prices, and fixed market prices override the compare-at price you set here.

## Thursday, December 24: the theme and the banner

Shopify publishes a theme straight away when you click **Publish**. Its [publishing page](https://help.shopify.com/en/manual/online-store/themes/managing-themes/publishing-themes) doesn’t describe a schedule, and only one theme can be live at a time. You have three options:

- **Change the live theme’s announcement bar** on the 26th. Two minutes, no new theme.
- **Publish a sale copy by hand** in the morning.
- **Use a theme scheduling app.** We cover one in [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish).

If you publish a copy, check its reviews, cart and banner first: app blocks don’t always come across, as [this guide to missing app blocks](/blog/shopify-app-blocks-missing-new-theme) explains.

Word the banner to match the rule: “25% off family games”, not “25% off everything”.

## Stock and returns wording

**Stock.** Games that sell out on Boxing Day should stop selling, not take orders you can’t fill until January. On each product, **Track quantity** should be on and **Sell when out of stock** off. Shopify says you can only turn on **Sell when out of stock** when **Track quantity** is on, and that it [doesn’t apply to POS orders](https://help.shopify.com/en/manual/inventory-and-locations/setup/selling-when-out-of-stock).

**Returns.** Gifts bought before Christmas often come back after it. In **Settings > Policies > Return and cancellation rules**, Shopify’s [return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules) let you:

- set the window (14, 30, 90 days, unlimited or custom),
- tick **Extend to account for weekends or holidays**,
- give some products a different window with an override,
- mark items as final sale, so customers can’t request returns on them.

Before marking sale stock final sale, check what your local consumer law requires, and say so on the product page.

## Christmas gift cards on Boxing Day

Expect people to spend gift cards on your sale. Shopify’s [redemption rules](https://help.shopify.com/en/manual/products/gift-card-products/redeem-gift-card) are friendlier than many shoppers expect:

- **They stack with discount codes.** “Gift cards can be used together with discount codes,” and several gift cards can go on one order.
- **They pay the whole total,** including tax and shipping. Any balance left stays on the card for next time.
- **If the card doesn’t cover the order,** the customer pays the rest another way.

Here’s what a gift card holder pays, worked out for Oliver’s sale:

| Order | Sale prices | 10% code | Shipping | £25 gift card | Left to pay |
| --- | --- | --- | --- | --- | --- |
| One family game | £30.00 | None | £3.99 | −£25.00 | £8.99 |
| Co-op game + family game | £75.00 | −£7.50 | £3.99 | −£25.00 | £46.49 |

Two settings to check while you’re there:

- **Expiry.** By default, Shopify gift cards don’t expire. The setting is under **Settings > Payments > Payment configuration > Gift card expiration** ([gift card settings](https://help.shopify.com/en/manual/products/gift-card-products/modify-gift-card-settings)). Shopify warns that expiry is illegal in some countries, so check your local rules before you change it.
- **Balances.** Customers see theirs on the page linked in their gift card email. You can look one up under **Products > Gift cards** ([managing gift cards](https://help.shopify.com/en/manual/products/gift-card-products/manage-purchased-gift-cards)).

If you’re unsure whether to refund to a gift card or store credit in January, see [Shopify Store Credit vs Gift Card: Which to Use](/blog/shopify-store-credit-vs-gift-card).

On Christmas Day, do nothing: the discount turns itself on at midnight.

## Saturday, December 26: a five-minute check

1. Open the store signed out, in a private window, on your phone.
2. Add one sale game and one full-price game. Only the sale game should drop.
3. If you chose compare-at prices, do the bulk edit now and check one collection page.
4. Update the banner if you didn’t schedule a theme.

When the sale ends, the [end-of-sale checklist](/blog/shopify-end-sale-checklist) covers prices, banners and leftover codes.

**Related:** [How to Schedule a Shopify Black Friday Sale](/blog/shopify-schedule-black-friday-sale) · [Test a Shopify Discount Before You Launch: 10 Carts](/blog/shopify-test-discount-before-launch) · [Shopify Compare-at Price: Set It, Show It, Fix It](/blog/shopify-compare-at-price-guide) · [How to End a Shopify Sale Cleanly: A Checklist](/blog/shopify-end-sale-checklist)
