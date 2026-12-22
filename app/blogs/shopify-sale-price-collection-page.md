---
title: "Sale Price Not Showing on Collection Pages? Fix It"
description: "Sale price not showing on collection page in Shopify? Check variant compare-at prices, automatic discounts, live pricing, markets and caching, in that order."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Live Pricing", "Compare-at Price", "Troubleshooting"]
keywords: ["sale price not showing on collection page shopify", "shopify compare at price not showing", "automatic discount not showing on collection page", "shopify strikethrough price collection page"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-sale-price-collection-page.webp"
    alt: "Poster reading “Sale price missing?” beside a checklist: compare-at – shows; automatic – hidden; live prices – turn on; link sale – link only"
---

A sale price not showing on a collection page in Shopify usually has one of two causes: the product’s variants have mismatched compare-at prices, or the sale is a discount, which Shopify applies in the cart rather than on the product card. Find out which kind of sale you’re running, and the fix follows.

This guide covers both, then custom product cards, campaign types, markets and caching. For discounts, we use Hype Discounts as the example app.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield marked down three holiday blends at Ridgeline Roasters. She lowered each price and filled in the old one as the compare-at price. Two blends showed a struck-through price in the collection. The third, sold in three bag sizes, looked full price there, yet its product page showed the sale.

The same week, her automatic 15% off mugs didn’t show on any product card at all. She assumed both were one theme bug. They were two separate problems.

## Find your cause first

| What you see | Likely cause | Go to |
| --- | --- | --- |
| Sale shows on the product page, not in the collection | Variants have mismatched compare-at prices | Fix 1 |
| Sale shows only in the cart or at checkout | It’s a discount, not a sale price | Fix 2 |
| Live pricing works on product pages, not on cards | The rule for product cards doesn’t match your theme | Fix 3 |
| You see the sale price, other shoppers don’t | Code, link or market targeting | Fix 4 |
| You just saved the change | Caching | Fix 5 |

## Fix 1: Compare-at price not showing on the collection page

A product card has one price area for every variant. Shopify’s [sale price guide](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing) says a collection page won’t display the product as on sale if its variants have inconsistent compare-at prices. The product page still looks right because it shows the selected variant.

Inconsistent can mean some variants are empty, some are set to 0.00, or the values differ from one variant to the next.

1. In your Shopify admin, go to **Products** and click the product.
2. In the **Variants** section, check the compare-at price of every variant.
3. Make each compare-at price higher than that variant’s price, or clear the field on all of them.
4. Click **Save** and reload the collection.

Two details matter:

- **Zero isn’t empty.** Shopify says a compare-at price of 0.00 isn’t the same as a blank one. Clear the field completely.
- **The compare-at price must be the higher number.** If it’s equal to or below the price, there’s no sale to show.

If every variant is right and the card still looks plain, check your theme. Shopify says the theme controls whether and where sale prices appear. Look for sale price options in its settings, or ask its developer.

## Fix 2: Automatic discount not showing on product cards

An automatic discount doesn’t change the product’s price. It applies [in the cart and at checkout](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts). So the card keeps the full price, and nothing is broken.

Shopify’s [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) says that to show discount savings as crossed-out prices on product and collection pages, you need a third-party discount app or a custom solution from a Shopify Partner. That leaves two routes:

- **Use a real sale price.** Lower the price and set the compare-at price. It needs no app, but you change the prices back yourself.
- **Keep the discount and show it with an app.** Hype Discounts calls this [live pricing](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88). It shows the campaign price on product, collection and home pages with the original struck through.

Don’t do both on the same products by accident. A discount comes off the price you’ve already lowered, so shoppers get two reductions.

If you pick live pricing, our guide to [showing discount prices on product pages](/blog/shopify-show-sale-price-product-page) has the full set-up. If you’ve already set it up, check these first:

1. The campaign is **Active** and shows a **Live pricing** badge on **Home** in Hype.
2. The **Hype: Discounts** app embed is on.
3. **Settings** points at your published theme, under **Theme**.
4. No second automatic campaign has live pricing. Only one can, and enabling it on another turns it off on the first.

## Fix 3: Live price works on product pages, not on cards

Product pages and product cards use different rules. If one works and the other doesn’t, the card rule probably doesn’t match your theme. This is common after a redesign or with custom cards.

Test it without touching a campaign:

1. Open a collection page on your store.
2. Add `?hype-dynamic-price-test=20` to the end of its URL. If the address already has a `?`, use `&` instead.
3. Look at the cards. Hype’s [custom theme page](https://discount-docs.usehype.com/docs/show-live-prices-on-a-custom-theme-17fe1755-24e9-4b3b-b9b6-02667aceb877) says a price that doesn’t change means its rule doesn’t match.

If the cards don’t change, run **Auto set-up with AI** again from **Settings**. If that can’t find them, you or a developer can write a `product-card` rule. Each card needs a link to the product or a `data-product-handle` attribute, or Hype can’t tell which product it is. The rule format is in our [custom theme guide](/blog/shopify-live-prices-custom-theme).

Keep a copy of any rules you wrote by hand, because the automatic set-up replaces them.

One limit to expect: a card always shows the product’s own price, while the product page follows the selected variant. The two can differ on a product with several sizes.

## Fix 4: You see the sale, your shoppers don’t

Who sees a live price depends on the campaign type:

- **Automatic:** every visitor in the campaign’s target markets.
- **Discount code:** only shoppers who have the code on their cart.
- **Link:** only visitors who came through the link, for the rest of their session.

So a link campaign that looks fine in your own browser shows full prices to someone who walks in through Google. That’s by design. For a sale everyone should see in the collection, use an automatic campaign.

Markets can cause the same confusion. [Customers in a market you leave out](https://discount-docs.usehype.com/docs/target-markets-and-currencies-832a465a-ce8a-4970-875b-483a26c69773) don’t get the discount. Click **Edit** next to **Target markets** in the campaign’s **Discount** step to check.

Ordinary sale prices have a market catch too. Shopify notes that fixed prices override the prices and compare-at prices in your admin. If a market has fixed prices, your markdown may not reach it. Shopify says to import a CSV file to create fixed sale prices for international markets.

## Fix 5: The old price is cached

Changes saved in Hype usually show within a few minutes and [can take up to 10](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949). To skip the wait, open **Settings**, click **Clear Cache** under **Cache**, then reload the collection in a private window.

If it still shows the full price after that, waiting longer won’t help. Check for a draft campaign, a future start date, or edits made to a theme that isn’t published.

## How Dana handles it now

The third blend’s largest bag had a compare-at price of 0.00 left over from an import. Dana set proper compare-at prices on all three sizes, and the collection showed the sale.

For the mugs, she turned on live pricing for the automatic campaign and tested the collection page with the test value before telling anyone about the sale.

Now she checks every sale the same way: the collection page, one product page and the cart, in a private window.

For the strikethrough price Shopify gives you, see [compare-at price explained](/blog/shopify-compare-at-price-guide).

Full price in the search bar too? See [sale prices missing from search results](/blog/shopify-sale-price-search-results).

## FAQ

### Why does my sale price show on the product page but not the collection page?

Usually because the variants have different, empty or zero compare-at prices. Make them consistent, with each one higher than its variant’s price.

### Can Shopify show an automatic discount on collection pages without an app?

Not by itself. Shopify says you need a third-party discount app or custom work from a Shopify Partner. Without either, use a lower price with a compare-at price.

### Why is my sale price missing in one country?

Check whether that market has fixed prices, which override your admin prices. If you use a Hype campaign, check its **Target markets** too.

### Why does the collection page show a different sale price from the product page?

With live pricing, cards show the product’s own price, while the product page follows the selected variant. Products with several sizes or options can show two figures.

### Does the sale price on the card change what customers pay?

With a real sale price, yes: it’s the product’s price. With live pricing, the card is display only, and the discount is applied in the cart. Minimums and customer eligibility aren’t checked on the card.

**Related:** [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page) · [Show Live Discount Prices on a Custom Shopify Theme](/blog/shopify-live-prices-custom-theme) · [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code)
