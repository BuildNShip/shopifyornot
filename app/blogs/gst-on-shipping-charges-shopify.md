---
title: "GST on Shipping Charges for Shopify Stores in India"
description: "Which GST rate applies to the delivery fee on a Shopify order, why the highest rate in the order is the usual answer, and how to set shipping GST in GST Pro."
date: "2026-12-01"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST", "Shipping", "GST Pro", "Shopify India"]
keywords: ["GST Pro invoice shipping GST", "Shopify shipping GST", "GST on delivery charges"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-on-shipping-charges-shopify.webp"
    alt: "Poster-style cover: a tax invoice showing a GST line for shipping charges"
---

If you charge customers for delivery, that delivery fee is part of what you sell, and it carries GST. The question merchants ask us most is which rate. A store selling only 18% products has an easy answer. A store whose orders mix 5% and 18% products does not.

We build GST Pro, the GST invoice app for Shopify India, and this guide explains the rule and how to set it in the app. Agree the approach with your CA; it changes the tax on every order with a shipping fee.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store sells 5% apparel and 18% accessories, and charges a flat delivery fee. Its invoices show shipping at 5% on some orders and 18% on others, depending on which product the team’s old setup picked up first.

What we do in a case like this: agree the method with the CA first. Most choose the highest rate in the order, so we set Shipping GST to Automatic. Then we place one order with only apparel and one with apparel plus an accessory, and check the shipping line on both.

## Why shipping takes the rate of the goods

When you sell goods and deliver them as one supply, GST treats the bundle as one transaction. [Section 8 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html) sets two rules:

- **Composite supply.** Two or more supplies naturally bundled together, with one principal supply, are taxed at the rate of the principal supply. Goods delivered to the customer are the classic example: the goods are the principal supply, and delivery follows their rate.
- **Mixed supply.** Two or more supplies sold together for one price, but not naturally bundled, are taxed at the highest rate among them.

For a single-rate order, both rules give the same answer: shipping takes the rate of the goods. A ₹1,000 order of 18% products with ₹80 shipping has 18% on the ₹80.

## Orders with more than one rate

This is where it gets harder. An order with a 5% kurta and an 18% bag has no single principal supply rate. In practice many businesses apply the **highest rate** in the order to shipping, which follows the mixed-supply logic and avoids under-paying tax. Others split shipping across items in proportion to their value.

Neither is spelled out for this exact case in the Act, which is why your CA’s view matters. What matters most is consistency: pick one method and apply it to every order.

## Shipping charged separately by a courier

If a third-party courier bills the customer directly for delivery, that is the courier’s supply, not yours, and you do not charge GST on it. This guide is about delivery fees you charge on your own invoice, which is the normal case for a Shopify store.

## Set shipping GST in GST Pro

Go to **GST Pro → Settings → Taxes** and find **Shipping GST**.

![The shipping GST options in GST Pro’s tax settings: Automatic Shipping GST and a Shipping GST field.](/blog/gst-pro/how-to-add-or-edit-shipping-gst-using-gst-pro-app-0.webp)

### Automatic

GST Pro applies the **highest GST rate among the products in the order** to the shipping charge.

| Order contents | Shipping GST |
| --- | --- |
| Only 18% products | 18% |
| Only 5% products | 5% |
| A 5% product and an 18% product | 18% |

No further setup is needed. This suits most stores.

### Manual

Enter one fixed percentage in the **Shipping GST** field, such as 18. Every order’s shipping then carries that rate, whatever the products.

Use Manual only if your CA has advised a fixed rate, for example because you sell a single category.

### Show shipping GST on the invoice

If the shipping GST is calculated but missing from the invoice’s tax table, turn it on in the template:

1. Go to **Templates** → **Customize**.
2. Under **Tax Table**, turn on **Show shipping tax row**. The row uses your **Shipping HSN Code**.
3. Under **Order Totals** → **Tax**, turn on **Include shipping tax in Total Tax**, so the total tax line adds it in.
4. Save, and print one order with shipping to check.

## Check Shopify’s side too

GST Pro decides how shipping tax appears on the invoice. Shopify decides how much tax the customer pays at checkout. Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) covers its tax settings, including whether shipping is taxed and whether prices include tax.

If the two use different rates, the order total does not change. GST Pro treats the amount the customer paid as final and splits it into taxable value and GST at its own rate, so the GST lines on the invoice can differ from the tax Shopify showed at checkout. Place a test order with shipping and compare the tax at checkout with the invoice.

If you want the invoice to follow Shopify’s tax exactly, stores whose **Settings → Taxes** page has a **Tax Behaviour** option can switch to **Invoice only mode**. GST Pro recommends Default Mode, and Invoice only mode has limited features and no reports, so read its trade-offs first.

## Free shipping

When shipping is free, there is no shipping charge to tax. If you build delivery costs into product prices instead, the GST is already in the product’s rate. Our guide to the [Shopify free shipping threshold](/blog/shopify-free-shipping-threshold) covers how to set it.

For the code to print beside it, see [the SAC code for shipping](/blog/shipping-sac-code-gst-invoice).

## FAQ

### Is GST charged on shipping charges in India?

Yes, when the seller charges for delivery as part of the sale. The delivery usually follows the GST rate of the goods.

### What GST rate applies to shipping on a mixed order?

Many businesses apply the highest rate in the order, following the mixed-supply rule. Confirm the method with your CA and apply it consistently.

### How does GST Pro calculate shipping GST?

In Automatic mode it uses the highest GST rate among the order’s products. In Manual mode it uses a fixed rate you enter.

### Do I charge GST on shipping a courier bills the customer for?

No. That is the courier’s supply, not yours.

**Back to:** [GST Pro tax settings guide](/blog/gst-pro-setup-guide-shopify).
