---
title: "Target, Discount and Word Your Shopify Upsell Offers"
description: "Set a Shopify upsell discount, choose trigger products, write offer text and buttons, translate it and track results in Hype Upsell, step by step from the docs."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Discounts", "Tutorial"]
keywords: ["shopify upsell discount", "shopify upsell trigger products", "shopify upsell offer text", "Hype Upsell triggers"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-upsell-targeting-discounts.webp"
    alt: "Poster-style cover: “The right offer, priced” beside rows for trigger, offer, a 20% discount and the button label"
---

A Shopify upsell discount only helps if the right customers see the offer and the words make sense to them. This guide covers Hype Upsell’s **Trigger**, **Offer** and **Appearance** sections, plus translations and results.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 10, 2026.** This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s first upsell at Ridgeline Roasters offers $8 paper filters on the post-purchase page, but only to orders with a $32 dripper. Every other order goes straight to the order confirmation.

She decided to add a $24 bag of coffee as a broad post-purchase offer for everyone else, keep the filters ahead of it for dripper orders, and label each so she can tell them apart.

## When to use it

- **You have one upsell and want to target others by product.**
- **You haven’t created an upsell yet:** start with our [post-purchase upsell guide](/blog/shopify-post-purchase-upsell).
- **Your offer isn’t showing after these changes:** see [Shopify upsell not showing](/blog/shopify-upsell-not-showing).
- **You want pairings on the product page instead:** see [frequently bought together on Shopify](/blog/shopify-frequently-bought-together).

## How to choose which orders get the upsell

The **Trigger** section decides which orders get an upsell, based on the products the customer is buying.

1. Open your upsell and go to the **Trigger** section.
2. Choose who gets the offer.
3. Click **Select products** or **Select collections** and pick at least one, unless you chose **All orders**.
4. Click **Save**.

| Option | Who gets the offer |
| --- | --- |
| **All orders** | Every order. This is the default |
| **Orders with specific products** | Orders with at least one of the products you select |
| **Orders with specific collections** | Orders with at least one product from a collection you select |
| **Orders without specific products** | Orders with none of the products you select |

The post-purchase page checks the order the customer paid for, the thank-you page checks the order they placed, and checkout checks the cart when the offer loads.

## When several upsells match the same order

Each surface shows one upsell per order: the most recently created **Active** upsell whose trigger matches. So create your broad upsell first and your targeted ones after it.

Dana created the coffee upsell for **All orders**, then created the filters upsell for dripper orders again so it’s the newer one, both on the post-purchase page. A dripper order gets the filters; every other order gets the coffee.

Editing an upsell doesn’t change its place in that order. To move one ahead, create it again.

## How to add a discount to a Shopify upsell

An upsell has one discount, and it applies to every product in the offer.

1. Open your upsell and go to the **Offer** section.
2. Choose a type under **Discount**.
3. Enter the value in the field that appears.
4. Tick **Use custom discount title** and fill in **Discount title** if you want your own label on the order.
5. Click **Save**.

| Discount | Field | Customer pays | Badge on the offer |
| --- | --- | --- | --- |
| **Percentage off** | **Discount value** (up to 100) | The product’s price minus that percentage | “15% off” |
| **Amount off** | **Amount off** | The product’s price minus that amount | “10 off” |
| **Set product price** | **Set price to** | The price you enter | “Special price” |
| **No discount** | None | The product’s normal price | None |

Accepting adds one unit of the chosen variant. **Set product price** only lowers a price, and **Amount off** and **Set product price** aren’t converted between currencies, so use **Percentage off** if you sell in more than one. Our guide to [Shopify upsells in multiple currencies](/blog/shopify-upsell-multi-currency) covers the rest.

On the post-purchase and thank-you pages, the discount applies to the added product only. Checkout differs; see our [checkout upsell guide](/blog/shopify-checkout-upsell).

## How to write the offer text and buttons

The **Appearance** section sets the words. Colors, fonts and layout come from your Shopify checkout and can’t be changed in Hype.

1. Open your upsell and go to the **Appearance** section.
2. Type your **Offer heading** and **Offer description**.
3. Choose an **Accept button label** and a **Decline button label**.
4. Click **Save**.

**Offer heading** starts as “A special offer for you”. **Offer description** starts with built-in text for your **Surface**:

| Surface | Built-in Offer description |
| --- | --- |
| Post-purchase page | It’s not too late to add {product} to your order ({discount}). Ships with the rest of your order, no extra checkout. |
| Thank-you page | Ships together with the rest of your order. |
| Checkout | The discount is applied as soon as you add it. |

Built-in text shows in each customer’s language. Typing replaces it; clearing a field hides that line.

Shopify requires preset button labels, so you pick from this list:

| Accept button label | Decline button label |
| --- | --- |
| **Add to order** (default) | **No thanks** (default) |
| **Yes, add it** | **Decline** |
| **Add and save** | **Decline offer** |
| **Claim this offer** | **Skip this offer** |
| **Take the deal** | |

On the post-purchase page, keep `{product}` and `{discount}` in your description: Shopify requires that page to name both. Changing **Surface** resets **Offer description**, so choose the surface first.

## How to translate an upsell

Customers see an upsell in the language they check out in. Your store needs more than one published language, set under **Settings → Languages** in Shopify.

1. Open your upsell and go to the **Appearance** section.
2. Choose a language under **Language**.
3. Edit **Offer heading** and **Offer description**.
4. Repeat for each language.
5. Click **Save**.

If you see **Auto-translate** next to **Language**, it can fill in missing translations for you to review. Hype translates its own button labels and built-in text into 12 languages; others show English. The discount name on the order isn’t translated.

## How to see how your upsells are doing

Hype Upsell has no reports page. Ask Shopify Sidekick in your own words, or find accepted upsells on your orders.

| Number | Post-purchase page | Thank-you page | Checkout |
| --- | --- | --- | --- |
| Times shown | Yes | Yes | Yes |
| Accept and decline clicks | Yes | Yes | Yes |
| Accepted orders, accept rate and revenue | No | No | Yes |

An accepted upsell is an extra line on the order, labeled with its discount (such as 15% off) unless you set a **Discount title**. Give each upsell its own title, then look for it on your Shopify orders. An upsell with **No discount** has no label. For prompts to copy and what each number means, see [track Shopify upsell revenue](/blog/shopify-track-upsell-revenue).

## Good to know

- **Hype Upsell is its own app, separate from Hype Discounts, Hype Bundles and Hype Cart Drawer.**
- **Triggers only look at products.** You can’t target by order value, customer, quantity or country, or trigger on one variant.
- **A customer who already has the offered product can still get the offer.** Choose **Orders without specific products** to stop that.
- **A Discount title changes the order label only,** not the badge on the offer.

## How Dana uses it now

Dana’s coffee upsell runs for **All orders** at **Percentage off**, and her re-created filters upsell targets dripper orders. Each has its own **Discount title**, so she can spot them on her Shopify orders, and she asks Sidekick how many times each is shown and how many accept clicks it gets.

For a three-offer plan, see [post-purchase upsell ideas](/blog/shopify-post-purchase-upsell-ideas).

## FAQ

### Can I target a Shopify upsell by cart value?

Not in Hype Upsell. Triggers only look at products, so you can’t target by order value, customer, quantity or country.

### Why does the wrong upsell show when two match?

Each surface shows the most recently created **Active** upsell whose trigger matches. Create broad upsells first, targeted ones after.

### Can I write my own upsell button text?

No. Shopify requires preset labels, so you choose from the list in **Appearance**.

### How do I see upsell revenue in Hype Upsell?

Ask Shopify Sidekick. It can count revenue for checkout upsells only, and that counts the upsold item, not the whole order.

**Next:** [Shopify Upsell Not Showing? How to Fix It](/blog/shopify-upsell-not-showing).
