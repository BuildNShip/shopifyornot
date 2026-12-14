---
title: "GST for Online Sellers on Shopify: Every Guide"
description: "GST for online sellers on Shopify, explained: registration, invoices, CGST/SGST/IGST, HSN codes, GSTR-1 and 3B, input tax credit, and our guide for each task."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Guide", "GST Pro"]
keywords: ["gst for online sellers", "gst for ecommerce india", "gst guides for shopify sellers", "gstr 1 and gstr 3b for online sellers"]
readingTime: "11 min read"
cover:
    url: "/blog/gst-for-shopify-sellers-guide.webp"
    alt: "Poster-style cover: GST for online sellers on Shopify, from registration and invoices to GSTR-1, GSTR-3B and input tax credit"
---

GST for online sellers on Shopify comes down to one split: Shopify works out the tax at checkout, and you handle everything after that, from the GSTIN and a tax invoice for every order to the monthly returns and input tax credit. It’s the same law that applies to any shop, but a Shopify store meets some parts more often: inter-State orders, COD, refunds and apps billing you from abroad.

This page is a hub. The first part explains how GST meets a Shopify store, using only the [Shopify Help Center](https://help.shopify.com/en/manual/taxes/india-gst), [CBIC](https://cbic-gst.gov.in) and the [GST portal’s user guides](https://tutorial.gst.gov.in). The rest routes you to our deeper guides, grouped by the job you’re trying to do. If you want everything as one tick list instead, use our [GST compliance checklist for online sellers](/blog/gst-compliance-checklist-online-sellers).

We’re a Shopify agency running stores for Indian brands. GST Pro, the GST invoice app linked in the set-up section, is ours: we build it. Some other guides below cover third-party tools, such as accounting software, that we don’t build.

**Rules checked against CBIC, GST portal and Shopify Help Center sources on December 14, 2026.**

## Ananya’s question

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells cotton kurtas and bed linen on Shopify from Bengaluru, Karnataka, as Saanjh Cotton Co. She assumed that because Shopify showed GST at checkout, Shopify was “doing GST” for her. Then her first B2B buyer asked for a tax invoice with both GSTINs, and her CA asked for an HSN summary for GSTR-1. Neither came out of Shopify on its own.

## How GST works for a Shopify store

### What Shopify does and doesn’t do

Shopify’s [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) is direct about its limits. Shopify calculates tax on orders, but it “doesn’t remit or file your taxes for you,” and it doesn’t create a GST-compliant bill. For the invoice, it points you to a local invoicing service or an app from the Shopify App Store.

Shopify also says its India tax settings are defaults you must review. Two details matter early:

- **One tax line per order.** Shopify can’t show CGST and SGST as separate tax lines, so for orders within your State you combine them into one rate. The split has to appear on your GST invoice instead.
- **Tax-inclusive prices.** If you include tax in prices, customers pay exactly the listed price and Shopify works out the tax inside it. Shopify notes that an order may then look as if no tax was charged.

So a Shopify GST set-up turns the tax Shopify calculated into matching invoices, credit notes and return data. That’s what [GST Pro](https://gstproindia.com/), our app, does on our clients’ stores.

### Do online sellers need GST registration?

Most Shopify stores selling goods can’t rely on the turnover threshold. [Section 22 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) sets the base threshold, and [Notification 10/2019–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf) raises it to ₹40 lakh for many goods-only sellers, with lower limits in some States.

For GST for ecommerce in India, the catch is what the threshold doesn’t cover. [Section 24](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html) requires registration whatever your turnover for anyone making an inter-State taxable supply, and for anyone supplying through an e-commerce operator that must collect tax at source. A store shipping kurtas from Karnataka to Delhi is making an inter-State supply. A store on its own Shopify domain isn’t normally “supplying through” such an operator, but confirm your position with your CA. Our [GST registration guide for online sellers](/blog/gst-registration-online-sellers) covers the rules, the exceptions and the application step by step.

The [composition scheme](https://cbic-gst.gov.in/pdf/01052019-GST-An-Update.pdf) isn’t available to inter-State suppliers, which rules it out for most stores that ship across India.

### CGST, SGST, IGST and the place of supply

GST on a sale is either CGST plus SGST, or IGST. Shopify’s [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) puts it simply: orders within your business’s home State involve CGST plus SGST, and orders to other States involve IGST. For goods delivered to a customer, the delivery State decides which applies.

So your home State, and the address on each order, are part of your GST set-up.

### GST invoices and HSN codes

Because Shopify doesn’t create a GST-compliant bill, you need a separate tax invoice for every sale, plus a credit note for each refund. An order confirmation email isn’t a tax invoice.

HSN codes link each product to its GST rate and to your return’s HSN summary. Shopify’s [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) says to enter them in the **HS tariff code** field in a product’s shipping section. That field needs at least 6 digits, so Shopify suggests storing shorter codes in a metafield or product tag. The rate itself comes from the code, so check each code’s current rate with your CA rather than relying on Shopify’s default rate.

### GST returns: GSTR-1 and GSTR-3B

A registered seller files two main returns:

- **GSTR-1** reports your sales. The GST portal’s [GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) gives the due date as the 11th of the next month for monthly filers and the 13th after the quarter for quarterly filers. Its [step-by-step manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) lists the tables, including B2B invoices, inter-State B2C invoices over ₹1 lakh, other B2C sales, credit notes and the HSN summary.
- **GSTR-3B** declares and pays your tax. The portal’s [GSTR-3B guide](https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm) gives the due date as the 20th of the next month for monthly filers, and the 22nd or 24th after the quarter for quarterly filers, depending on the State.

The two are linked. Per the portal’s [GSTR-3B manual](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm), filing GSTR-1 auto-populates your sales liability in GSTR-3B, and returns must be filed in sequence. Taxpayers with turnover up to ₹5 crore in the previous year can opt to file both returns quarterly, per the [GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm).

### Input tax credit

Input tax credit (ITC) lets you set GST paid on business purchases, like fabric, packaging, courier bills and app fees, against the GST on your sales. Its [GSTR-2B manual](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr2b.htm) describes GSTR-2B as an auto-drafted ITC statement based on what your suppliers report in their own GSTR-1 or IFF. The ITC table in your GSTR-3B is filled from GSTR-2B, and anything you reject on the portal’s Invoice Management System dashboard doesn’t flow into it.

In practice, a bill becomes credit only when the supplier puts your GSTIN on it and reports it.

### B2B sales and e-invoicing

Selling to businesses adds the buyer’s GSTIN on the invoice and, above a turnover limit, e-invoicing. The GST portal’s [e-invoicing overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf) says e-invoicing applies to taxpayers whose aggregate turnover was ₹5 crore or more in any financial year since 2017-18, from August 1, 2023.

You still create the invoice, report it to an Invoice Registration Portal and get back an Invoice Reference Number (IRN) and a QR code. It covers invoices, credit notes and debit notes for B2B supplies, supplies to SEZs, exports and deemed exports. The overview says a B2B invoice from a covered taxpayer is valid only with a valid IRN.

## Registration: getting and keeping a GSTIN

Start here if you don’t have a GSTIN yet, or your business is changing shape.

- [GST registration for online sellers](/blog/gst-registration-online-sellers): who must register, the documents, the fees and the portal steps.
- [GST portal login guide](/blog/gst-portal-login-guide): first login, username, password rules and keeping access in the owner’s name.
- [GST Suvidha Kendra and biometric checks](/blog/gst-suvidha-kendra-biometric): what to do when the application asks for an in-person check.
- [GST composition scheme for online sellers](/blog/gst-composition-scheme-online-sellers): the flat-rate scheme, its limits and why inter-State sellers can’t use it.
- [Add a godown to your registration](/blog/gst-registration-amendment-add-godown): a REG-14 amendment for a new place of business in the same State.
- [A warehouse in another State](/blog/gst-warehouse-another-state-shopify): when shipping from another State means a second registration.
- [Two GSTINs on one Shopify store](/blog/multiple-gstin-shopify-store): which GSTIN goes on each invoice, and separate series and returns.
- [GST registration suspended](/blog/gst-registration-suspended): what a suspended GSTIN can’t do and how revocation works.
- [How to cancel GST registration](/blog/cancel-gst-registration-online): file returns first, then REG-16 and GSTR-10.

## GST invoices for Shopify orders

These guides cover the Shopify GST invoice, from its fields to its date.

- [GST invoice format](/blog/gst-invoice-format): the fields a tax invoice must show, checked against an order.
- [Invoice date: order or dispatch?](/blog/gst-invoice-date-order-or-dispatch): time of supply for month-end, prepaid and COD orders.
- [Invoice maker apps vs automatic Shopify invoices](/blog/gst-invoice-maker-app-vs-shopify): where typed bills go wrong, and a checklist for any tool.
- [Revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify): fixing an invoice and handling refunds the right way.
- [Debit notes under GST](/blog/debit-note-gst-shopify): when you undercharged on an invoice already issued.
- [GST on shipping charges](/blog/gst-on-shipping-charges-shopify): how delivery fees are taxed and shown.
- [GST on COD fees, gift wrap and other charges](/blog/gst-on-extra-charges-shopify): the extras that ride on an order.
- [GST on discounts, free gifts and samples](/blog/gst-on-discounts-free-gifts-shopify): what lowers taxable value, and what blocks credit.
- [Proforma invoices and draft orders](/blog/gst-invoice-draft-orders-proforma): why a quote isn’t a tax invoice, and when the real one is due.
- [GST billing on Shopify POS](/blog/gst-billing-software-shopify-pos): invoices at a retail counter alongside the online store.

## GST rates and HSN codes

Get the HSN or SAC code right and the rate, invoice and HSN summary follow.

- [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products): how many digits you need and where to find codes.
- [GST 2.0 rate changes](/blog/gst-rate-changes-2025-shopify): updating products after the September 2025 rate changes.
- [GST on bundles and gift hampers](/blog/gst-bundles-gift-hampers-shopify): mixed and composite supplies at one price.
- [GST on digital products](/blog/gst-digital-products-shopify): e-books, downloads and courses as services, with SAC codes.

## CGST, SGST, IGST and place of supply

Which tax applies depends on your home State and where the goods go.

- [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained): how GST splits on your orders.
- [IGST instead of CGST and SGST?](/blog/igst-instead-of-cgst-sgst-shopify): what to check when a local order shows the wrong tax.
- [Bill-to-ship-to orders](/blog/bill-to-ship-to-gst-shopify): when the buyer and the delivery address are in different places.

## B2B sales, e-invoices and e-way bills

Business buyers want an invoice they can claim credit on.

- [How to verify a GSTIN](/blog/verify-gstin-online): check a buyer’s GSTIN before a large first order.
- [Verify an e-invoice QR code and IRN](/blog/e-invoice-qr-code-verification): check suppliers’ e-invoices before you claim credit.
- [When your store crosses ₹5 crore](/blog/crossing-5-crore-gst-shopify): e-invoicing and the other rules that change at that turnover.
- [E-way bills for Shopify orders](/blog/e-way-bill-shopify-orders): when a consignment needs one before it moves.
- [Reverse charge for Shopify sellers](/blog/reverse-charge-gst-shopify-sellers): when you, not the supplier, pay the GST.

## GST returns and filing

Your CA may file them, but knowing what goes in catches mistakes before they’re filed.

- [What is a GST return?](/blog/what-is-gst-return): the returns a Shopify seller files.
- [How to file GST returns online](/blog/how-to-file-gst-return-online): GSTR-1 and GSTR-3B on the portal, step by step.
- [GST return due dates](/blog/gst-return-filing-dates): the monthly and quarterly calendar.
- [QRMP scheme](/blog/qrmp-scheme-gst-shopify): quarterly returns, monthly payments and IFF for small stores.
- [B2CL vs B2CS in GSTR-1](/blog/b2cl-b2cs-gstr1-shopify): which consumer orders go invoice by invoice, and which are summarized.
- [Reconcile Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel): match orders, refunds and payouts to your returns.
- [Fix a mistake in GSTR-1 after filing](/blog/amend-gstr-1-gstr-1a): GSTR-1A, later amendments and time limits.
- [GST late fees and interest](/blog/gst-filing-charges-late-fees): what late returns cost, and what drives CA fees.
- [Cash ledger, credit ledger and liability ledger](/blog/gst-electronic-cash-credit-ledger): where your money and credit sit on the portal.
- [GSTR-9 annual return](/blog/gstr-9-annual-return-shopify): the yearly return and what to check before it.
- [Paying a shortfall with DRC-03](/blog/drc-03-voluntary-gst-payment): fixing short-paid tax before a notice.
- [Got a GST notice?](/blog/gst-notice-reply-online-sellers): where notices appear and how to prepare a reply.
- [GST helpdesk and complaints](/blog/gst-helpdesk-grievance): where to go when the portal or a payment goes wrong.

## Input tax credit

Credit is where small sellers leave money behind, or claim what they can’t keep.

- [Input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers): what you can claim, what’s blocked and the conditions.
- [Reconciling GSTR-2B with your purchases](/blog/gstr-2b-purchase-reconciliation): matching your bills to what suppliers reported.
- [Invoice Management System (IMS)](/blog/gst-invoice-management-system-ims): what accept, reject and pending do to your credit.
- [GST on Shopify fees and app subscriptions](/blog/gst-on-shopify-fees-app-subscriptions): your GSTIN on Shopify billing, and reverse charge on foreign apps.
- [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify): claiming credit on gateway invoices.
- [GST on Facebook, Instagram and Google ads](/blog/gst-on-meta-google-ads-india): getting a GST invoice for ad spend.
- [ITC blocked under Rule 86A](/blog/blocked-itc-rule-86a-shopify): what triggers a block and how to respond.

## Special cases: exports, SEZ, COD, RTO and more

Each guide explains the rule and the Shopify side of it.

- [LUT and export invoices](/blog/export-invoice-lut-shopify): shipping abroad without IGST under a Letter of Undertaking.
- [Selling to an SEZ unit](/blog/gst-supply-to-sez-shopify): a zero-rated supply, even within your own State.
- [GST on lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments): credit notes for returned COD parcels and credit reversal on lost goods.
- [GST on Instagram and WhatsApp orders](/blog/gst-instagram-whatsapp-sales): DM and UPI orders still need an invoice and a place in GSTR-1.
- [TCS and TDS under GST](/blog/tcs-tds-under-gst-sellers): marketplace TCS, claiming the credit, and whether your Shopify store is affected.
- [GST on gift cards and vouchers](/blog/gst-on-gift-cards-vouchers-shopify): when a gift card sale is taxed, and when it isn’t.
- [GST on loyalty points and store credit](/blog/gst-on-loyalty-points-store-credit): points and credit as discounts on the invoice.
- [GST on pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify): when tax is due on money taken before dispatch.
- [GST on subscription orders](/blog/gst-on-subscription-orders-shopify): an invoice for each shipment of a prepaid plan.
- [Selling at an exhibition in another State](/blog/gst-exhibition-casual-taxable-person): registering as a casual taxable person before the event.
- [Importing stock](/blog/import-goods-igst-shopify): IGST at customs and the bill of entry as your credit document.

## Tools: software, accounting and GST Pro

Invoicing, filing and bookkeeping are separate jobs.

- [GST software for a Shopify store](/blog/gst-software-shopify-store): what each layer of software should do.
- [Accounting software for a Shopify store in India](/blog/accounting-software-shopify-india): options for the books.

### Setting up GST Pro

GST Pro creates a GST invoice for each Shopify order and builds return data from the same records. Our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify) takes it one task per guide, starting with tax settings. These are the guides most stores need:

- [Add HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates): set codes and rates on products in bulk or one by one.
- [Collect customer GSTINs for B2B](/blog/gst-pro-collect-gstin-b2b): capture the buyer’s GSTIN and company name at checkout.
- [Customize invoice numbers](/blog/gst-pro-invoice-numbers): a clean series for each financial year.
- [Customize the invoice template](/blog/gst-pro-customize-invoice-template): logo, fields and layout.
- [Send GST invoices to customers](/blog/gst-pro-send-invoices-customers): emails, order-status links and download buttons.
- [Credit notes for refunds](/blog/gst-pro-credit-notes-refunds): a credit note for each Shopify refund.
- [Zero GST on export orders](/blog/zero-gst-export-orders-shopify): set up zero-rated export invoices under an LUT.
- [Generate GSTR-1 and GSTR-3B reports](/blog/gst-pro-gstr1-reports): return data from Shopify orders for you or your CA.
- [Push GSTR-1 to the GST portal](/blog/gst-pro-push-gstr1-gst-portal): save GSTR-1 as a draft on the portal, then file it yourself.
- [Set up e-invoicing](/blog/gst-pro-e-invoice-setup): IRNs and QR codes on B2B invoices once you cross the limit.
- [Generate e-way bills](/blog/gst-pro-e-way-bill-shopify): e-way bills from Shopify orders.
- [Record purchases and track ITC](/blog/gst-pro-purchases-input-tax-credit): purchase bills and a GSTR-3B Table 4 cross-check against GSTR-2B.

## FAQ

### Does Shopify file GST returns or create GST invoices?

No. Shopify’s India GST page says Shopify helps automate tax calculation but doesn’t remit or file taxes for you, and doesn’t create a GST-compliant bill. For invoices, it points to a local service or a Shopify App Store app.

### Do I need GST registration to sell on Shopify in India?

If you ship goods to other States, usually yes: Section 24 of the CGST Act requires registration for inter-State taxable supplies whatever your turnover. Otherwise the turnover threshold applies, ₹40 lakh for many goods-only sellers and lower in some States. Our [registration guide](/blog/gst-registration-online-sellers) explains the exceptions; check your case with your CA.

### How does Shopify decide between CGST, SGST and IGST?

From your home State and the order’s address. Shopify says orders within your home State involve CGST plus SGST and orders to other States involve IGST.

### When are GSTR-1 and GSTR-3B due?

GSTR-1 is due on the 11th of the next month for monthly filers and the 13th after the quarter for quarterly filers. GSTR-3B is due on the 20th of the next month for monthly filers, and the 22nd or 24th after the quarter for quarterly filers, depending on the State.

### Do I need e-invoices for Shopify orders?

Only if your aggregate turnover was ₹5 crore or more in any financial year since 2017-18. It then covers B2B invoices and notes, SEZ supplies and exports. The GST portal’s overview doesn’t list B2C sales, so ordinary consumer orders don’t need an IRN.

### Where do I add HSN codes in Shopify?

In each product’s **HS tariff code** field, in the shipping section. Shopify says the field needs at least 6 digits, so shorter codes can be stored in a metafield or product tag.
