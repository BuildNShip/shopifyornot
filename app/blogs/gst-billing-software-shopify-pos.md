---
title: "GST Billing for a Retail Shop with Shopify POS"
description: "POS billing for an Indian retail shop: what GST billing must do, a checklist for choosing billing software, and how Shopify POS and GST Pro cover it."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Shopify POS", "GST Pro"]
keywords: ["pos billing", "best billing software for retail shop in india", "mobile billing software", "offline billing software"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-billing-software-shopify-pos.webp"
    alt: "Poster-style cover: GST billing at a retail counter with Shopify POS and GST Pro"
---

POS billing for a retail shop in India has to do more than ring up a sale: it has to produce a valid GST invoice or bill of supply, capture a business buyer’s GSTIN, and keep records your CA can file from. Whichever billing software you pick, check it against the rules below first.

We’re a Shopify agency that runs stores for Indian brands, and we build [GST Pro](https://apps.shopify.com/gst-invoice-pro), a GST invoice app for Shopify. This guide covers the rules first and the app second. To be upfront: the set-up described at the end, Shopify POS plus GST Pro, is our own stack, so weigh it with that in mind.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## What must GST billing do for a retail shop?

The rules don’t care whether a bill comes from a bill book, a program or a phone, only what’s on it.

### Issue the right document

A registered seller issues a **tax invoice** under [Section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), with the fields in [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html). If you’re under the composition scheme or sell only exempt goods, you issue a **bill of supply** under [Rule 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) instead. Our [GST invoice format guide](/blog/gst-invoice-format) lists every field.

### Handle B2B buyers at the counter

A registered buyer needs their name, address and GSTIN on the invoice to claim input tax credit, so staff must be able to enter a GSTIN during the sale. Before a large B2B sale, [verify the GSTIN](/blog/verify-gstin-online) on the GST portal.

### Show HSN codes

Under [Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf), sellers with previous-year aggregate turnover up to ₹5 crore show 4-digit HSN codes, and may leave them off invoices to unregistered buyers. Above ₹5 crore, 6 digits go on every invoice. Store an HSN code against each product. See [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products).

### Know when one daily invoice is allowed

[Section 31(3)(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) lets you skip a separate tax invoice when the value is **less than ₹200**, and a proviso to Rule 46 sets the conditions:

- the buyer isn’t registered, and
- the buyer doesn’t ask for an invoice.

You must then issue **one consolidated tax invoice at the close of each day** for all such sales. Anything ₹200 or more, any registered buyer, and anyone who asks gets their own invoice. Rule 49 has a similar under-₹200 provision for bills of supply.

Example: a stationery shop makes 40 cash sales under ₹200 in a day to walk-in buyers who don’t want a bill. It can cover those with one consolidated invoice that evening. A ₹500 sale the same day needs its own invoice.

### Charge the right tax

For goods handed over at your counter, [Section 10(1) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) generally places the supply where the goods are delivered, which is your store. So CGST + SGST apply even to a visitor from another state. An amendment adding clause (ca), which uses the address on the invoice for unregistered buyers, shows on CBIC’s site as not yet in force, so check the current position with your CA. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

### Print, and keep records

Customers expect a printed bill for returns and warranties. Your records also feed GSTR-1: B2B invoices, B2C totals, the HSN summary and the range of invoice numbers issued. Returns need [credit notes](/blog/revised-tax-invoice-credit-note-shopify), not edited bills.

## A checklist for choosing billing software for a retail shop

There’s no single best billing software for a retail shop in India; the right one does these things for your business. Ask every option:

| Question | Why it matters |
| --- | --- |
| Can it issue tax invoices and, if needed, bills of supply? | The document must match your registration type |
| Can staff add a buyer’s GSTIN and company name during the sale? | B2B buyers need it for input tax credit |
| Does every product carry an HSN code and GST rate? | Invoice fields and the GSTR-1 HSN summary |
| Does it split CGST + SGST or IGST correctly? | Wrong tax head means amending returns later |
| Does it number invoices in a series, up to 16 characters, unique per financial year? | [Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) |
| Does it handle returns with credit notes? | You can’t quietly edit a past invoice |
| Does it print on your printer (thermal or A4) and also email? | Counter speed and customer records |
| Does it keep selling when the internet drops? | Offline billing software matters for shops with patchy connections |
| Can it run on a phone or tablet? | Mobile billing software helps at stalls, events and busy days |
| Do in-store and online sales share one series and one set of reports? | One GSTR-1, not two to merge |
| Does it export reports your CA can file from? | B2B, B2C and HSN data for GSTR-1 |
| Can it do e-invoicing, if your turnover needs it? | Required above ₹5 crore aggregate turnover |

Also check the cost per location, staff permissions, and how you’d move your data out. Our [switching guide](/blog/switch-gst-invoice-app-shopify) covers keeping invoice numbers unique mid-year.

## How to handle it on Shopify

**What Shopify POS does.** Shopify POS is Shopify’s app for in-person selling. According to Shopify’s help center:

- It runs on iOS and Android phones and tablets, not on laptops or desktops ([Shopify POS FAQ](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/faq)).
- Staff can print, email or text a receipt after a sale, and reprint a receipt for any order ([managing receipts](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/receipt-management/managing-receipts)).
- **Offline checkout** accepts cash and custom manual payment methods without an internet connection, and orders and inventory sync when the device reconnects. Staff need the permission to switch to offline checkout ([offline checkout](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/selling-offline/offline-checkout)).

POS orders land in the same Shopify admin as your online orders.

**What it doesn’t do.** A POS receipt isn’t a GST invoice. Shopify’s [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill and doesn’t file your taxes; it suggests an app or a local invoicing service.

**Where GST Pro fits.** GST Pro creates a GST invoice for every Shopify order, POS included, with CGST+SGST or IGST split by place of supply. At the counter:

- **GSTIN and company name:** staff add them during the sale through GST Pro’s POS tile, so B2B buyers get a proper invoice.
- **Printing:** print the GST invoice from the POS order, or bulk-print later.
- **HSN codes and rates:** set per product, by bulk edit or CSV. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **One series, one set of reports:** POS and online orders share your [invoice numbering](/blog/gst-pro-invoice-numbers) and the reports under **Reports**, including **GSTR 1 B2B** and **GSTR 1 B2C**. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

For the setup and the counter workflow step by step, follow our [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos) guide.

GST Pro doesn’t file returns or do your accounting. Your CA files from the reports.

## Good to know

- **Long receipts:** Shopify says printed POS receipts show at most 50 line items, though totals and taxes stay correct. For bigger orders, email the invoice.
- **Offline card payments** need separate set-up and supported hardware in Shopify; check what’s available for your location before relying on it.
- **E-invoicing** applies to B2B invoices once aggregate turnover passed ₹5 crore in any year from 2017-18. See [e-invoicing setup](/blog/gst-pro-e-invoice-setup).
- **Not tax advice:** we’re a Shopify agency, not chartered accountants. This explains the rules and the app; your CA should confirm how they apply to your business.

## FAQ

### Is a Shopify POS receipt a GST invoice?

No. Shopify says it doesn’t create a GST-compliant bill, so you need an invoicing app or service for the GST invoice.

### Can I issue one GST invoice for the whole day’s sales?

Only for sales under ₹200 to unregistered buyers who don’t ask for one (Section 31(3)(b) and Rule 46). Everything else needs its own invoice.

### Does Shopify POS work offline?

Shopify’s help center says offline checkout accepts cash and custom manual payments, and syncs orders when the device reconnects.

### What is the best billing software for a retail shop in India?

The one that meets the checklist above for your shop. We use Shopify POS with GST Pro because we build GST Pro, so test any option against the checklist yourself.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Invoices on Shopify POS: GSTIN and Printing](/blog/gst-invoice-shopify-pos) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
