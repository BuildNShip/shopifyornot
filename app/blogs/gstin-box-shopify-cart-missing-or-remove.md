---
title: "GSTIN Box Missing From Your Shopify Cart, or Not Wanted?"
description: "GSTIN field not showing in your Shopify cart, or want it gone? Check the app embed, live theme, cart drawer and plan, or remove it without losing B2B invoices."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTIN", "B2B", "Cart", "Troubleshooting"]
keywords: ["gstin field not showing in shopify cart", "gst number box cart page shopify", "remove gstin field shopify cart", "collect customer gst app embed"]
readingTime: "7 min read"
cover:
    url: "/blog/gstin-box-shopify-cart-missing-or-remove.webp"
    alt: "Poster reading “GSTIN box in your cart” beside a checklist: not showing? – check embed; cart drawer? – needs code; not wanted? – turn off; then – test"
---

A GSTIN field not showing in Shopify cart pages usually has one of two causes: its app embed is off in your live theme, or your theme opens a cart drawer instead of a cart page. If you want the box gone, turn off that same embed. Both jobs start in the theme editor, under **App embeds**.

This guide covers the box that [GST Pro](https://apps.shopify.com/gst-invoice-pro) adds. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s help on theme apps](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru, selling kurtas, T-shirts and bed linen. On Monday she published a new theme for the wedding season. By Thursday, two guesthouses that buy bedsheets had written to ask where to enter their GST number.

The box was still there when she opened her old theme. On the live store, there was nothing. Her designer had a different question: could the box go away altogether, since most shoppers never use it?

## Where the box should appear

GST Pro can ask for a GSTIN in several places, and each is switched on separately. First work out which one you’re looking for.

| Where shoppers see it | What controls it |
| --- | --- |
| Cart page | The **Collect Customer GST** app embed |
| Cart drawer | A code snippet added to the drawer |
| Product page | The **Collect Customer GST** app block |
| Checkout, standard Shopify | The **Company name** field, with its label changed |
| Checkout, Shopify Plus | The **GST Pro: GSTIN collection** block |
| GoKwik, Shopflo or Razorpay checkout | The checkout provider’s own setting |

In GST Pro, **Customers → Collect GST Number** has a card for each. The app’s **Home** page also shows which methods are on, under **Collect B2B GST Number**.

## GSTIN field not showing in your Shopify cart: what to check

Open your store in a private window, add a product and go to the cart. Then work down this list.

### 1. Is the embed on in the live theme?

App embeds belong to one theme. Shopify’s help says that if you change your published theme, you need to [turn its apps on again](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps), because they aren’t active by default.

1. In Shopify, go to **Online Store → Themes**.
2. Find the theme that’s **live**, not a draft, and click **Customize**.
3. Open **App embeds**.
4. Turn on **Collect Customer GST**.
5. Click **Save**.

### 2. Is it a cart page or a drawer?

Click your cart icon. If a panel slides in, that’s a drawer. The GSTIN box [appears only on the cart page itself](https://docs.gstproindia.com/docs/ways-to-collect-a-customer-s-gstin-60af0c3b-9fa8-4786-b829-03194331ac92), so shoppers who go from the drawer to checkout never see it.

To confirm, add `/cart` to your store’s address. If the box is there, the embed works and the drawer is the reason. You have three choices:

- **Send shoppers to the cart page.** In themes with this setting, go to **Theme settings → Cart** and change [**Cart type**](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/theme-settings) to **Page**. No code needed.
- **Add the fields to the drawer.** This needs a small code change. See [collecting a GSTIN in a cart drawer](/blog/collect-gstin-shopify-cart-drawer).
- **Ask on the product page** with the app block instead.

### 3. Do shoppers skip the cart?

“Buy it now” and other accelerated buttons on the product page [take people straight to checkout](https://help.shopify.com/en/manual/payments/accelerated-checkouts). A cart box can’t catch those orders.

GST Pro’s [product page block](https://docs.gstproindia.com/docs/collect-gstins-on-the-product-page-b656f070-64fc-4106-9c7e-56fd307999d3) is meant for this. It adds a button near **Add to cart** that opens a small GSTIN popup. If you use several product templates, add it to each one. Then place a test order with your buy-now button to check that the number reaches the order.

### 4. Is the cart custom built?

A custom cart needs GST Pro’s snippet, not the embed. The two fields must sit inside the cart’s `<form>`, and their names, `gstin_number` and `company_name`, can’t be changed. The [custom cart guide](https://docs.gstproindia.com/docs/collect-gstins-with-a-custom-cart-8572366d-84db-4916-93a2-16dbaf470894) has the code.

### 5. Do you use another checkout?

With GoKwik, Shopflo or Razorpay, select **Third-party checkout** on GST Pro’s **Checkout page** card. GST Pro [reads the GSTIN those checkouts pass with the order](https://docs.gstproindia.com/docs/collect-gstins-at-checkout-bedd6166-c95a-4df6-8af1-d280d5ecbc4b). The field shoppers see is theirs, so switch on GSTIN collection in the provider’s settings. See how these checkouts [replace Shopify’s own](/blog/gokwik-checkout-alternatives).

### 6. Is your plan high enough?

Collecting GSTINs on your storefront needs the Business plan or above. Check **Plans and Pricing** if the box went away around the time you changed plans.

### Only the company name is missing?

That’s a setting. In the theme editor, expand **Collect Customer GST** and turn on **Collect Company Name?** It’s off by default.

## How to remove the GSTIN box

Turn off only the place you don’t want.

| Remove it from | Steps |
| --- | --- |
| Cart page | **Themes → Customize → App embeds**, turn off **Collect Customer GST**, then **Save** |
| Product page | **Customers → Collect GST Number → Manage App Block**, remove the block, then **Save** |
| Cart drawer | Remove the snippet from the drawer file. Duplicate the theme first |
| Standard checkout | Change the company label back, and set **Company name** to **Don’t include** if you don’t need it |
| Plus checkout | Click **Manage checkout block**, remove the block, then **Save** |

If it’s only the **Verify** button you don’t want, keep the box. Turn off **Verify GSTINs against the GST registry** on the **Cart page** card and save.

### Do you really need to remove it?

Both fields are optional, so a shopper who ignores them can still check out. If the box looks out of place, try softening it first. The embed’s settings let you change the labels, for example to “Buying for a business? Add your GSTIN (optional)”.

## What happens to B2B invoices after you remove it

New orders simply arrive without a GSTIN, unless you collect it somewhere else. Three things follow:

- **The invoice shows no GSTIN for a new business buyer.** They need it on the invoice to claim input tax credit, so expect emails asking for a corrected copy.
- **The order counts as B2C.** GST Pro treats an order as B2B in GSTR-1 reports when it has a GSTIN.
- **Saved GSTINs are separate.** Numbers already collected are kept with the customer. You remove those under **Customers**, not in the theme. See [a GSTIN on the wrong orders](/blog/customer-gstin-wrong-orders-b2b-b2c).

So have another route ready. The simplest is to [add the GSTIN by hand](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b), which works on every plan:

1. In GST Pro, go to **Customers** and click **Add B2B Customer**.
2. Select the customer, then enter the GST number and company name.
3. Click **Submit** and print the order’s invoice again.

GST Pro doesn’t check numbers added this way, so [verify the GSTIN](/blog/verify-gstin-online) first. If the month’s GSTR-1 is already filed, ask your CA before changing anything.

## Test it as a shopper

1. Open the store in a private window, so you see the live theme and not a preview.
2. Add a product, then visit the drawer and `/cart`.
3. Repeat on a phone.
4. If you turned the box on, enter a GSTIN and place a test order.
5. In GST Pro, open **Orders**, click **Print** and look for the GSTIN under **Bill to**.

## How Ananya handles it now

Two things had changed with the new theme. The embed was off, and the cart now opened as a drawer. Turning the embed on fixed `/cart`, but her shoppers never went there, so she changed **Cart type** to **Page**.

She kept the box. Removing it would have pushed every guesthouse order back to email. Instead she changed the label to say it’s optional and only for business purchases. Then she added the two GSTINs she’d missed and reprinted those invoices.

Her theme checklist now has one more line: before publishing, turn on **Collect Customer GST** in the new theme, then place one test order with a GSTIN.

## FAQ

### Why did the GSTIN box disappear after I changed my theme?

App embeds are set per theme. Open the new live theme, turn on **Collect Customer GST** under **App embeds** and save.

### Why does the GSTIN box show on the cart page but not in the drawer?

The embed works on the cart page only. Add the custom snippet to the drawer, use the product page block, or change your cart type to a page.

### Can I hide the GSTIN box for retail customers only?

GST Pro’s docs don’t describe a setting for that. The field is optional, so a clear label usually does the job.

### Will removing the box delete GSTINs I’ve already collected?

Turning off the embed changes your theme. Removing a saved GSTIN is a separate step, under **Customers** in GST Pro.

### Can I collect the GSTIN at checkout instead?

Yes. Standard Shopify checkouts can use the company name field, and Shopify Plus stores can add a separate GSTIN field. See [every way to collect a GSTIN](/blog/gst-pro-collect-gstin-b2b).

**Related:** [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [Collect GSTIN in a Shopify Cart Drawer](/blog/collect-gstin-shopify-cart-drawer) · [How to Verify a GSTIN Before a B2B Sale](/blog/verify-gstin-online) · [Customer Wants a GST Invoice After Ordering?](/blog/customer-wants-gst-invoice-after-order)
