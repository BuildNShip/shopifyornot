---
title: "Stop a Shopify Discount When Stock Runs Low"
description: "Turn off a Shopify discount when stock is low: a no-app collection rule, a copyable Shopify Flow workflow, a first-50-orders code and a safe stock threshold."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Inventory", "Shopify Flow", "Hype Discounts", "Automation"]
keywords: ["turn off shopify discount when stock low", "stop shopify discount low stock", "shopify flow discount inventory", "shopify discount first 50 customers"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-stop-discount-low-stock.webp"
    alt: "Poster reading “Stop the sale at 30 left” beside a checklist: 60 bags – on sale; 31 bags – on sale; 30 bags – full price; 24 bags – reserved"
---

To turn off a Shopify discount when stock is low, point the discount at a collection and let products drop out of that collection at a stock level you choose. A smart collection with an **Inventory stock** condition does this without an app. For products with several sizes, use a short Shopify Flow workflow instead.

Shopify discounts have end dates but no “stop at 30 left” setting, so the rule has to live in the collection.

We’re a Shopify agency, and we don’t build Hype Discounts, which is one of the options below. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield put a Guatemala micro-lot on sale at Ridgeline Roasters: 60 bags, 20% off. She meant to sell about half and keep 24 bags for three cafés that order it every month at full price.

A newsletter mentioned it on Sunday. By Monday all 60 had sold at the sale price, and the cafés got an apology.

## Which way should you stop it?

| You want to | Use | App |
| --- | --- | --- |
| Drop a single-variant product from the sale at a stock level | Smart collection with **Inventory stock** | None |
| Drop a product when any one size runs low | Flow: remove it from the sale collection | Shopify Flow (free) |
| End the whole offer, blocks included | Flow: toggle a Hype campaign | Flow and Hype Discounts |
| Limit the offer to the first 50 orders | A code with a total use limit | None |
| Make sure some units can’t be sold at all | Set them aside as **Unavailable** | None |

## Set the threshold first

Your threshold is the stock you want to keep plus room for one big order:

**Threshold = units to keep + largest likely order**

Dana wants to keep 24 bags. Her biggest usual order is 6 bags. So the sale should stop at 30.

Check the worst case. Stock is at 31 and the sale is still on. Someone buys 6, leaving 25. She still has her 24.

Two large orders in the same minute could still cut into it, so add more room for a sale you’re emailing to a big list.

## Option 1: A smart collection, no app

1. Go to **Products → Collections** and create a collection called “Sale, while stock lasts”.
2. In its **Products** source, add conditions that find the right products, such as a tag `micro-lot-sale`.
3. Add the condition **Inventory stock**, **is greater than**, 30.
4. Choose **Match all conditions** and save.
5. Create your discount. Under **Applies to**, choose **Specific collections** and pick this one.

At 31 bags the product is in the collection and on sale. At 30 it isn’t.

**The catch is variants.** Shopify [includes a product when at least one variant matches](https://help.shopify.com/en/manual/products/collections/conditions). If the 5 lb bag has 40 in stock, the product stays on sale even when the 12 oz bag is down to 3. Shopify’s page also doesn’t mention locations or how quickly the collection updates. So use this for single-variant products, and leave extra room.

## Option 2: Turn off the discount with Shopify Flow when stock is low

Here you watch each variant. Build the sale collection by hand this time: a product that a condition put in a collection [can’t be removed manually](https://help.shopify.com/en/manual/products/collections/create-collection).

Copy this workflow:

| Step | What to choose | Value |
| --- | --- | --- |
| Trigger | **Product variant inventory quantity changed** | None |
| Condition 1 | Product variant inventory quantity | Less than or equal to 30 |
| Condition 2 | Product variant inventory quantity prior | Greater than 30 |
| Condition 3 | Product tags, at least one of | Equal to `micro-lot-sale` |
| Action 1 | **Remove product from collection** | Your sale collection |
| Action 2 | **Send internal email** | “{{ product.title }} left the sale. Check its sale banner.” |

All three conditions must be true. Conditions 1 and 2 together catch the moment stock crosses the line. Without the second, the workflow runs again on every later order.

Know these limits:

- **The whole product leaves the sale**, every size included. If one size has plenty of stock and should stay on sale, make it its own product.
- **It works from the variant’s quantity.** For a single location, Shopify points you to [the inventory level’s available value and location name](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/product-variant-inventory-quantity-changed).
- **It doesn’t come back by itself.** After a restock, add the product to the collection again. That’s usually what you want.

## Option 3: End the whole offer

Sometimes the offer itself should end: a gift is nearly gone, or the sale was about one product.

**With a Hype campaign.** Use the same trigger and conditions, then add [Toggle Hype campaign](https://discount-docs.usehype.com/docs/turn-campaigns-on-and-off-with-shopify-flow-1181468c-af62-4a63-811c-fc20a7cf1a6f). Paste the **Campaign ID** from the summary page’s address and leave **Enable/Disable campaign** unticked. The campaign moves to **Draft**, so its blocks disappear too. Hype’s changes [can take up to 10 minutes to show](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949) on your store.

**With a discount made in Shopify.** Flow has no dedicated “deactivate discount” action. A developer can check whether [discountAutomaticDeactivate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountAutomaticDeactivate) appears in Flow’s **Send Admin API request** list. Shopify says [some discount mutations aren’t supported there](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-admin-api-request). If it isn’t, have the workflow email you and deactivate the discount by hand.

## Option 4: First 50 orders only

If the promise is “first 50 customers”, count orders, not stock. Use a discount code:

1. Create a code discount.
2. Under **Maximum discount uses**, set the total to 50.
3. Also limit it to one use per customer.

A use is an order, not a unit. If each order can hold 6 bags, 50 uses could take 300 bags. [Set a purchase limit](/blog/shopify-order-minimums-purchase-limits) as well if stock is short.

Shopify’s setup steps for automatic discounts [don’t include a use limit](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), so this needs a code. Shopify also says a use [is held while a checkout is unfinished](https://help.shopify.com/en/manual/discounts/discounts-faq). Shoppers may be told the code is used up a little before 50 orders show.

## Protect the units you can’t lose

Every option above changes the price. None stops people buying at full price. If some units are promised to someone, take them out of sale:

- **Mark them Unavailable.** Shopify’s [inventory states](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states) include unavailable stock, for units held back for reasons such as safety stock.
- **Reserve them on a draft order.** Reserved units count as **Committed** and can’t be sold to others.
- **Turn off selling when out of stock** on that product, so it can’t go below zero.

If Dana sets 24 aside, Shopify shows 36 available. Her threshold then only needs to cover the sale: she could let all 36 go, or stop earlier.

## Test it on one product

Flow’s **Test your workflow** checks your logic but [stops before any step that changes your store](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow). So do one real run:

1. Pick a slow product. Tag it and add it to the sale collection.
2. Set its stock to 31, turn on the workflow, then change the stock to 29.
3. Check that it left the collection and that the email arrived.
4. In a private window, add it to a cart. It should be full price.
5. Repeat with a cart you filled before the change, and see what total it shows.
6. Put the real stock number back.

Step 5 matters because Shopify’s pages don’t say what happens to a shopper already at checkout. If someone does pay the sale price a minute late, honor it.

## Say it on the page

Tell shoppers how the offer ends: “20% off until we’re down to our last 30 bags.” Only say it if it’s true, and take the line down when the sale stops. To show real numbers, see [low stock alerts on product pages](/blog/shopify-low-stock-alert).

## How Dana handles it now

Dana’s micro-lots come in one size, so she uses the smart collection with a limit of 30. For her two-size blends she uses the Flow version.

Before any sale she sets the café bags aside as unavailable. The rule protects her margin, and the reserved stock protects her promise.

For a first-50-orders launch offer, see [introductory prices](/blog/shopify-introductory-price-new-product).

## FAQ

### Can a Shopify discount stop automatically at a stock level?

Not with a setting on the discount. Point it at a smart collection with an **Inventory stock** condition, or use Shopify Flow to remove the product from the sale collection.

### Can I stop the sale for one size only?

Not with this workflow, which removes the whole product. Make that size its own product, or see [discounting only one variant](/blog/shopify-discount-one-variant-only).

### Does a usage limit count items or orders?

Orders. A code limited to 50 uses can still sell hundreds of units if each order is large.

### Will the discount come back when I restock?

With a smart collection, yes, once stock is above your number. With the Flow version, you add the product back yourself.

**Related:** [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock) · [Show a Low Stock Alert on Shopify Product Pages](/blog/shopify-low-stock-alert) · [Shopify Flow Not Working? Test, Monitor and Retry Runs](/blog/shopify-flow-troubleshooting)
