---
title: "One Item in Your Shopify Bundle Is Sold Out: What to Do"
description: "Shopify bundle out of stock because one item ran out? Swap it, sell a smaller set or pause it, then fix the orders already paid for with these messages."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Product Bundles", "Shopify Bundles", "Hype Bundles", "Inventory", "Order Editing"]
keywords: ["shopify bundle out of stock", "shopify bundle inventory", "bundle item sold out", "change products in shopify bundle"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-bundle-item-out-of-stock.webp"
    alt: "Poster reading “One item sold out” beside a checklist: coffee – 60 left; carafe – 0 left; filters – 40 left; bundles – 0 to sell"
---

A Shopify bundle out of stock usually means one item inside it has run out, because the scarcest item sets the limit for the whole set. You can swap that item, sell a smaller set, take pre-orders or pause the bundle. Which one is right depends on how soon the item is coming back.

We’re a Shopify agency, and we don’t build Shopify Bundles or Hype Bundles, the two apps used as examples. This guide is an independent walkthrough based on Shopify’s Help Center and [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, the FTC’s guide and the Hype Bundles docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells an Office Brew Box for $78: two bags of house coffee, a steel carafe and a pack of filters. Bought alone, that’s $90.

On Monday she found that her last five carafes had been damaged in storage. Five people had already paid for a box, and her supplier needed three weeks.

## Why the whole bundle stops

With Shopify Bundles, stock comes from the parts. Shopify [divides each item’s stock by the quantity a set needs](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations), rounds down and uses the lowest result:

| Item | In stock | Needed per box | Boxes possible |
| --- | --- | --- | --- |
| House coffee | 60 | 2 | 30 |
| Steel carafe | 0 | 1 | **0** |
| Filters | 40 | 1 | 40 |

There’s one trap. Shopify ignores an item if its inventory tracking is off, or if **Sell when out of stock** is on. Then the bundle stays on sale while the shelf is empty. If you oversold, check those two settings first.

In Hype Bundles, a product counts as [sold out when none of the variants the bundle allows is in stock](https://bundle-docs.usehype.com/docs/bundles-faq-1831d40a-e92b-4b02-a94e-974eea3bf606):

| Bundle type | What shoppers see |
| --- | --- |
| Fixed bundle | The item is tagged **Sold out** and the button is disabled |
| Mix & match | That item can’t be picked |

## Shopify bundle out of stock: which fix to use

| Your situation | Best fix |
| --- | --- |
| You have something similar on the shelf | Swap the item |
| The other items make sense without it | Sell a smaller set |
| It’s back within a week or so | Pause the bundle |
| You have a firm date and people will wait | Pre-order |
| It happens every month | Let shoppers pick from alternatives |

### Swap the item

In Shopify Bundles, you can [edit a bundle you’ve already made](https://help.shopify.com/en/manual/products/bundles/shopify-bundles):

1. Go to **Apps → Bundles** and select the bundle.
2. Change the items, then click **Save and continue**.
3. On the product page, update the price, photos and contents list.
4. Click **Save**, then place a test order.

In Hype Bundles, open the offer, change **Bundle products** and click **Save**. You [don’t need to turn it off first](https://bundle-docs.usehype.com/docs/activate-turn-off-or-delete-an-offer-e2582288-6e8f-42ef-b294-dc2751673d23), and changes can take up to 10 minutes to show.

**Check the price every time.** Dana’s glass carafe sells for $30, not $38. Separately, the new box would be $82. To keep the same discount:

> New total × old bundle price ÷ old total
>
> $82 × $78 ÷ $90 = $71.07, so **$71**

### Sell a smaller set

Take the missing item out and rename the set. Two coffees and filters cost $52 alone. At the same share of the total, that’s $45.07, so Dana could charge **$45**.

Make it a separate bundle, so the original keeps its page and links for when stock returns.

### Pause it

- **Shopify Bundles:** set the bundle’s product to **Draft**.
- **Hype Bundles:** choose **Disable** in the offer’s **Actions** menu. It keeps your settings.

Or leave the page up as sold out and offer [back-in-stock alerts](/blog/shopify-back-in-stock-alerts-setup).

### Take pre-orders

Turning on **Sell when out of stock** for the missing item makes Shopify Bundles ignore its stock count. The bundle becomes buyable, limited by the other items.

Only do that with the ship date beside the button. For a proper pre-order button, Shopify says you need a [third-party app that supports bundles](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations). Our [pre-order guide](/blog/shopify-preorder-setup) covers the set-up.

### Let shoppers pick

If one flavor or color is always missing, a [mix and match bundle](/blog/shopify-mix-and-match-bundle) offers several choices, so one sold-out item doesn’t block the sale. Shopify Bundles can’t do this; you’d need an app such as Hype Bundles, which is free.

## Orders already paid for

Deal with these first, and give people a real choice.

In the US, the FTC’s [mail order rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) matters here. If you can’t ship by the time you promised (or within 30 days if you promised nothing), you must offer the choice to wait or cancel for a prompt refund. The guide also says you generally can’t send something materially different unless the customer agreed.

### Message to copy

> **Subject: One item in your Office Brew Box is out of stock**
>
> Hi [name],
>
> The steel carafe in your order #[number] is out of stock. That’s our mistake, and we’re sorry. Which would you like?
>
> - **A.** A glass carafe instead, plus $7 back. Ships tomorrow.
> - **B.** Wait for the steel one. We expect to ship everything on [date].
> - **C.** Everything except the carafe, plus $33 back. Ships tomorrow.
> - **D.** Cancel for a full refund.
>
> Reply with a letter by [date]. We won’t send a substitute unless you choose it.

### Where the $7 and $33 come from

Use each item’s share of the bundle price, not its full price:

| | Sum | Result |
| --- | --- | --- |
| Steel carafe’s share | $38 ÷ $90 × $78 | $32.93 |
| Glass carafe at the same rate | $30 ÷ $90 × $78 | $26.00 |
| Difference for option A | $32.93 − $26.00 | $6.93 |

Dana rounds up in the customer’s favor. For the method, see [returning one item from a bundle](/blog/shopify-return-one-item-from-bundle).

### Change the order in Shopify

Do this before anything ships. Shopify has [limits on editing orders with bundles](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations):

- You can’t add a bundle to an existing order.
- You can’t raise a bundled item’s quantity above what was ordered.
- You can’t add or edit a custom discount on the whole order.

You can still [add an ordinary product](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/products). So for option A:

1. Open the order and click **Edit**.
2. Click **Product** and add the glass carafe.
3. Discount that one line by 100%, so the customer isn’t charged again.
4. Add a **Reason for edit**, then update the order.
5. Refund the agreed $7 and tell whoever packs to skip the steel carafe.

Shopify’s pages don’t say whether you can remove one item from a bundle while editing. Try it on a test order. If you can’t, a clear note on the order does the job.

## Stop it happening again

**Set a warning on the item, not the bundle.** In Shopify Flow, use the **Product variant inventory quantity changed** trigger and an internal email. The steps are in our [Flow stock guide](/blog/shopify-flow-out-of-stock).

Choose the number with this sum:

> (weekly sets × units per set + weekly single sales) × (supplier’s weeks + 1)

Dana sells four boxes and three loose carafes a week, and the supplier takes three weeks: (4 + 3) × 4 = **28**.

**Keep some back for sets.** Loose sales and bundles draw on the same stock. If the set matters more, stop promoting the item alone when it gets low, or pre-pack a batch as one product with its own count.

**Watch your locations.** Shopify Bundles counts overall stock, not stock by location.

## How Dana handles it now

Three customers took the glass carafe, one waited and one took the box without a carafe. Dana swapped the glass one into the bundle at $71, changed the photo, and will switch back when the steel ones arrive.

Her Flow alert for carafes is set at 28. She also counts the shelf once a month, because the system still listed five carafes she couldn’t sell.

## FAQ

### Can I change the products in a live Shopify bundle?

Yes, in **Apps → Bundles**. Update the price, photos and description too, because the price won’t change by itself.

### Does changing a bundle affect past orders?

Shopify’s bundle page doesn’t say. Edit each open order yourself.

### Why does my bundle show as sold out when every item has stock?

You may have fewer than one set needs, such as one bag when the set takes two. If the numbers look right, Shopify suggests raising an item’s quantity in the bundle by one, saving, then setting it back.

### Can I ship the rest now and the missing item later?

Yes, if the customer agrees and you can carry the second parcel’s postage. Give a date, and don’t mark the missing item as fulfilled.

**Related:** [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations) · [Shopify Bundles and Your Warehouse: Which SKUs Ship?](/blog/shopify-bundle-sku-warehouse) · [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock) · [Stop a Shopify Discount When Stock Runs Low](/blog/shopify-stop-discount-low-stock)
