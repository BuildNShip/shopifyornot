---
title: "Google Shopping Price Mismatch From a Shopify Discount?"
description: "Google Merchant Center price mismatch on Shopify after a sale? See why discounts don’t reach the feed, which sale type to use, and how to clear the warning."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Google Shopping", "Merchant Center", "Discounts", "Compare-at Price", "Hype Discounts"]
keywords: ["google merchant center price mismatch shopify", "google shopping sale price shopify", "mismatched product price merchant center", "shopify compare at price google shopping"]
readingTime: "7 min read"
cover:
    url: "/blog/google-shopping-price-mismatch-shopify-discount.webp"
    alt: "Poster reading “Google price mismatch?” beside a checklist: ad – $40; product page – $40; checkout – $32; use – sale price"
---

A Google Merchant Center price mismatch on Shopify means the price Google has on file differs from the one it found on your product page. A discount can expose that gap, because Shopify discounts apply in the cart and never change the product’s price, which is what your feed sends.

The fix is to pick the right kind of sale. For a lower price in your ads, use Shopify’s sale price. For a discount at checkout, send it to Google as a promotion.

**Steps checked against Google Merchant Center Help, Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs Ridgeline Roasters, a US coffee store, and advertises her brewing gear on Google Shopping. For a week-long sale she set up an automatic 20% discount on drippers, and used an app to show the lower price on her product pages. A $50 dripper now read $40, with $50 crossed out.

Two things bothered her. Her ads still said $50. And Merchant Center listed several drippers under **Needs attention** for a mismatched price.

## The three prices Google compares

| Price | Where it comes from |
| --- | --- |
| **Feed price** | Your Shopify product price, synced to Merchant Center |
| **Page price** | What the product page shows in its HTML |
| **Structured data price** | A hidden block in your page’s code that tells Google the price |

Google’s [mismatched price guide](https://support.google.com/merchants/answer/12159029) says Googlebot compares your submitted price with the landing page or its structured data. When they differ, the product may be disapproved. If mismatches continue, Google says they can lead to an account suspension, so don’t leave the warning until the sale ends.

## How each Shopify sale type looks to Google

| Sale type | Changes the feed price? | What Google can show |
| --- | --- | --- |
| Lower **Price** with a **Compare-at price** | Yes | Sale price, sometimes with the old price beside it |
| Automatic discount | No | Full price, plus a promotion if you sync one |
| Discount code | No | Full price, plus a promotion if you sync one |
| Discount with app-displayed prices on the page | No | Full price, and possibly a mismatch |

An ordinary automatic discount rarely causes a mismatch alone: the feed and page both say $50. Trouble starts when **the page changes and the feed doesn’t**.

## Why app-displayed prices are a risk

Some discount apps show the reduced price on product pages. Hype Discounts calls this live pricing. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

[Hype’s FAQ](https://discount-docs.usehype.com/docs/hype-discounts-faq-69651a06-2923-49b6-a88c-a39762958854) is clear that Google reads prices from your Shopify catalog, so live pricing changes only what shoppers see on your store.

Google’s rules explain the risk on the other side:

- It wants prices in the page’s HTML and says prices [added by JavaScript](https://support.google.com/merchants/answer/12159029) after the page loads trigger an error.
- It lists a crossed-out price on the page [with no sale price in the feed](https://support.google.com/merchants/answer/15621352) as a cause of its strikethrough mismatch warning. A strikethrough added by JavaScript is another.

Putting the discounted price straight into the theme’s code, as Hype’s [SSR live pricing](https://discount-docs.usehype.com/docs/ssr-live-pricing-316a2238-39b8-4ec4-a258-5194783ba49c) does, removes the JavaScript but not the gap. The page would say $40 while the feed says $50. That’s our reading of Google’s rules, not a statement from either company, so check one product in Merchant Center before you switch it on for all.

## Which sale should you run with Shopping ads?

- **Everyone gets the same lower price:** change the product’s price and use the compare-at price. This is the safest choice for advertised products.
- **You want “20% off with code” beside the ad:** keep the price and sync the discount as a promotion.
- **Buy X get Y or free shipping:** the price doesn’t change, and Google’s Shopify sync doesn’t support either one.
- **Only some customers get it:** don’t show the lower price to everyone. Google allows a discounted price in the feed only when every user can get it and the page displays it clearly.

## Fix 1: Use a real sale price

1. In Shopify, go to **Products** and open the product.
2. Under **Pricing**, enter the original price in **Compare-at price** and the sale price in **Price**.
3. Do the same for every variant, then click **Save**.
4. In the Google & YouTube app, check that automatic product sync is on.
5. Remove those products from any discount that’s still running, or shoppers get both reductions.

Google’s page on [syncing Shopify sales](https://support.google.com/merchants/answer/15474557) says the new price reaches Google within 24 hours. Start the sale a day before you raise your ad budget.

When the sale ends, put the old price back and clear the compare-at price. An expired sale that’s still in one place and not the other is another mismatch.

## Fix 2: Send the discount as a promotion

A promotion is an offer shown with your listing. The listed price stays at $50.

1. In Shopify, go to **Discounts** and open the discount.
2. In **Sales channels**, click **Manage**.
3. Select **Google & YouTube** and click **Done**.
4. Check the promotion’s status in Merchant Center.

Google sets limits on what syncs:

- Fixed amount or percentage discounts on products, variants or collections qualify.
- Automatic discounts are currently eligible in the US only.
- The discount needs an end date, and a start date no more than six months old.
- Free shipping, Buy X get Y and discounts for specific customers aren’t supported.

If yours doesn’t qualify, or it comes from an app, create the promotion in Merchant Center yourself. Hype’s FAQ suggests using the same wording and dates as your campaign.

## Clear the mismatch warning

1. In Merchant Center, open **Products** and select **Needs attention**.
2. Filter by the price issue and pick one product.
3. Compare its submitted price with your product page, in a private window with no code applied.
4. Run the page through Google’s [Rich Results Test](https://search.google.com/test/rich-results). Look at **price** and **priceCurrency**.
5. Correct whichever one is wrong: the feed, the page or the structured data.
6. Request a website check. Google says a review can take up to 12 hours.

**If the submitted price is old,** the page changed first and the feed is behind. Wait for the sync, or turn automatic product sync off and on in the Google & YouTube app.

**If only shoppers abroad see another price,** check the currency. A page that shows a converted price while its structured data has your base currency fails the same test.

Google also has **Automations** that update a price from your page. They’re on by default and help with the odd delay. Google says [they don’t replace](https://support.google.com/merchants/answer/3246284) keeping the feed current.

## How Dana handles it now

Dana turned off the app-displayed prices on her drippers and took them out of the automatic discount. She set each dripper’s price to $40 with a compare-at price of $50. The next day the feed, page and ad all agreed, and she requested a review for the flagged products.

Now she sorts each sale before it starts. Advertised products get a real sale price. Products she doesn’t advertise can use an automatic discount, with or without prices shown by an app. She keeps a list of both, and checks one dripper in Merchant Center on the first and last day of each sale.

## FAQ

### Why does Google Shopping show the full price when my store has a sale?

Your sale is probably a discount. It applies in the cart, so the product’s price in the feed hasn’t changed. Use a lower price with a compare-at price, or sync the discount as a promotion.

### Do automatic discounts cause a price mismatch?

Not usually. The feed and product page both show the full price. The risk comes when something displays the discounted price on the page while the feed keeps the original.

### How long does Google take to update a Shopify price?

Google says up to 24 hours after you save the change in Shopify, with automatic product sync on.

### Can I put the discount code price in my feed?

Only if every shopper can use the discount and the reduced price is clearly shown on the landing page. For most codes, a promotion is the better fit.

### Can a price mismatch get my account suspended?

Google says mismatched prices may lead to a suspension. Fix the product data or page first, then request a review.

**Related:** [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page) · [Sale Price Not Showing on Collection Pages? Fix It](/blog/shopify-sale-price-collection-page) · [Shopify Purchases Missing in Google Ads or Meta](/blog/shopify-purchase-tracking-google-ads-meta) · [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code)
