---
title: "Shopify Upsells in Multiple Currencies"
description: "Running Shopify upsells in several currencies with Hype Upsell: why Percentage off is the safe discount, what isn’t converted, and which offers Shopify skips."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Upsell Guides"
tags: ["Hype Upsell", "Upsells", "Multi-Currency", "Shopify Markets"]
keywords: ["shopify upsell multi currency", "shopify upsell discount currency", "post purchase upsell international", "Hype Upsell currency"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-upsell-multi-currency.webp"
    alt: "Poster-style cover: percentage-off upsells that work in every currency"
---

If your store sells in more than one currency, the discount type you pick for an upsell matters more than the number you type. In Hype Upsell, one discount type follows Shopify’s currency conversion and two don’t. This guide explains the difference and the other currency quirks to check before you go live.

We’re a Shopify agency, and we don’t build Hype Upsell or have any tie to its developer. This guide is an independent walkthrough based on [Hype Upsell’s public documentation](https://upsell-docs.usehype.com/).

**Steps checked against the Hype Upsell docs on December 11, 2026.** The section on skipped orders was corrected against Shopify’s developer docs on December 21, 2026. This is one of our [Hype Upsell guides](/blog/hype-upsell-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ships Ridgeline Roasters coffee to the US, Canada and the UK, with Shopify Markets showing local prices. Her first upsell offered a mug at **Amount off** 5, a number she’d picked with US dollars in mind. Before adding a thank-you offer, she wanted to know what Canadian and UK customers would actually see, so she went through the currency notes in the docs.

## When to use it

- **You sell in more than one currency** and run, or plan to run, Hype Upsell offers.
- **You’re choosing a discount type** for a new upsell: our [targeting and discounts guide](/blog/shopify-upsell-targeting-discounts) covers each type in general.
- **An offer shows the wrong price in another currency:** this guide, plus our [upsell troubleshooting guide](/blog/shopify-upsell-not-showing).

## How Shopify converts your prices

Shopify converts your product prices into the customer’s currency. With automatic rates, it multiplies the price by the conversion rate, adds the conversion fee, then applies any rounding rules for that currency. You can also set manual rates per market, and fixed international prices take precedence over a manual rate ([Shopify Help](https://help.shopify.com/en/manual/international/pricing/exchange-rates)).

The customer pays in their local currency. Your admin and reports use your store currency.

So a product’s price in Canada or the UK is already a converted, possibly rounded number. The question is what Hype does with the discount on top.

## The four discount types, by currency

An upsell has one discount, set under **Discount** in the **Offer** section, and it applies to every product in the offer ([docs](https://upsell-docs.usehype.com/docs/discounts-on-upsells-56bdf49b-c22b-460b-963a-7f47ad5fe2ca)).

| **Discount** | Customer pays | Converted between currencies? |
| --- | --- | --- |
| **Percentage off** | The product’s price minus that percentage | Works on whatever price the customer sees |
| **Amount off** | The product’s price minus that amount | No |
| **Set product price** | The price you enter | No |
| **No discount** | The product’s normal price | Nothing to convert |

The docs are direct about it: **Amount off** and **Set product price** aren’t converted between currencies, so if you sell in more than one, use **Percentage off**.

Why percentage is safe: 15% off is 15% off in any currency. The discount scales with the converted, rounded price Shopify already shows that customer, so you don’t have to think about exchange rates at all.

## Why Amount off and Set product price cause trouble

Both are fixed numbers you enter once. The docs don’t spell out how each one lands in every currency, only that they aren’t converted. In practice that means the discount you meant in dollars won’t line up with the price a Canadian or UK customer sees, and you can’t set a separate amount per market.

**Set product price** has a second rule: it only ever lowers a price. If **Set price to** is at or above the current price, the customer pays the normal price. A price that looks like a discount in one currency could fail that test in another.

If you sell in one currency only, both types are fine. Once you add a market with its own currency, we’d switch existing upsells to **Percentage off**.

## The card price isn’t converted on two surfaces

There’s a separate issue with what the offer shows. The [Upsell FAQ](https://upsell-docs.usehype.com/docs/upsell-faq-4853698f-3df3-4aa7-867b-07f1f425c7e9) says the card price on the **Thank-you page** and in **Checkout** isn’t converted either, so it can differ from what the shopper pays. On those two surfaces the accept button also shows the price, such as “Add to order · $24”.

Shoppers pay based on the product’s current price. The card is the part that may not match.

Two things help:

- **Write the offer around the percentage.** An **Offer heading** like “15% off a mug for your coffee” stays true in every currency, even if the card price looks off.
- **Refresh saved details after a price change.** Hype saves a product’s name when you pick it, and its price too if only one variant is on offer. After you change a price in Shopify, open the upsell, click **Edit products (N)**, confirm the picker and click **Save**.

## Orders in another currency skip the post-purchase page

Shopify decides which orders get the post-purchase page, not Hype. [Shopify’s developer docs](https://shopify.dev/docs/apps/build/checkout/product-offers) say it’s skipped in two international cases:

- The customer checks out in a currency other than your store’s default.
- The order has duties.

So for a US store, a Canadian paying in Canadian dollars goes straight to the order confirmation. Wallet payments such as Apple Pay and Google Pay are skipped too.

That makes the **Thank-you page** the surface to rely on for customers paying in another currency. Run one alongside your post-purchase upsell. One order can get an offer on each surface.

## Translate the text too

Currency and language often go together. Customers see an upsell in the language they check out in. You translate the **Offer heading** and **Offer description** under **Language** in the **Appearance** section, and Hype translates its built-in text into a set list of languages ([docs](https://upsell-docs.usehype.com/docs/translate-an-upsell-db0e1e2f-069d-4a34-b89c-dca26e0b642b)). The **Language** dropdown shows only when your store publishes more than one language.

## How Dana uses it now

Dana switched her mug upsell from **Amount off** to **Percentage off** at 15%, and rewrote the heading to mention the percentage instead of a dollar figure. She added a thank-you upsell, because her Canadian and UK customers never see the post-purchase page when they pay in their own currency, and she now refreshes the products in each upsell whenever she reprices her mugs.

## FAQ

### Do Shopify upsell discounts convert to other currencies?

In Hype Upsell, **Percentage off** works in any currency. **Amount off** and **Set product price** aren’t converted, so the docs recommend **Percentage off** if you sell in more than one currency.

### Why does my upsell show a different price than the customer paid?

On the thank-you page and in checkout, the card price isn’t converted between currencies. The customer pays based on the product’s current price, so the two can differ.

### Why is my Set product price ignored?

**Set product price** never raises a price. If **Set price to** is at or above the current price, the customer pays the normal price.

### Why don’t international customers see my post-purchase upsell?

Shopify skips the post-purchase page when the customer pays in a currency other than your store’s default, when the order has duties, and for wallet payments. Add a thank-you page upsell to reach them.

**Next:** [Refund or Cancel an Accepted Shopify Upsell](/blog/shopify-refund-cancel-upsell).
