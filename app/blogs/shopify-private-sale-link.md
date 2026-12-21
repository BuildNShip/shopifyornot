---
title: "Run a Private Sale on Shopify With a Secret Link"
description: "Run a private sale on Shopify with a secret link: who sees the sale prices, where the link should land, how to limit leaks and how to end the sale cleanly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Private Sale", "Discount Codes", "Discounts", "Tutorial"]
keywords: ["private sale shopify", "shopify secret sale link", "shopify discount link", "shopify vip sale"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-private-sale-link.webp"
    alt: "Poster reading “Private sale link” beside a checklist: with the link – sale price; without it – full price; share – email or sms; end – turn it off"
---

To run a private sale on Shopify, send your chosen customers a link that applies a discount code, and limit that code so it’s no use to anyone else. The link keeps the offer out of sight, but it isn’t a lock: anyone who gets it can open it, so the real protection is in the discount’s eligibility, usage limits and end date.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs and the Shopify Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

In January, Dana Whitfield had holiday tins of coffee left at Ridgeline Roasters. She wanted to offer them at 30% off to her repeat customers only, without the sale appearing on her homepage.

She made a link and opened the product page in another tab to check it. The tins were still full price. Was the sale broken, or was that how it should look to everyone else?

## Choose how private it needs to be

| Method | What it does | What it doesn’t do |
| --- | --- | --- |
| Shopify’s shareable discount link | Applies the code to the shopper’s cart | Stop someone passing the link on |
| A customer segment on the discount | Limits who can use the code | Hide the offer |
| An **Unlisted** product | Hides the product from your collections, search and search engines | Discount it, or block someone who has its URL |
| A Hype link campaign | Applies the code, and can show sale prices while the visitor browses | Bypass the campaign’s other rules |

You can use more than one. A link plus a segment is the strongest simple setup.

### Start with Shopify’s own link

You may not need an app. Create and save a discount code, open it under **Discounts**, click **Promote**, then **Get a shareable link**. Shopify’s [managing discounts page](https://help.shopify.com/en/manual/discounts/managing-discounts) says the link can open your home page, a collection or a product.

To send people somewhere else, edit the link by hand:

```
/discount/CODE?redirect=/collections/fresh-finds
```

The discount is saved to the shopper’s cart and browser. It comes off in the cart and at checkout, so don’t expect the product page to show the lower price. If you want the sale price on the page, that’s where an app comes in.

### Unlisted products

Set a product’s status to **Unlisted** and Shopify says it can be reached [only with its direct URL](https://help.shopify.com/en/manual/products/product-status). It suits a product that only your private list should know about.

Two cautions. Unlisted products don’t show on Shopify-powered collection pages, so you can’t gather them into a private collection; link to each product instead. And a third-party search or recommendations app that doesn’t support the status may still display them.

## Set up a private sale link on Shopify with Hype

1. Check that the **Hype: Discounts** app embed is on in your live theme. [A link needs it](https://discount-docs.usehype.com/docs/automatic-code-and-link-campaigns-eafd70e7-62ba-4896-9668-141446d5ddf8).
2. Click **Create New Campaign**, name it and pick a discount type.
3. Choose **Link campaign**. Under **URL for this link campaign**, click **Auto-generate** rather than typing something guessable, then click **Save**.
4. On **Common settings**, click **Generate random code**.
5. Set who can use it under **Customer eligibility**, the limits under **Maximum discount rules**, and tick **Set end date** under **Active dates**. Click **Save**.
6. On the **Discount** step, choose the products, the value and **Target markets**, then click **Save**.
7. Copy the link from the campaign’s summary page, which also has a QR code.

The slug works on any page of your store, so you decide where people land:

```
https://your-store.com/collections/holiday-tins?hypecampaign=your-slug
```

## Who sees the sale prices?

Only visitors who came through the link, and only if you’ve turned on live pricing. Hype’s [pricing page](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88) says a link campaign’s prices show to visitors who came through the link, for the rest of their session.

So full price in an ordinary tab is correct. To check the sale as a customer would:

1. Finish the one-time live pricing set-up in Hype’s **Settings**.
2. On **Home**, open the campaign’s three-dot menu and click **Enable live pricing**.
3. Open a private browser window and paste in the full link.
4. Browse to a sale product, add it and go as far as checkout.
5. Open a second private window without the link. You should see full prices.

Someone who comes back another day should open the link again. Say so in your email: “Use this link each time you visit.”

One mismatch to avoid: live pricing doesn’t check **Customer eligibility** or **Minimum purchase requirements**. A person outside your segment who opens the link can see a price they won’t get at checkout. The code still refuses them, but expect a confused email or two.

For setting up the prices themselves, see [show Shopify discount prices on product pages](/blog/shopify-show-sale-price-product-page).

## Pick the landing page

- **A collection** works well for several products. Leaving it out of your menu makes it harder to stumble on, but it’s still a public page at full price.
- **A product page** suits one item, including an unlisted one.
- **A page with the story of the sale** gives you room for the rules. Shopify explains [how to hide a page from search engines](https://help.shopify.com/en/manual/promoting-marketing/seo/hide-a-page-from-search-engines).

Don’t put the discount code or the link in text on that page. Test the exact URL you’ll send, including after your email tool has added its tracking.

## Check your markets

Each discount in a Hype campaign has its own [**Target markets**](https://discount-docs.usehype.com/docs/target-markets-and-currencies-832a465a-ce8a-4970-875b-483a26c69773). Customers in a market you leave out don’t get the discount or see its blocks, even with the link. A percentage is the same everywhere; a fixed amount converts at checkout unless you set one for that market.

## When the link leaks

Assume it will. Hype’s docs are clear that anyone with the code can enter it at checkout without the link, so limit the code itself:

- **Choose segments or specific customers** under **Customer eligibility**. The segment must already exist in Shopify.
- **Turn on Logged-in customers only** if your customers are used to signing in.
- **Tick Limit to one use per customer,** and add a total cap close to the number of people you invited.

If orders climb past your list size, disable the campaign and send a new code to the right people. Our [discount code leaks guide](/blog/shopify-discount-code-leaks) has the full response plan.

## End the sale cleanly

With an end date set, the campaign moves to **Expired** on its own. Check the time, because Hype uses your computer’s time zone, not your store’s. To stop early, open the campaign’s three-dot menu and click **Disable Campaign**, then **Disable**. Changes can take a few minutes to show.

Then open the link in a private window to confirm prices are back to normal, and set any unlisted sale products to **Draft** if you’re done selling them.

## How Dana handles it now

Dana’s sale wasn’t broken: she’d opened the page without the link. In a private window, the link showed the tins at 30% off.

She limited the code to a segment of repeat customers, capped total uses and set the sale to end on Sunday night. Now she tests every private sale in two windows, one with the link and one without, before the email goes out.

Selling on more than one domain? [Make one discount link per market](/blog/shopify-discount-link-market-domains).

For staff and their guests, see [employee and friends-and-family discounts](/blog/shopify-employee-discount).

## FAQ

### How do I make a secret sale on Shopify?

Create a discount code limited to the customers you choose, then share it as a link. Keep the sale off your homepage and menus, and set an end date.

### Can I hide sale prices from everyone else on Shopify?

Yes, with an app that shows prices per visitor. In a Hype link campaign with live pricing on, only visitors who came through the link see the sale price.

### Why does my private sale link show full price?

Check that you opened the full link, that the campaign is **Active**, that the app embed and live pricing are on, and that your market is included.

### Is a Shopify discount link really private?

No. Anyone who receives it can open or share it. Limit the code to a customer segment if only certain people should be able to use it.

### Can I run a private sale on Shopify without an app?

Yes. Use a discount code with a customer segment and Shopify’s shareable link. The discount shows in the cart and at checkout rather than on product pages.

**Related:** [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Show Shopify Discount Prices on Product Pages](/blog/shopify-show-sale-price-product-page) · [One Discount Code, Different Percentages by Product](/blog/shopify-one-code-different-discounts)
