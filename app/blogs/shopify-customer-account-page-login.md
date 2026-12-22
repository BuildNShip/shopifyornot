---
title: "Customer Account Page and Passwordless Login"
description: "Part 13 of our Shopify loyalty series: show points, store credit and wishlists in Shopify customer accounts, add an account drawer and offer passwordless login."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Customer Accounts", "Tutorial"]
keywords: ["shopify customer accounts", "shopify passwordless login", "shopify customer account page", "Flits customer account page"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-customer-account-page-login.webp"
    alt: "Poster-style cover: “Sign in without a password” in purple beside six boxes for a one-time login code."
---

Shopify customer accounts are where repeat buyers check orders, and they’re the natural place to show points, store credit and saved items too. Flits can add those to Shopify’s new customer accounts, run its own account page on classic accounts, open a slide-out account drawer and offer social or OTP login. This part walks through each one and what the docs say it needs.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 13 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 12](/blog/shopify-wishlist-back-in-stock), Maya added a wishlist and back-in-stock emails, so customers stopped asking her when the winter scent would return.

Her refill customers had a different problem. They’d log in to reorder, then ask Jonah where their points were, or where the wishlist had gone. A few gave up at the password reset screen.

She decided to put points, store credit and the wishlist inside the account, add a quick **Re-order** button, and look at whether she could drop passwords altogether.

## Why it matters

Repeat buyers already visit their account. If their points balance, saved items and past orders are there, they don’t need to hunt through the store or email you.

Login friction matters too. A customer who can’t remember a password often just doesn’t log in, and then can’t see or spend their rewards.

## When to use it

- **Your store uses Shopify’s new customer accounts:** add Flits app blocks, covered here.
- **You’re on classic accounts and want a fuller page:** the Flits Customer Account Page, covered here.
- **You want a quick account view on every page:** the mini account drawer, covered here.
- **You want the floating widget and loyalty page instead:** see [part 8](/blog/shopify-show-loyalty-points-product-page).
- **Customers need help spending points at checkout:** see [part 9](/blog/shopify-redeem-points-at-checkout).

## Which customer account option fits your store

| Option | Works with | What customers see |
| --- | --- | --- |
| Flits app blocks | Shopify’s new customer accounts | Points & referrals, store credit and wishlist blocks |
| Flits Customer Account Page | Classic (legacy) accounts | Profile, addresses, orders, re-order, credits, wishlist and more |
| Mini account drawer | New and classic accounts | Slide-out panel with orders, wishlist, points and store credit |

You don’t have to set up an account page to use the loyalty program or wishlist. Flits’ FAQ says its storefront features work independently.

## How to show loyalty points in Shopify’s new customer accounts

Your store needs Checkout and Customer Accounts Extensibility set up first.

1. In Shopify admin, go to **Settings › Checkout › Configurations** and click **Customize**.
2. Switch to the **Profile** page.
3. Add the Flits app block **Points & referrals summary** and save.
4. Add the **Points & referrals activity** block and save. Customers then see a **My Rewards** section with their balance and recent transactions.
5. For store credit, add **Store credit summary** and the **Store credit activity** block.
6. For the wishlist, add **Wishlist overview** and the wishlist products page block.
7. To put a block in the account menu, open its page and click **Add to menu**, then **Save**.

The docs note that moving from classic to new accounts doesn’t affect customers’ credit activity or wishlist items.

## How to set up the Flits customer account page

On classic accounts, the Flits page replaces the default account area.

1. Go to **Onsite Content › Customer Account Page - Legacy › Setup** and turn the status on.
2. Under **Template & color**, pick **Uno** (the default) or **Duo**, the more detailed layout.
3. Set navigation, content and button colors, then click **Save**.
4. Use **Navigation Builder** to drag tabs into order and mark a landing tab, such as **My orders**.

Extra features sit under the same setup page:

| Feature | What it does | Plan in the docs |
| --- | --- | --- |
| **Re-order** | Adds an order’s products to the cart from **My Orders** | Growth and Established |
| **Contact us** | Order-specific contact form, sent to your store email | Growth and Established |
| **Invoice** | Branded invoices for placed, paid or fulfilled orders | Growth and Established |
| **Recently viewed** | Shows products the customer recently looked at | Not stated |
| Custom fields | Extra fields on sign-up or **My Profile** | 2 on Growth, 5 on Established |
| Navigation pages and links | Shopify pages or custom links in the menu | 1 on Free, 3 on Growth, 5 on Established |

A few older articles use retired plan names for these limits. The live page also shows only what your plan includes, even though the admin preview shows everything.

![Flits floating loyalty widget and loyalty landing page shown on a Shopify storefront](/blog/flits/loyalty-widget-page.webp)

*Image: Flits App Store listing.*

## How to set up the mini account drawer

The drawer is a slide-out panel that opens from the account icon, for guests and signed-in customers. The docs list it as an Established plan feature.

1. Go to **Onsite › Mini Account Drawer** and click **Turn on**.
2. Under **Design**, add your logo and colors, choose left or right, and rename the tabs.
3. In the **For You** tab, set welcome messages for guests and signed-in customers, and turn on **Recently Viewed**, **Wishlist**, **Popular Today** and a marketing banner as you like.
4. Turn on the **Loyalty & Store Credit** section to show points, the referral link and store credit.
5. In the **Orders** tab, choose whether to show the **Re-order** and **Contact us** buttons.
6. Click **Save** and test it as a customer.

## How to set up passwordless login on Shopify with Flits

**Social login** lets customers sign in with Google, Facebook, X (Twitter) or Amazon.

1. Go to **Onsite Content › Passwordless Login › Social Login › Setup**.
2. Activate the platforms you want.
3. Optionally tick **Set up private app** to use your own Facebook, Google, X or Amazon app, using the redirect URL Flits gives you.
4. Turn on the social login status.

**OTP login** sends a one-time code by SMS or email, set up under **Onsite Content › Passwordless Login › OTP login › Setup**. The docs say it’s for the Established plan, uses MSG91 by default, and launched for Indian merchants first. Stores elsewhere, or using another provider, need to ask Flits’ support.

## Good to know

- **Template and color changes apply to all themes at once.** To preview on a duplicate theme, ask Flits’ support.
- **The status switch needs Flits Theme Code v3 or later.** Older installs can’t use it.
- **Wishlist sections need the wishlist set up first,** in both the drawer and the account page.
- **The docs don’t say whether social login appears with Shopify’s new customer accounts.** Check with Flits for your setup.

## How Maya uses it now

Maya added **Points & referrals summary** and **Store credit summary** to her new customer accounts and put both in the account menu. She turned on the mini account drawer with the **Re-order** button, so a refill is two taps from any page. She skipped OTP and asked Flits whether social login fits her account setup. Then a customer asked about points from Maya’s 2024 program, which is part 14.

Still on legacy accounts? See [what changes when you switch](/blog/shopify-legacy-vs-new-customer-accounts).

## FAQ

### Can Shopify’s new customer accounts show loyalty points?

Yes. Add Flits’ **Points & referrals summary** and **Points & referrals activity** blocks to the **Profile** page in the customer accounts editor.

### Does Flits offer passwordless login?

Yes. It offers social login with Google, Facebook, X and Amazon, plus SMS or email OTP login on the Established plan.

### Is OTP login available in the US?

The docs say it launched for Indian merchants first. Stores in other countries can ask Flits’ support to enable it.

### What is the Flits mini account drawer?

A slide-out account panel opened from the account icon. It shows orders, wishlist, points and store credit without leaving the page.

**Next:** [Move Your Shopify Loyalty Program From Smile.io](/blog/shopify-loyalty-migration-smile-io).
