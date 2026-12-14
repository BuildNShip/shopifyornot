---
title: "Add an Upsell to Your Shopify Thank-You Page"
description: "Add a Shopify thank-you page upsell with Hype Upsell: place the hype-upsell block, see how the second payment works, avoid unpaid items, pair it with post-purchase."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Thank-You Page", "Tutorial"]
keywords: ["shopify thank you page upsell", "shopify order confirmation upsell", "shopify upsell second payment", "Hype Upsell thank-you page"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-thank-you-page-upsell.webp"
    alt: "Poster-style cover: “Before you go” beside a thank-you page offering an $18 ceramic mug, paid separately"
---

A Shopify thank-you page upsell puts one more offer on the order confirmation page customers see after they pay. It reaches shoppers the post-purchase page misses, but accepting works differently: the customer pays for the extra item separately. This guide sets one up with Hype Upsell and explains that second payment.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 10, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield already offers $8 paper filters on the post-purchase page at Ridgeline Roasters. But a lot of her customers check out with Apple Pay or Google Pay, and Shopify skips the post-purchase page for wallet payments, so they never see it.

She’s on the Shopify Basic plan, so the thank-you page is open to her. She decided to add an $18 mug offer there for anyone who buys a $24 bag of coffee, and to check every order’s payment status before packing it.

## When to use it

- **Many customers pay with a wallet** such as Apple Pay or Google Pay, or with a gift card.
- **Another app holds your post-purchase slot,** and you want to keep it.
- **You already run a [post-purchase upsell](/blog/shopify-post-purchase-upsell)** and want to reach the orders Shopify skips.
- **Still choosing an app?** Read our [Hype Upsell review](/blog/hype-upsell-review) first.

## Thank-you page vs post-purchase page

The docs compare the two surfaces like this:

| | Post-purchase page | Thank-you page |
| --- | --- | --- |
| When it shows | After payment, before the order confirmation | On the order confirmation page |
| Shopify plan | Basic or higher | Basic or higher |
| Setup in Shopify | Select Hype Upsell under Settings → Checkout | Add the hype-upsell block in the checkout editor |
| When the customer accepts | One click adds the product to the order and charges the card they used | The product is added to the order, then Shopify’s page opens to pay the difference |
| Payment | Same order, no second checkout | A second, separate payment |
| Products shown | All at once | 2 per page, with arrows |
| Watch for | Shopify skips the page for some orders | The item stays unpaid if the customer leaves the payment page |

Neither surface uses a Shopify discount.

## Step 1: Create a thank-you page upsell

If you haven’t installed Hype Upsell and approved a plan yet, start with [How to Add a Post-Purchase Upsell on Shopify](/blog/shopify-post-purchase-upsell).

1. Click **Create upsell** on Home.
2. Enter an **Upsell name** under **Details**.
3. Choose **Thank-you page** as the **Surface**.
4. Choose which orders get the offer under **Trigger**. For anything but **All orders**, click **Select products** or **Select collections**.
5. Click **Select products** under **Offer** and pick what to offer.
6. Choose a **Discount** and enter its value.
7. Set the text and buttons under **Appearance**.
8. Click **Save**.

The switch next to **Upsell name** starts on, so saving makes the upsell **Active**. For trigger, discount and wording options, see [Target, Discount and Word Your Shopify Upsell Offers](/blog/shopify-upsell-targeting-discounts).

## Step 2: Add the hype-upsell block in the checkout editor

1. Click the count on the **Checkout surfaces** card on Home.
2. Click **Set up** next to **Thank you page**. The checkout editor opens on the **Thank you page**.
3. Open the **Sections** sidebar and click **Add block** where you want the offer.
4. Choose **hype-upsell**.
5. Click **Save**.

The block is a placeholder in the editor, so you won’t see your offer there. Place a test order that matches your **Trigger** to see it. If the **Checkout surfaces** status says placement can’t be verified, check for the block in the checkout editor.

![Hype Upsell listing art: thank-you page and checkout previews, each with two discounted products and Add to order buttons](/blog/hype-upsell/listing-thank-you-checkout.webp)

*Image: Hype Upsell App Store listing.*

## What the customer sees on the thank-you page

The block shows your **Offer heading** and **Offer description**, then 2 products per page with arrows for the rest. Each product shows its image, name, discounted price, old price struck through and a badge. The button shows your label and the price, for example Add to order · $24.

Your **Decline button** label is a link under the offer. Clicking it hides the offer until the page reloads.

## How the second payment works

Accepting a thank-you offer happens in two steps:

1. The product is added to the order. Hype Upsell uses its **Order editing** permission for this, on the thank-you page only.
2. Shopify’s page opens so the customer can pay the difference, as a second, separate payment.

Hype Upsell can’t take payments or see card details; Shopify collects the extra payment. Shopify doesn’t email the customer about this order edit. If the item can’t be added, the customer goes back to your store.

## Why a thank-you order can have an unpaid item

The item is on the order before it’s paid for. If the customer closes the payment page, the item stays on the order unpaid. Check the order’s payment status before you fulfill it. Post-purchase and checkout upsells are paid in one step, so this only happens on the thank-you page.

## Running it alongside a post-purchase upsell

You can run upsells on different surfaces at the same time, and one order can get an offer on each. Each surface shows one upsell per order. So a card payer might see a post-purchase offer and then a thank-you offer, while a wallet payer sees only the thank-you offer.

## Good to know

- **Hype Upsell is its own app, separate from Hype Discounts, Hype Bundles and Hype Cart Drawer.** Its offers don’t show in the Hype Cart Drawer.
- **The card price on the thank-you page isn’t converted between currencies,** so it can differ from what the shopper pays. **Amount off** and **Set product price** aren’t converted either, so the docs suggest **Percentage off** if you sell in several.
- **The card can show an old name or price** after you change a product in Shopify. Open the upsell, click **Edit products (N)**, confirm the picker and click **Save**.
- **Refunds:** an accepted upsell is a regular line on the order. Refund, cancel or restock it in your Shopify admin. See [refund or cancel an accepted upsell](/blog/shopify-refund-cancel-upsell).

## How Dana uses it now

Dana’s thank-you block offers the $18 mug to orders with a bag of coffee, next to her post-purchase filter offer. Before packing an order with a mug on it, she checks that its payment status shows the item is paid.

## FAQ

### How do I add an upsell to the Shopify order confirmation page?

Create an upsell with **Thank-you page** as its **Surface**, then add the **hype-upsell** block to the **Thank you page** in Shopify’s checkout editor and click **Save**.

### Why does my Shopify order have an unpaid upsell item?

The thank-you offer adds the item before payment. If the customer leaves Shopify’s payment page, it stays unpaid, so check payment status before you fulfill.

### Do I need Shopify Plus for a thank-you page upsell?

No. The thank-you page needs the Basic Shopify plan or higher.

### Does Shopify email the customer when they accept a thank-you upsell?

No. The docs say Shopify doesn’t email the customer about this order edit.

### Why can’t I see my offer in the checkout editor?

The block is a placeholder in the editor. Place a test order that matches your trigger to see the offer.

**Next:** [Shopify Checkout Upsells on Shopify Plus, Explained](/blog/shopify-checkout-upsell).
