---
title: "Show Shopify Discount Prices on Product Pages"
description: "Part 11 of our Black Friday discounts series: show the sale price on Shopify product pages with Hype’s live pricing, who sees it, and the catches to know."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Live Pricing", "Tutorial"]
keywords: ["shopify show sale price on product page", "shopify show automatic discount price on product page", "shopify sale price not showing", "shopify compare at price", "Hype Discounts live pricing"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-show-sale-price-product-page.webp"
    alt: "Poster-style cover: “Show the sale before the cart” in red beside a product price of $24.00 struck through to $19.20."
---

If you want Shopify to show the sale price on the product page, an automatic discount alone won’t do it: the price only drops in the cart. Hype Discounts has a feature called live pricing that puts the discounted price on the page, with the original struck through.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 11 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 10](/blog/shopify-combine-multiple-discounts), Dana checked which of her discounts combine and which don’t.

Her automatic sale, 20% off beans and 10% off gear, worked at checkout. But when Marcus opened the house blend on his phone, the product page still showed the full price.

She decided the sale price had to be on the product, collection and home pages, not just in the cart.

## Why it matters for BFCM

During Black Friday, shoppers compare prices fast. If the product page shows the full price, the discount is invisible until the cart. Live pricing changes only what shoppers see on your store; the discount itself still applies in the cart and at checkout.

## When to use it

- **You run a percentage sale on Order Discount, Multi Products Discount or Volume Discount:** live pricing is the right tool, including in a campaign with several discounts.
- **You want a line of text, not a new price:** use a product-page Banner ([part 12](/blog/shopify-black-friday-announcement-bar)).
- **Your offer is a gift or a cart ladder:** Hype’s docs list live pricing for Order Discount, Multi Products Discount and Volume Discount. Gift with Purchase and Cart Goals aren’t on that list, so show those offers with blocks ([part 6](/blog/shopify-free-gift-with-purchase), [part 8](/blog/shopify-tiered-discount-spend-more-save-more)).

![Hype Discounts live pricing on a Shopify product page, with the original price struck through](/blog/hype/live-sale-prices.webp)

*Image: Hype Discounts App Store listing.*

## How to show the sale price on Shopify product pages

Live pricing needs the Hype: Discounts app embed ([part 2](/blog/shopify-automatic-discount-vs-code)).

1. Go to **Settings** in Hype.
2. Turn on the **Live storefront prices** switch and click **Save**.
3. Click **Auto set-up with AI**, then click **Open my store**. Your store opens in a new tab.
4. Keep that tab open. It moves through a few pages on its own and tells you when the set-up is done.
5. Open an active campaign’s three-dot menu on **Home** and click **Enable live pricing**.
6. Pick a discount under **Apply live pricing to**, if shown.
7. Click **Enable**. The campaign shows a **Live pricing** badge.
8. Go back to **Settings**, click **Test Live pricing**, enter a **Test Value** and click **Preview Theme**. Your store opens with that percentage off every product.

If your store has a password, enter it in the new tab, then go back to Hype and click **Open my store again**. If the set-up fails, click **Retry with AI**. **Auto set-up with AI** isn’t available on Shopify partner development stores ([docs](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88)).

## Who sees the discounted price?

| Campaign | Who sees it |
| --- | --- |
| Automatic | Every visitor in the campaign’s target markets |
| Discount code | Shoppers who have the code on their cart |
| Link | Visitors who came through the link, for the rest of their session |

## The catches to know before Black Friday

- **Only one automatic campaign can have live pricing.** Enabling it on a second turns it off on the first.
- **Fixed amounts come off every product in full.** A “$10 off your order” Order Discount shows a $30 product at $20. Use a percentage, or click **Disable live pricing**.
- **Minimums aren’t checked.** Live pricing doesn’t check **Minimum purchase requirements** or **Customer eligibility**, so a shopper can see a price they won’t get at checkout.
- **Once per order on a Multi Products Discount:** live pricing only works as expected when one product is eligible.
- **One discount only.** Live pricing shows the price from one Hype discount, so the final cart price can be lower than the one on the product page.
- **A theme change needs a new set-up.** If Hype shows **Pricing schema differs from your current theme settings**, the theme under **Theme** changed. Run the set-up again.
- **Duplicates don’t copy it.** A duplicated campaign doesn’t keep live pricing, so turn it on again on your Cyber Monday copy ([part 3](/blog/shopify-schedule-black-friday-sale)).
- **India has a “prior price” rule from January 1, 2027.** [Amended e-commerce rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759) define it as the lowest price you offered in the 30 days before announcing the reduction. Check that the struck-through price fits.

## Why the original price flashes first

Live pricing changes the price in the browser after your theme draws the page, so shoppers can see the original price for a moment as the page loads.

**SSR live pricing** (in beta) avoids this by putting the discounted price in your theme’s code. At a high level:

- It needs an active, automatic campaign with a Multi Products Discount, and a one-time theme edit by you or your Shopify developer.
- You turn it on from the campaign’s three-dot menu on **Home** with **Enable SSR live pricing (Beta)**.
- You duplicate your theme, paste a Liquid snippet from the docs into the file that sets the price (in Dawn, `snippets/price.liquid`), add a `data-hype-ssr` attribute around the price, preview the copy and publish it.

The full snippet is in [Hype’s docs](https://discount-docs.usehype.com/). Only one automatic campaign can have SSR live pricing. Both kinds can be on together, for example when an app draws some prices, such as search results, that the theme code can’t reach. Hype shows a warning about overlap when you do. Live pricing skips prices marked `data-hype-ssr`, so point its rules only at the prices the app draws ([docs](https://discount-docs.usehype.com/docs/ssr-live-pricing-316a2238-39b8-4ec4-a258-5194783ba49c)).

## What if the AI set-up can’t find your prices?

On a custom theme, you can write the rules yourself under **Edit Selectors** in **Settings**. Each rule pairs a CSS selector for your theme’s price element with the HTML that replaces it, using variables such as `{{ price }}` and `{{ discountedPrice }}`. To test one page, add `?hype-dynamic-price-test=20` to its URL. Running **Auto set-up with AI** again replaces your rules, so keep a copy.

## Why does Google Shopping still show the full price?

Google reads prices from your Shopify catalog, and live pricing only changes what shoppers see on your store. Meta and Instagram feeds work the same way. The docs give three options:

1. Create a promotion in Google Merchant Center with the same wording and dates as your campaign.
2. Set a lower price in Shopify, with the old price in **Compare-at price**, if the feed must show the lower number.
3. If you do that, remove those products from your campaigns, or they’re discounted twice.

For the checks to run, see [fixing a Google Shopping price mismatch](/blog/google-shopping-price-mismatch-shopify-discount).

## How Dana uses it now

Dana ran **Auto set-up with AI**, enabled live pricing on her automatic sale, and previewed it with a test value of 20. Her bags now show the struck-through price on the collection page. Next, she wanted a message at the top of every page saying the sale was on, which is part 12.

If the price is right on the product page but not in the grid, see [sale price not showing on collection pages](/blog/shopify-sale-price-collection-page).

Selling in India? Read the [e-commerce rules from January 2027](/blog/ecommerce-rules-2027-shopify-india) before your next sale.

For the price field itself, see [the compare-at price guide](/blog/shopify-compare-at-price-guide).

## FAQ

### Why is my Shopify sale price not showing on the product page?

A discount applies in the cart, not on the product page. Turn on live pricing for the campaign, and check that the campaign is active and the app embed is on.

### Can I show the automatic discount price on Shopify collection pages?

Yes. Live pricing shows the campaign price on product, collection and home pages, with the original price struck through.

### Do I need to change the compare-at price for a Black Friday sale?

Not for your store, since live pricing shows the struck-through price. Only if a feed must show the lower number.

### Can two Hype campaigns have live pricing at once?

Only one automatic campaign can. Enabling it on a second turns it off on the first.

**Next:** [Shopify Black Friday Announcement Bar and Sale Banners](/blog/shopify-black-friday-announcement-bar).
