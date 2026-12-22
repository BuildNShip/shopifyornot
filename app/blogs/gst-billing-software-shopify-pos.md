---
title: "Shopify POS Billing in India: GST at the Counter"
description: "Shopify POS billing in India: what a GST counter bill must show, capturing a buyer’s GSTIN, daily invoices under ₹200, and how Shopify POS and GST Pro cover it."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Shopify POS", "GST Pro"]
keywords: ["shopify pos billing india", "pos billing with gst", "retail counter gst invoice", "shopify pos offline billing"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-billing-software-shopify-pos.webp"
    alt: "Poster-style cover: GST billing at a retail counter with Shopify POS and GST Pro"
---

At Ananya’s weekend pop-up, a boutique owner asked for a GSTIN invoice while walk-in buyers queued. Shopify POS billing in India, like any counter billing, has to do more than ring up a sale: it has to produce a valid GST invoice or bill of supply, capture a business buyer’s GSTIN, and keep records your CA can file from. Whichever billing software you pick, check it against the rules below first.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify brand in Bengaluru selling cotton kurtas, T-shirts and bed linen. On weekends she also runs a Bengaluru pop-up counter with Shopify POS on a tablet. Some walk-in customers buy one small item for cash, and the hall’s Wi-Fi isn’t reliable.

One Saturday raised three questions. What makes a counter bill a proper GST document? How does she give a boutique owner a GSTIN invoice without holding up the queue? And does each small cash sale need its own invoice?

## What must her counter billing do?

The rules don’t care whether a bill comes from a bill book, a program or a phone, only what’s on it.

### Which document does each customer get?

A registered seller issues a **tax invoice** under [Section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), with the fields in [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html). If you’re under the composition scheme or sell only exempt goods, you issue a **bill of supply** under [Rule 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) instead. Our [GST invoice format guide](/blog/gst-invoice-format) lists every field.

### What does the boutique owner need?

A registered buyer needs their name, address and GSTIN on the invoice to claim input tax credit, so whoever is at the counter must be able to enter a GSTIN during the sale. Before a large B2B sale, [verify the GSTIN](/blog/verify-gstin-online) on the GST portal.

### Do her counter bills need HSN codes?

Under [Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf), sellers with previous-year aggregate turnover up to ₹5 crore show 4-digit HSN codes, and may leave them off invoices to unregistered buyers. Above ₹5 crore, 6 digits go on every invoice. Ananya is under ₹5 crore, so 4 digits apply to her. Store an HSN code against each product. See [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products).

### Can the small cash sales share one invoice?

Sometimes. [Section 31(3)(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) lets you skip a separate tax invoice when the value is **less than ₹200**, and a proviso to Rule 46 sets the conditions:

- the buyer isn’t registered, and
- the buyer doesn’t ask for an invoice.

You must then issue **one consolidated tax invoice at the close of each day** for all such sales. Anything ₹200 or more, any registered buyer, and anyone who asks gets their own invoice. Rule 49 has a similar under-₹200 provision for bills of supply.

Example: on a Saturday, Ananya’s counter makes 15 cash sales under ₹200 each of cotton napkins to walk-in buyers who don’t want a bill. She can cover those with one consolidated invoice that evening. A ₹500 cash sale of a T-shirt pair the same day needs its own invoice, and so does the boutique owner’s order, whatever its value.

### Which tax goes on a counter sale?

For goods handed over at your counter to a registered buyer, [Section 10(1) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) generally places the supply where the goods are delivered, which is your store. For unregistered buyers, clause (ca) of Section 10(1), in force since October 1, 2023 per [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf), uses the buyer’s address recorded on the invoice, or your own location if no address is recorded. So a walk-in sale with no address recorded is taxed as CGST + SGST, while recording a visitor’s out-of-state address can change it to IGST. Ananya keeps counter bills consistent and checked her set-up with her CA. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

### What does she print, and what does she keep?

Customers expect a printed bill for returns and warranties. Your records also feed GSTR-1: B2B invoices, B2C totals, the HSN summary and the range of invoice numbers issued. When a pop-up customer comes back to return a kurta, that needs a [credit note](/blog/revised-tax-invoice-credit-note-shopify), not an edited bill.

## A checklist for POS billing at a retail counter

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

## How Ananya handles it on Shopify

**What Shopify POS does at her counter.** Shopify POS is Shopify’s app for in-person selling. According to Shopify’s help center:

- It runs on iOS and Android phones and tablets, not on laptops or desktops ([Shopify POS FAQ](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/faq)).
- Staff can print, email or text a receipt after a sale, and reprint a receipt for any order ([managing receipts](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/receipt-management/managing-receipts)).
- **Offline checkout** accepts cash and custom manual payment methods without an internet connection, and orders and inventory sync when the device reconnects. Staff need the permission to switch to offline checkout ([offline checkout](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/selling-offline/offline-checkout)). Ananya’s counter staff have it.

Her POS orders land in the same Shopify admin as her online orders.

**What it doesn’t do.** A POS receipt isn’t a GST invoice. Shopify’s [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill and doesn’t file your taxes; it suggests an app or a local invoicing service.

**Where [GST Pro](https://apps.shopify.com/gst-invoice-pro) fits.** Ananya already uses GST Pro, which creates a GST invoice for every Shopify order, POS included, with CGST+SGST or IGST split by place of supply. At her counter:

- **GSTIN and company name:** when the boutique owner asks, staff add them during the sale through GST Pro’s POS tile, so she gets a proper invoice.
- **Printing:** staff print the GST invoice from the POS order, or Ananya bulk-prints later. POS print is on the Advanced plan and bulk print on Startup and above ([GST Pro plans](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98)).
- **HSN codes and rates:** set per product, by bulk edit or CSV. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **One series, one set of reports:** her POS and online orders share one [invoice numbering](/blog/gst-pro-invoice-numbers) series and the reports under **Reports & Filing** (**Reports** on older versions), including **GSTR-1 B2B** and **GSTR-1 B2C**. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

For the setup and the counter workflow step by step, follow our [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos) guide.

GST Pro doesn’t file returns or do your accounting. Ananya’s CA files from the reports.

If you sell at a counter as well as online, test one B2C sale, one GSTIN sale and one offline sale before your first busy day.

## Good to know

- **Long receipts:** Shopify says printed POS receipts show at most 50 line items, though totals and taxes stay correct. For bigger orders, email the invoice.
- **Offline card payments** need separate set-up and supported hardware in Shopify; check what’s available for your location before relying on it.
- **E-invoicing** applies to B2B invoices once aggregate turnover passed ₹5 crore in any year from 2017-18. See [e-invoicing setup](/blog/gst-pro-e-invoice-setup).

## FAQ

### Is a Shopify POS receipt a GST invoice?

No. Shopify says it doesn’t create a GST-compliant bill, so you need an invoicing app or service for the GST invoice.

### Can I issue one GST invoice for the whole day’s sales?

Only for sales under ₹200 to unregistered buyers who don’t ask for one (Section 31(3)(b) and Rule 46). Everything else needs its own invoice.

### Does Shopify POS work offline?

Shopify’s help center says offline checkout accepts cash and custom manual payments, and syncs orders when the device reconnects.

### Is Shopify POS enough for GST billing in India?

With a GST invoice app, it can be, as long as the setup meets the checklist above for your shop. We use Shopify POS with GST Pro because we build GST Pro, so test any option against the checklist yourself.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Invoices on Shopify POS: GSTIN and Printing](/blog/gst-invoice-shopify-pos) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
