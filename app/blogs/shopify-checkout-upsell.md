---
title: "Shopify Checkout Upsells on Shopify Plus, Explained"
description: "How a Shopify checkout upsell works on Shopify Plus with Hype Upsell: the checkout block, the shared discount, triggers, and what to use if you’re on Basic."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Shopify Plus", "Tutorial"]
keywords: ["shopify checkout upsell", "shopify plus checkout upsell", "in-checkout upsell shopify", "Hype Upsell checkout"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-checkout-upsell.webp"
    alt: "Poster-style cover: “Upsells in checkout” beside a checkout summary with a discounted dripper added, marked Shopify Plus only"
---

A Shopify checkout upsell puts one more product in front of the customer before they pay, so it lands in the same payment as everything else. With Hype Upsell, that surface needs Shopify Plus, and this guide explains what it does and what stores on other plans can use instead.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 11, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a small-batch coffee roastery in Asheville, North Carolina. When she opened Hype Upsell, she saw **Checkout** greyed out with a Shopify Plus badge. Her store is on the Basic plan.

She still read the checkout docs, to know what Plus would add before she ever weighs an upgrade. For now she uses the two surfaces her plan allows: the post-purchase page and the thank-you page. Everything below the story describes what a Plus store would do, not what Dana has set up.

## When to use it

- **You’re on Shopify Plus and want the offer before payment,** so the customer pays once for everything.
- **You’re on Basic or higher but not Plus:** use the [post-purchase page](/blog/shopify-post-purchase-upsell) or the [thank-you page](/blog/shopify-thank-you-page-upsell) instead.
- **You want offers inside the cart, not at checkout:** see our guide to [Shopify cart upsells and free gifts](/blog/shopify-cart-upsells-free-gifts).
- **You’re still choosing an upsell app:** start with our [Hype Upsell review](/blog/hype-upsell-review).

## How a checkout upsell compares with the other surfaces

Hype Upsell has three surfaces, and you pick one for each upsell under **Surface** in **Details**. The docs compare them like this:

| | Post-purchase page | Thank-you page | Checkout |
| --- | --- | --- | --- |
| When it shows | After payment, before the order confirmation | On the order confirmation page | Inside checkout, before payment |
| Shopify plan | Basic or higher | Basic or higher | Shopify Plus |
| When the customer accepts | One click adds the product to the order and charges the card they used | The product is added to the order, then Shopify’s page opens to pay the difference | The product joins the cart with its discount |
| Payment | Same order, no second checkout | A second, separate payment | One payment at the end of checkout |
| Shopify discount | None | None | One, shared by all checkout upsells |
| Watch for | Shopify skips the page for some orders | The item stays unpaid if the customer leaves the payment page | The discount is removed if the cart stops matching the trigger |

The docs’ short version: use **Checkout** if you’re on Shopify Plus and want the offer before payment. The docs also note that Shopify sets the plan limits.

## How to add a checkout upsell on Shopify Plus

First create the upsell and set its **Surface** to **Checkout**. Then place the block:

1. Click the count on the **Checkout surfaces** card on **Home**.
2. Click **Set up** next to **Checkout**. The checkout editor opens on the Checkout page.
3. Open the **Sections** sidebar and click **Add block** where you want the offer.
4. Choose **hype-upsell**.
5. Click **Save**.

The block is only a placeholder in the editor. To see the real offer, start a real checkout.

The same **hype-upsell** block works on the Checkout and Thank you pages, but each page needs its own block. Adding it to one doesn’t add it to the other.

## What the customer sees at checkout

The block shows your **Offer heading** and **Offer description**, then 2 products per page with arrows for the rest. Each product shows its image, name, discounted price, the old price struck through and a badge. The button shows your label and the price, for example **Add to order · $24**.

When the customer accepts, the button is replaced by a green **Added**, and the product joins the cart with its discount. Your **Decline button label** is a link under the offer.

For checkout, the built-in **Offer description** reads “The discount is applied as soon as you add it.” You can replace it in the **Appearance** section.

## How the checkout upsell discount works

An upsell has one discount, and it applies to every product in the offer. You set it in the **Offer** section under **Discount**: **Percentage off**, **Amount off**, **Set product price** or **No discount**.

Checkout handles the discount differently from the other two surfaces:

- **All checkout upsells share one Shopify discount,** titled **Hype Upsell Discount (Do not delete)**. If you edit or delete it, your checkout upsells can lose their discount.
- **Post-purchase and thank-you upsells don’t create a Shopify discount.** On those surfaces the discount applies to the added product only, so discounts already on the order stay.
- **The discount follows the trigger.** If the customer changes the cart so it no longer matches the upsell’s trigger, the discount is removed.

A few rules apply on every surface. Accepting adds one unit of the chosen variant, and customers can’t pick a quantity. **Set product price** only lowers a price. **Amount off** and **Set product price** aren’t converted between currencies, so the docs suggest **Percentage off** if you sell in more than one.

## Which carts get the checkout offer

The **Trigger** section decides who sees an upsell, based on products: **All orders** (the default), **Orders with specific products**, **Orders with specific collections** or **Orders without specific products**. Our [targeting guide](/blog/shopify-upsell-targeting-discounts) covers each one.

For checkout, Hype checks the cart when the offer loads. The post-purchase page checks the order the customer paid for, and the thank-you page checks the order they placed.

Each surface shows one upsell per order: the most recently created **Active** upsell whose trigger matches. Create your broad upsell first and targeted ones after it. Editing an upsell doesn’t change its place; to move one ahead, create it again.

Your **Active** checkout upsells can use 100 different collections between them. Past that, you’ll see a collection limit error. Remove collections from a **Trigger**, or disable an upsell, then click **Save** ([docs](https://upsell-docs.usehype.com/docs/upsell-faq-4853698f-3df3-4aa7-867b-07f1f425c7e9)).

## Good to know

- **Hype Upsell is its own app, separate from Hype Discounts, Hype Bundles and Hype Cart Drawer.** Its offers don’t show in the Hype Cart Drawer, which has its own product recommendations.
- **Checkout needs Shopify Plus.** On other plans, **Checkout** is greyed out with a Shopify Plus badge.
- **Triggers only look at products.** You can’t target by order value, customer, quantity or country, and any variant of a selected product counts.
- **A customer who already has the offered product can still get the offer.** To stop that, choose **Orders without specific products** and select it.
- **You can run surfaces side by side.** One order can get an offer on each surface.

## How Dana uses it now

Dana runs her upsells on the post-purchase page, with a thank-you upsell as well to reach customers whose payment skips that page. If Ridgeline Roasters ever moves to Plus, she knows a checkout upsell needs its own block and shares one Shopify discount she must leave alone.

## FAQ

### Can I add an upsell to Shopify checkout without Shopify Plus?

Not with Hype Upsell’s **Checkout** surface: it needs Shopify Plus. On Basic or higher you can use the post-purchase page or the thank-you page.

### Why does my checkout upsell discount disappear?

If the customer changes the cart so it stops matching the upsell’s trigger, the discount is removed. It also can lose its discount if someone edits or deletes **Hype Upsell Discount (Do not delete)**.

### Why can’t I see my checkout upsell in the checkout editor?

The **hype-upsell** block is a placeholder in the editor. Start a real checkout to see the offer.

### Does the customer pay twice for a checkout upsell?

No. The product joins the cart with its discount, and the customer pays once at the end of checkout.

**Next:** [Target, Discount and Word Your Shopify Upsell Offers](/blog/shopify-upsell-targeting-discounts).
