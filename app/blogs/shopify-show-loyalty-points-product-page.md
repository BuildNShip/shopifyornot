---
title: "Show Loyalty Points on Shopify Product Pages"
description: "Part 8 of our Shopify loyalty series: show points on Shopify product pages and the cart with Flits, then add a header icon, loyalty widget and loyalty page."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Storefront", "Tutorial"]
keywords: ["shopify points on product page", "shopify loyalty widget", "shopify loyalty page", "Flits potential points"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-show-loyalty-points-product-page.webp"
    alt: "Poster-style cover: “Show the points before they buy” in olive beside a candle product card that says earn 38 points on this purchase."
---

Showing Shopify points on the product page tells shoppers what they’ll earn before they add to cart, which is when it matters. This part covers Flits’ potential points widget for product and cart pages, then the other places your program can appear: a points icon in the header, the floating loyalty widget and a dedicated loyalty page.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 8 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 7](/blog/shopify-store-credit-vs-gift-card), Maya compared store credit with gift cards and kept store credit for refunds.

Her points program was working, but only for people who went looking. Someone browsing a $38 candle had no idea it would earn them anything unless they opened the widget.

She decided to show potential points on product pages and in the cart drawer, and to give the program its own page. Both are included in the Growth plan she moved to in part 4.

## Why it matters

The help center calls potential points a nudge that keeps loyalty in mind at the moment it matters most. A shopper deciding between one candle and two can see what each choice earns. A program customers only find in their account does less work than one they see while they shop.

## When to use it

- **You want shoppers to see points before they buy:** potential points, covered here.
- **You want customers to spend points in the cart:** redemption location ([part 9](/blog/shopify-redeem-points-at-checkout)).
- **You want earning rules to show up in the widget and page:** set them first ([part 2](/blog/shopify-loyalty-points-earning-rules)).
- **You want an account hub for balances and orders:** see [part 13](/blog/shopify-customer-account-page-login).

![Flits points messages on a product page, in the cart with an Apply reward button, and on the thank-you page](/blog/flits/points-touchpoints.webp)

*Image: Flits App Store listing.*

## How to show loyalty points on Shopify product pages

Setup has two parts, and both must be on. The Flits admin is the master switch; the theme editor controls how it looks and where it shows.

**In the Flits admin:**

1. Go to **Loyalty program › Onsite content** and find **Potential points on PDP**. It’s **Inactive** by default.
2. Click **Activate**. The status changes to **Active**.

**In the Shopify theme editor:**

1. Open **App embeds** and find the Flits app embed. Make sure the main Flits embed toggle is on.
2. Set the **Icon**: upload your own, or use **Explore free images**.
3. Set **Text color** and **Background color** to match your store.
4. Turn on **Points on product page** to show the widget on product pages.
5. Turn on **Points on cart page, drawer** to show it in the cart and cart drawer.
6. Leave **Advanced (JSON)** blank unless you need it.
7. Click **Save**.

## What shoppers see

| Where | What it shows |
| --- | --- |
| Product page | Points for the selected variant, updating when the shopper switches variants |
| Cart page and drawer | Total potential points for everything in the cart |

Points are calculated from the product’s current selling price, not the compare-at price, against your active earning rule. So sale prices are reflected. Products you’ve excluded from the loyalty program don’t show earnable points.

## How to add a loyalty points icon to your store header

The header icon gives customers an always-visible link to their balance. The help center lists three places to turn it on:

- **Dashboard** › the **Set up onsite content for your storefront** panel › **Show loyalty points icon in header** › **Setup**.
- **Dashboard** › the **Show loyalty points icon in theme** section, which shows **Active in live theme** or **Inactive in live theme**.
- **Onsite content** › **Loyalty hub** tab › **Show loyalty points icon in header** › **Set up**.

Once on, the icon is added to your live theme only. To test it on a draft theme, use **Try icon in specific theme** and pick the theme.

You style it in the theme editor, in the block called **Flits Rewards Header Icon**:

- **Icon:** your own or one from the free library.
- **Redirect:** where a click goes, such as the Rewards Widget or Shopify accounts, or a custom link.
- **Position:** which header element to place it before or after.
- **Balance:** toggle **Show points balance** and **Show store credit balance**, and choose an exact (125.23) or abbreviated (1.2k) format.
- **Advanced:** custom HTML, CSS or click JS.

## How to set up the Shopify loyalty widget

The floating widget is on every plan, including Free, per Flits’ pricing page.

1. Go to **Onsite content › Loyalty › Loyalty widget** and click **Setup**.
2. Toggle the activation switch on.
3. Work through the sections: **Color**, **Launcher** (left or right, and its title), **Banner** (separate text for guests and logged-in customers), **Rewards**, **Referral** and **Reward Activity**.
4. Save.

The earning and redeeming cards are generated from your rules, so set those up first. The widget can be published in one language at a time.

## How to set up a Shopify loyalty page

The help center lists the loyalty page for Growth and Established plans.

1. In Shopify, create a page (and a template, if you prefer) and link it in your navigation.
2. In **Online Store › Themes › Customize**, open that page or template.
3. Click **Add section** and choose **Flits rewards page**.
4. In Flits, go to **Onsite content › Loyalty › Loyalty page** and set up the sections: **Color**, **Banner**, **How it works**, **How to earn**, **How to redeem** and **Refer a friend**.
5. Activate the sections you want shown, then save.

## Good to know

- **Both switches matter.** If potential points don’t appear, check the admin status and the theme editor toggles.
- **App embeds are per theme.** The help center advises re-checking after a theme change, since settings don’t carry over to a newly published theme.
- **Appearance is theme-side.** The Flits admin only turns potential points on or off.

## How Maya uses it now

Maya turned on potential points for product pages and the cart drawer, matched the colors to her labels, and built a simple loyalty page linked from her footer. Next, she needed to decide where customers actually spend their points, which is part 9.

## FAQ

### How do I show loyalty points on Shopify product pages?

Activate **Potential points on PDP** in Flits, then turn on the Flits app embed and **Points on product page** in your theme editor.

### Why isn’t the points widget showing?

Both the admin activation and the theme editor settings need to be on, including the right page toggle.

### Does it show the right points for sale items?

Yes. It uses the current selling price, not the compare-at price.

### Which plan includes potential points?

Flits’ pricing page (December 2026) lists potential points on product and cart pages under Growth.

### Can the header icon show store credit too?

Yes. The **Flits Rewards Header Icon** block has a **Show store credit balance** toggle alongside the points balance.

**Next:** [Redeem Loyalty Points at Shopify Checkout](/blog/shopify-redeem-points-at-checkout).
