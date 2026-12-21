---
title: "Shopify Discount Not Working? A BFCM Fix List"
description: "Part 14 of our Black Friday discounts series: why a Shopify discount isn’t working, as symptom, cause and fix tables built from Hype’s troubleshooting docs."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Troubleshooting", "Tutorial"]
keywords: ["shopify discount not working", "shopify discount code not working", "shopify automatic discount not working", "shopify discount not showing on product page", "Hype Discounts troubleshooting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-not-working.webp"
    alt: "Poster-style cover: “Why isn’t it applying?” in burgundy beside a checklist ending in a discount that wasn’t applied."
---

When a Shopify discount is not working on Black Friday, every minute it stays broken means full-price checkouts and confused emails. Most failures have a short list of causes, and one test order the night before catches most of them. This is that list, organized by what you see.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 14 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 13](/blog/shopify-pos-and-international-discounts), Dana set round amounts for her UK and Canadian customers and gave the tasting counter its own code.

By Thursday night, November 26, everything was built, but she had never seen it all work together in one cart.

She decided to place a test order that evening, in a private window, and work through anything that looked wrong before the sale started.

## Why it matters for BFCM

Hype’s docs end almost every fix the same way: place a test order and look at the totals before you pay. On a normal week, a broken discount costs a few orders. On Black Friday, it can cost the weekend.

## When to use it

- **The discount doesn’t apply in the cart or at checkout:** start with the first table.
- **The price, banner or gift doesn’t show on the store:** the second table.
- **It fails only at POS, on draft orders or on renewals:** see [part 13](/blog/shopify-pos-and-international-discounts) and our [draft orders and subscriptions guide](/blog/shopify-discounts-draft-orders-subscriptions).
- **Two discounts don’t stack:** check combinations in [part 10](/blog/shopify-combine-multiple-discounts).

## Why is my Shopify discount not applying at checkout?

| What you see | Why | Fix |
| --- | --- | --- |
| No discount at all | The campaign is Draft, Scheduled or Expired | Check its status on **Home** and its **Active dates** |
| It starts or ends at the wrong hour | **Start Time** and **End Time** use your computer’s time zone, not your store’s | Check the time zone shown in the label ([part 3](/blog/shopify-schedule-black-friday-sale)) |
| One discount in a campaign never applies | It’s disabled | Choose **Enable discount** from its menu on the **Campaign name & type** step |
| A second discount is missing | The two aren’t set to combine. A store with `checkout.liquid` customizations or the Licensify app also can’t combine product and order discounts | Allow it on both ([part 10](/blog/shopify-combine-multiple-discounts)) |
| No discount in another country | The shopper’s market isn’t in **Target markets** | Add it |
| Some products aren’t discounted | They’re excluded, or outside the discount’s products. Collection discounts skip gift cards | Check products and exclusions. For a gift card, select the product itself |
| Subscription items aren’t discounted | **Purchase type** is **One-time purchase**, the default | Change it to **Subscription** or **Both** in **Common settings** |
| The minimum isn’t reached | Shipping doesn’t count, and each minimum counts the product discounts above it | Check the order of discounts |
| A logged-out shopper or company buyer gets nothing | **Logged-in customers only** is on, or **B2B customers** is **Excluded** | Change it under **Customer eligibility** |
| A first-time buyer can’t use a code | Shopify adds customers to a segment only after their first order | Set **Customer eligibility** to **All customers**, or give these buyers another code |
| A code is rejected or shows as used | It reached a limit under **Maximum discount rules**, or an unfinished checkout is holding it | Raise the limit, or wait until that checkout completes or fails |
| A gift stays at full price | Another product discount is already on that line | Exclude the gift from the other discount |
| One variant of a gift stays at full price | The gift is limited to other variants | Click the edit icon on the gift and pick the variant |

## The quiet failures: slots, long product lists and smart collections

**The 25 automatic discount limit.** Shopify allows 25 active automatic discounts, including app discounts. At that limit, saving an automatic Hype campaign shows an error and it stays Draft. Turn off one you don’t need where it was made, then choose **Enable Campaign** under **More Actions**. Code and link campaigns don’t use a slot, and **Set end date** lets a finished campaign free its slot.

**A long product list.** A long list of individual products can pass Shopify’s limit on a discount’s rules. The discount then stops with no error, though your store may still show discounted prices. Add those products to a collection in Shopify, replace the products with that collection in Hype, click **Save** and place a test order.

**Smart collections out of date.** Hype refreshes smart collections for blocks and live prices every 4 hours, while checkout uses the collection’s current products. If a product shows the wrong discount, click **Sync Now** under **Sync smart collections** in **Settings**, wait a few minutes and reload.

## Why is my discount not showing on the product page?

| What you see | Why | Fix |
| --- | --- | --- |
| Nothing from Hype shows on the store | The Hype: Discounts app embed is off, or Hype checks another theme | On **Home**, click the count on the **App Embeds** card and **Enable** Hype. In **Settings**, select your published theme under **Theme** |
| A campaign’s block doesn’t show | The campaign isn’t live for that shopper, or has no block | Check it’s **Active** and has a block. Test in a private window; for a code or link campaign, apply the code or open the link first |
| Blocks are missing on the Cyber Monday copy | Duplicating doesn’t copy blocks, the code or title, or live pricing | Add them again on the copy |
| The free gift isn’t added | Only **Auto-add to cart** adds the gift | Check **Customer gets**, **Customer buys**, and that the gift is in stock |
| The gift shows only after refreshing the drawer | Your theme’s drawer doesn’t redraw | Add the docs’ refresh snippet to **Custom JS** ([part 6](/blog/shopify-free-gift-with-purchase)) |
| The original price flashes first | Live pricing changes the price after the theme draws the page | Use SSR live pricing ([part 11](/blog/shopify-show-sale-price-product-page)) |

## My change still isn’t showing

Changes in Hype can take up to 10 minutes to show. To see them sooner, click **Clear Cache** under **Cache** in **Settings** and reload your store in a private window. If that doesn’t help, check whether the campaign is still a draft or starts later, the app embed is off, you edited an unpublished theme, or the campaign targets a market or customers you don’t match.

## Good to know

- If Hype itself won’t open, open it once from **Apps** in your Shopify admin. Don’t uninstall first: uninstalling deletes your campaigns, and reinstalling doesn’t bring them back.

## How Dana uses it now

Dana’s Thursday test turned up two things: her Cyber Monday copy had no blocks, and a single-origin bag she had just added to her smart beans collection showed the full price on its product page. She added the blocks, ran **Sync Now**, and placed a second test order that came out right. After the weekend, she wanted to know how the sale had done, which is part 15.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

For in-person sales, see [discount code not working in POS](/blog/shopify-pos-discount-not-working).

If the code goes in but the total stays the same, see [code accepted, no discount](/blog/shopify-discount-code-accepted-no-discount). If the sale started hours early or late, see [fixing the clock](/blog/shopify-sale-wrong-start-time).

To catch this before launch, [test the discount with 10 carts](/blog/shopify-test-discount-before-launch).

## FAQ

### Why is my Shopify discount code not working?

Usually a limit under **Maximum discount rules**, an unfinished checkout holding the code, or a segment the buyer isn’t in yet.

### Why is my Shopify automatic discount not working?

Check that it’s **Active**, within its dates and targets the shopper’s market. Shopify won’t activate a 26th automatic discount.

### Why did my Shopify discount stop working after I added products?

A long list of individual products can pass Shopify’s limit on a discount’s rules. Put the products in a collection and use that instead.

### Why is my discount not showing on the product page?

Usually the app embed is off, the campaign has no block, or live pricing isn’t on. Clear Hype’s cache and recheck in a private window.

**Next:** [Reading Your Shopify BFCM Discount Results](/blog/shopify-bfcm-results-discount-report).
