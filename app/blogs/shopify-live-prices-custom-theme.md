---
title: "Show Live Discount Prices on a Custom Shopify Theme"
description: "Show discount prices on a custom Shopify theme with Hype Discounts: write live pricing selector rules, test them, and when SSR live pricing (beta) is the better fit."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Live Pricing", "Developers", "Tutorial"]
keywords: ["shopify show discount price custom theme", "shopify live pricing", "shopify discounted price not showing", "Hype Discounts live pricing"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-live-prices-custom-theme.webp"
    alt: "Poster-style cover: “Sale prices on a custom theme” in red beside a struck-through price and a sale price."
---

To show the discount price on a custom Shopify theme, the hard part is finding where your theme draws its prices. Hype Discounts can repaint them, but on a heavily customized theme its automatic set-up may not find them. This guide covers the two developer routes in the docs: your own selector rules, and SSR live pricing (beta).

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

In December, Dana Whitfield had Ridgeline Roasters’ theme rebuilt by Theo, a freelance developer, with custom product cards for her coffees. The new cards looked right, but her automatic holiday sale stopped showing struck-through prices. **Auto set-up with AI** couldn’t find the new price elements.

She also disliked that shoppers could glimpse the full price before the sale price appeared.

She asked Theo to write live pricing rules for the new cards, and to look at whether SSR live pricing made sense for her January sale.

## When to use it

- **Auto set-up with AI can’t find your theme’s prices:** write selector rules (below).
- **You want no flash of the original price** on an automatic Multi Products Discount: look at SSR live pricing.
- **You’re on a standard theme and just need prices showing:** start with the basics in [showing sale prices on product pages](/blog/shopify-show-sale-price-product-page).

## A quick recap of live pricing

Live pricing shows the campaign price on product, collection and home pages, with the original struck through. It works with Order Discount, Multi Products Discount and Volume Discount, including in a campaign with several discounts, and needs the **Hype: Discounts** app embed. You turn on **Live storefront prices** in **Settings**, run **Auto set-up with AI**, then enable live pricing on a campaign from its three-dot menu on **Home**.

![Hype Discounts live pricing on a Shopify product page, with the original price struck through](/blog/hype/live-sale-prices.webp)

*Image: Hype Discounts App Store listing.*

## How to write live pricing rules for a custom theme

Each rule pairs a CSS selector with the HTML that replaces it. Together, the rules are your **live pricing schema**.

1. Go to **Settings** in Hype.
2. Click **Edit Selectors** under **Live storefront prices**.
3. Change the JSON.
4. Click **Save**.

| Field | Required | What it does |
| --- | --- | --- |
| `type` | Yes | `product-card` replaces the price on each product card. `product-page` replaces the first match on a product page. `text` replaces every match with fixed text and has no variables |
| `template` | Yes | Where the rule runs: `all`, `product` or `collection`. `collection` includes search pages |
| `parentSelector` | `product-card` only | The element around one card. It needs a link to the product or a `data-product-handle` attribute |
| `selector` | Yes | The price element to replace |
| `wrapperSelector` | No | Looks for `selector` only inside this element |
| `replaceContent` | Yes | The HTML to show instead |

### Variables for replaceContent

| Variable | Value |
| --- | --- |
| `{{ price }}` | The original price, formatted |
| `{{ discountedPrice }}` | The price after the discount, formatted |
| `{{ rawPrice }}` | The original price with no currency symbol |
| `{{ rawDiscountedPrice }}` | The discounted price with no currency symbol |
| `{{ discountPercentage }}` | The percentage off, for example 20% |
| `{{ discountAmount }}` | The amount saved, formatted |
| `{{ compareAtPrice }}` | The compare-at price in cents, or empty if there is none |
| `{{ product.title }}` | The product’s title |
| `{{ product.handle }}` | The product’s handle |
| `{{ product.url }}` | The product’s URL |

`replaceContent` isn’t Liquid. Filters like `| money` and tags like `{% if %}` don’t work, and an unknown variable shows as empty. The docs’ advice: copy your theme’s whole price element, including its sale and compare-at parts, and change only the values.

### The docs’ Dawn example

The docs give rules for Shopify’s Dawn theme, where the `price--on-sale` class makes Dawn strike through the original price. Here is the product-page rule:

```json
{
  "type": "product-page",
  "template": "all",
  "selector": ".product__info-container .price",
  "replaceContent": "<div class='price price--on-sale'><div class='price__container'><div class='price__sale'><span class='visually-hidden visually-hidden--inline'>Regular price</span><span><s class='price-item price-item--regular'>{{ price }}</s></span><span class='visually-hidden visually-hidden--inline'>Sale price</span><span class='price-item price-item--sale price-item--last'>{{ discountedPrice }}</span></div></div></div>"
}
```

The schema is a JSON array; the docs’ full example also has a `product-card` rule. On a custom theme, Theo swaps in his own selectors and price markup.

## How to test your rules

1. Click **Test Live pricing** under **Live storefront prices** in **Settings**.
2. Enter a **Test Value** from 1 to 100. It’s a percentage.
3. Click **Preview Theme**. Your home page opens with that percentage off every product, with or without a campaign.

A price that doesn’t change means its rule doesn’t match. To test another page, such as a product page, add `?hype-dynamic-price-test=20` to its URL. For more detail, turn on **Enable debug logs** in the **Hype: Discounts** app embed and open your browser console.

If your variant picker doesn’t update the price, call `window.Hype.updateAllDynamicText()`. Our [JavaScript API guide](/blog/shopify-discount-javascript-api) covers the rest of `window.Hype`.

## What is SSR live pricing?

With standard live pricing, shoppers can see the original price for a moment as the page loads. **SSR live pricing** (in beta) puts the discounted price in your theme’s code instead, so shoppers never see the original price first.

It needs a one-time theme edit, and an **active, automatic campaign with a Multi Products Discount**.

### Turn it on

1. Open the campaign’s three-dot menu on **Home** and click **Enable SSR live pricing (Beta)**.
2. Pick a discount under **Apply SSR live pricing to**, if shown.
3. Click **Enable**.

### Edit the theme (high level)

1. Duplicate your theme under **Online Store > Themes**.
2. Click **Edit code** on the copy.
3. Open the snippet that assigns `price` and `compare_at_price`. In Dawn, it’s `snippets/price.liquid`.
4. Paste the Liquid block from Hype’s SSR page after those lines, before the first `money` filter. If those lines are inside a `{% liquid %}` tag, as in Dawn, leave out the code’s first and last lines.
5. Add this to the opening tag of the element around the price:

```liquid
{% if hype_matched_discount %} data-hype-ssr{% endif %}
```

6. Click **Save** and preview the copy. Discounted products show the sale price.
7. Publish the copy.

Rename `product`, `price` or `compare_at_price` if your snippet uses other names. Copy the full Liquid block from the docs rather than from a blog, so you get the current version.

### Using SSR and standard live pricing together

Both can be on for one campaign, which helps when an app draws some prices (such as search results) that theme code can’t reach. Live pricing skips prices marked `data-hype-ssr`, so point your selector rules only at what the app draws.

## Good to know

- **One automatic campaign at a time.** Only one automatic campaign can have live pricing, and only one can have SSR live pricing. Enabling either on a second campaign turns it off on the first.
- **Live pricing doesn’t check Minimum purchase requirements or Customer eligibility,** so a shopper can see a price they won’t get at checkout.
- **Rerunning Auto set-up with AI replaces your rules,** so keep a copy.
- **Auto set-up with AI isn’t available on Shopify partner development stores,** so on a dev store you write the rules yourself ([docs](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88)).
- **Variants and cards differ.** On a product page the price follows the selected variant. Product cards always show the product’s own price ([docs](https://discount-docs.usehype.com/docs/show-live-prices-on-a-custom-theme-17fe1755-24e9-4b3b-b9b6-02667aceb877)).
- **Fixed amounts come off every product in full.** A “$10 off your order” Order Discount shows a $30 product at $20. Use a percentage, or click **Disable live pricing**.
- **SSR and fixed amounts:** a fixed-amount discount shows in your store’s currency and in markets set under **Customize amounts for each market**. Elsewhere, the full price shows until checkout.
- **SSR follows Target markets, Active dates and B2B customers,** not **Logged-in customers only**.

## How Dana uses it now

Theo wrote a `product-card` and a `product-page` rule, checked them with `?hype-dynamic-price-test=20`, and saved a copy of the JSON. For January, Dana plans a Multi Products Discount so Theo can try SSR live pricing on a duplicate theme.

Running a headless store? See [what discount apps can and can’t do there](/blog/shopify-discounts-headless-hydrogen).

## FAQ

### Why is my Shopify discounted price not showing on a custom theme?

Usually the live pricing rules don’t match your theme’s price elements. Write rules under **Edit Selectors** and test them with **Test Live pricing**.

### Can I use Liquid filters in Hype live pricing rules?

No. `replaceContent` isn’t Liquid, so filters like `| money` and tags like `{% if %}` don’t work.

### How do I stop the original price flashing before the sale price?

Use SSR live pricing (beta). It needs an automatic campaign with a Multi Products Discount and a one-time theme edit.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
