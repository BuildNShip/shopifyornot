---
title: "Run a Mystery Gift Promotion on Shopify"
description: "Run a Shopify mystery gift with purchase offer: create the mystery product, set the rule, tell packers what to send, and word the promise honestly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Free Gift", "Discounts", "Buy X Get Y", "Hype Discounts", "Fulfillment"]
keywords: ["shopify mystery gift with purchase", "shopify mystery gift", "shopify mystery box promotion", "buy 4 get a mystery gift shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-mystery-gift-promotion.webp"
    alt: "Poster reading “Mystery gift” beside a checklist: coffee – 4 bags; mystery bag – free; packer – knows; limit – in stock"
---

To run a Shopify mystery gift with purchase, create one ordinary product called something like “Mystery Bag”, then make it free with a Buy X get Y discount or a gift app. The customer sees “Mystery Bag” on the order, and you decide what goes in the box.

The discount is the easy half. The rest is telling the packer what to send, keeping stock right and describing the gift honestly.

We’re a Shopify agency, and we don’t build Hype Discounts, the app used as the example for adding gifts automatically. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield had 60 bags left over from small test roasts at Ridgeline Roasters: 25 Guatemala, 20 Kenya and 15 decaf. None had enough stock for a proper launch. She planned “Buy 4 bags, get a mystery bag”.

Then her packer Marcus asked three questions. Which bag goes in which order? What if someone only drinks decaf? What happens to the stock count?

## Step 1: Create the mystery product

1. In **Products**, add a product called “Mystery Bag (12 oz)”.
2. Give it a real price, such as what a normal bag costs. The discount makes it free. A $0 product could be ordered by anyone who finds it.
3. Turn on inventory tracking and set stock to the number you’ll give away. Don’t allow sales when it’s out of stock.
4. Enter the shipping weight of a real bag, so rates based on weight stay right.
5. Write the description: what it may contain, and what it won’t.

To hide it from browsing, set the status to **Unlisted**. Shopify [keeps unlisted products](https://help.shopify.com/en/manual/products/product-status) out of search, collections and recommendations, but people with the direct link can still open the page and add it to their cart.

### Offer a choice where it matters

A mystery is fun until someone gets a coffee they can’t drink. Add a variant for anything that makes the gift useless if it’s wrong. For Dana that’s two: **Regular** and **Decaf**. If you also grind coffee, “Whole bean” or “Ground” could be another.

If the gift is food, list the possible allergens on the page.

## Step 2: Set the mystery gift with purchase rule

### Option A: Shopify’s own discount

1. Go to **Discounts → Create discount → Buy X get Y** and choose **Automatic discount**.
2. Under **Customer buys**, set **Minimum quantity of items** to 4 and choose your coffee collection. Keep the mystery bag out of that collection.
3. Under **Customer gets**, set the quantity to 1 and choose the mystery product.
4. Choose **Free**.
5. Tick **Set the maximum number of uses per order** and enter 1.
6. Set the dates and save.

Without that cap, the offer can repeat for bigger carts. The catch is that the customer must add the mystery bag: Shopify says the free item [is never added automatically](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y). So link to it from your banner: “Buy 4 bags, then add your free mystery bag.” They also pick Regular or Decaf on the product page.

### Option B: An app that handles the gift

In Hype Discounts, create a **Gift with Purchase** campaign with a **Minimum quantity of items** of 4. Then choose how the gift is given:

| Setting | What happens | Use it when |
| --- | --- | --- |
| **Auto-add to cart** | Hype adds the gift’s first variant, or the first in-stock one you picked | The gift suits everyone |
| **Let the customer choose** | The shopper picks a variant in the **Gift banner** on the product page | You ask Regular or Decaf |

This is the choice people miss. [Auto-add doesn’t ask](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857), so a decaf drinker would get Regular. With auto-add, turn on **Auto-remove gift when no longer eligible** too. It has no effect when the customer chooses.

Hype needs the gift to be in stock and on your online store. Its docs don’t mention unlisted products, so test yours before launch. For every other setting, see our [free gift set-up guide](/blog/shopify-free-gift-with-purchase).

## Step 3: Tell the packer what to send

The order will say “Mystery Bag”, which doesn’t help the person at the packing table. Pick one rule and write it down.

**One item at a time (simplest).** Every Regular mystery bag is Guatemala until it runs out, then Kenya. Put a sign on the shelf.

**A note on the pick list.** Shopify’s pick list can show product metafields as columns:

1. Open the mystery product, and in **Metafields** [add a definition](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/creating-custom-metafield-definitions) called “Pack this”, with a text type.
2. Fill it in: “Regular: Guatemala. Decaf: test decaf.”
3. In your [pick list template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates), add that metafield as a column.
4. Print today’s list before you change the note for tomorrow.

Our [pick list guide](/blog/shopify-pick-list) shows how to set up the template. Keep the note off anything the customer sees, such as the packing slip or product page, or the surprise is gone.

**Avoid repeats.** If the order already has the coffee you’d send, swap it.

## Step 4: Keep the stock right

Shopify counts “Mystery Bag”, not the Guatemala inside it. If Guatemala is also for sale, you could promise the same bag twice. So set the real bags aside:

1. Go to **Products → Inventory** and click the real product’s **Available** quantity.
2. Change **Set to** to **Adjust by** and enter the number for the promotion.
3. Choose your location as the origin and [**Other**](https://help.shopify.com/en/manual/inventory-and-locations/adjusting-inventory/adjusting-inventory-quantities) as the destination, then save.

Now those bags can’t be sold. As mystery bags ship, lower the real product’s set-aside stock to match. Once a week is enough for a small run.

Here’s Dana’s plan:

| Real product | Set aside | Mystery variant | Variant stock |
| --- | --- | --- | --- |
| Guatemala | 25 | Regular | 45 |
| Kenya | 20 | Regular | (included above) |
| Decaf test roast | 15 | Decaf | 15 |
| **Total** | **60** | | **60** |

The two totals should match.

## Step 5: Word it honestly

The FTC’s pricing guides say the [terms of a “free” offer should be clear at the outset](https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/xhtml/CFR-2026-title16-vol1-chapI-subchapB.html) (section 233.4). Raising the price of the four bags to pay for the fifth is one of the things they warn about.

| Instead of | Write |
| --- | --- |
| “A mystery gift worth up to $50!” | “One 12 oz bag of coffee from our test roasts” |
| “Free gift with your order” | “Buy 4 bags of coffee, get 1 mystery bag free” |
| Nothing about limits | “One per order, while our 60 bags last” |

State a value only if every possible gift has really sold at that price.

### Is a mystery gift a lottery?

A set gift for everyone who qualifies isn’t a prize draw. The risk grows when the contents differ a lot in value. California’s attorney general [describes a lottery](https://oag.ca.gov/system/files/opinions/pdfs/98-1101.pdf) as a prize, given out by chance, to people who paid for the chance. “One lucky bag contains an espresso machine” moves toward that.

Keep every mystery item close in value, and don’t advertise a rare top prize. Rules differ by state and country, so check with a lawyer before you run anything with unequal prizes.

## Decide on returns now

Write two lines in your policy before launch:

- **Can the mystery bag be exchanged?** “No exchanges on free gifts, except damaged items” is a common, clear choice.
- **What if they return some of the four bags?** Decide whether they keep the gift. Check the amount Shopify suggests before you refund, because the free item was part of the same offer.

## How Dana handles it now

Dana set up two variants and chose Shopify’s own discount, since her email could link straight to the mystery bag’s page. Marcus prints a pick list with the “Pack this” column each morning, and on Fridays Dana lowers the set-aside stock.

Before launch she ran three test carts: three bags, four bags and eight bags. She wanted no free bag, one and one, and that’s what she got.

For a full plan to move slow stock, see [clearing old stock on Shopify](/blog/shopify-clearance-sale-old-stock).

## FAQ

### Can Shopify pick a random item to send?

A Buy X get Y discount doesn’t choose at random. It makes the product you named free. Your packing rule decides what’s inside.

### Should the customer know what’s in the mystery gift?

Tell them the type of item, the size and anything that affects whether they can use it. Keep only the exact item secret.

### How do I stop someone from getting two mystery gifts?

Set the maximum uses per order to 1. Our guide to [one gift per order](/blog/shopify-limit-free-gift-one-per-order) covers apps and stacked offers.

### Can I sell the mystery bag as well?

Yes, but make a second product for it. If both share one stock count, paying customers may take the bags you promised.

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Shopify Buy X Get Y and BOGO Offers That Add Free Items](/blog/shopify-buy-x-get-y-bogo) · [Limit a Free Gift to One per Order on Shopify](/blog/shopify-limit-free-gift-one-per-order) · [Let Shoppers Choose a Free Gift Before Checkout on Shopify](/blog/shopify-choose-free-gift-popup)
