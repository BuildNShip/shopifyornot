---
title: "Make a Delivery Note in Shopify (No Prices, Signature Line)"
description: "Make a Shopify delivery note with no prices, the quantity in each delivery and a signature line, using Shopify’s own packing slip template or a Pixi design."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Delivery Notes", "Packing Slips", "Local Delivery", "Printing"]
keywords: ["shopify delivery note", "delivery note without prices", "shopify delivery note template", "shopify packing slip signature"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-delivery-note.webp"
    alt: "Poster reading “Delivery note” beside a checklist: ordered – 10; delivered – 6; to follow – 4; signed by – ________"
---

To make a Shopify delivery note, add a signature line to a packing slip template. Shopify’s packing slips already list the items in one shipment, and its documented default contents don’t include prices, so you only need to add a few lines of code. No app is needed.

Use an app when you want your own design, or a PDF sent by email.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app covered in the second half of this post.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.** We haven’t run this code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s driver delivers candles to cafés and hotels around the city. One hotel ordered 40 jars, and the first trip carried 25.

A week later the hotel said only 20 had arrived. Nisha had the invoice for 40 and nothing that said what was handed over that day, or who took it. The invoice in the box also showed the hotel’s prices to everyone at reception.

## Delivery note, packing slip or invoice?

| | Packing slip | Delivery note | Invoice |
| --- | --- | --- | --- |
| Who reads it | Your packer | The person receiving the goods | Whoever pays |
| Main job | Pack the right items | Prove what was handed over | Ask for or record payment |
| Prices | No | No | Yes |
| Quantity | Per shipment | Ordered and in this delivery | Billed |
| Signature | No | Yes | Not usually |

A packing slip and a delivery note are nearly the same page. The signature is what turns one into the other.

## Make a Shopify delivery note without an app

1. In Shopify admin, go to **Settings → Shipping and delivery**.
2. In the **Documents** section, click [**Create document → Packing slip**](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates).
3. Name it “Delivery note”.
4. Leave **Set as default template for packing slips** off if your packers still need the normal slip.
5. In the code, change the title to “Delivery note”. Replace the item list with the table below, and put the signature block at the end.
6. Click **Preview** and choose an order.
7. Click **Save**.

```liquid
<table>
  <tr>
    <th>Item</th><th>SKU</th><th>Ordered</th><th>In this delivery</th>
  </tr>
  {% for line_item in line_items_in_shipment %}
  <tr>
    <td>{{ line_item.title }} {{ line_item.variant_title }}</td>
    <td>{{ line_item.sku }}</td>
    <td>{{ line_item.quantity }}</td>
    <td>{{ line_item.shipping_quantity }}</td>
  </tr>
  {% endfor %}
</table>

{% unless includes_all_line_items_in_order %}
  <p>Other items from this order are not in this delivery.</p>
{% endunless %}

<p>Received in good condition, except as noted:</p>
<p>Name: ____________________ Signature: ____________________</p>
<p>Date: ____________________ Time: ____________________</p>
```

These names come from Shopify’s [packing slip variable reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference). `quantity` is the total ordered, and `shipping_quantity` is the number in this shipment.

### Print it

- **One order:** open it, then click **More actions → Print multiple documents** and choose “Delivery note”.
- **Several orders:** select them on the **Orders** page, then click **Print → Print multiple documents**.

**Print packing slips** is a different button. It [prints only your default packing slip](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents). So make the delivery note the default if you want it there.

### Print two copies

Leave one with the customer and bring the signed one back. A signature on the only copy, left at reception, helps nobody.

## Partial deliveries: ordered, delivered, remaining

If you send an order in two trips, split it before you print. In the **Unfulfilled** section, open the menu, click **Split fulfillment** and choose what goes later. Shopify then [prints a separate slip for each shipment](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents).

Nisha’s hotel order should have produced this on the first trip:

| Item | Ordered | In this delivery | Still to come |
| --- | --- | --- | --- |
| Candle jar, 200 g | 40 | 25 | 15 |

Don’t work out “still to come” as ordered minus shipped if there are more than two trips. On the third trip, that sum ignores the second. Write it by hand, or use the Pixi version below, which reads the number from the order.

## Make a delivery note in Pixi

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, then a packing slip design. Check it in **Preview**, and click **Proceed with Selected**. Starting from an invoice means more to remove.
3. Click **Customize**. Change the title to “Delivery note” if the design has a setting for it, and turn off anything the customer’s staff don’t need.
4. Add a signature line. If there’s a notes or footer setting, a line of underscores there is enough.
5. Preview, then save.

Those are no-code settings, and they vary by design. If yours has no place for a signature, the next step is a code change, and printing the template then needs Pixi’s **Plus** plan.

**With Pixi AI**, open **Customize → Modify with AI** and ask: *“Turn this into a delivery note. Remove all prices, tax and totals. Show the quantity ordered, quantity in this delivery and quantity remaining. Add lines for name, signature, date and time at the bottom.”*

### Show one shipment and what’s left

To print a particular delivery, the template needs the order’s shipments. Shopify calls them [fulfillments](https://shopify.dev/docs/api/admin-graphql/latest/objects/Fulfillment). Add this to the order’s fields in **Code editor → Query**:

```graphql
fulfillments(first: 10) {
  createdAt
  status
  fulfillmentLineItems(first: 50) {
    nodes {
      quantity
      lineItem {
        title
        variantTitle
        sku
        currentQuantity
        unfulfilledQuantity
      }
    }
  }
}
```

Then use this in the **Liquid** tab in place of the item list:

```liquid
{% assign done = order.fulfillments | where: "status", "SUCCESS" | sort: "createdAt" %}
{% assign shipment = done | last %}
{% if shipment %}
  <table>
    <tr><th>Item</th><th>Ordered</th><th>In this delivery</th><th>Still to come</th></tr>
    {% for line in shipment.fulfillmentLineItems.nodes %}
    <tr>
      <td>{{ line.lineItem.title }} {{ line.lineItem.variantTitle }}</td>
      <td>{{ line.lineItem.currentQuantity }}</td>
      <td>{{ line.quantity }}</td>
      <td>{{ line.lineItem.unfulfilledQuantity }}</td>
    </tr>
    {% endfor %}
  </table>
{% else %}
  <p>Nothing on this order is marked as fulfilled yet.</p>
{% endif %}
```

Three things to know:

- **It prints the latest shipment.** Print each note before you fulfill the next part.
- **A shipment exists only after you mark it as fulfilled.** Shopify’s own slip is easier if you print before that.
- **“Still to come” is today’s number.** An old note printed again later will show what’s left now, not what was left then.

Raise `first: 50` if you ship more than 50 different items at a time.

## Delivery instructions and local delivery

The order note often holds the gate code or “call before 10”. In Shopify’s template, print it with `{{ order.note }}`. In Pixi, add `note` to the query and print `{{ order.note }}`.

Read a few real notes first. Some hold gift messages or remarks from your team that the person at the door shouldn’t see.

For **local delivery** orders, instructions typed at checkout appear in a separate **Delivery instructions** section on the order. We didn’t find a variable for it in Shopify’s template references, so check your preview and write them on the note if they’re missing.

The steps for a local delivery are [**Prepare delivery**, then **Print packing slip**, then **Mark as ready for delivery**](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/local-delivery-fulfillment). When the driver is back with the signed copy, click **Mark as delivered**. That page describes no way to capture a signature, so paper is your proof.

## Selling in India? A delivery challan is different

A delivery note is an ordinary business paper. A **delivery challan** is a GST document, with [required details and a serial number](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html), for goods that move without a tax invoice in certain cases. The page above isn’t one.

For moves between your own locations, see [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify). For one sale sent in two boxes, see [one GST invoice or two](/blog/partial-shipment-gst-invoice). Ask your CA which paper must travel with the goods.

## How Nisha handles it now

Nisha made “Delivery note” a second template in Shopify. For every café and hotel order, her driver carries two copies. The person at the door counts the jars, writes their name and signs one.

She takes a photo of the signed copy the same evening and names it with the order number. The invoice goes to the hotel’s accounts team by email, so reception never sees a price.

## FAQ

### Does a Shopify packing slip show prices?

Shopify describes the default slip as listing the product, variant, SKU and quantity, and its packing slip variables don’t include a price. If yours shows one, the template was changed.

### Can I add a signature line to a Shopify packing slip?

Yes. Add a line of text to the template’s code under **Settings → Shipping and delivery → Documents**.

### Can customers sign on a phone?

Not with these templates. They make a page to print. For signatures on a screen, look for a delivery app that offers proof of delivery.

### Is a signed delivery note proof of payment?

No. It shows that goods were received. Keep it with the invoice, not in place of it.

### Should I send the delivery note by email too?

It helps when the receiver isn’t the buyer. In Pixi, an email automation can send the template when an order is fulfilled, on the **Pro** plan with your own address or **Plus** from Pixi’s.

**Related:** [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Gift Orders on Shopify: Send a Slip Without Prices](/blog/shopify-gift-invoice-without-prices) · [Email Packing Slips to Your Warehouse Automatically](/blog/email-packing-slips-warehouse-shopify) · [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template)
