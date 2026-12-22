---
title: "Purchase Orders on Shopify: Native Feature or an App?"
description: "Shopify purchase orders are built into the admin now. Create one, receive stock through a transfer, see what it can’t do and when an app or spreadsheet still helps."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Inventory", "Purchase Orders", "Suppliers", "Store Operations"]
keywords: ["shopify purchase orders", "shopify receive inventory", "stocky replacement", "shopify suppliers"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-purchase-orders.webp"
    alt: "Poster reading “Purchase orders” beside a checklist: create PO – draft; mark ordered – final; receive – transfer; Stocky – gone Aug 31"
---

Shopify purchase orders are built into the admin under **Products > Purchase orders**, so you don’t need an app to order stock from a supplier and receive it. You need an app or a spreadsheet only for the jobs the native feature leaves out, such as emailing the PO, landed costs and supplier payments.

If you used Stocky before, it’s gone: Shopify’s [Stocky page](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky) says it is no longer available after August 31, 2026, and stores need to move to Shopify’s own inventory features.

**Steps checked against Shopify’s Help Center on December 22, 2026.**

A quick note on terms: this post is about the purchase orders *you* send to suppliers. If a business customer sends you their PO number and wants it on your invoice, that’s a different job: see [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice).

## How Shopify purchase orders work

*Jordan is a fictional composite, not a real client: we made him up to walk through a reorder like the ones many Shopify stores place every month.*

Jordan sells climbing gear from Denver and reorders ropes, harnesses and carabiners from one supplier every few weeks. He used to track orders in a spreadsheet and fix stock by hand.

Shopify splits that work into two records, as its [purchase orders overview](https://help.shopify.com/en/manual/inventory-and-locations/purchase-orders) explains:

| Record | What it holds | Where |
| --- | --- | --- |
| **Purchase order** | Supplier, products, quantities, costs, payment terms | **Products > Purchase orders** |
| **Transfer** linked to it | What actually arrived, and when | **Products > Transfers** |

A purchase order has only two statuses: **Draft** and **Ordered**. Receiving happens on the linked transfer, which shows **In progress** while items are still due and **Transferred** once every unit is accounted for.

## Create a purchase order

From Shopify’s [creating purchase orders guide](https://help.shopify.com/en/manual/inventory-and-locations/purchase-orders/creating-purchase-orders):

1. Go to **Products > Purchase orders** and click **Create purchase order**.
2. Under **Supplier**, pick one, or click **Create new supplier**, fill in the details and click **Save**.
3. Choose a destination location. You can leave it empty and save a draft.
4. Add products with **Add products**, **Browse**, a barcode scan or a CSV import. Only products already in your store can be added.
5. For each line, enter **Quantity**, and if you want, the **Supplier SKU**, cost and tax percentage. Cost fills in from your last PO with that supplier, or from the variant’s cost per item.
6. In **Purchase order details**, add a reference number and a note to the supplier.
7. In **Purchasing information**, set **Payment terms** and **Supplier currency**.
8. Check the **Cost summary** and click **Save**. The PO is now a draft.
9. When you’ve placed the order with the supplier, click **Mark as ordered**. Shopify says this can’t be reversed, but you can still edit products, costs and the supplier afterwards.

To send it to the supplier, open the PO and click **More actions > Export PDF**. Shopify’s [Stocky migration page](https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky) says you can’t email a PO from the admin, so attach the PDF to your own email.

Save time on the next order: in the supplier’s **Purchasing information**, store default payment terms and currency. Edits to a supplier apply to all its existing POs, per Shopify’s [suppliers guide](https://help.shopify.com/en/manual/inventory-and-locations/purchase-orders/managing-suppliers).

## Receive the stock

When boxes arrive, receive them through a transfer. From Shopify’s [receiving guide](https://help.shopify.com/en/manual/inventory-and-locations/purchase-orders/creating-inventory-transfers):

1. Open the PO and click **Create transfer**. Choose the destination and click **Save**. The supplier and line items are filled in for you.
2. Go to **Products > Transfers**, open the linked transfer and click **Receive items**.
3. For each item, pick a **Receive action** (**Accept**, **Reject** or **Cancel**) and enter the **Quantity**. **Accept all** does every line at once.
4. Click **Save**.

What each action does:

| Action | Use it for | Effect on stock |
| --- | --- | --- |
| **Accept** | Units that arrived in good shape | Added to available stock at the destination |
| **Reject** | Damaged or wrong units | Recorded on the transfer, not added to stock |
| **Cancel** | Units the supplier won’t send | Removed from the transfer |

If a shipment comes in pieces, receive each box as it lands; the transfer stays **In progress** until everything is accounted for. You can also record **Shipping amount** and **Customs duties** on the shipment through **Edit shipment > Cost summary > Manage**.

Jordan’s supplier sent the ropes and carabiners first and the harnesses a week later. He received the first box on the day, and the harnesses showed as still due until the second box came in.

## What native purchase orders can’t do

Shopify lists these gaps on its own pages:

- **No emailing the PO.** Export the PDF and send it yourself.
- **No supplier payments or bills.** Payments happen outside Shopify.
- **Cost per item doesn’t update on receiving.** The variant’s single cost stays fixed. Weighted-average or landed-cost allocation needs a third-party app.
- **No spend-by-supplier report.** Use exports from Analytics or another tool.
- **No importing old POs.** CSV import adds line items only, and Stocky history wasn’t carried over.
- **One linked transfer per PO**, and no merging POs or turning a customer order into a PO.

Shopify’s migration page also says Sidekick can recommend items from sales data and draft a purchase order or transfer for you, which is the nearest thing to reorder suggestions built in.

## Work out landed cost yourself

Because receiving doesn’t change cost per item, your margin reports ignore shipping unless you update costs. A spreadsheet handles it. Spread the freight across lines by value, then divide by quantity.

Jordan’s order, with $180 freight (figures are made up):

| Item | Qty | Unit cost | Line value | Share of freight | Landed cost per unit |
| --- | --- | --- | --- | --- | --- |
| Ropes | 20 | $140.00 | $2,800 | $86.90 | $144.34 |
| Harnesses | 40 | $55.00 | $2,200 | $68.28 | $56.71 |
| Carabiners | 100 | $8.00 | $800 | $24.83 | $8.25 |
| **Total** | | | **$5,800** | **$180.01** | |

Rounding to the cent makes the shares add to $180.01; take a cent off one line if you want it exact. The formula for each line is:

```
landed cost per unit = unit cost + (freight × line value ÷ order value) ÷ quantity
```

Then update **Cost per item** on each variant if you want reports to reflect it.

## Native, spreadsheet or app?

| Your situation | Use |
| --- | --- |
| A few suppliers, one or two locations, you pay suppliers by bank transfer | Native purchase orders |
| You want landed cost in margin reports now and then | Native POs plus the spreadsheet above |
| You need POs emailed automatically, landed costs on every order, supplier bills or automatic reorder points | An inventory app that does those things |
| You moved off Stocky and miss its reports | Native POs and transfers first; add an app only for the report you really use |

Before you pay for an app, list the two or three jobs native POs don’t cover for you, and ask each app to show exactly those. If an app emails suppliers or reads your orders, see [Is a Shopify App Safe? Questions to Ask Before Installing](/blog/vet-shopify-app-security).

Jordan stayed native. He exports the PDF, receives boxes as they land, and runs the landed-cost sheet once a quarter.

## FAQ

### Is Stocky still available?

No. Shopify says Stocky is no longer available as of August 31, 2026, and points stores to the inventory features in the Shopify admin and Shopify POS.

### Does receiving a purchase order update my product cost?

No. Shopify says the variant’s cost per item stays fixed when you receive a purchase order or transfer. Update it yourself if your costs changed.

### Can I delete a purchase order after receiving stock?

Yes, through **More actions > Delete purchase order** on an ordered PO, but Shopify says deleting it doesn’t delete the linked transfer.

**Related:** [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice) · [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock) · [Sell Singles, 2-Packs and 4-Packs From One Stock Count](/blog/shopify-multipacks-share-inventory) · [Is a Shopify App Safe? Questions to Ask Before Installing](/blog/vet-shopify-app-security)
