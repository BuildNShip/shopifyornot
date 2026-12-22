---
title: "B2B GST Invoice on Shopify: Collect Customer GSTIN"
description: "Issue a B2B GST invoice on Shopify: collect the buyer’s GSTIN and company name in the cart, at checkout, on Shopify POS or by hand with GST Pro, so it prints."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTIN", "B2B", "Shopify POS", "Tutorial"]
keywords: ["b2b gst invoice shopify", "collect gstin shopify", "shopify gstin at checkout", "collect gst number shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-collect-gstin-b2b.webp"
    alt: "Poster-style cover: a B2B tax invoice with the buyer’s GSTIN and place of supply"
---

A B2B GST invoice on Shopify is only useful to your buyer if it shows their GSTIN: without it, they can’t claim input tax credit. Shopify’s checkout has no GSTIN field of its own, so GST Pro, the app we build, adds ways to collect it. Once captured, the GSTIN and company name print on the invoice automatically. This needs GST Pro’s Business plan or above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.** This is part 7 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

Under [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), an invoice to a registered recipient must show their name, address, and GSTIN.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A home-décor store sells mostly to consumers, but about one order in ten comes from interior designers and small offices. Those buyers email after delivery asking for an invoice with their GSTIN, and the team edits invoices by hand at month-end. Some never get corrected, and the buyers cannot claim input tax credit.

What we do in a case like this: check whether the theme uses a cart page or a drawer, then pick the method that fits. For a drawer theme we often start with the checkout company field, because it needs no code. We change its label so buyers know to enter company and GSTIN together, and use **Add B2B Customer** for the stragglers who still email afterwards.

## Which method to use

| Method | Use it when |
| --- | --- |
| Cart page embed | Your theme has a full cart page |
| Custom code in the cart | Your theme uses a cart drawer or mini cart |
| Checkout company field | You want the field at checkout, on every theme |
| Shopify POS tile | You sell in person |
| Add by hand | A buyer sends their GSTIN after ordering |

## Method 1: Cart page embed

The quickest route on themes with a cart page.

1. In Shopify, go to **Online Store → Themes**.
2. Click **Customize** on your theme.
3. Open **App embeds**.
4. Turn on **Collect Customer GST**.

   ![The App embeds panel in Shopify’s theme editor with Collect Customer GST turned on.](/blog/gst-pro/how-collect-customer-b2b-gst-number-4.webp)

5. Expand it to adjust the settings, then save.

   ![A Shopify cart page with Company Name and GST Number fields added by GST Pro.](/blog/gst-pro/how-collect-customer-b2b-gst-number-0.webp)

Company name and GST number fields now appear on the cart page. If your theme opens a cart drawer instead, the automatic placement may not work; use method 2.

### Verify GSTINs against the GST registry

On the Business plan and above, GST Pro can check the GSTIN a customer types against the official GST registry before the order is placed. To turn it on:

1. In GST Pro, go to **Customers** and click **Collect GST Number**.
2. In the **Cart page** card, make sure **Shopify cart (Online Store)** is selected and the app embed is enabled.
3. Switch on **Verify GSTINs against the GST registry**, then click **Save**.

A **Verify** button appears next to the GST Number field. The customer sees the registered legal name and clicks **Save GSTIN**. Cancelled or suspended numbers cannot be saved, but the customer can still check out as a regular B2C order; verification never blocks checkout. This switch is for the cart page embed. On Shopify Plus, the [GSTIN checkout block](https://docs.gstproindia.com/docs/collect-gstins-at-checkout-bedd6166-c95a-4df6-8af1-d280d5ecbc4b) has its own **Verify** button, which is always on. The cart drawer code, the standard checkout’s company name field and POS collect the GSTIN without one.

## Method 2: Custom code in a cart drawer

Add these fields inside your cart’s `<form>` tag, usually in the cart drawer’s Liquid file:

```html
<p class="cart-attribute__field gst-invoice__field gst-invoice__field--company">
  <label for="company_name">Company Name</label>
  <input class="gst-invoice__input" id="company_name" type="text" name="attributes[company_name]" value="">
</p>
<p class="cart-attribute__field gst-invoice__field gst-invoice__field--gst">
  <label for="gstin_number">GST Number</label>
  <input class="gst-invoice__input" id="gstin_number" type="text" name="attributes[gstin_number]" value="">
</p>
```

Leave out the company field if you only need the GSTIN.

**How it works:** the fields add two [cart attributes](https://shopify.dev/docs/storefronts/themes/architecture/templates/cart#cart-attributes), `company_name` and `gstin_number`, that travel with the order. GST Pro reads them and saves the details to the customer. If you start checkout without the cart form, such as from a custom “Buy now” flow, you can set the same two attributes in code.

They only work inside a cart `<form>`. Ask a developer if you are not comfortable editing theme code, and duplicate your theme first.

## Method 3: Shopify’s checkout company field

This puts the field at checkout, where it works on any theme.

1. In GST Pro, go to **Customer → Collect GST Number** and choose **Checkout page**.

   ![GST Pro’s Collect Customer/B2B GST Number page with the Checkout Page option selected.](/blog/gst-pro/how-to-collect-customer-b2b-gst-number-from-checkout-page-0.webp)

2. In Shopify, go to **Settings → Checkout and Accounts** and set **Company name** to **Optional**.

   ![Shopify’s checkout settings with Company name set to Optional.](/blog/gst-pro/how-to-collect-customer-b2b-gst-number-from-checkout-page-1.webp)

3. Go to **Online Store → Themes → Edit default theme content**, open **Checkout & System → Checkout contact**, and change **Optional company label** to **Company and GST Number (Optional)**. Save.

   ![A Shopify checkout with the Company and GST Number (Optional) field in the delivery address.](/blog/gst-pro/how-to-collect-customer-b2b-gst-number-from-checkout-page-5.webp)

Customers type both into one field, such as “Astral Commerce & 11QYACZ4377F5Z6”. GST Pro captures what they enter and includes it on the GST invoice.

Tell customers the format in the label or nearby help text, and place a test order to check how it prints.

## Method 4: Shopify POS

**One-time setup:**

1. Go to **Shopify admin → Point of Sale → Settings → POS apps**.
2. Click **Add GSTIN and Company Name to Cart**.
3. Click **Add** next to the Smart Grid tile.

   ![The Add GSTIN and Company Name to Cart POS app settings, with the Add button for the Smart Grid tile.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-2.webp)

**At the counter:**

1. On a new order, add or search for the customer.
2. Add products to the cart.
3. On the POS home screen, tap **Add GSTIN and Company Name**, and enter them.
4. Check they show on the cart page, then take payment.
5. Open the order, tap **Print with GST Pro**, then **Generate invoice**, and print.

## Method 5: Add a GSTIN after the order

When a buyer emails their GSTIN after ordering:

1. Open GST Pro and go to **Customers**.
2. Click **Add B2B Customer**, search for the customer, and enter the GST number and company name.
3. Click **Submit**.
4. Go back to the order page and check it shows the details.

Then print or send the invoice again. GST Pro builds it fresh each time, so the new copy carries the buyer’s GSTIN. A PDF you sent earlier does not update on its own.

If you’ve already filed GSTR-1 for that month, read [what to do when a customer wants a GST invoice after ordering](/blog/customer-wants-gst-invoice-after-order) first.

## Validate before you rely on it

A mistyped GSTIN means the buyer cannot claim credit, and you may have to amend the invoice. Registry verification, on the cart page or in the Shopify Plus checkout block, catches most of these. For GSTINs collected any other way, remember a GSTIN is 15 characters: a 2-digit state code, the 10-character PAN, then three more characters. Check B2B GSTINs on the [GST portal’s taxpayer search](https://services.gst.gov.in/services/searchtp) before filing, especially for large orders.

## Go deeper

- [Collect GSTIN in a cart drawer](/blog/collect-gstin-shopify-cart-drawer)
- [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos)

GSTIN turning up on orders where it shouldn’t? See [customer GSTIN on the wrong orders](/blog/customer-gstin-wrong-orders-b2b-b2c).

Box not showing, or you don’t want it? See [GSTIN box missing from your cart](/blog/gstin-box-shopify-cart-missing-or-remove).

Bringing existing buyers over from desktop billing? See [importing B2B customers with their GSTINs](/blog/billing-software-to-shopify-b2b-customers).

If buyers skip your cart page, [collect the GSTIN on the product page](/blog/collect-gstin-product-page-shopify) instead.

## FAQ

### Does Shopify checkout have a GSTIN field?

No. GST Pro adds one through the cart, the checkout company field, or Shopify POS.

### How do I collect GSTIN in a Shopify cart drawer?

Add the two GST Pro fields with `company_name` and `gstin_number` attributes inside the cart drawer’s form.

### Can I add a customer’s GSTIN after the order?

Yes. Use Add B2B Customer in GST Pro, then print or send the invoice again.

### Which GST Pro plan collects GSTIN?

Business and above. Registry verification on the cart page is also on the Business plan and above.

### Can GST Pro check that a GSTIN is valid?

Yes, on the cart page embed and in the Shopify Plus checkout block, which always verifies. For the cart page, turn on Verify GSTINs against the GST registry under Customers → Collect GST Number, and customers see the registered legal name before saving.

**Next:** [Set up e-invoicing](/blog/gst-pro-e-invoice-setup).
