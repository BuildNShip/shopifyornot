---
title: "Shopify POS GST Invoice: Add a GSTIN and Print"
description: "Issue a Shopify POS GST invoice at the counter: add the buyer’s GSTIN and company name, print the GST bill with GST Pro, and know when one daily invoice is allowed."
date: "2026-12-05"
updated: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Shopify POS", "Retail", "GSTIN", "GST Pro", "Invoices"]
keywords: ["shopify pos gst invoice", "shopify pos gstin", "pos gst bill", "gst invoice at retail counter"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-invoice-shopify-pos.webp"
    alt: "Poster-style cover: a POS tax invoice with GSTIN added and CGST and SGST split"
---

A Shopify POS GST invoice has to answer two questions online stores rarely face. A business customer at the counter wants their GSTIN on the bill, now. And a busy store wonders whether every walk-in purchase needs its own invoice.

GST Pro, the app we build, works inside Shopify POS: it adds a tile for GSTIN and company name, and prints invoices from the POS order. This guide covers the setup, the counter workflow, and what the rules say.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A footwear brand opens a store alongside its website and uses Shopify POS at the counter. Business customers ask for bills with their GSTIN, and staff write them by hand or promise to email them later.

What we do in a case like this: add GST Pro’s Smart Grid tile, so entering a GSTIN and company name is one tap during the sale, and show staff the three steps to print: **Print with GST Pro**, **Generate invoice**, print. We also remind them to record a walk-in buyer’s address only when it’s needed: for unregistered buyers, the address on the invoice decides between CGST + SGST and IGST.

## What the rules say about retail invoices

From [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html):

- **Registered buyers** need a full tax invoice with their name, address, and GSTIN, so they can claim input tax credit.
- **Unregistered buyers** with a taxable value of ₹50,000 or more need their name, address, delivery address, and state on the invoice.
- **Sales under ₹200 to unregistered buyers who do not ask for an invoice:** the supplier may skip the individual invoice and issue one consolidated invoice for all such sales at the end of each day. Anything at or above ₹200 needs its own invoice.

That last point helps busy counters. Even so, most stores print a bill for every sale, because customers expect one for returns and warranties.

## One-time setup

1. In Shopify admin, go to **Sales channels → Point of Sale → Settings → POS apps**.

   ![Shopify’s Point of Sale settings with POS apps highlighted.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-0.webp)

2. Click **Add GSTIN and Company Name to Cart**.
3. Click **Add** next to **Smart Grid tile**.

   ![The Add GSTIN and Company Name to Cart POS app settings, with the Add button for the Smart Grid tile.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-2.webp)

The tile now appears on the POS home screen.

## At the counter: a business customer

1. Start a new order and tap **Add customer**. Search for them, or create a new customer.
2. Add the products to the cart.
3. On the POS home screen, tap **Add GSTIN and Company Name**.

   ![The Shopify POS home screen with the Add GSTIN and Company Name tile.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-7.webp)

4. Enter the GSTIN and company name, then tap **Submit**.

   ![The GSTIN and company name form in Shopify POS.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-8.webp)

5. Open the cart and check the details show there.
6. Take payment as usual.

## Print the invoice

1. In POS, go to **Orders** and open the order.
2. Tap **Print with GST Pro**.

   ![An order in Shopify POS with the Print with GST Pro option.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-11.webp)

3. Tap **Generate invoice**.
4. Check the GSTIN and company name are on it, and print.

   ![A GST Pro invoice showing the customer’s GSTIN and company name under Billed to.](/blog/gst-pro/collect-gstin-and-company-name-on-pos-14.webp)

You can do the same from the order in Shopify admin on the web.

## Tips for the counter

- **Check the GSTIN.** It is 15 characters: a 2-digit state code, the 10-character PAN, and three more characters. For large orders, check it on the [GST portal’s taxpayer search](https://services.gst.gov.in/services/searchtp).
- **Save the customer.** Once a business customer’s GSTIN is on their profile, the next order is faster.
- **Place of supply.** For a registered buyer from your own State, it’s CGST and SGST. If a registered buyer from another State takes the goods home, a [CBIC FAQ](https://gstcouncil.gov.in/sites/default/files/2024-02/final-gst-fq-31218.pdf) puts the place of supply in their State, so IGST applies. The FAQ isn’t binding, so agree your approach with your CA: see [GST on store pickup orders](/blog/gst-store-pickup-orders-shopify). For unregistered buyers, Section 10(1)(ca) of the IGST Act (in force since October 1, 2023, per [Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf)) uses the address recorded on the invoice, or your own location if none is recorded. Check edge cases with your CA.
- **Printer.** If you print on a thermal printer, see the font fix in [the invoice template guide](/blog/gst-pro-customize-invoice-template). POS printing is on GST Pro’s Advanced plan.

## Online and in-store together

POS orders are Shopify orders, so after the sale you can also open the order in Shopify admin on the web and print its GST Pro invoice from there, the same way you would for an online order.

For counter sales with no buyer details, see [customer name missing on a GST invoice](/blog/customer-name-missing-gst-invoice).

No POS, only the odd phone order? See [offline orders with a GST invoice](/blog/offline-b2b-orders-shopify-gst-invoice).

## FAQ

### Can Shopify POS print GST invoices?

Yes, with GST Pro. Open the order in POS, tap Print with GST Pro, then Generate invoice.

### How do I add a customer’s GSTIN on Shopify POS?

Add GST Pro’s Smart Grid tile, then tap Add GSTIN and Company Name during the sale.

### Does every retail sale need its own GST invoice?

For sales under ₹200 to unregistered buyers who do not ask for one, Rule 46 allows one consolidated invoice at the end of each day. Larger sales and registered buyers need their own invoice.

### Is IGST charged to an out-of-state customer at my store?

It depends on the buyer. If no address is recorded for an unregistered buyer, the place of supply is your location, so CGST and SGST apply. If you record their out-of-state address on the invoice, it becomes IGST under Section 10(1)(ca). For a buyer with another State’s GSTIN, see the place of supply note above.

**Back to:** [Collect GSTIN from B2B customers](/blog/gst-pro-collect-gstin-b2b).
