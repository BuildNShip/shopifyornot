---
title: "Print a Pick List for Several Shopify Orders at Once"
description: "Print one Shopify pick list for 30 orders: total quantities per SKU, sorted by shelf, with no app. Plus batches, a spreadsheet backup and a no-reprint tag."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Fulfillment", "Pick List", "Packing Slips", "Orders"]
keywords: ["shopify pick list", "print pick list shopify", "shopify batch picking", "shopify bin location"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-pick-list.webp"
    alt: "Poster reading “Pick list 30 orders” beside a checklist: shelf A1 – 12 pcs; shelf A4 – 7 pcs; shelf B2 – 19 pcs; then – pack"
---

You can print one Shopify pick list for many orders without an app. Create a pick list template that groups by product, select your orders, then click **Print → Print multiple documents** and choose the pick list. You get a single document with the quantity to collect for each product, instead of 30 packing slips.

Then you walk the shelves once and sort items into orders at the packing table.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs Ridgeline Roasters from a small stockroom. After a weekend sale she had 30 orders to pack. She printed 30 packing slips and walked to the espresso shelf 19 times.

Her helper started on the same stack from the other end. Two orders got packed twice, because nothing showed which slips had already been picked.

## One list or 30 slips?

| | Pick by product (batch) | Pick by order |
| --- | --- | --- |
| What’s on it | Total of each product across all orders | Each order’s items, order by order |
| Walks to a shelf | One | One per order |
| Sorting afterwards | Yes, at the table | None |
| Best for | Many small orders with the same few products | Few orders, or large ones with different items |
| Watch out for | Mixing up orders while sorting | Slow on busy days |

A pick list is for collecting. You still need a packing slip per order for sorting and for the box.

Here’s the saving on four orders:

| Order | Espresso | Decaf | Filters |
| --- | --- | --- | --- |
| 1 | 2 | 1 | |
| 2 | 1 | | 1 |
| 3 | 3 | | |
| 4 | | 1 | 1 |
| **Pick** | **6** | **2** | **2** |

That’s three stops for 10 items. Order by order, it’s seven.

## Set up your Shopify pick list template

You do this once. Shopify’s [pick list template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) uses options, so there’s no code.

1. In your Shopify admin, go to **Settings → Shipping and delivery**.
2. In **Documents**, open your pick list template, or click **Create document** and choose the pick list type.
3. Set **Pick by** to **Product**.
4. Set **Sort by** to **Bin location (A to Z)** if you use bins. Otherwise choose **SKU (A to Z)**.
5. Under **Fulfillment status**, keep **Open** and **In progress**. Leave out **On hold**, so you don’t pick orders that shouldn’t ship.
6. Choose the columns. Quantity, SKU, product title, variant and bin location are enough for most stores. Drag them into order.
7. Click **Preview**, then **Save**.

Add **Variant image** if you have look-alike products or a new helper. A second template with **Pick by** set to **Order** is handy for your big orders.

## Print it for several orders

1. Go to **Orders** and filter to **Unfulfilled**.
2. Tick the orders you’ll pack in this round.
3. Click **Print → Print multiple documents**.
4. Select your pick list. Add packing slips at the same time if you want them.
5. If you see **Location**, choose where you’re picking.
6. Choose the **Paper size** and click **Continue to print**.
7. Print from the preview tab.

Three things to know from [Shopify’s printing guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents):

- **Pop-ups must be allowed.** The documents open in a new tab, and nothing prints if your browser blocks it.
- **The limit is 1,500 documents at a time.** A pick list counts as one, however many orders it covers.
- **Your helper needs the right permission.** Staff need **Fulfill and ship** to see pick list templates.

## Sort by shelf with bin locations

A list sorted by product name sends you back and forth. Bin locations put it in walking order.

1. Go to **Products → Inventory** and click **Export**. Choose the location, then **Export variants**.
2. Fill in the **Bin name** column, such as `A-01`. Leave **On hand (new)** empty so your stock counts don’t change.
3. Go back to **Products → Inventory**, click **Import** and add the file.

Use leading zeros. Bins [sort character by character](https://help.shopify.com/en/manual/inventory-and-locations/setup/bin-locations), so `A-10` comes before `A-9`, but after `A-09`. Each variant can have only one bin per location.

## Don’t print the same order twice

Shopify’s order filters don’t include “already printed”, so mark orders yourself. You have two choices.

### Use a tag

1. Right after printing, keep the same orders selected.
2. Click **⋯ → Add tags** and add a tag such as `picked-1221-am`.
3. For the next round, filter by **Tagged with**, choose **Is not**, and pick that tag.

Save that view so you can reuse it. Don’t remove the tag if an order comes back to the shelf. Add a second one, such as `repick`.

### Or use Shopify’s batches

[Batch fulfillment](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/batch-fulfillment) keeps a group of up to 250 orders together from picking to packing. It suits you if two people work at the same time.

1. In **Orders**, select the orders and click **Create batch**.
2. Open the batch and assign someone to each step.
3. In the **Pick** step, create the pick list.
4. In **Print**, create the packing slips and labels.
5. In **Pack**, scan items to check them, if your products have barcodes.
6. On the last step, click **Close batch**.

Shopify says batches are available to all stores. Buying labels inside one works only where Shopify Shipping is supported.

## Spreadsheet backup: total quantity per SKU

Use this if you want totals the template can’t give you, such as units per supplier.

1. Filter to the orders you want, select them, and click **Export**.
2. Open the CSV. [Each extra item sits on its own row](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).
3. Select the data and choose **Insert → PivotTable**.
4. Put **Lineitem sku** and **Lineitem name** in **Rows**.
5. Put **Lineitem quantity** in **Values**, and check it says **Sum**, not **Count**.

Two warnings. Products without a SKU all land in one blank group, so keep the name in as well. And **Lineitem quantity** is what was ordered, so check partly shipped orders by hand.

If SKUs lose their leading zeros, see [exporting orders to Excel](/blog/export-shopify-orders-excel).

## Check bundles before you trust the list

You need to pick the three things in the box, not “1 gift set”.

With Shopify’s own Bundles app, orders [list the SKU of each item in the bundle](https://help.shopify.com/en/manual/products/bundles/shopify-bundles), not a bundle SKU. Shopify’s pick list pages don’t say how a bundle prints, and other bundle apps can work differently.

So place one test order with a bundle and one of its items bought separately. Print the pick list and see whether the totals match what you’d collect. If they don’t, pick bundles from their packing slips.

## How Dana handles it now

Dana’s template picks by product and sorts by bin. She prints one list per round, tags the orders straight away, and puts everything on the packing table. Then she works through the packing slips one at a time.

If something is left over at the end, or an order comes up short, she stops and checks before sealing any more boxes. That count at the table is what catches mistakes now.

Colors easy to mix up? [Add product images to the packing slip](/blog/product-images-shopify-packing-slip) too. If bundles are involved, check [which SKUs your warehouse sees](/blog/shopify-bundle-sku-warehouse).

## FAQ

### Does Shopify have a pick list?

Yes. It’s one of the document types in **Settings → Shipping and delivery → Documents**, and you print it from the **Orders** page.

### Can I combine several orders into one pick list?

Yes. Select the orders before you print. The pick list is always one document for all of them. Set **Pick by** to **Product** to see totals.

### What’s the difference between a pick list and a packing slip?

A pick list tells you what to collect from the shelves, often for many orders. A packing slip lists what’s in one shipment and goes in the box.

### Can I sort a pick list by shelf?

Yes. Add bin names through the inventory CSV, then sort by **Bin location**. That sort is available only when **Pick by** is **Product**.

### Can I email the pick list to my warehouse?

You can save the printed list as a PDF and send it. For automatic emails, see [emailing packing slips to your warehouse](/blog/email-packing-slips-warehouse-shopify).

**Related:** [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers) · [Email Packing Slips to Your Warehouse Automatically](/blog/email-packing-slips-warehouse-shopify) · [Export Shopify Orders to Excel Without Broken Rows](/blog/export-shopify-orders-excel) · [Make a Delivery Note in Shopify (No Prices, Signature Line)](/blog/shopify-delivery-note)
