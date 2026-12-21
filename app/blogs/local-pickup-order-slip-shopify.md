---
title: "Print a Pickup Slip for Shopify Local Pickup Orders"
description: "Make a Shopify local pickup slip with a big PICKUP heading, order number, items, amount to collect and a signature line. Free template code, plus a Pixi version."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Local Pickup", "Packing Slips", "Printing"]
keywords: ["shopify local pickup slip", "shopify pickup in store packing slip", "print pickup orders shopify", "shopify pickup slip template"]
readingTime: "8 min read"
cover:
    url: "/blog/local-pickup-order-slip-shopify.webp"
    alt: "Poster reading “Pickup slip” beside a checklist: collect – in store; items – 3; paid – yes; signed by – ________"
---

To print a Shopify local pickup slip, make a second document template with a big PICKUP heading. Then filter your orders by **Delivery method: Pickup in store** and print that template for them. It’s free, and no app is needed.

An app helps when you want one template that changes its heading by itself, or slips that print or email as orders come in.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the order document app covered in the second half of this post.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s studio has a small counter where local customers collect candles. Every order printed on the same packing slip, whether it was going by courier or not.

One Saturday, a pickup bag was sealed into a courier box. The same day, a customer who’d chosen cash on pickup walked out without paying, because the slip said nothing about money.

## What goes on the slip

| Line | Who needs it |
| --- | --- |
| **PICKUP**, large and at the top | The packer, so it goes on the right shelf |
| Order number | The customer brings it, and the counter matches it |
| Customer’s name | The person searching the shelf |
| Items and quantities | Checked together at the counter |
| **PAID** or **COLLECT ₹…** | Whoever hands over the bag |
| Pickup location | Stores with more than one counter |
| Name, signature, date | Your record that it was collected |

Leave out what the counter doesn’t need. The slip sits on a shelf other people can see, so skip the customer’s address, email and full phone number.

## Make a Shopify local pickup slip without an app

Shopify lets you build your own [order documents](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates).

1. Go to **Settings → Shipping and delivery**.
2. In **Documents**, click **Create document → Blank template**.
3. Name it “Pickup slip”.
4. Paste the code below and change the location’s name.
5. Click **Preview** and choose a pickup order.
6. Click **Save**.

```liquid
<style>
  body { font-family: Arial, sans-serif; font-size: 16px; color: #000; }
  .big { font-size: 44px; font-weight: bold; margin: 0; }
  .pay { font-size: 24px; font-weight: bold; border: 2px solid #000; padding: 8px; }
</style>

<p class="big">PICKUP</p>
<p class="big">{{ order.name }}</p>
<p><strong>{{ customer.name }}</strong></p>
<p>Collect from: YOUR LOCATION NAME</p>

{% if order.financial_status == "paid" %}
  <p class="pay">PAID</p>
{% elsif order.total_outstanding > 0 %}
  <p class="pay">COLLECT {{ order.total_outstanding | money }}</p>
{% else %}
  <p class="pay">CHECK PAYMENT: {{ order.financial_status_label }}</p>
{% endif %}

{% for line_item in order.line_items %}
  <p>☐ {{ line_item.quantity }} × {{ line_item.title }} {{ line_item.sku }}</p>
{% endfor %}

<p><s-barcode type="qrcode" value="{{ order.name | escape }}" height="20" /></p>
<p>Collected by: ______________ Signature: ______________ Date: ________</p>
```

The names come from Shopify’s [template variable list](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference). The square code holds the order number, so a phone or scanner can read it into the search box.

## Print it for pickup orders only

1. Go to **Orders** and add the filter **Delivery method: Pickup in store**. Shopify lists it with its other [order filters](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders).
2. Add **Fulfillment status: Unfulfilled**.
3. Save the view as “Pickups to pack”.
4. Select the orders and click [**Print → Print multiple documents**](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents).
5. Choose only “Pickup slip”, pick the paper size, and print.

This template always says PICKUP, even if you print it for a courier order. The filter keeps it honest, so print from the saved view.

**Shipped and collected in one order?** Shopify says customers may be able to ship some items and collect others. The slip above lists the whole order. For those, use a **Packing slip** template with PICKUP at the top. Packing slips list only the items in one shipment, but their variables don’t include the payment status.

**On Shopify POS Pro?** You may not need any of this. When staff prepare a pickup order, POS can [print a pickup slip](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/order-management/pickup-in-store-for-online-orders) with a QR code that finds the order again at the counter.

## In Pixi: a heading that changes by itself

Want no code? Create a second packing slip template, set its title to PICKUP if the design has that setting, and print it for pickup orders.

For one template that handles both kinds, the slip has to read the delivery method. That’s a code change, so printing it needs Pixi’s **Plus** plan. Open a copy of your slip, click **Customize → Code editor → Query**, and add this to the order’s fields:

```graphql
displayFinancialStatus
totalOutstandingSet { presentmentMoney { amount currencyCode } }
fulfillmentOrders(first: 10) {
  nodes {
    status
    deliveryMethod { methodType }
    assignedLocation { name }
    lineItems(first: 50) {
      nodes { remainingQuantity productTitle variantTitle sku }
    }
  }
}
```

A [fulfillment order](https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentOrder) is a group of items that leave from one place. Each has its own delivery method, so this also handles mixed orders. In the **Liquid** tab, use this for the top of the slip and the items:

```liquid
{% for group in order.fulfillmentOrders.nodes %}
  {% if group.status != "CANCELLED" and group.status != "CLOSED" %}
    {% if group.deliveryMethod.methodType == "PICK_UP" %}
      <h1 style="font-size: 44px;">PICKUP</h1>
      <p>Location: {{ group.assignedLocation.name }}</p>
    {% elsif group.deliveryMethod.methodType == "LOCAL" %}
      <h1>LOCAL DELIVERY</h1>
    {% elsif group.deliveryMethod.methodType == "SHIPPING" %}
      <h1>SHIP</h1>
    {% else %}
      <h1>CHECK DELIVERY METHOD</h1>
    {% endif %}
    {% for item in group.lineItems.nodes %}
      {% if item.remainingQuantity > 0 %}
        <p>☐ {{ item.remainingQuantity }} × {{ item.productTitle }} {{ item.variantTitle }} {{ item.sku }}</p>
      {% endif %}
    {% endfor %}
  {% endif %}
{% endfor %}

{% assign due = order.totalOutstandingSet.presentmentMoney.amount | plus: 0 %}
{% if order.displayFinancialStatus == "PAID" %}
  <h2>PAID</h2>
{% elsif due > 0 %}
  <h2>COLLECT {{ due }} {{ order.totalOutstandingSet.presentmentMoney.currencyCode }}</h2>
{% else %}
  <h2>CHECK PAYMENT</h2>
{% endif %}
```

Keep your template’s order number and customer name, and add a signature line. The delivery types come from [Shopify’s list](https://shopify.dev/docs/api/admin-graphql/latest/enums/DeliveryMethodType). Pickup is spelled `PICK_UP`, with an underscore.

Two things to know:

- **Print before the handover.** Once the order is picked up, those groups are closed and the items no longer show.
- **Check the location if you transfer stock.** The code prints where Shopify expects the order to be fulfilled. If you move stock between stores, compare it with the pickup location on the order.

If the heading and items stay blank on an open order, contact Pixi support. Shopify gives apps separate permission to read fulfillment orders, and Pixi’s docs don’t say how that’s handled.

## Print or email pickup slips automatically

**Star printer.** Pixi can [auto-print new orders](https://pixi.rldocs.com/docs/connect-a-star-printer-to-auto-print-orders-0f42d11c-9c74-4a1a-ad9c-aa2fab0442f6) on a Star mC-Print3. Its **Print orders from** setting filters by channel: all orders, Online Store, Point of Sale, draft orders or other channels. There’s no pickup filter. So use the template with the changing heading, and let every slip say PICKUP or SHIP. Choose a layout narrow enough for the receipt size you set.

**Email to the counter.** Use Shopify Flow for a second shop that packs its own pickups:

1. Start with the **Order created** trigger.
2. Add a condition on the order’s fulfillment orders: at least one has a delivery method type equal to `PICK_UP`.
3. Add Pixi’s [**Send document** action](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c), with the counter’s address in **Send to email** and the pickup slip’s ID in **Template ID**.
4. Try it with one pickup and one shipping order before you rely on it.

Sending from your own address needs Pixi’s **Pro** plan, and from Pixi’s address, **Plus**. The other fields are explained in [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document).

## At the counter

1. Ask for the order number and name, and find the bag.
2. Tick the items off together.
3. If the slip says COLLECT, take the payment and record it on the order.
4. Get a signature, and keep the slip.
5. Click **Mark as picked up** while the customer is still there.

A slip is only a snapshot. If someone pays online after you print it, the paper still says COLLECT, so check the order before you ask for money.

The slip doesn’t tell the customer to come. That’s a separate message, covered in [Shopify’s ready for pickup notification](/blog/shopify-ready-for-pickup-notification).

## How Nisha handles it now

Nisha uses the free template. Twice a day she opens “Pickups to pack”, prints the slips and staples one to each bag. Pickup bags go on their own shelf, and the courier table never sees them.

At the counter, the boxed line decides what happens next: PAID gets a signature, COLLECT gets the card machine first. She keeps signed slips in a folder by month.

To reward people who collect, see [local pickup discounts](/blog/shopify-local-pickup-discount).

## FAQ

### Can I print only pickup orders in Shopify?

Yes. Filter **Orders** by **Delivery method: Pickup in store**, select them and print. Save the filter as a view.

### Does the normal packing slip say it’s a pickup order?

Shopify’s list of packing slip variables doesn’t include a delivery method. Use a separate template with PICKUP typed at the top.

### Can Pixi auto-print pickup orders only?

Not according to its docs. The Star printer setting filters by sales channel. Use a template that prints PICKUP or SHIP on each slip.

### Is a signed pickup slip useful?

It’s your record that someone collected the goods, with a name and date. Keep it with the order. It isn’t a receipt for payment.

### Can I use this slip for local delivery?

A delivery needs an address and proof of what was handed over. Use a [delivery note](/blog/shopify-delivery-note) instead.

**Related:** [Shopify Ready for Pickup Message: Email, SMS, WhatsApp](/blog/shopify-ready-for-pickup-notification) · [Make a Delivery Note in Shopify (No Prices, Signature Line)](/blog/shopify-delivery-note) · [Auto-Print Shopify Orders on a Star Printer](/blog/pixi-star-printer-auto-print-orders) · [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document)
