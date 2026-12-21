---
title: "Split a Shopify Order by Vendor or Supplier"
description: "Split a Shopify order by vendor without extra apps: split fulfillments, supplier locations, separate packing slips, and a Flow email with only that vendor’s items."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Fulfillment", "Suppliers", "Shopify Flow", "Packing Slips"]
keywords: ["split shopify order by vendor", "shopify split order by supplier", "shopify split fulfillment", "shopify email supplier order"]
readingTime: "7 min read"
cover:
    url: "/blog/split-shopify-order-by-vendor.webp"
    alt: "Poster reading “One order 3 vendors” beside a checklist: vendor A – 2 items; vendor B – 1 item; vendor C – 1 item; each gets – its own list"
---

You can split a Shopify order by vendor without making two orders: open the order, click **Split fulfillment**, and pick that vendor’s items. Each part then ships, prints and tracks on its own, while the customer keeps one order and one payment.

Shopify doesn’t split by the **Vendor** field on its own. If every supplier has its own location, though, the split can happen automatically. If suppliers only need an email with their items, Shopify Flow can send it.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells home goods from three places. She packs candles herself, a pottery studio ships the mugs, and a weaver ships the throws. One customer buys a candle, two mugs and a throw in a single cart.

Dana has been copying the items into two emails by hand. Last week she forgot the weaver, and the customer waited nine days for the throw.

## Which way to split an order?

| You want | Use |
|---|---|
| To split an order now and then | **Split fulfillment** on the order |
| Every order split by supplier | One location for each supplier |
| Suppliers to get only their items by email | Shopify Flow, or a custom fulfillment service |
| Separate order numbers | A duplicated draft order, with side effects |

## Way 1: Split the fulfillment by hand

1. In your Shopify admin, go to **Orders** and click the order.
2. In the **Unfulfilled** section, click the menu icon and choose **Split fulfillment**.
3. Select one vendor’s items and quantities.
4. Click **Split fulfillment**.
5. Repeat for the next vendor.

You can add separate tracking to each part. The customer may get more than one shipping email. To undo a split, use **Merge fulfillment**, which works for parts at the same location. The Shopify mobile app can’t split or merge, so use a computer or the web admin ([Shopify’s fulfillment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment)).

If you only want to ship some items now, you don’t need to split first. Click **Mark as fulfilled** and deselect whatever isn’t going.

## Way 2: Split every Shopify order by vendor with locations

Shopify [splits an order across locations](https://help.shopify.com/en/manual/inventory-and-locations/locations/fulfillment) when no single location can fulfill all of it. So make each supplier a location:

1. Go to **Settings** > **Locations** and click **Add location**. Name it after the supplier and enter the address goods ship from.
2. Keep the option to fulfill online orders from that location on.
3. On each product, stock the item only at its supplier’s location. New locations start with a quantity of 0.
4. Place a test order with items from two suppliers, and check that it arrives in two parts.

Things to know before you switch:

- **Limits.** Basic, Grow and Advanced allow [10 active locations](https://help.shopify.com/en/manual/inventory-and-locations/locations/setup), and Plus allows 200.
- **Stock must be right.** If you let products sell when out of stock, one location may oversell instead of splitting.
- **Shared products.** If two suppliers stock the same item, [order routing](https://help.shopify.com/en/manual/fulfillment/setup/order-routing/understanding-order-routing) decides who ships it. The default rules favour fewer packages.
- **Shipping charges.** Checkout may show [several shipments](https://help.shopify.com/en/manual/checkout-settings/split-shipping), and rates can add up. Look at checkout with a mixed cart before you go live.
- **US sales tax.** The location that ships can affect the tax charged, because it’s the order’s origin.

If an item lands in the wrong place, click the menu in the **Unfulfilled** section, choose **Change location**, and select the items.

## Print a packing slip for each supplier

Shopify’s packing slips list the items in one shipment, so a split order can have [a slip for each part](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents).

- **One order:** open it, then **More actions** > **Print packing slips**.
- **Many orders:** select them on the **Orders** page, click **Print** > **Print packing slips**, and choose the location. You get the slips for that supplier.

Save the file as a PDF to send it on.

## Email each supplier only their items

### Option A: Shopify Flow

[Shopify Flow](https://help.shopify.com/en/manual/shopify-flow) is Shopify’s free automation app. Build one workflow per supplier:

1. Go to **Apps** > **Flow** and click **Create workflow**.
2. Choose the **Order created** trigger, or **Order paid** if suppliers should wait for payment.
3. Add a condition: **At least one of** `order / lineItems / vendor` is equal to the vendor’s name. Without it, the supplier gets an empty email for other orders.
4. On **True**, add **Send internal email**. Enter the supplier’s address and a subject.
5. In **Message**, loop through the items and keep only that vendor’s:

```liquid
Please ship these items for order {{ order.name }}:
{% for item in order.lineItems %}
  {% if item.vendor == 'Hillside Pottery' %}
    {{ item.quantity }} x {{ item.title }} {{ item.variantTitle }}
    SKU: {{ item.sku }}
  {% endif %}
{% endfor %}
```

6. Use the variable picker to add the shipping address fields the supplier needs.
7. Turn the workflow on.

The loop follows an example in [Shopify’s Flow variables guide](https://help.shopify.com/en/manual/shopify-flow/getting-started/concepts/variables). We haven’t run this exact version on a live store, so try one order first, with your own address as the recipient. Flow’s test mode [doesn’t send notifications](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow), so place a real test order.

Two limits matter. The vendor name must match your product’s **Vendor** field exactly. And the [recipient can’t be a variable](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email), which is why each supplier needs their own email step. Shopify suggests this action for staff emails. For supplier emails with attachments, see [order alerts for staff and suppliers](/blog/shopify-order-alert-emails-staff-suppliers).

Send only what the supplier needs to ship. They don’t need the customer’s email or what else was in the cart.

### Option B: A custom fulfillment service

This is Shopify’s own setting for [suppliers who work by email](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/custom-fulfillment). Go to **Settings** > **Shipping and delivery** > **Custom order fulfillment**, click **Fulfillment service**, and add the supplier’s name and email. Then assign their products to it with **Edit locations** on each product.

When you mark those items as fulfilled, Shopify emails the supplier the order and customer details, including the items to ship. The order says fulfilled before the box has left, though, and Shopify doesn’t update its progress. You add the tracking yourself.

## Should you duplicate it into two orders?

Only if you need two order numbers. **Duplicate** creates a [draft with the same products and customer](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), but not the discounts or shipping rate. You then have to remove items from both sides.

- **Order count goes up,** so average order value goes down.
- **Payment stays on the first order.** The second one has none of its own.
- **Stock and sales can count twice** if the same items stay on both.
- **The customer sees two orders** for one purchase.
- **Tax invoices get harder,** because one sale now sits on two records.

In India, splitting the parcels doesn’t mean splitting the invoice. When one GSTIN supplies everything, one GST invoice can cover two boxes. See [one GST invoice or two](/blog/partial-shipment-gst-invoice), and [two GSTINs on one store](/blog/multiple-gstin-shopify-store) if your stock ships from two States. Ask your CA before you split an order for tax reasons.

## How Dana handles it now

Dana made the pottery studio and the weaver into locations and stocked their products only there. A mixed cart now arrives as three parts. Flow emails each maker their own items as soon as the order is paid, and Dana prints slips for her own shelf.

She still checks the **Unfulfilled** list every morning. When a maker sends tracking, she adds it to that part of the order, so the customer hears about each box as it leaves. Her shipping policy now says orders may arrive in separate parcels.

## FAQ

### Can Shopify automatically split an order by vendor?

Not by the Vendor field. It splits by location, so give each supplier a location and stock their products only there.

### Can I email each supplier only their own items?

Yes. In Shopify Flow, use **Send internal email** with a loop that checks each item’s vendor. Add one email step for each supplier.

### Will my customer be charged twice if I split a fulfillment?

No. Splitting a fulfillment keeps one order and one payment. Location-based splits can change the shipping price at checkout, so test a mixed cart.

### Can I split two units of the same product between suppliers?

By hand, yes: Shopify lets you split by quantity. Split shipping at checkout won’t do it, because all units of one line item must ship from one location.

**Related:** [Shopify Order Alerts for Staff and Suppliers](/blog/shopify-order-alert-emails-staff-suppliers) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders) · [Order Shipped in Two Boxes: One GST Invoice or Two?](/blog/partial-shipment-gst-invoice) · [Selling From Two States: Two GSTINs on One Store](/blog/multiple-gstin-shopify-store)
