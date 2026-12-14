---
title: "How to Add a Post-Purchase Upsell on Shopify"
description: "Set up a Shopify post-purchase upsell with Hype Upsell: install it, build your first offer, select it under Settings → Checkout and see which orders Shopify skips."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Post-Purchase", "Tutorial"]
keywords: ["shopify post purchase upsell", "one click upsell shopify", "shopify upsell after checkout", "Hype Upsell post-purchase"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-post-purchase-upsell.webp"
    alt: "Poster-style cover: “One more, one click” beside an order-placed screen offering paper filters with an Add to order button"
---

A Shopify post-purchase upsell shows one more offer after the customer has paid, before they reach the order confirmation. Because they’ve already paid, accepting is one click: the product joins the same order and goes on the card they just used. This guide sets one up with Hype Upsell.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 10, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

At Ridgeline Roasters, Dana Whitfield sells a $32 dripper that only works with paper filters. Plenty of customers buy the dripper and forget the $8 filters, then email her a week later.

She’s on the Shopify Basic plan, so the post-purchase page is open to her. She decided to offer filters to anyone whose order includes the dripper, right after they pay, with one click to add them.

## When to use it

- **Most of your customers pay by credit card on your online store.** The docs suggest starting here in that case.
- **You don’t already use another post-purchase app,** or you’re happy to replace it.
- **Lots of wallet or installment payments?** Add a [thank-you page upsell](/blog/shopify-thank-you-page-upsell) too.
- **Still choosing an app?** Read our [Hype Upsell review](/blog/hype-upsell-review) first.

## Step 1: Install Hype Upsell and approve a plan

Hype Upsell has no app embed and doesn’t change your theme.

1. Open the Hype Upsell listing on the Shopify App Store and click **Install**.
2. Choose your store if Shopify asks, review the permissions and click **Install**.
3. Click **Choose Hype Upsell** or **Choose Hype Suite**.
4. Click **Approve** on Shopify’s screen.

Until you approve a plan, every page except **Plan** and **Support** takes you to **Plan**. Shopify’s screen shows the most you can be charged in a 30-day cycle; approving doesn’t charge you that amount.

The home page then shows a setup guide with two tasks: **Create upsell** and **Open settings**.

## Step 2: Create your first upsell

1. Click **Create upsell** on Home.
2. Enter an **Upsell name** under **Details**.
3. Choose **Post-purchase page** as the **Surface**.
4. Choose which orders get the offer under **Trigger**. For anything but **All orders**, click **Select products** or **Select collections**.
5. Click **Select products** under **Offer** and pick what to offer.
6. Click the pencil next to a product to offer only some of its variants.
7. Choose a **Discount** and enter its value.
8. Set the text and buttons under **Appearance**.
9. Click **Save**.

The switch next to **Upsell name** starts on, so saving makes the upsell **Active**. Turn it off before saving to keep it as a **Draft**. Triggers, discounts and wording get their own guide: [Target, Discount and Word Your Shopify Upsell Offers](/blog/shopify-upsell-targeting-discounts).

![Hype Upsell listing art: the upsell editor with Details, Surface and Trigger beside a preview of a post-purchase offer](/blog/hype-upsell/listing-post-purchase-editor.webp)

*Image: Hype Upsell App Store listing.*

## Step 3: Select Hype Upsell under Settings → Checkout

Customers see the offer only after you set up its surface. You do this once.

1. Click the count on the **Checkout surfaces** card on Home.
2. Click **Set up** next to **Post-purchase page**. Shopify opens **Settings → Checkout**.
3. Select **Hype Upsell** in the **Post-purchase page** section.
4. Click **Save**.

Shopify allows one post-purchase app per store, so selecting Hype Upsell replaces any other. Until the surface is set up, a saved upsell shows a banner under **Surface** with a button that opens the right page in Shopify.

## What the customer sees on the post-purchase page

Your **Offer heading** and **Offer description** sit at the top, then one card for each product.

| Part | What it shows |
| --- | --- |
| Product | Image, name, and a dropdown for each option when more than one variant is on offer |
| Price | The discounted price, the old price struck through, and a badge such as 15% off |
| Cost rows | Subtotal, Shipping, Taxes and Total for this item. When your prices include tax, the tax row reads Taxes (included) |
| Button | Your **Accept button** label, or Sold out if the variant is unavailable |

Your **Decline button** label is a link at the bottom. If the charge fails, the customer can click **Try again** once, and the original order isn’t changed. If no upsell matches the order, the customer goes straight to the order confirmation. A customer can accept up to three post-purchase offers per checkout.

## When does Shopify skip the post-purchase page?

Per the docs, Shopify skips this page when:

- The customer pays with an installment or wallet service, such as Klarna, Apple Pay or Google Pay.
- The customer pays with a gift card or anything other than a credit card.
- Your payment provider needs the card’s security code kept, such as Braintree or Eway.
- The order has duties and multiple currencies, is for local delivery, or is under $0.50.
- The order comes from a sales channel other than the Online Store.
- Shopify is under extreme load, such as during a flash sale.

To reach those customers, run a thank-you upsell as well. One order can get an offer on each surface.

## Step 4: Test it

Place an order on your online store that matches your **Trigger** and pay with a credit card. Follow it through payment to see what a customer sees.

## How to turn a post-purchase upsell off or delete it

**Turn it on or off:** click the three dots on the upsell’s row on Home, then **Disable** or **Enable**. Or open the upsell, use the switch next to **Upsell name** and click **Save**. A **Draft** upsell keeps its settings but stays hidden.

**Delete it:**

1. Click the three dots on the upsell’s row on Home.
2. Click **Delete**.
3. Click **Delete** in the **Delete upsell** window.

You can’t undo this. Orders that already include the upsell don’t change. To keep the settings, disable it instead.

**After renaming or repricing a product in Shopify,** open the upsell, click **Edit products (N)** under **Offer**, confirm the picker without changing your selection and click **Save**. Hype saves a product’s name when you pick it, and its price too if only one variant is on offer. Shoppers pay the current price either way.

## Good to know

- **Hype Upsell is its own app, separate from Hype Discounts, Hype Bundles and Hype Cart Drawer.** Its offers don’t show in the Hype Cart Drawer.
- **Post-purchase upsells don’t use a Shopify discount.** Only checkout upsells do.
- **Each surface shows one upsell per order.**
- **The post-purchase page needs the Basic Shopify plan or higher.**
- **There’s no reports page.** To see how the offer does, [track upsell results with Sidekick](/blog/shopify-track-upsell-revenue).

## How Dana uses it now

Dana’s upsell offers the $8 filters to orders that include the dripper, on the post-purchase page. Since some of her customers pay with Apple Pay, she’s adding a thank-you offer next.

## FAQ

### What is a one-click upsell on Shopify?

It’s an offer on the post-purchase page: one click adds the product to the same order and charges the card the customer already used, with no second checkout.

### Why isn’t my post-purchase upsell showing?

Check that the upsell is **Active**, that Hype Upsell is selected under **Settings → Checkout**, and that the order isn’t one Shopify skips, such as a wallet or gift card payment. See [Shopify Upsell Not Showing?](/blog/shopify-upsell-not-showing)

### Can I use two post-purchase upsell apps on Shopify?

No. Shopify allows one post-purchase app per store, so selecting Hype Upsell replaces any other.

### Do I need Shopify Plus for a post-purchase upsell?

No. The post-purchase page needs the Basic Shopify plan or higher.

**Next:** [Add an Upsell to Your Shopify Thank-You Page](/blog/shopify-thank-you-page-upsell).
