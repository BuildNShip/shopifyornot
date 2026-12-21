---
title: "Show a Low Stock Alert on Shopify Product Pages"
description: "Part 12 of our back in stock and pre-order series: show a Shopify low stock alert for customers, set its threshold and style, and email yourself a report."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Low Stock", "Tutorial"]
keywords: ["shopify low stock alert for customers", "how to show low stock on shopify", "shopify low stock alert", "Notify Me low stock widget"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-low-stock-alert.webp"
    alt: "Poster-style cover: a product page showing an only a few left low stock message"
---

A Shopify low stock alert for customers puts a short line like “Only 3 left” on a product page when stock runs low. This part covers Notify Me!’s Low Stock widget: when it shows, which products get it, how to style it, and the separate inventory report that emails you, not your shoppers.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 12 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 11](/blog/shopify-preorder-button-customize), Kira restyled her pre-order button and added badges to her collection pages.

Her popular glazes sell out within days of a kiln batch, but nothing on the product page told shoppers when only two mugs of a glaze were left. She also tended to find out a glaze was low only when it hit zero.

She decided to show a counter only when stock is genuinely low, keep it off her always-stocked plain white mugs, and send herself a weekly low stock email.

## Why it matters

When a product really is nearly gone, saying so helps an undecided shopper act before it sells out. An early warning to you gives time to plan the next batch.

## When to use it

- **Items that are nearly gone:** the Low Stock widget, covered here.
- **Items already sold out:** back-in-stock alerts ([part 3](/blog/shopify-back-in-stock-alerts-setup)) or pre-orders ([part 8](/blog/shopify-preorder-setup)).
- **Planning restocks from demand:** waitlist reports in [part 7](/blog/shopify-back-in-stock-demand-reports).
- **Saving items for later:** wishlists in [part 13](/blog/shopify-wishlist-reminder-emails).

**Plan note:** According to the App Store listing (December 2026), the low stock widget is on the free Lite plan, and a minimum inventory setting for low stock starts on Kickstart.

## How the Low Stock widget works

![Notify Me! low stock logic settings next to a product page showing an “Almost gone, only 2 available” badge](/blog/notifyme/low-stock.webp)

*Image: Notify Me! App Store listing.*

Low Stock has two sides, according to the docs:

| Part | Who sees it | What it does |
| --- | --- | --- |
| **Low Stock widget** | Shoppers, on product pages | Shows a message such as “Only 3 left in stock” |
| **Low Stock Inventory Report** | You, by email | Lists products that dropped below your threshold |

Before you start, you need the Notify Me! app embed turned on in your theme ([part 2](/blog/notify-me-app-setup)) and inventory tracking on for the products.

## How to show low stock on Shopify

1. In Notify Me!, go to **Low Stock** (or the **Dashboard**).
2. Check the status badge. If it reads **Inactive**, click **Activate** (some articles call it **Turn On**).
3. Click **Settings** to choose the logic, products and visibility, as below.
4. Click **Customize appearance** to edit the message and style.
5. Open a qualifying product in an incognito tab and check that the counter appears.

## Low Stock logic: all products or below a threshold

Under **Low Stock Logic**, pick one option:

| Option | When the widget shows | Docs’ example |
| --- | --- | --- |
| **Display for all products** | On every in-stock product, whatever the quantity | “Only a few left!” even with 100 units |
| **Display below inventory threshold** | Only when stock is low | Threshold 10: products with 10 or fewer show it |

Enter the threshold if you chose the second option, then click **Save**.

The docs say most stores use 3 to 5 units, and base it on sales speed: too high feels fake, too low shows only when the product is effectively gone. They add that showing it on every product “dilutes the urgency signal,” except for limited drops and one-offs. Whichever you choose, keep the message true.

## Apply low stock alerts to specific products

By default, the widget can show on every product. To leave some out:

1. Go to **Low Stock › Settings**.
2. In the **Applies To** dropdown, choose **All in-stock products, except any items from…**
3. Add the products to exclude, then click **Save**.

The docs suggest excluding staples that are always restocked, since the counter means little on items shoppers know never run out. There’s one global threshold; per-product thresholds aren’t supported.

## Manage low stock alert visibility

In **Low Stock › Settings**, scroll to **Visibility** and click **Edit** to turn the widget on or off for product pages. The help center describes the widget for product pages only.

## Customize the low stock widget

Go to **Low Stock › Customize appearance**:

- **Widget on Product Pages:** turn it **ON**.
- **Alert Description:** your message. Use `{{remaining_quantity}}` for the number left, as in “Only {{remaining_quantity}} items left in stock!” (the docs’ example).
- **Show Icon:** show or hide an icon next to the message.
- **Style:** set **Text Color** and **Icon Color**, or add **Custom CSS** for fonts, spacing or animations.

Check the **Live Preview**, then click **Save**. For custom placement or effects, **Request Advanced Customizations** contacts support.

## Set up the Low Stock Inventory Report

This is the merchant side: an email to you when products drop below a stock level you set.

1. Go to **Low Stock › Low-stock notifications**.
2. Enable **Low Stock Inventory Report**.
3. Choose **Immediate notifications** (one email when a product drops below the threshold) or **Scheduled notifications** (daily, weekly on a chosen weekday, or monthly on a chosen day).
4. For scheduled reports, set a delivery time and check the time zone. It defaults to your store’s.
5. Enter the inventory threshold. The minimum is 1.
6. Click **Save**.

A scheduled email lists up to 10 products with variants and stock levels, plus a CSV link for the full list.

## Good to know

- **Counter not showing?** The docs suggest checking, in order: Low Stock is **Active**, the app embed is on, and the product tracks inventory with a real quantity. With a threshold, the product must be at or below it.
- **It updates on page load.** The counter reads Shopify inventory when the page loads or reloads, not live.
- **Report not arriving?** Check the report is on, the threshold is at least 1, the time zone and delivery time are set, and look in spam. If the CSV won’t open, check you’re signed in to the right Shopify account.
- **Pair it with back in stock.** The docs suggest keeping both on, so a shopper who waits too long sees a Notify me button when the product hits zero.

## How Kira uses it now

Kira chose **Display below inventory threshold** with a threshold of 3 and excluded her plain white mugs. Her message reads “Only {{remaining_quantity}} left from this firing.” A weekly report arrives on Monday mornings, which helps her plan glazes for the next batch. Next, she wanted shoppers who aren’t ready to buy to save pieces for later.

To act on stock levels behind the scenes, see [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock).

To end the offer as well, see [stopping a discount when stock runs low](/blog/shopify-stop-discount-low-stock).

## FAQ

### How do I show “only X left” on Shopify product pages?

Use an app. In Notify Me, turn on Low Stock and add `{{remaining_quantity}}` to the **Alert Description**.

### Can I show the low stock alert only below a certain number?

Yes. Choose **Display below inventory threshold** under **Low Stock Logic** and enter a number.

### Can I hide the low stock alert on some products?

Yes. Use **All in-stock products, except any items from…** in **Applies To** and add the products to exclude.

### Can I set a different threshold for each product?

No. According to the docs, one global threshold applies to every included product.

### Does Notify Me email me when my stock is low?

Yes, if you turn on the **Low Stock Inventory Report**. It can email you right away or on a daily, weekly or monthly schedule.

**Next:** [Add a Wishlist With Reminder Emails to Shopify](/blog/shopify-wishlist-reminder-emails).
