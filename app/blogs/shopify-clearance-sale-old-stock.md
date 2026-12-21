---
title: "Clear Old Stock on Shopify Without Slashing Every Price"
description: "Plan a Shopify clearance sale that starts small: find slow stock in your reports, set a floor price, and follow a week-by-week markdown plan with the math."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Clearance", "Inventory", "Bundles", "Hype Bundles"]
keywords: ["shopify clearance sale", "clear old stock shopify", "slow moving inventory shopify", "shopify markdown strategy"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-clearance-sale-old-stock.webp"
    alt: "Poster reading “Clear old stock” beside a checklist: first – bundle it; week 3 – 25% off; week 5 – 40% off; week 6 – 55% off"
---

A Shopify clearance sale loses the least money when you cut in steps, not all at once. Find the products that really are stuck, decide the lowest price you’ll take, then try a bundle or a gift offer before you touch the price. Mark down only what’s left, a bit more each week.

This guide gives you the reports, a floor-price formula and a six-week plan with numbers. For a store-wide sale in the new year, start with our [January sale plan](/blog/shopify-january-sale-plan) instead.

We’re a Shopify agency, and we don’t build Hype Bundles, which we mention as an option. This guide is an independent walkthrough based on [Hype’s public documentation](https://bundle-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, the FTC’s pricing guides and the Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ordered 150 glass cold-brew pitchers for summer. It’s December, and 72 are still on a shelf at Ridgeline Roasters. They cost her $13 each and sell for $36. She sold six in the last four weeks.

Her first idea was “50% off, everything must go”. That would bring in $1,296 if every one sold, and might teach her regulars to wait. Could she earn more by taking six weeks over it?

## Step 1: Check that the stock is really slow

Open **Analytics > Reports**. These [inventory reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/inventory-reports) answer three questions:

| Report | What it tells you | Sign of a problem |
| --- | --- | --- |
| **Inventory remaining per product** | How many days your stock will last at the last 28 days’ pace | More days than you can sell it for |
| **Products by sell-through rate** | Units sold ÷ (units sold + units left), over the latest 30 days | Low, compared with similar products |
| **ABC product analysis** | Each variant’s grade by share of revenue over 28 days | C grade, with a lot of stock |

Dana’s pitchers: 72 ÷ (6 ÷ 28) = **336 days** of stock. Sell-through is 6 ÷ 78 = **7.7%**, if you use the same six sales.

Two traps:

- **A product with no sales in 28 days shows N/A** for days remaining, not a big number. Your deadest stock can look like missing data.
- **Slow isn’t always unwanted.** Check that the product is in stock online, in a collection, and has photos and a working page.

Then choose for each product: **hold** it for its season, **clear** it, or **write it off**. Holding makes sense if it won’t date or spoil and you have the space and cash. Dana isn’t holding any pitchers, because a new version arrives in May.

## Step 2: Set a floor price

What you paid is already spent. The lowest price worth taking depends on what you’d do otherwise.

- **Cost floor** = product cost + packing + any shipping you pay. Above this, you still make money.
- **Cash floor** = packing + any shipping you pay. Between the two, you lose on the product but get some cash back. Below it, you’re paying to give it away.

For Dana, customers pay for shipping and packing costs $1.50. Her cost floor is **$14.50** and her cash floor is **$1.50**, both before card fees. She decides not to go under $14.50 in the sale.

## Step 3: Climb down the ladder

Start at the top. Move down only when a step stops working.

| Step | Offer | Set it up with | Why it comes in this order |
| --- | --- | --- | --- |
| 1 | Bundle with a product that sells | [Shopify Bundles](/blog/shopify-bundles-setup), free | The price on the product page stays the same |
| 2 | Cheap or free add-on above a spend | **Buy X get Y** discount | You sell something else at full price with it |
| 3 | Buy more, save more | An amount off discount with a minimum quantity | Several units leave in one box |
| 4 | Clearance price, cut in stages | Price and compare-at price | Now everyone sees a lower price |
| 5 | Donate or write off | Inventory adjustment | Frees the shelf |

**Bundle.** Pair the slow item with something people use alongside it. It has to be [a good product that was overlooked](/blog/shopify-what-products-to-bundle), not a dud.

**Gift or add-on.** In **Buy X get Y**, set **Customer buys** to a minimum purchase amount, and **Customer gets** to the slow item at a percentage off or free. Shopify [doesn’t add it to the cart](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y), so link to it. Odd leftovers in small numbers suit a [mystery gift](/blog/shopify-mystery-gift-promotion).

**Buy more, save more.** This works for things people use up, such as filters or soap. Nobody needs four pitchers, so Dana skipped it. For a pack price such as “3 for $50”, Shopify’s amount off discount isn’t the right tool, but the free Hype Bundles app has a [Volume discount with **Set price**](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4). Each active volume offer uses one of Shopify’s 25 automatic discounts.

## A six-week example

This example is illustrative. The unit sales are guesses to show the math, not a forecast.

| Weeks | Offer | Dana gets per pitcher | If she sells | Money in |
| --- | --- | --- | --- | --- |
| 1–2 | Bundle: pitcher + two $18 bags, $72 of goods for $66 | $30.00 | 16 | $480.00 |
| 3–4 | Clearance, 25% off | $27.00 | 14 | $378.00 |
| 5 | Clearance, 40% off | $21.60 | 18 | $388.80 |
| 6 | Clearance, 55% off | $16.20 | 14 | $226.80 |
| **Total** | | | **62** | **$1,473.60** |

The bundle’s whole $6 saving is counted against the pitcher.

That’s $177.60 more than selling all 72 at half price, with 10 left over. The bundles also sold 32 bags of coffee at full price. The last cut, $16.20, stays above her $14.50 floor.

Set your own rule for speeding up. Dana’s: if fewer than a tenth of the remaining units sell in a week, bring the next cut forward.

## Set up your Shopify clearance sale collection

1. In **Products**, add a tag such as `clearance` to each product.
2. Set the lower **Price**, and put the old price in **Compare-at price**. Do every variant, or [the collection may not show the sale](/blog/shopify-sale-price-collection-page).
3. Create a collection with the condition **Tag is clearance**.
4. Add a second condition, **Inventory stock is greater than 0**, and make products match all conditions. Sold-out items then leave by themselves.
5. Turn off **Continue selling when out of stock** on each product.
6. Link the collection in your menu or footer.

At each cut, change only **Price**. Leave the compare-at price at what the item really sold for.

### Keep “was” prices honest

The FTC’s guides say a former price should be one at which the item was [openly offered for a reasonable time](https://www.law.cornell.edu/cfr/text/16/233.1) in the regular course of business. Raising a price just before the sale to show a bigger cut is what they warn against. Other countries have their own rules.

### Watch for a second discount

A compare-at sale isn’t a discount in Shopify’s eyes. A welcome code for 15% off can still come off the clearance price. At $16.20, that leaves $13.77, below Dana’s floor. So limit your running codes to collections that leave clearance out, or set your last cut with the code in mind.

## Decide if clearance is final sale

Shopify can block return requests on these items. Go to **Settings > Policies**, open your return rules, and under **Final sale items** [choose products or a collection](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules).

- Changes apply only to future orders.
- Shopify says you can’t set a bundle as final sale. Its eligibility [depends on the products inside it](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations).
- Say it on the product page, before the customer pays: “Final sale: can’t be returned or exchanged. If it arrives damaged, email us and we’ll put it right.”

Some places give shoppers rights you can’t remove with a policy, especially for faulty goods. Check the rules where you sell.

## Move out what’s left

1. Go to **Products > Inventory** and click the **Available** quantity.
2. Choose **Adjust by** and enter the units leaving.
3. Click **Add reason** and pick [**Promotion or donation** or **Damaged**](https://help.shopify.com/en/manual/inventory-and-locations/adjusting-inventory/adjusting-inventory-quantities).
4. Save, and keep the charity’s receipt or a photo of what you threw away.

Ask your accountant how to record donated or scrapped stock. It can affect your taxes.

## Checklist

- [ ] Floor price written down, before any cut
- [ ] Dates and depth of each cut decided in advance
- [ ] Other codes checked against the lowest price
- [ ] A plan for the last units
- [ ] Next order quantity changed, so it doesn’t happen again

## How Dana handles it now

Dana built the pitcher bundle first and kept the $36 price on its own page. She’s put the three later cuts in her calendar with their prices, so she won’t panic in week two. Whatever is left after week six goes to a community kitchen.

She also changed her buying. For next summer she’ll order 60, not 150, and reorder in June if the days-remaining figure drops under 30.

## FAQ

### How do I find slow-moving stock on Shopify?

Open **Inventory remaining per product** and **Products by sell-through rate** in **Analytics > Reports**. Look for many days of stock and a low sell-through. Check N/A rows too: they had no recent sales.

### How much should I mark down clearance items?

Start with the smallest cut you think will move them, often after a bundle, and go deeper on set dates. Stop at the floor price you worked out first.

### Should I sell old stock below cost?

Sometimes. The purchase cost is already spent, so any amount above your packing and shipping cost brings back cash. Compare it with donating the stock or holding it until its season.

### Can clearance items be final sale on Shopify?

Yes. Add the products or the collection under **Final sale items** in your return rules, and say so on the product page. Bundles can’t be set as final sale themselves.

**Related:** [Plan a January Sale on Shopify Without Losing Margin](/blog/shopify-january-sale-plan) · [Which Products Should You Bundle on Shopify?](/blog/shopify-what-products-to-bundle) · [Run a Mystery Gift Promotion on Shopify](/blog/shopify-mystery-gift-promotion) · [Shopify Compare-at Price: Set It, Show It, Fix It](/blog/shopify-compare-at-price-guide)
