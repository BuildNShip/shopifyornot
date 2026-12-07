---
title: "Add a Wishlist and Back-in-Stock Alerts on Shopify"
description: "Part 12 of our Shopify loyalty series: add a Shopify wishlist with the separate Flits Wishlist app and email shoppers when sold-out products are back in stock."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Wishlist", "Tutorial"]
keywords: ["shopify wishlist", "shopify wishlist app", "shopify back in stock notifications", "Flits Wishlist Notify Me"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-wishlist-back-in-stock.webp"
    alt: "Poster-style cover: “Saved now, bought later” in maroon beside a heart, three saved candles and a back-in-stock email sent."
---

A Shopify wishlist lets shoppers save products for later, and a back-in-stock alert brings them back when a sold-out item returns. In Flits, both live in a separate app, Flits Wishlist, which has its own install and its own plans. This part covers installing it, placing the wishlist button, and turning on **Notify Me** back-in-stock emails.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 12 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 11](/blog/shopify-loyalty-points-expiry), Maya gave order points a 12-month expiry and set up two reminder emails before points run out.

Her winter scent sold out during BFCM, and the messages kept coming: when is it back? She’d been writing names on a sticky note by the register, which wasn’t going to scale past a handful of customers.

She decided to add a wishlist to her store and let customers sign up for an automatic email when a sold-out candle is restocked.

## Why it matters

A sold-out product page is a dead end unless it gives the shopper something to do. A wishlist captures what people want, and a back-in-stock alert turns that interest into a return visit without anyone keeping a list by hand. Flits Wishlist also tracks saves by product and variant, so you can see what people want before you reorder.

## When to use it

- **Customers ask when a sold-out product is coming back:** **Notify Me**, covered here.
- **Shoppers browse, leave and forget what they liked:** a wishlist on product and collection pages, covered here.
- **You want saved items inside the customer account:** see [part 13](/blog/shopify-customer-account-page-login).
- **You want wishlist events in Klaviyo:** covered briefly here, with loyalty data in [part 15](/blog/shopify-loyalty-klaviyo-flow-integration).

## Is the Flits wishlist part of the loyalty app?

No. Flits lists **Flits Wishlist** as its own app, separate from the loyalty and referral app this series has used so far. You install it separately and pay for it separately.

The help center also has some older articles describing a wishlist set up inside the main Flits admin, under **Onsite Content › Wishlist**. The newer and fuller docs, including Notify Me, are for the separate Flits Wishlist app, so that’s what this part follows.

**Plan note:** according to Flits’ pricing page (December 2026), Flits Wishlist has a Free plan and an Unlimited plan at $19/month, with a 14-day trial. Wishlist actions are unlimited on both. Flits’ billing article says email alerts, including back-in-stock emails, come only with Unlimited, at 2,500 a month, resetting on the 1st. An older usage article uses different plan names; go by the pricing page.

## How to install Flits Wishlist

1. Find **Flits Wishlist** on the Shopify App Store, click **Add app** and approve the install.
2. Open the app and click **Add Flits to All Themes**. The theme editor opens.
3. In the left sidebar, open **App Embeds**, turn on **Flits Wishlist** and click **Save**.
4. Back in the app, go to **Wishlist Setup** and set **Wishlist Status** to **ON**.
5. Check a product page, a collection page and the wishlist page on your storefront.

Installing alone doesn’t show anything. The app embed and **Wishlist Status** both need to be on.

## How to add a wishlist button to product and collection pages

Both live under **Wishlist Setup** in the app.

| Setting | Where | Options from the docs |
| --- | --- | --- |
| **Show Wishlist Button on Product Page** | Product Page | Icon only, text only, or icon + text |
| Button placement | Product Page | Below, above or beside Add to Cart, near the title, image corners, or manual |
| **Show Wishlist Icon on Collection Page** | Collection Page | Top left, top right, bottom left or bottom right of the product card |
| Wishlist count | Both | No count, general count or button count |
| Variant popup | **Features › Product Variant** | Makes shoppers pick a variant before saving |

The variant popup is worth turning on if your products come in sizes or scents. Without it, shoppers can save the wrong variant.

## Set up the wishlist page and guest saving

Flits creates the wishlist page for you. You choose a grid or table layout, the remove icon and the add-to-cart button style.

Customers reach the page in one of two ways:

- **Header icon:** turn it on in **Wishlist setup**.
- **Navigation menu:** add the auto-created **Flits Wishlist** page under **Online Store › Navigation** in Shopify.

Use one or the other. If you add the menu link and later turn on the header icon, both show up.

Under **General Settings › Guest Wishlist**, pick how shoppers who aren’t logged in are handled: save without login, enter an email first, or log in before saving. Guest saves sync to the account if the shopper logs in later.

## How to set up back-in-stock notifications on Shopify

Notify Me works through the wishlist. A shopper adds an out-of-stock product to their wishlist, a **Notify me** option appears, they enter their email, and Flits emails them when the product is restocked.

1. In Shopify admin, go to **Apps › Flits Wishlist › Features**.
2. Find **Notify when back in stock** and click **Set up**.
3. Tick the **Notify me** checkbox.
4. Configure your email provider under **Settings › Integrations** (the docs mark this step as optional, and note that delivery depends on email setup).
5. Check the popup in the preview, then test it on your storefront with an out-of-stock product.

Once it’s live, **Apps › Flits Wishlist › Notifications** shows who subscribed to which product and variant, a log of sent, failed and pending emails, and which out-of-stock products have the most sign-ups.

## Connect Flits Wishlist to Klaviyo

If you use Klaviyo, Flits Wishlist sends **Product Added to Wishlist** and **Product Removed from Wishlist** events. Paste a Klaviyo Private API Key under **Settings › Integrations › Klaviyo**, click **Save** and turn on **Klaviyo Integration**. The billing article lists this integration on the Unlimited plan.

## What it can’t do

- **Notify Me is global.** You can’t turn it on for some products and off for others.
- **It only works on out-of-stock products,** and only sends after a restock. There’s no manual send.
- **Alerts stop when the monthly quota runs out.** Subscriptions stay saved and resume after the reset or an upgrade.
- **Each email counts,** even repeat emails to the same customer.
- **Run one wishlist app at a time.** The docs warn that two can conflict.

## How Maya uses it now

Maya installed Flits Wishlist on the Free plan to try the button placement, then started the Unlimited trial for Notify Me. She set guest saving to work without login and turned on the variant popup so customers pick the right size jar. When her winter scent came back, the emails went out on their own. Next, she wanted saved items and orders to sit together in each customer’s account, which is part 13.

## FAQ

### Is Flits Wishlist free?

According to Flits’ pricing page (December 2026), there’s a Free plan with unlimited wishlist actions. Back-in-stock emails need the Unlimited plan.

### Is the Flits wishlist included in the Flits loyalty app?

The current docs describe Flits Wishlist as a separate app with its own install and plans.

### How do Shopify back-in-stock notifications work in Flits?

A shopper adds an out-of-stock item to their wishlist and taps **Notify me**. Flits emails them automatically when the product is restocked.

### Can guests use the wishlist without an account?

Yes, if you choose that mode under **Guest Wishlist**. Their items sync to their account if they log in later.

### Can I see which sold-out products people are waiting for?

Yes. The **Notifications** page in Flits Wishlist shows subscriptions by product and variant, plus which out-of-stock products have the most sign-ups.

**Next:** [Customer Account Page and Passwordless Login](/blog/shopify-customer-account-page-login).
