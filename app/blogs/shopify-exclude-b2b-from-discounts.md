---
title: "Keep Retail Discounts Off Your B2B Customers"
description: "How to exclude B2B customers from a discount on Shopify: why retail sales reach company buyers by default, what Shopify can limit, and the setting in Hype."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "B2B", "Customer Eligibility"]
keywords: ["exclude b2b customers from discount shopify", "shopify b2b discounts", "shopify wholesale customers getting retail discount", "shopify discount only for b2b customers"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-exclude-b2b-from-discounts.webp"
    alt: "Poster reading “Keep B2B out of sales” beside a checklist: retail – sale price; B2B – catalog price; setting – excluded; test – company login"
---

To exclude B2B customers from a discount on Shopify, you need to say so on the discount. In a store that sells to both, Shopify’s discounts reach company buyers by default. Its eligibility settings let you choose who gets a discount, but its help pages don’t describe an “everyone except B2B” option. Some discount apps have one.

This guide covers what Shopify does on its own, the setting in Hype Discounts, and what a signed-out wholesale buyer sees.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells Ridgeline Roasters coffee to shoppers and to a few local cafés from one Shopify store. The cafés have a catalog priced 30% below retail. In December she ran an automatic 20% off for the public.

Then a café’s order came in with the sale on top of its wholesale prices. The café hadn’t done anything odd. It had signed in and ordered as usual.

## Why do B2B customers get your retail discount?

Because Shopify treats them as customers like any other. Its [B2B discounts page](https://help.shopify.com/en/manual/b2b/catalogs/discounts) says existing discounts in a blended store, one that sells to both retail and business customers, apply to both by default.

A catalog doesn’t prevent it. A catalog sets the price a company sees. A discount then comes off that price. This example is illustrative:

| | Retail shopper | Café with a 30% catalog |
| --- | --- | --- |
| Price of a $24 bag | $24.00 | $16.80 |
| After 20% off | $19.20 | $13.44 |
| Total below the $24 price | 20% | 44% |

If the bag costs you $9, the café order went from $7.80 of gross profit per bag to $4.44.

## What Shopify’s own settings can do

A Shopify discount’s **Eligibility** section offers four choices, listed on the [managing discounts page](https://help.shopify.com/en/manual/discounts/managing-discounts). A discount can use only one of them.

| Eligibility | Does it keep B2B buyers out? |
| --- | --- |
| **All customers** | No. It covers retail and B2B |
| **Markets** | You pick from B2B, region and retail location markets. Shopify documents this for making a discount available *only* to B2B |
| **Customer segments** | Only if the segment leaves those customers out |
| **Specific customers** | Yes, but you must list everyone who qualifies |

Two cautions:

- **Segments miss first-time shoppers.** Shopify says a new customer isn’t in a segment until after their first order. That rules segments out for most public sales.
- **Don’t assume a region market leaves B2B out.** We couldn’t find a Shopify page that says how a discount limited to a region, such as the United States, treats a company buyer there. Test it with a company login before you rely on it.

There’s also a structural fix. In a dedicated B2B store, [discounts apply only to B2B customers](https://help.shopify.com/en/manual/b2b/getting-started/store-type), so a retail sale in your other store can’t reach them. It’s a lot of work for one discount, though.

## How to exclude B2B customers from a discount in Hype

Hype Discounts has the setting on every campaign:

1. Open the campaign and go to **Common settings**.
2. Find **Customer eligibility**.
3. Under **B2B customers**, choose **Excluded**.
4. Click **Save**.
5. Repeat for each campaign that companies shouldn’t get.

| B2B customers | Who gets the campaign |
| --- | --- |
| **Included** (the default) | Retail and company buyers |
| **Excluded** | Everyone except customers buying for a company |
| **Only B2B customers** | Customers buying for a company |

[Common settings](https://discount-docs.usehype.com/docs/common-settings-b5b9d5a8-7340-4566-9273-3fe00e724e52) apply to every discount in the campaign. If companies should get the free shipping but not the 20% off, those need to be two campaigns.

### Why isn’t there a B2B market to untick?

You might look for this under **Target markets**. Hype lists only region markets there; its docs say [B2B and POS markets can’t be targeted](https://discount-docs.usehype.com/docs/target-markets-and-currencies-832a465a-ce8a-4970-875b-483a26c69773). **B2B customers** is the setting to use.

It only controls Hype’s own campaigns. A discount you made in Shopify, or in another app, still follows its own rules. Go through your active discounts and check each one.

## What B2B buyers see on the product page

Keeping the discount out of the cart is one job. Keeping the sale price off the page is another.

- **Live pricing.** Hype’s [live pricing page](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88) says it doesn’t check **Customer eligibility**. So a company buyer may see a sale price they won’t get at checkout.
- **SSR live pricing.** This version, in beta, sits in your theme’s code and [does follow the B2B customers setting](https://discount-docs.usehype.com/docs/ssr-live-pricing-316a2238-39b8-4ec4-a258-5194783ba49c). It needs a theme edit and an automatic campaign with a Multi Products Discount.
- **Announcement bars and banners.** Look at these while signed in as a company. If the message could confuse a wholesale buyer, add a few words: “Retail orders only.”

If you have wholesale customers and use live pricing, check a product page both ways before the sale starts.

## The signed-out buyer

Shopify says only [logged-in B2B customers](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts) can access B2B pricing. Until someone signs in, your store treats them as a retail shopper. That has two effects:

- A café owner browsing signed out sees retail prices and the public sale. After signing in, the prices switch to their catalog and the sale goes away.
- A café owner who checks out signed out is placing a retail order, at retail prices, with the retail discount.

The second case usually isn’t a loss, because retail prices with 20% off are still above a 30% catalog. It becomes one if your sale is deeper than your wholesale discount. During a 40% sale, signing out would be cheaper for them. Compare the two numbers before you set the sale.

Hype’s **Logged-in customers only** setting would close that gap, but it also makes every retail shopper sign in. For most public sales, that costs more than it saves.

## Test it with a company login

1. In Shopify, set up a test company with an email address you can open. Customers sign in with their email and a one-time code.
2. Give the test company the same catalog as your real buyers.
3. In a private window, add a sale product while signed out. The discount should apply.
4. Sign in as the company and rebuild the cart. You should see the catalog price and no discount.
5. Go to checkout, read the totals, and leave before paying.

If the discount still shows in step 4, look at its name on the cart line. It may be a Shopify discount or another campaign.

## A discount only for B2B customers

The reverse is simple. In Hype, choose **Only B2B customers**. In Shopify, create a B2B market and assign it under the discount’s **Eligibility**.

For lasting wholesale terms, a catalog is usually the better tool. It holds the prices, plus quantity rules and price breaks. See our guide to [order minimums and purchase limits](/blog/shopify-order-minimums-purchase-limits).

## How Dana handles it now

Dana set **B2B customers** to **Excluded** on the holiday campaign and tested it with a company she’d made for herself. The catalog price stayed and the 20% was gone. She also found an old Shopify code open to all customers, and deactivated it.

When she copies a campaign now, she checks that setting first. She also keeps public sales shallower than her wholesale discount.

Still setting up wholesale? See [three ways to give a wholesale discount](/blog/shopify-wholesale-discount-small-store).

## FAQ

### Do Shopify discounts apply to B2B customers?

Yes, by default. In a store that sells to both groups, existing discounts apply to retail and B2B customers unless you limit them.

### Can I exclude wholesale customers from a discount code?

In Hype Discounts, yes: set **B2B customers** to **Excluded** on the code campaign. Shopify’s own eligibility settings choose who’s included instead.

### What if my wholesale customers aren’t set up as companies?

Then the B2B setting won’t recognize them. It looks at customers buying for a company. If you tag wholesale customers instead, build a customer segment, and remember that segments miss first-time shoppers.

### Does a discount come off the wholesale price or the retail price?

A B2B customer buys at their catalog price, so a discount that applies to them comes off that price.

### Can I run a sale for one company only?

In Shopify, assign a B2B market that contains that company’s location to the discount. Hype’s B2B setting covers all companies at once.

**Related:** [Discount Applying to Excluded Products? Fix It](/blog/shopify-discount-applying-to-excluded-products) · [Set Order Minimums and Purchase Limits on Shopify](/blog/shopify-order-minimums-purchase-limits) · [Pre-Orders and Restock Alerts for B2B, POS and Markets](/blog/shopify-preorder-b2b-pos-markets) · [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page)
