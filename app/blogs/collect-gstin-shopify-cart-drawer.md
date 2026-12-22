---
title: "Collect GSTIN in a Shopify Cart Drawer"
description: "Add GSTIN and company name fields to a Shopify cart drawer with cart attributes, validate the GSTIN format, and get it onto GST invoices with GST Pro."
date: "2026-12-06"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GSTIN", "Cart Drawer", "Liquid", "B2B", "GST Pro"]
keywords: ["GST Pro invoice cart drawer", "Shopify cart drawer GSTIN", "Shopify cart attributes GST"]
readingTime: "4 min read"
cover:
    url: "/blog/collect-gstin-shopify-cart-drawer.webp"
    alt: "Poster-style cover: a cart drawer with a GSTIN field for business purchases"
---

GST Pro, the app we build, has a one-click app embed that adds GSTIN and company name fields to a Shopify cart page. Many modern themes skip the cart page and open a cart drawer instead. On the drawer themes we work with, the embed’s fields often don’t show inside the drawer, so we add them by hand. This guide shows how. It is written for developers and merchants comfortable editing theme code.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify). Collecting GSTIN is on GST Pro’s Business plan and above.

**Before editing:** duplicate your theme under **Online Store → Themes → ⋯ → Duplicate**, and work on the copy.

## How it works

The fields use **cart attributes**: key-value pairs that travel from the cart to the order, described in [Shopify’s cart template reference](https://shopify.dev/docs/storefronts/themes/architecture/templates/cart#cart-attributes). GST Pro looks for two keys:

| Attribute | Holds |
| --- | --- |
| `company_name` | The buyer’s company name |
| `gstin_number` | The buyer’s GSTIN |

When an order arrives with these attributes, GST Pro saves them to the customer and prints them on the invoice.

![A Shopify cart page with Company Name and GST Number fields for the GST invoice.](/blog/gst-pro/how-collect-customer-b2b-gst-number-0.webp)

Any input named `attributes[key]` inside the cart form is sent with the cart when the customer checks out. That is all the code needs to do.

## Step 1: Find the cart drawer form

Open **Online Store → Themes → Edit code** on your copy and find the drawer. In Dawn and many themes based on it, the drawer is in `snippets/cart-drawer.liquid`. Look for the `<form>` that posts to the cart, usually with `action="{{ routes.cart_url }}"`.

## Step 2: Add the fields inside the form

Place this inside that `<form>`, above the checkout button:

```html
<p class="cart-attribute__field gst-invoice__field gst-invoice__field--company">
  <label for="company_name">Company Name</label>
  <input class="gst-invoice__input" id="company_name" type="text"
         name="attributes[company_name]" value="{{ cart.attributes.company_name }}">
</p>
<p class="cart-attribute__field gst-invoice__field gst-invoice__field--gst">
  <label for="gstin_number">GST Number</label>
  <input class="gst-invoice__input" id="gstin_number" type="text"
         name="attributes[gstin_number]" value="{{ cart.attributes.gstin_number }}"
         maxlength="15" style="text-transform: uppercase"
         pattern="[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]"
         title="15-character GSTIN, for example 27ABCDE1234F1Z5">
</p>
```

This is GST Pro’s documented snippet with three additions:

- `value="{{ cart.attributes... }}"` keeps what the customer typed if they reopen the drawer.
- `maxlength`, `pattern`, and `title` check the GSTIN format before checkout.
- `text-transform: uppercase` shows the GSTIN in capitals as they type.

Leave out the company name block if you only need the GSTIN.

## The GSTIN format

The `pattern` follows the structure of a GSTIN:

| Characters | Meaning |
| --- | --- |
| 1–2 | State code |
| 3–12 | The business’s PAN |
| 13 | Entity number for the same PAN in that state |
| 14 | “Z” by default |
| 15 | Check character |

The pattern only checks the shape. A correctly shaped GSTIN can still belong to someone else, so check large B2B orders on the [GST portal’s taxpayer search](https://services.gst.gov.in/services/searchtp).

Note that `pattern` checks lowercase input as invalid. If customers type lowercase, the browser will ask them to correct it.

## What about GSTIN verification?

GST Pro can check a GSTIN against the official GST registry: the customer clicks **Verify**, sees the registered legal name, and cancelled or suspended numbers can’t be saved. Verification is on the Business plan and above, and it works on the Shopify cart page through the **Collect Customer GST** app embed, or in the [checkout block for Shopify Plus stores](https://docs.gstproindia.com/docs/collect-gstins-at-checkout-bedd6166-c95a-4df6-8af1-d280d5ecbc4b). For the cart page, you turn it on in GST Pro under **Customers → Collect GST Number** with **Verify GSTINs against the GST registry**.

The hand-coded snippet in this guide collects the GSTIN without a **Verify** button. If you need verification, use the app embed on the cart page, or the checkout block if you’re on Plus.

Verified orders also carry two extra note attributes: `gstin_verified` and `gstin_legal_name`. GST Pro keeps them on the order for reference only. They are set by the customer’s browser, so treat them as a hint rather than proof.

## If the field sits outside the form

Some drawers place their footer outside the `<form>`. An input outside the form is not sent. Two fixes:

- Move the fields inside the form element, or
- add a `form` attribute that points to the form’s `id`, such as `form="CartDrawer-Form"` in Dawn.

## Checkout without the cart form

If your store sends customers to checkout without the cart form, such as a “Buy now” button, set the same attributes with Shopify’s cart API before redirecting: a request to `/cart/update.js` with `attributes[company_name]` and `attributes[gstin_number]`.

## Step 3: Test it

1. Add a product, open the drawer, and enter a company name and test GSTIN.
2. Place a test order.
3. In Shopify admin, open the order: the attributes appear under **Additional details**.
4. Open the GST Pro invoice and check both print.

## No code? Use checkout instead

If editing theme code is not an option, GST Pro can collect the GSTIN through Shopify’s checkout company field instead. See [collecting GSTIN from B2B customers](/blog/gst-pro-collect-gstin-b2b).

![A Shopify checkout with the Company and GST Number (Optional) field in the delivery address.](/blog/gst-pro/how-to-collect-customer-b2b-gst-number-from-checkout-page-5.webp)

For the cart page itself, see [GSTIN box missing or not wanted](/blog/gstin-box-shopify-cart-missing-or-remove).

Prefer no code? You can [collect the GSTIN on the product page](/blog/collect-gstin-product-page-shopify) instead, before the product reaches the drawer.

## FAQ

### Why don’t GST fields show in my cart drawer?

The app embed is built for the cart page. In our experience, drawers often need the fields added to the drawer’s form by hand, as shown above.

### Which attribute names does GST Pro read?

`company_name` and `gstin_number`. Verified cart-page orders also store `gstin_verified` and `gstin_legal_name` for reference.

### Can a cart drawer verify the GSTIN?

Not with the hand-coded snippet. GST Pro’s **Verify** button works on the Shopify cart page through the app embed and in the Shopify Plus checkout block, on the Business plan and above.

### How do I validate a GSTIN in the cart?

Add `maxlength="15"` and a `pattern` that matches the GSTIN structure to the input.

### Where do cart attributes appear in Shopify admin?

On the order page, under Additional details.

**Back to:** [Collect GSTIN from B2B customers](/blog/gst-pro-collect-gstin-b2b).
