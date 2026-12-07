---
title: "Where to Put the Size Chart Button on Shopify"
description: "Part 3 of our Shopify size chart series: place the Jotly size chart button above or below Add to cart, anywhere with the app block, floating, or by selector."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Size Chart Guides"
tags: ["Jotly", "Size Chart", "Button Placement", "Tutorial"]
keywords: ["how to add size chart in shopify product page", "shopify size chart button", "shopify size chart placement", "Jotly button placement"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-size-chart-button-placement.webp"
    alt: "Poster-style cover: “Put the button where they look” in teal beside size guide buttons next to size, above and below Add to cart, and floating."
---

A Shopify size chart popup only helps if shoppers can find the button that opens it. This part covers every placement option in Jotly’s help center: above or below Add to cart, anywhere via the app block, floating, a custom selector, and next to the size label.

We’re a Shopify agency, and we don’t build Jotly or have any tie to its developer. This series is an independent walkthrough based on [Jotly’s public help center](https://jotlyapps.com/help).

**Steps checked against the Jotly help center on December 7, 2026.** This is part 3 of our [Shopify size chart series](/blog/shopify-size-chart-guide).

## Nora’s story

*Nora is a fictional composite, not a real client: we made her up to show how a typical US store would set up size charts.*

In [part 2](/blog/jotly-install-first-size-chart), Nora built her first Jotly chart for women’s leggings and placed the button with the app block, just above Add to cart.

Before adding more charts, she wanted to be sure the button sat in the right place. Most of her shoppers browse on their phones, and she wondered whether a floating button or a spot next to the size options would be easier to spot.

She decided to read through every placement option, test the ones her Free plan includes, and note the rest for later.

## Why it matters

Shoppers decide on a size right by the size options and the Add to cart button. Jotly’s set-up guide recommends placing the button above Add to cart so customers see it before they buy. A button that’s hidden, or missing on some pages, is a chart nobody opens.

## When to use it

- **You want the simplest option:** above or below Add to cart.
- **You want exact control on an Online Store 2.0 theme:** the app block.
- **Your theme doesn’t support app blocks:** above, below or floating, or contact Jotly’s support.
- **You know some CSS:** a custom selector.
- **You’re styling the button itself:** see [part 4](/blog/shopify-size-chart-button-popup-settings).

## Shopify size chart button placement options

![Product page showing size chart button positions next to the size, above and below Add to cart, and floating, with a style panel](/blog/jotly/button-placement.webp)

*Image: Jotly App Store listing.*

All placement options live on Jotly’s settings page.

| Option | Setting name in the docs | Good to know |
| --- | --- | --- |
| Above Add to cart | **Above Add to cart button** | Works only if Add to cart is visible on the page |
| Below Add to cart | **Below Add to cart button** | Same condition as above |
| Anywhere on the page | **Add anywhere in your product page** | Uses the Jotly app block; Theme 2.0 only |
| Floating | **Floating** | Shown as a floating button on the product page |
| Custom placement | **Custom selector** | Needs a valid CSS selector; not recommended for non-technical users |
| Next to the size label | Listed on Jotly’s placement feature page | Essentials and above |

## How to put the size chart button above or below Add to cart

1. Go to Jotly’s settings page.
2. Click **Above Add to cart button** or **Below Add to cart button**.
3. Click **Save**.

Both options only work when the Add to cart button is visible on the page.

## How to add the size chart button anywhere on the product page

This uses the Jotly app block and is only supported on Theme 2.0 themes.

1. On the settings page, select **Add anywhere in your product page** and click **Save**.
2. Click the **Add Block** button that appears below that option.
3. In the theme customizer, drag the Jotly app block to where you want it. Jotly recommends just above Add to cart.
4. Click **Save** in the customizer.

To move it later, go to **Online Store › Themes**, click **Customize**, open a product page, drag the block and click **Save**. If your theme doesn’t support app blocks, the docs say to choose another option on the settings page or reach out to Jotly.

## How to add a floating size chart button

1. Go to the settings page.
2. Click **Floating**.
3. Click **Save**.

## How to use a custom placement

The docs flag this as **not recommended for non-technical users** and suggest knowing some CSS. If you don’t have technical help, they say Jotly’s support will help you set the button where you want it.

1. Go to the settings page and click **Custom selector**.
2. In the new field, enter a valid **CSS identifier** for the spot where the button should appear.
3. Click **Save**.
4. Check that the element exists on all your product pages.

If the selector already holds other elements, the Jotly button is added at the end. The right selector depends on your theme, which is why the docs point non-technical users to support instead.

## Next to the size label

Jotly’s placement feature page describes this as putting the button “right where customers choose a size,” included in the Essentials plan and above. The same page lists the anywhere option as supported on Online Store 2.0 themes, and custom placement as putting the button in a specific spot using CSS. Check the settings page for the option once you’re on Essentials.

**Plan note:** according to Jotly’s pricing page (December 2026), Essentials is $6.99 a month, with a 7-day free trial.

## Size chart button on non-product pages

Jotly can also put a size chart button, or the chart itself, on pages that aren’t product pages, such as your homepage or a size guide page. Its help article calls this a hidden feature: it’s off by default and turned on by Jotly’s support on request, by email or a support ticket from the Jotly admin.

Once support turns it on:

1. In the Shopify customizer, click **Pages** and pick the page template.
2. Click **Add Block** and choose the **“Jotly Size Chart Page”** app block, then drag it into place.
3. Select a product that has a size chart assigned to it directly. Jotly shows that product’s chart in place of the block.
4. To show the button instead of the chart, turn off **“Show Size Chart Inline”**.

Only charts assigned directly to a product work here; collection, tag, vendor and other rule-based charts don’t. You can add the block more than once on a page, with a different product in each.

## Good to know

- **Above and below Add to cart need a visible Add to cart button.** If a product hides it, pick another option.
- **Custom selectors fail quietly.** If the selector is missing on some product pages, the button won’t show there.
- **The app block needs Theme 2.0.** Older themes can use above, below or floating; Jotly’s guide also lists next to the size label for them.
- **Button still missing?** The docs suggest checking you saved in both Jotly and the theme customizer, that the product has a chart, that the app embed is on, and then clearing your browser cache.

## How Nora uses it now

Nora tried **Floating** on her phone, then went back to the app block above Add to cart, which kept the button close to where shoppers choose a size. She noted next to the size label as something to try if she moves to a paid plan. Next, she wanted the button and pop-up to look like the rest of her store, which is part 4.

## FAQ

### Where should the size chart button go on a Shopify product page?

Jotly’s set-up guide recommends just above the Add to cart button, so shoppers see it before they buy.

### Why can’t I place the button anywhere on the page?

The app block only works on Theme 2.0 themes. On other themes, use above, below or floating, or ask Jotly’s support.

### Can I put the button next to the size selector?

Yes, on the Essentials plan and above, according to Jotly’s placement feature page.

### What happens if my custom selector isn’t on every page?

The button won’t appear on product pages where that selector doesn’t exist.

### Does above Add to cart work on every product?

Only where the Add to cart button is visible on the page.

**Next:** [Customize Your Shopify Size Chart Button and Pop-Up](/blog/shopify-size-chart-button-popup-settings).
