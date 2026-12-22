---
title: "GST Pro Review: Our GST Invoice App for Shopify India"
description: "An honest maker’s review of GST Pro, the GST invoice app we build for Shopify India: features, use cases, pricing by plan, what it lacks, and the alternatives."
date: "2026-12-05"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Apps", "GST", "Invoices", "India", "App Review"]
keywords: ["GST Pro invoice", "GST Pro review", "Shopify GST invoice app", "GST invoice app for Shopify India"]
readingTime: "11 min read"
cover:
    url: "/blog/gst-pro-shopify-app-review.webp"
    alt: "Poster-style cover: a GST Pro feature checklist covering GST invoices, e-invoicing and GSTR-1 reports"
---

We’re a Shopify agency running stores for Indian brands, and we build GST Pro, the invoice app we use across them. This is our honest look at what it does, what it costs, and when a cheaper app is the better choice.

Already using it? Our step-by-step [GST Pro setup series](/blog/gst-pro-setup-guide-shopify) covers every setting, from tax rates to GSTR-1.

Every Indian Shopify store that is registered for GST has to give customers a GST invoice, and Shopify does not produce one. Shopify says so itself: its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) states that it does not generate a GST-compliant bill and points merchants to third-party invoicing apps. Shopify calculates tax at checkout; it does not file or remit it.

GST Pro is one of those apps. It has been on the Shopify App Store since November 2020 as [GST Pro: GST Invoice India](https://apps.shopify.com/gst-invoice-pro). It carries the Built for Shopify badge and, when we checked, had a 5.0 rating from 272 reviews.

**Listing, pricing, and law checked December 5, 2026.** Prices change; the App Store listing is the source of truth for what you will be billed.

## The short version

| | Summary |
| --- | --- |
| **What it does** | Generates a GST invoice for every Shopify order, splits CGST+SGST or IGST by place of supply, prints HSN codes, collects buyer GSTINs, handles e-invoices and e-way bills, and produces GSTR-1 and GSTR-3B reports |
| **Best for** | Indian D2C stores that want invoices and GST returns handled in one app, and stores with B2B buyers or e-invoicing obligations |
| **Not for** | Stores that only need a basic invoice at the lowest possible price, or that want an app to file returns for them |
| **Price** | Free up to 50 orders a month; paid plans from ₹925.53 a month |

## What Shopify gives you, and the gap

Shopify’s India setup is manual and limited, per its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst):

- **One tax line only.** In-state sales need CGST and SGST, but Shopify can show only one tax line, so you enter the two as one combined rate.
- **Different rates need workarounds.** Products at 5% and 18% are handled with hidden collections and collection overrides.
- **HSN codes have a home, with a catch.** The product’s HS tariff code field needs at least 6 digits. For 4-digit HSN codes, Shopify suggests metafields or tags.
- **No GST invoice.** The order document templates under **Settings → Shipping and delivery** can be edited with Liquid, but Shopify does not describe them as GST-compliant. Both Order Printer apps are closed to new installs, per its [order printing guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders).

Building a compliant invoice yourself in Liquid is possible. Keeping it compliant across rate changes, refunds, interstate orders, and B2B buyers is the part that takes the time.

## What a GST invoice has to contain

This is the bar any invoice app, ours included, has to clear. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists the contents. The ones that trip up Shopify stores:

- a consecutive serial number of up to 16 characters, unique for the financial year;
- your GSTIN, and the buyer’s if they are registered;
- the HSN code for each item;
- taxable value after discount, then each tax rate and amount;
- the place of supply with the state name, for interstate sales;
- for an unregistered buyer with a taxable value of ₹50,000 or more, their name, address, delivery address, and state name and code.

HSN length depends on turnover. From April 1, 2021, a business above ₹5 crore needs 6 digits on all invoices, and a business up to ₹5 crore needs 4 digits on B2B invoices, per the [CBIC press release](https://cbic-gst.gov.in/pdf/press-release/Press-release-HSN-code-SAC-issue.pdf) on Notification 78/2020-CT.

Which tax applies depends on where the goods end up. Under [section 10 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html), the place of supply is where delivery ends. An order shipped to another state is charged IGST; one delivered in your own state is charged CGST plus SGST.

Composition dealers and sellers of exempt goods issue a bill of supply instead of a tax invoice, under section 31(3)(c) of the CGST Act. If that is you, check the app’s templates support it before anything else.

## Features

### Invoices on every order

GST Pro creates an invoice automatically for each Shopify order, with your own numbering format. It also produces packing slips. Invoices can carry a UPI QR code, a “PAID” watermark, and product or variant metafields, and they can print on label printers.

### Tax split and rates

It splits tax into CGST+SGST or IGST according to the delivery address, which is the part Shopify’s single tax line cannot show. It handles tax-inclusive prices, GST on shipping, 0% GST on exports, and rates that depend on the selling price. It was updated for the GST rate changes that took effect on September 22, 2025.

### HSN codes

You assign an HSN code to each product by hand, by CSV or with a collection rule, and the GST rate comes from the code. The HS code saved in Shopify is separate, and the current GST Pro doesn’t copy it. The HSN summary feeds into the GSTR-1 report.

### GSTR reports

GSTR-1 covers B2B, B2C, HSN, and document summaries, with a separate B2B Offline CSV for the GST Returns Offline Tool. There is also a GSTR-3B report. Reports run on custom date ranges and download as Excel files.

This matters more since May 2025. GSTR-1 Table 12 is now split into B2B and B2C tabs, and HSN codes must be picked from a dropdown, per the [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf). An HSN summary already separated by B2B and B2C saves a step at filing time.

### B2B buyers and GSTIN capture

On the Business plan and above, GST Pro collects a buyer’s GSTIN and company name on the cart page, in the checkout company field, and on Shopify POS, so the invoice shows the recipient details Rule 46 requires and the buyer can claim input tax credit. You can also add a B2B customer’s GSTIN by hand under **Customers**. On the cart page, GST Pro can [check the GSTIN against the GST registry](https://docs.gstproindia.com/docs/verify-customer-gstins-on-the-cart-page-91bc337c-ea5a-4a01-b945-e2d1c81882a8) and refuse cancelled or suspended numbers.

### E-invoicing (IRN)

Also from the Business plan. E-invoicing is mandatory for businesses whose aggregate turnover has exceeded ₹5 crore in any financial year since 2017-18, from August 1, 2023, per the [GST e-invoice overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf). It covers B2B invoices, exports, and SEZ supplies, not B2C.

There is a deadline to keep in mind. Since April 1, 2025, businesses with turnover of ₹10 crore or more cannot report e-invoices more than 30 days old, per the [GSTN advisory](https://www.gst.gov.in/newsandupdates/read/543). Generating the IRN from the order, rather than in a monthly batch, is the safest way to stay inside that window.

### E-way bills

Moving goods worth more than ₹50,000 in one consignment needs an e-way bill under [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html), and e-commerce shipments are not exempt. The value counts tax and leaves out exempt goods. GST Pro generates e-way bills from the order at no extra cost for stores on its current version (V2), so high-value and bulk B2B shipments do not need a separate trip to the e-way bill portal. You need a location with a GSTIN, and editing location GSTINs needs the Business plan or above.

### Several locations, several GSTINs

A business registered in more than one state has a separate GSTIN in each. On the Business plan, each Shopify location can carry its own GSTIN.

### Credit notes

Returns and refunds need credit notes, under [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html). GST Pro creates the credit note automatically when an order is refunded, partially refunded or voided, and lists it under **Orders → Credit Notes**, where you can download them in bulk or email them automatically. A credit note must be declared by November 30 after the end of the financial year, or by the annual return date if earlier, so issue them as refunds happen.

### Delivery to customers

Invoices can be emailed automatically through your own SMTP account, such as Gmail, or sent by GST Pro without any SMTP setup. You can add an invoice link to Shopify’s order emails, and customers can download invoices from their account.

Invoices can also go out on WhatsApp through Wavy, a third-party WhatsApp app that connects to GST Pro. We don’t build Wavy. It is its own install with its own plan, so count it in the cost if you want WhatsApp delivery. WhatsApp’s rules on consent and templates still apply; see our guide to [WhatsApp order updates on Shopify](/blog/whatsapp-order-updates-shopify).

### Integrations

GST Pro works with Shopify POS, Shopify Flow, Order Printer, and Shopflo. It also connects to Tally, so invoices reach your books without re-keying. Tally is one of the integrations merchants mention most in our App Store reviews.

### Purchases, AI and filing

On V2, the **Purchases** section records vendor bills and gives a month-wise input tax credit summary laid out like GSTR-3B Table 4 ([Purchases in GST Pro](/blog/gst-pro-purchases-input-tax-credit)). **Automatic Filing** builds the month’s GSTR-1 and saves it to the GST portal as a draft. On paid plans, [GST Pro AI](https://docs.gstproindia.com/docs/edit-invoice-templates-with-gst-pro-ai-77e92962-1c90-451c-9517-7deae5ca3ac8) edits invoice templates from a plain-English request, and an [MCP connector](https://docs.gstproindia.com/docs/connect-claude-or-chatgpt-to-gst-pro-mcp-e0488749-9ab3-4cbc-bb03-9f952116639f) lets you edit the same templates from Claude or ChatGPT.

## What it does not do

We would rather you hear this from us than find it after installing:

- **English only in the app.** Invoice text can be translated, but the app interface is in English.
- **It does not file your returns.** GST Pro prepares the reports and, on its current version, can [save GSTR-1 to the GST portal as a draft](/blog/gst-pro-push-gstr1-gst-portal). You or your accountant still submit and file on the GST portal.

## Pricing

As listed on the [App Store](https://apps.shopify.com/gst-invoice-pro) for an Indian store, billed in your store’s currency every 30 days. Each plan’s limit counts the orders placed this calendar month (IST); last month’s orders only decide which plans you can choose. Every paid plan has a 7-day free trial, given once per store.

| Plan | Monthly | Yearly | Orders a month | Adds |
| --- | --- | --- | --- | --- |
| Free | ₹0 | – | 50 | Automatic invoices, invoice templates, tax by address |
| Startup | ₹925.53 | ₹6,543.20 | 300 | Bulk printing, automatic invoice emails, GST reports, Shopify Flow, GST Pro AI |
| Business | ₹1,867.88 | ₹18,604.04 | 2,500 | GSTIN capture, several locations, integrations, e-invoicing, multiple templates |
| Advanced | ₹6,542.27 | ₹51,418.21 | Unlimited | POS printing, priority WhatsApp and phone support |

Paid yearly, the plans work out to about ₹545, ₹1,550, and ₹4,285 a month.

## Is the price justified?

It depends on what you need, so here is how we would think about it, including where we lose.

**Cost per order.** At full use, Startup costs about ₹3.09 per order (₹925.53 for 300) and Business about ₹0.75 (₹1,867.88 for 2,500). For a store averaging even ₹800 an order, that is well under half a percent of revenue at Startup, and under 0.1% at Business.

**What it replaces.** The realistic alternative is your accountant or a team member building GSTR-1 from Shopify exports each month: splitting B2B from B2C, matching HSN codes, and checking which orders were interstate. One afternoon of that work a month is worth more than a Startup subscription. If a mistake leads to a mismatch in a buyer’s input tax credit, the cost is a strained B2B relationship, not just time.

**Where Business earns its price.** E-invoicing, GSTIN capture, and several GSTINs all sit on Business. If your turnover is above ₹5 crore, or you sell to registered businesses, those features are the reason to pay. Some competitors charge for e-invoicing separately.

**Where we are not the cheapest.** These are the starting paid plans of three other GST invoice apps, as listed on December 5, 2026:

| App | Rating | Cheapest paid plan | Notes |
| --- | --- | --- | --- |
| [GST Invoice India](https://apps.shopify.com/gst-invoice-india) by WebPlanex | 5.0 (504 reviews), since 2017 | ₹466.50 a month for 100 orders | E-invoice submission is an extra $9.90 on all plans |
| [GST india : GST Invoice](https://apps.shopify.com/gst-advanced-pro) by drilly | 5.0 (29 reviews), since May 2026 | ₹279.53 a month for 500 orders | Free plan up to 50 orders |
| [Indian GST Invoice](https://apps.shopify.com/indian-gst-invoice) by Delhi Digital Co. | 5.0 (4 reviews), since November 2024 | ₹653.48 a month for 500 orders | Free plan up to 50 orders, 3-day trial |

If you sell only to consumers, are well under ₹5 crore, and need invoices between 50 and 500 orders a month, a cheaper app may be all you need. Check that its GSTR-1 report matches the current Table 12 format before you rely on it.

WebPlanex has the longest track record of the group. GST Pro’s case rests on the reports, e-invoicing included in Business, and support.

**Support.** The recurring theme in our App Store reviews is responsive, hands-on help during setup and filing season. That is the part of the price we care most about keeping.

## Who should use which plan

- **A new store under 50 orders a month.** Free. You get compliant invoices without paying. For the other apps a new store needs, see our [must have Shopify apps](/blog/must-have-shopify-apps).
- **A growing D2C brand selling to consumers.** Startup, for GST reports and automatic invoice emails.
- **A brand with wholesale or corporate buyers.** Business, so buyers’ GSTINs land on the invoice.
- **A business above ₹5 crore turnover.** Business, for e-invoicing.
- **Registered in more than one state.** Business, for a GSTIN per location.
- **Online and retail stores on Shopify POS.** Advanced, for POS printing and priority support.

## How we would set it up

1. **Check your Shopify tax settings first.** Follow [Shopify’s India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) and review its default rates rather than accepting them.
2. **Fill in HSN codes for every product,** at the length your turnover requires, and sync them into GST Pro.
3. **Pick a numbering format** that will stay unique for the whole financial year.
4. **Place a test order to your own state and one to another state,** and check the invoice shows CGST+SGST on the first and IGST on the second.
5. **Run a refund** and check the credit note.
6. **Export a GSTR-1 report** for the test period and walk through it with your accountant before the first real filing.

## FAQ

### Does Shopify generate GST invoices for India?

No. Shopify’s India GST guide says it does not generate a GST-compliant bill and points merchants to third-party apps.

### Is GST Pro free?

There is a free plan for up to 50 orders a month. Paid plans start at ₹925.53 a month, with a 7-day free trial.

### Does GST Pro support e-invoicing?

Yes, on the Business plan and above. E-invoicing is required once aggregate turnover has exceeded ₹5 crore in any financial year since 2017-18, and it applies to B2B invoices, not B2C.

### Does GST Pro generate e-way bills?

Yes, at no extra cost for stores on GST Pro V2. You need a location with a GSTIN, and editing location GSTINs needs the Business plan or above. E-way bills are needed for consignments above ₹50,000, and GST Pro generates them from the order; see [e-way bills in GST Pro](/blog/gst-pro-e-way-bill-shopify).

### Can GST Pro send invoices on WhatsApp?

Yes, through Wavy, a third-party WhatsApp app (not ours) that connects to GST Pro. Without it, invoices go by email and customers can download them from their account.

### Does GST Pro work with Tally?

Yes. GST Pro connects to Tally, so invoices reach your accounts without re-entering them.

### Can customers add their GSTIN at checkout?

Yes, on the Business plan and above, on the cart page, in the checkout company field, and on Shopify POS.

### Does GST Pro file my GST returns?

No. It prepares GSTR-1 and GSTR-3B reports, and on V2 it can save GSTR-1 to the GST portal as a draft. Filing is done on the GST portal by you or your accountant.

### Do I need 4-digit or 6-digit HSN codes?

Six digits on all invoices if your turnover in the previous financial year was above ₹5 crore. Up to ₹5 crore, 4 digits are mandatory on B2B invoices.

### Does my own Shopify store need to collect TCS?

No. TCS under section 52 applies to marketplaces collecting payment for other sellers’ goods. A store selling its own products charges normal GST, according to the [CBIC e-commerce FAQ](https://cbic-gst.gov.in/hindi/sectoral-faq.html).

This review is not tax advice. Confirm your obligations with your chartered accountant.
