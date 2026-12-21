---
title: "Customer Address Missing or Cut Off on Shopify Invoices"
description: "Address missing on Shopify invoice PDFs, or the apartment line cut off? Check the order, choose billing or shipping, and print a full address that always fits."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Shipping Address", "Liquid", "Troubleshooting"]
keywords: ["address missing on shopify invoice", "shopify invoice shipping address not showing", "apartment number missing shopify invoice", "address cut off on invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-invoice-address-missing-cut-off.webp"
    alt: "Poster reading “Address cut off?” beside a checklist: street – shows; apartment – missing; city – shows; postcode – missing"
---

Is the address missing on Shopify invoice pages? Open the order first. If the line isn’t on the order, the customer never entered it and no template can print it. If it is on the order, the template is leaving it out or the box is too small for it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha writes courier labels from the printed invoice when she’s in a hurry. A candle set for a tower block in Mumbai came back undelivered, because the label had the street and the building but no flat number.

The flat number was on the order in Shopify. It was in the second address line, and her invoice printed only the first. That same week, a long hotel address lost its PIN code off the bottom of the box.

## Address missing on Shopify invoice: find the cause

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Missing on the order too | The customer didn’t enter it | Ask them, then edit the order |
| No shipping address at all | Nothing on the order needed shipping | Print the billing address instead |
| Apartment or flat line missing | The template prints only the first line | Add the second line |
| State or ZIP missing | That field isn’t in the template | Print the full formatted address |
| The wrong address | Billing is printed where you expected shipping | Label each block |
| The end of the address is cut off | The box has a fixed height or width | Let the box grow |

## Fix the order when the address is incomplete

1. In Shopify, go to **Orders** and open the order.
2. In the shipping address section, open the menu and choose [**Edit shipping address**](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details).
3. Fill in what’s missing and deal with any warning.
4. Click **Save**, then print the invoice again.

Two limits matter here. Shopify doesn’t let you edit the **billing** address on a placed order, so a “Bill to” block will keep the old one. And a label you’ve already bought doesn’t change. Our guide to [changing a shipping address](/blog/change-shipping-address-shopify-order) covers tax, labels and risky requests.

## Billing or shipping: which one should print?

Many invoices need both. **Bill to** is who pays. **Ship to** is where the parcel goes. If you print one block with no heading, someone will use it for the wrong job.

Some orders have only one. Shopify’s API returns [no shipping address for digital orders or orders that don’t require shipping](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), and no billing address if none was given at checkout. For a pickup order, look at the order page to see what was saved. A [pickup slip](/blog/local-pickup-order-slip-shopify) with the customer’s name may suit it better.

Physical products that skip the shipping step point to a product setting. Shopify says to check that [**Physical product**](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options) is turned on in the product’s **Shipping** section, for each variant.

## Print the full address in Pixi

Start with the no-code route. Open the template, click **Customize**, and look for address settings in the **Customize template** panel. They vary by design. If another ready-made design already prints the full address, switching is the quickest fix.

If there’s no setting, this is a code change, so printing the template needs Pixi’s **Plus** plan.

**1. Ask for the address.** In **Code editor → Query**, find `shippingAddress` and `billingAddress` among the order’s fields. Make sure each one includes `formatted`:

```graphql
shippingAddress {
  formatted(withName: true)
}
billingAddress {
  formatted(withName: true)
}
```

If those blocks are already there, add only the `formatted` line and leave the other fields alone. The icon next to **Query** turns green when the query is valid.

**2. Print it.** In the **Liquid** tab, replace the old address lines with this:

```liquid
{% if order.shippingAddress %}
  <div class="address">
    <strong>Ship to</strong>
    {% for line in order.shippingAddress.formatted %}
      <div>{{ line | escape }}</div>
    {% endfor %}
  </div>
{% endif %}

{% if order.billingAddress %}
  <div class="address">
    <strong>Bill to</strong>
    {% for line in order.billingAddress.formatted %}
      <div>{{ line | escape }}</div>
    {% endfor %}
  </div>
{% endif %}
```

[`formatted`](https://shopify.dev/docs/api/admin-graphql/latest/objects/MailingAddress) gives you the address as a list of display lines. The company is included unless you turn it off, and `withName: true` adds the person’s name. You don’t have to list each part yourself. Preview one home order and one overseas order to check that the lines read correctly.

**Would you rather ask?** Click **Modify with AI** and type: *“Show the full shipping and billing address, including the second address line, state and postal code. Hide a block if the order doesn’t have that address.”* This also needs Plus.

### Building the address line by line

Use separate fields if you need your own layout, such as a large postal code:

| Part | API field |
| --- | --- |
| Street | `address1` |
| Apartment, suite or unit | `address2` |
| City | `city` |
| State, name or code | `province` or `provinceCode` |
| ZIP or PIN code | `zip` |
| Country, name or code | `country` or `countryCodeV2` |
| Company | `company` |

Put an `if` check around the optional ones:

```liquid
{% if order.shippingAddress.address2 != blank %}
  <div>{{ order.shippingAddress.address2 | escape }}</div>
{% endif %}
```

## Using Shopify’s own templates

You may not need an app. Go to **Settings → Shipping and delivery**, find **Documents** and open your invoice or packing slip template.

Shopify’s variables have different names. For a packing slip, `{{ shipping_address.summary }}` is listed as the [customer’s complete address](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference), and `{{ shipping_address.address2 }}` is the apartment or suite. In an invoice template, start from `order.shipping_address`.

## The address is there but cut off

Long addresses lose their last line when the block has a fixed size. Look in the template’s styles for the address block, and remove any fixed `height` and `overflow: hidden`. Then let long words wrap:

```css
.address {
  height: auto;
  overflow: visible;
  white-space: normal;
  overflow-wrap: anywhere;
}
```

If two address blocks sit side by side and one is still squeezed, give each half the width. Test with the longest address you’ve had this year, not with your own.

**If the edge of the whole page is missing,** the template isn’t at fault. Check the paper size and scale in the print window. See [invoices printing faint, blurry or tiny](/blog/invoice-print-faint-blurry-tiny).

### Window envelopes

For an envelope with a clear window, only the delivery address should show through.

1. Print one invoice at 100% scale and fold it as you normally would.
2. Slide it into the envelope and mark the window’s edges on the paper with a pencil.
3. Move the **Ship to** block inside those marks, with some space on every side because the paper shifts.
4. Shake the envelope. If prices slide into view, move them.

## Should the phone number print?

Leave it off unless someone needs it. An invoice passes through many hands. If your courier wants a phone number, it belongs on the shipping label.

## Catch missing lines before you print

- In **Settings → Checkout**, under **Customer information**, make sure **Address line 2** isn’t set to **Don’t include**. **Optional** suits most stores, because plenty of homes have no flat number.
- On the **Orders** page, use the [**Address validation**](https://help.shopify.com/en/manual/fulfillment/managing-orders/validating-order-address) filter and choose **Has issues**. Don’t rely on it to spot every missing flat number.
- For an apartment block with no unit number, message the customer before you pack.

## How Nisha handles it now

Nisha’s invoice now prints the formatted address, with separate **Ship to** and **Bill to** headings. She took the fixed height off the box, and the hotel’s PIN code came back.

She keeps three old orders for testing: one with a flat number, one very long address and one digital gift card. After any template change she previews all three. She also stopped copying labels from the invoice, and copies from the order page instead.

## FAQ

### Why is there no shipping address on my Shopify invoice?

Either the order has none, which is normal for digital items, or the template doesn’t print it. Check the order page first.

### Why is the apartment number missing?

It’s stored in a second address line. Add `address2`, or print `formatted`, which gives you the address as ready-made lines.

### Can I change the billing address on an old invoice?

Not in Shopify. The billing address can’t be edited after the order is placed. If the buyer needs a corrected invoice, ask your accountant how to issue it.

### What about Indian GST invoices?

GST rules set out when a name and address must appear. See [customer name or address missing on a GST invoice](/blog/customer-name-missing-gst-invoice).

**Related:** [Change the Shipping Address on a Shopify Order](/blog/change-shipping-address-shopify-order) · [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template) · [Make a Delivery Note in Shopify (No Prices, Signature Line)](/blog/shopify-delivery-note) · [Print a Pickup Slip for Shopify Local Pickup Orders](/blog/local-pickup-order-slip-shopify)
