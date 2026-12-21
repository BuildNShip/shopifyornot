---
title: "Shopify Bundles and Your Warehouse: Which SKUs Ship?"
description: "Shopify bundle SKU sent to your warehouse as one gift set? See which SKUs appear on the order, how to run a test order, and a mapping table to send your 3PL."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Bundles", "SKU", "Fulfillment", "3PL", "Inventory"]
keywords: ["shopify bundle sku warehouse", "shopify bundle 3pl", "shopify bundle components sku", "shopify bundle order line items"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-bundle-sku-warehouse.webp"
    alt: "Poster reading “One bundle which SKUs?” beside a checklist: gift set – 1; coffee – 2 bags; mug – 1; feed – check SKUs"
---

With Shopify’s own Bundles app, the order lists the SKU of each item inside the bundle, not the bundle’s SKU, so your warehouse can pick the pieces. With another bundle app, place a test order and check. If your “gift set” is an ordinary product with one SKU, the warehouse sees only that SKU and has to be told what goes in the box.

So a Shopify bundle SKU warehouse mix-up comes down to two questions: what Shopify puts on the order, and what your warehouse’s system reads from it.

We’re a Shopify agency, and we don’t build Shopify Bundles or Hype Bundles, the two apps used as examples here. **Checked against Shopify’s Help Center, Shopify’s developer documentation and the [Hype Bundles docs](https://bundle-docs.usehype.com/) on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield has just moved Ridgeline Roasters’ shipping to an outside warehouse. Her best seller for December is the Brew Starter Set: one bag of coffee, one dripper and two packs of filters.

On the first morning, the warehouse emails: “We have 14 orders for BREW-SET. We don’t stock that. What is it?” Dana had made the set as a normal product with its own SKU, because she used to pack it herself and knew what was inside.

## Which SKUs appear on the order?

It depends on how the set was made:

| How you made the set | What the order carries | What to do |
|---|---|---|
| Normal product called “Gift Set” | One line, one SKU | Rebuild it as a bundle, or have the warehouse stock it pre-packed |
| Shopify Bundles app | The items’ SKUs, grouped under the bundle’s title | Test, then send the mapping table |
| Another bundle app | Depends on the app | Test before launch |
| Discount for buying items together | Ordinary lines with their own SKUs | Nothing special |

**Shopify Bundles.** Shopify’s [help page](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) says SKUs are listed for the individual items in orders, not for the bundle. The order shows a [nested group](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations): the bundle’s title and price, with each item’s title and quantity below. In split shipments and returns, the items show as separate lines.

**Other apps.** Many use Shopify’s [Cart Transform](https://shopify.dev/docs/api/functions/latest/cart-transform) tool, which can merge several cart lines into one bundle or expand one line into its items. Shopify’s [guide for bundle apps](https://shopify.dev/docs/apps/build/product-merchandising/bundles) says order lines return the components, with a reference to the bundle they came from.

**Hype Bundles.** Its docs say the products [merge into one line in the cart](https://bundle-docs.usehype.com/docs/bundles-in-the-cart-and-at-checkout-93d408d4-dcba-477e-8719-17e11228aa36), named after the bundle, and that each bundle has a hidden product in your admin. The app [uses Cart Transform](https://bundle-docs.usehype.com/docs/what-data-hype-bundles-can-access-4ac775b7-d09a-4b87-9eee-2c7551324c92) to do it. The docs don’t describe the SKUs on the finished order, so test it. Its volume discount leaves each product on its own line.

## What your warehouse’s system may read

A warehouse app doesn’t look at your admin screen. It reads order data, and three details matter:

- **Item SKU:** each [line to fulfill](https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentOrderLineItem) has its own SKU and quantity.
- **Bundle reference:** each bundled item points to a [line item group](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItemGroup) holding the bundle’s title, quantity and SKU.
- **Blank SKUs:** a variant without a SKU gives the warehouse nothing to match.

Ask the warehouse:

1. Do you import the item lines, the bundle line or both?
2. If both, could you ship the pieces **and** try to pick the set?
3. Can you show “part of Brew Starter Set” on the packing screen?
4. What happens when a SKU isn’t in your system: is the order held, or is the line skipped?

A skipped line is the dangerous one, because the box ships short and nobody notices.

## Run one test order

Do this before the bundle goes live, using an order that would expose a counting mistake. Dana’s is **two** Brew Starter Sets plus **one** loose pack of filters.

| Item | SKU | In 2 sets | Loose | Total to pick |
|---|---|---|---|---|
| Coffee, 12 oz | COF-HOUSE-12 | 2 | 0 | 2 |
| Dripper, white | DRIP-WHT | 2 | 0 | 2 |
| Filters, pack | FILT-100 | 4 | 1 | **5** |

If the warehouse says 3 filter packs, it counted one per set. If it says 1, it missed the packs inside the sets.

1. **Place the order** through your real checkout. Draft orders might use an [older checkout that doesn’t support bundles](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations), so they’re a poor test.
2. **Open it in your admin.** Check that every item has a SKU and the right quantity.
3. **Print a packing slip and a pick list.** See whether both show the pieces. Our [pick list guide](/blog/shopify-pick-list) has the setup.
4. **Export the order.** In the [CSV](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders), extra items sit on their own rows. Look at the **Lineitem quantity**, **Lineitem name** and **Lineitem SKU** columns. Shopify’s export page doesn’t say how bundles appear, so your file is the answer.
5. **Ask the warehouse for a screenshot** of the same order in its system, and the totals it would pick.
6. **Check stock.** Did each item go down by the right number?
7. **Cancel and restock** the test order, and tell the warehouse not to ship it.

If steps 2 to 4 are right and step 5 is wrong, the problem is in the warehouse’s import, not in Shopify.

## Send the warehouse a mapping table

Send this even when the order lists every piece.

| Bundle | Bundle SKU | Item SKU | Qty per set | Packing note |
|---|---|---|---|---|
| Brew Starter Set | BREW-SET | COF-HOUSE-12 | 1 | Bag upright |
| Brew Starter Set | BREW-SET | DRIP-WHT | 1 | Wrap |
| Brew Starter Set | BREW-SET | FILT-100 | 2 | Beside the dripper |

Use one row per item, and add rows for each option, such as a black dripper. Date it, and send a new one whenever the set changes.

To print the bundle’s name beside each item, Shopify’s packing slip template has a [`line_item.groups` variable](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference). The sample there prints “Part of:” and the bundle title.

## Keep SKUs and stock in step

- **Settle SKUs first.** If an item’s SKU changes later, Shopify says to [delete and recreate the bundle](https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations). The mapping table needs the new code too.
- **One SKU per variant.** Shopify [recommends unique SKUs](https://help.shopify.com/en/manual/products/details/sku). Two products sharing a code will confuse a warehouse.
- **Stock comes from the pieces.** Shopify divides each item’s stock by the number needed and uses the lowest result. With 60 bags, 45 drippers and 50 filter packs, you can sell 25 sets, because each takes two packs.
- **Watch locations.** Shopify Bundles counts overall stock, not stock by location. If 30 of those drippers are in your shop, the warehouse can pack only 15 sets, not 25.

Selling packs of one item? Read [singles, 2-packs and 4-packs from one stock count](/blog/shopify-multipacks-share-inventory).

## When a pre-packed set should keep its own SKU

If the warehouse assembles 200 boxes in advance, the finished box is a real item. Give it one SKU, count it separately, and take the pieces out of loose stock when they’re packed. Then a single “BREW-SET” line is exactly right.

Don’t do both for the same set. Choose “pick the pieces” or “pick the box”, and write it at the top of the mapping table.

## If one piece comes back

Bundled items are handled as separate lines in returns, so you can take back a broken dripper without the coffee. Create the return before you refund, because Shopify [doesn’t let you create one afterward](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders).

- Check the suggested amount against your policy for part of a set.
- Restock only what can be sold again.
- For a swap, send a separate replacement. [Bundles can’t be used in exchanges](/blog/shopify-bundles-limitations).

Tell the warehouse the item’s SKU, not “one gift set returned”.

## How Dana handles it now

Dana sent the warehouse the contents of the 14 waiting orders in a short table, so they shipped that day. Then she rebuilt the Brew Starter Set in Shopify Bundles and unpublished the old product.

Her test order came back with five filter packs, as it should. Now no bundle goes live until the warehouse has the mapping table and has sent back the right totals for one test order.

For partial returns, see [returning one item from a bundle](/blog/shopify-return-one-item-from-bundle).

If one item runs out, see [sold-out bundle items](/blog/shopify-bundle-item-out-of-stock).

## FAQ

### Do Shopify bundles have their own SKU?

A bundle has a SKU separate from its items. With Shopify Bundles, though, the order lists the items’ SKUs rather than the bundle’s.

### Why does my warehouse only see one line for a bundle?

Either the set is an ordinary product, or the warehouse’s system imports only the bundle. Check the order in your admin first: if the pieces are there, ask the warehouse about its import.

### What if the warehouse can’t read bundles at all?

Pre-pack the set under one SKU, or have the warehouse create a kit in its own system, if it offers that, using your mapping table.

### I sell in India. Does each item need its own HSN code on the invoice?

It depends on how the set is taxed. A gift hamper sold at one price can be treated differently from separately priced items. See [GST on bundles and gift hampers](/blog/gst-bundles-gift-hampers-shopify), and ask your CA.

**Related:** [Print a Pick List for Several Shopify Orders at Once](/blog/shopify-pick-list) · [Shopify Bundles Limitations: Eligibility and Theme Updates](/blog/shopify-bundles-limitations) · [Sell Singles, 2-Packs and 4-Packs From One Stock Count](/blog/shopify-multipacks-share-inventory) · [SKU Not Showing on Your Shopify Invoice?](/blog/sku-not-showing-shopify-invoice)
