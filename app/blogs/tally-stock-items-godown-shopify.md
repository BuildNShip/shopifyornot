---
title: "Shopify Orders in Tally: Stock Items, HSN and Godowns"
description: "Tidy Shopify Tally stock items after an import: fix duplicate item names, add HSN codes to old items, and move stock to the right godown with a stock journal."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Tally", "Inventory", "HSN Codes", "Shopify India"]
keywords: ["shopify tally stock items godown", "tallyprime duplicate stock items", "tally hsn code stock item", "tally stock journal godown transfer"]
readingTime: "8 min read"
cover:
    url: "/blog/tally-stock-items-godown-shopify.webp"
    alt: "Poster reading “Stock items in Tally” beside a checklist: names – match; HSN – set it; godown – check; first – test one"
---

If your Shopify Tally stock items look wrong after an import, fix them in TallyPrime. Rename or tidy the items, add HSN codes to the old ones, and use a stock journal to correct the godown. [GST Pro](https://apps.shopify.com/gst-invoice-pro) brings in the vouchers, but it doesn’t let you pick a godown, and it doesn’t rewrite the GST details of an item that already exists in Tally.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Tally Solutions makes TallyPrime. If you haven’t linked the two yet, begin with [connecting GST Pro to Tally](/blog/gst-pro-tally-integration).

**Steps checked against [GST Pro’s Tally guide](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) and [TallyPrime’s help](https://help.tallysolutions.com/manage-stock-item-tally/) on December 21, 2026.** Tally’s menus vary a little by release.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru has kept its books in Tally for four years. Her bookkeeper imported November’s Shopify sales, and the amounts were right. The stock wasn’t.

- “Indigo Kurta” and “Indigo Cotton Kurta – M” were now two items. The second was the new Shopify title.
- Some old items had no HSN code in Tally, although the GST invoices showed one.
- Main Location showed **minus 120 kurtas**. The Peenya godown, where they were really packed, still showed all 300.

## What to fix where

| What you see | Fix it in |
| --- | --- |
| Two items for one product | Tally, then agree on names with whoever edits Shopify |
| No HSN on an old Tally item | Tally’s stock item or stock group |
| No HSN on the GST invoice | GST Pro’s **Products & HSN** |
| Stock leaves the wrong godown | Tally, with a stock journal |
| Sales or refund totals differ | See [Tally not matching Shopify sales](/blog/tally-not-matching-shopify-sales) |

**Back up your Tally data before any of this.** If a month’s GSTR-1 is already filed, ask your accountant before you change its vouchers or tax details.

## Agree on names before the first import

Tally has to connect each product on an order to a stock item. When a SKU or title changes in Shopify, the import can bring Tally a name it doesn’t know. That’s how one kurta becomes two items.

1. Import **one** order with **GST Pro → Single Loader**. Pick one with a size or colour variant.
2. Open the voucher and note exactly how each item is named.
3. Compare that with your existing stock items.
4. Decide on one naming style. In Tally, you can change an item’s name under **Alt+G (Go To) → Alter Master → Stock Items**.
5. Load a second order for the same product and check it lands on the same item.

Do this before importing a full month. Then give the list of names and SKUs to everyone who edits products in Shopify.

### What about aliases and part numbers?

TallyPrime can store more than one alias for an item, and a part number too. Its [developer reference](https://help.tallysolutions.com/sample-xml/) says other software can use those fields to map items. GST Pro’s docs don’t say that its import matches on them. An alias helps your team find an item by SKU, but don’t count on it to prevent duplicates until you’ve tested one order.

## Clean up duplicate stock items

TallyPrime’s stock item help covers changing and deleting items. It doesn’t describe a merge button. It also won’t delete an item that’s [used in a transaction, or part of an opening balance or closing stock](https://help.tallysolutions.com/manage-stock-item-tally/).

So you empty the duplicate first:

1. Choose which item to keep, usually the one with the history.
2. List the vouchers that use the duplicate.
3. Open each one and change the item to the one you’re keeping. Check that the quantity, rate and tax haven’t moved, then save.
4. When nothing uses the duplicate, open it in **Alter Master** and press **Alt+D** to delete it.
5. Load one new order and check that the duplicate doesn’t come back.

If there are hundreds of vouchers, ask your accountant whether it’s worth it, or whether to stop using the duplicate from a set date.

Variants aren’t always duplicates. If you count M and L separately, they should be separate items.

## Add HSN codes to stock items already in Tally

GST Pro works out each order’s tax from the HSN and rate saved in the app. It doesn’t go back and fill in the masters you made in Tally years ago. Set those yourself.

**One item:**

1. Press **Alt+G (Go To) → Alter Master → Stock Items** and select the item.
2. Set **GST applicability** to **Applicable**.
3. For **HSN/SAC**, choose **Specify Details Here** and enter the code.
4. For the GST rate, choose **Specify Details Here**, set **Taxability Type** to **Taxable** and enter the rate.
5. Press **Ctrl+A** to save.

**A whole range:** if all your bedsheets share a code, set the details on their [stock group](https://help.tallysolutions.com/set-up-gst-rate-hsn-sac-details/) and choose **As per Company/Group** on the items.

**Many items at once:** open **Alt+G → [GST Rate Setup](https://help.tallysolutions.com/india-gst-rate-setup-tally/) → Stock Items**. Select items with the **Spacebar**, press **Alt+S**, enter the details and the **Effective Date**, then save.

Two cautions:

- **Tally looks at the ledger first.** By default, it takes GST details from the ledger, then its group, then the stock item, stock group and company. If your sales ledger has its own rate, a new rate on the item may not be used. Ask your accountant before changing that order under **F11**.
- **Rate changes reach old vouchers.** Tally’s help says the GST status of related vouchers updates when rates change in the masters. Choose the effective date with care.

Use the same codes in both places. A kurta with one HSN in GST Pro and another in Tally will cause questions later. See [HSN codes and rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).

## Shopify Tally stock items and the godown problem

GST Pro’s Tally import has no setting to choose a godown. Main Location is [Tally’s default](https://help.tallysolutions.com/tally-prime/godowns-locations/godowns-locations-faq-tally/), so open an imported voucher and see where its stock was taken from. If that isn’t where you pack, you have two ways to correct it.

### Option 1: One stock journal a week

Imported sales have taken stock from Main Location. The goods really left from Peenya. A stock journal from Peenya **to** Main Location cancels the minus and lowers Peenya to its true figure.

1. Add up the quantity sold for each item, less any returned to stock.
2. Press **Alt+G (Go To) → Create Voucher**, then **Alt+F7** for a stock journal.
3. Under **Source**, select the item and the godown you pack from, and enter the quantity.
4. Under **Destination**, select the same item and **Main Location**, with the same quantity.
5. Press **Ctrl+A** to save.

| Kurtas | Peenya | Main Location | Total |
| --- | --- | --- | --- |
| Before the import | 300 | 0 | 300 |
| After importing 120 sales | 300 | −120 | 180 |
| After the stock journal | 180 | 0 | 180 |

The total doesn’t change, only where it sits. Tally’s help says a [stock journal affects inventory, not your books of accounts](https://help.tallysolutions.com/stock-journal/).

If you do this often, create a voucher class for the stock journal with **Use Class for Inter-Godown Transfers** set to **Yes**. You then pick each item only once.

### Option 2: Correct single vouchers

For a handful of orders, open the voucher, select the item and change the godown on the **Allocations** screen. It’s exact, but slow.

### Is this a real stock transfer?

No. This journal corrects a record of goods that have already been sold. Moving unsold stock from one of your places to another is different, and those goods need papers for the road. See [delivery challans for stock transfers](/blog/stock-transfer-delivery-challan-shopify).

## Which system holds the true count?

Pick one. If Shopify controls what you can sell, count there and treat Tally’s stock as the accounting record. Compare the two once a month, by item, before closing.

GST Pro’s guide doesn’t describe sending stock levels from Tally back to Shopify.

## How Ananya handles it now

She kept “Indigo Kurta” as the item, moved nine vouchers off the duplicate and deleted it. Her bookkeeper then set HSN codes by stock group, so kurtas and bed linen each took one entry.

For godowns, they use the weekly stock journal. Peenya came down to 180, which matched the shelf count to the piece, and Main Location went back to zero.

The new habit is about names. When the design team wants a new product title, they add it to a shared sheet first. After it goes live, the bookkeeper loads one order and checks it before the month’s import.

## FAQ

### Can GST Pro import orders into a particular Tally godown?

No, there’s no setting for it. Import first, then move the quantity with a stock journal or correct the voucher.

### Can I merge two stock items in TallyPrime?

Tally’s stock item help doesn’t describe a merge. Change the vouchers to the item you’re keeping, then delete the unused one.

### Why does an old Tally item have no HSN after the import?

GST Pro doesn’t rewrite the GST details of stock items already in Tally. Add the code on the item or its stock group.

### Will changing a product title in Shopify affect Tally?

It can. The next import may bring a name Tally doesn’t recognise. Agree on the change first, then test one order.

### Does a stock journal change my GST or sales figures?

It moves stock between godowns and doesn’t affect your books of accounts. Your sales vouchers stay as they are.

**Related:** [Connect GST Pro to Tally and Import Shopify Sales](/blog/gst-pro-tally-integration) · [Tally Not Matching Shopify Sales? Check These First](/blog/tally-not-matching-shopify-sales) · [Tally Shows the Wrong State for a Shopify Order? Fix It](/blog/tally-wrong-state-shopify-order) · [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify)
