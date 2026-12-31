---
title: "Zero GST on Shopify Export Orders: A Setup Guide"
description: "Exports from India are zero-rated under GST. Here is what that means for a Shopify store shipping abroad, the LUT route, and how to zero GST on export invoices."
date: "2026-12-01"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST", "Exports", "LUT", "GST Pro", "Shopify India"]
keywords: ["GST Pro invoice export", "Shopify export GST", "zero rated GST export LUT"]
readingTime: "6 min read"
cover:
    url: "/blog/zero-gst-export-orders-shopify.webp"
    alt: "Poster-style cover: an export tax invoice with IGST at zero and an LUT reference"
---

When a Shopify store in India ships an order abroad, the invoice should not normally carry Indian GST. Exports are zero-rated. But “zero-rated” does not just mean “no tax”: it comes with a choice of routes and paperwork that decide whether you can claim back the GST you paid on your inputs.

We build GST Pro, the GST invoice app for Shopify India. This guide covers the rule in plain terms and the setting that zeros GST on export invoices. Your CA should confirm the route for your business.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A handicrafts store starts getting orders from the US and UK. Its invoices for those orders still show IGST, because the products carry their Indian rate.

What we do in a case like this: confirm with the store’s CA that it exports under an LUT, turn on zero GST for international orders, and add the LUT statement the CA wants to the template. Then we check Shopify’s checkout is not charging Indian GST to overseas customers, so the invoice and the payment match.

## What zero-rated means

Under [section 16 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html), exports are zero-rated supplies. You can still claim input tax credit on what you bought to make or sell them. There are two ways to export:

| Route | What you do | What you get back |
| --- | --- | --- |
| **Under a Letter of Undertaking (LUT) or bond** | Export without charging IGST | A refund of unused input tax credit |
| **With payment of IGST** | Charge and pay IGST on the export | A refund of the IGST paid |

Since October 1, 2023, the IGST-paid route is open only to persons and goods or services the government notifies under [Section 16(4) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html), so ask your CA whether it applies to you. Most small exporters use the LUT route, because no tax is paid up front. An LUT is filed online on the GST portal, in Form GST RFD-11, and is renewed each financial year. For the paperwork, see [LUT and export invoices](/blog/export-invoice-lut-shopify).

One condition worth knowing: if payment for exported goods is not received in time, the law can require you to pay the tax back. Keep proof of payment for every export order.

## Set it up in GST Pro

1. Go to **GST Pro → Settings → Taxes**.
2. Turn on **International / Export orders should have zero GST**.

   ![The International / Export orders should have zero GST checkbox in GST Pro’s tax settings.](/blog/gst-pro/disable-gst-for-international-orders-0.webp)

3. Save.

Every order shipped outside India, based on the shipping address country, now shows GST as zero on the invoice. GST Pro notes that the setting does not affect other charges, such as shipping or duties, so check how those appear on a test invoice.

If you export with payment of IGST instead, leave this off and check with your CA how the IGST should appear.

## What to add to an export invoice

Under the LUT route, export invoices typically carry a statement that the supply is meant for export under LUT without payment of IGST, with your LUT reference. You can add text like this with the custom note or footer note in [GST Pro’s template editor](/blog/gst-pro-customize-invoice-template). Your CA can give you the exact wording they want. For the other details a [Shopify export invoice under GST](/blog/export-invoice-format-iec-lut-ad-code) needs, such as the destination country, IEC and AD code, see our export invoice format guide.

Also check:

- the customer’s overseas address is complete;
- HSN codes are on every product, since export documents need them. See [adding HSN codes](/blog/gst-pro-hsn-codes-gst-rates).

## Check Shopify’s checkout

The invoice setting does not change what Shopify charges at checkout. Make sure customers in other countries are not charged Indian GST at checkout either, under your tax settings in Shopify. Its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) explains them. Place a test order to an international address and compare the checkout with the invoice.

## Export orders and GSTR-1

If you use GST Pro’s Automatic Filing to push GSTR-1 to the portal, export orders go into the draft’s export table (6A). GST Pro leaves the port code, shipping bill number and shipping bill date empty, so you or your CA add those on the GST portal if your exports need them. See [pushing GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal).

## Exports by courier

Many Shopify exports go by courier rather than through a freight forwarder. Courier exports have their own customs process and value limits. Your courier can tell you what they need from you, usually a copy of the invoice and KYC documents.

## FAQ

### Do I charge GST on Shopify orders shipped abroad?

Not normally. Exports are zero-rated. Under an LUT you export without charging IGST.

### What is an LUT in GST?

A Letter of Undertaking lets you export without paying IGST. It is filed online in Form GST RFD-11 and renewed each financial year.

### How do I zero GST on export invoices in GST Pro?

Turn on “International / Export orders should have zero GST” under Settings → Taxes.

### Can I still claim input tax credit on exports?

Yes. Zero-rated supplies keep input tax credit, and under the LUT route you can claim a refund of unused credit.

**Back to:** [GST Pro tax settings guide](/blog/gst-pro-setup-guide-shopify).
