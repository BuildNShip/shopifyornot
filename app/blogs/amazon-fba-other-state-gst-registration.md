---
title: "Amazon FBA in Other States: GST Registration Basics"
description: "Amazon FBA GST registration in another State: why stock in an Amazon warehouse needs a GSTIN there, the new Rule 14B option, and which GSTIN your orders use."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Amazon", "GST Registration", "Shopify India", "Marketplaces"]
keywords: ["amazon fba gst registration other state", "rule 14b gst registration", "fba warehouse gstin", "stock transfer to amazon warehouse gst"]
readingTime: "7 min read"
cover:
    url: "/blog/amazon-fba-other-state-gst-registration.webp"
    alt: "Poster reading “Amazon stock, another state” beside a checklist: warehouse – place of business; each state – own GSTIN; Rule 14B – from Nov 1; stock transfer – tax invoice"
---

Yes: if your stock sits in an Amazon fulfilment centre in another State, you generally need a GST registration in that State, because the warehouse counts as your place of business and your sales ship from there. Since November 1, 2026, there are two ways to get it: a regular registration, or the new Rule 14B option that lets you declare the marketplace’s warehouse as your principal place of business.

Either way, sending your own stock to that warehouse is a taxable supply, and every order is invoiced from the GSTIN of the State it ships from.

**Rules checked against the CGST Act and Rules on CBIC’s tax information portal on December 22, 2026.**

## Kitchenware in Ahmedabad, stock in two other States

*Karan is a fictional composite, not a real client: we made him up to show a question that comes up for many sellers who use marketplace warehouses.*

Karan sells steel kitchenware (kadais, tiffin boxes, tumblers) from Ahmedabad. His Shopify orders ship from his own godown, and he’s registered in Gujarat. Amazon has asked him to send stock to its fulfilment centres in Maharashtra and Karnataka. Does he need two more GSTINs, what paperwork goes with the stock, and which GSTIN goes on which invoice?

## Why an Amazon warehouse needs a GSTIN in that State

Three parts of the CGST Act answer it together:

- **The warehouse is a place of business.** [Section 2(85)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines a place of business to include “a warehouse, a godown or any other place where a taxable person stores his goods”. It doesn’t require the space to be yours.
- **Registration follows where you supply from.** [Section 22(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) makes a supplier liable to register in the State “from where he makes a taxable supply”, once turnover crosses the threshold. Orders packed in Maharashtra are supplied from Maharashtra.
- **Marketplace sellers must register.** [Section 24(ix)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html) lists people who supply goods through an e-commerce operator that collects tax at source under section 52 among those who must register, whatever the threshold.

[Section 25(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) then asks you to apply in **every** State where you’re liable, within thirty days of becoming liable. You can’t add a Maharashtra warehouse to a Gujarat registration as an additional place of business; that only works within one State (see [adding a godown with REG-14](/blog/gst-registration-amendment-add-godown)).

So Karan needs a GSTIN in Maharashtra and another in Karnataka, both on the same PAN.

## Two routes since November 1, 2026

[Rule 14B](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule14b_v1.00.html), inserted by Notification No. 05/2026-Central Tax with effect from November 1, 2026, adds a second route for marketplace sellers with no physical presence in the other State.

| | Regular registration | Rule 14B registration |
| --- | --- | --- |
| Principal place of business | An address of your own in that State | The e-commerce operator’s warehouse |
| Who can use it | Anyone liable to register there | Sellers supplying goods through an operator that collects TCS under section 52 |
| Operator’s consent | Not part of the rule | Needed; the operator has seven working days to give it, or the application stops |
| Limit on B2B sales | None in the rule | Output tax on supplies to registered buyers (other than your own GSTINs) of at most ₹2,50,000 a month |
| Books of account | The usual record-keeping rules | Kept at your principal place of business in your home State |
| GSTIN on a name board at the warehouse | The usual rules | Not required |

Other points from Rule 14B worth knowing before you choose it:

1. You apply in **FORM GST REG-01** and declare your home-State GSTIN. Karan would quote his Gujarat GSTIN.
2. Aadhaar authentication and a physical check of your home-State premises come first, if they haven’t been done already. If the officer finds you don’t do business in your home State, the application is deemed rejected.
3. You can’t hold another registration in the same State on the same PAN.
4. If the operator withdraws its consent, you have thirty days to amend your registration in **REG-14**. If you don’t, the registration is deemed cancelled.

Rule 14B is about selling **through** the marketplace. If you also plan to ship your own Shopify orders from that State, the regular route may suit you better. Ask your CA before you apply.

## Sending stock to the warehouse: a tax invoice, not a challan

Under [Section 25(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html), each of your registrations is a **distinct person**. [Schedule I, paragraph 2](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/schedulei_v1.00.html), treats a supply between distinct persons as a supply even without payment. So when Karan’s Gujarat GSTIN sends cartons to the Maharashtra GSTIN at Amazon’s warehouse, it’s an inter-State sale to himself.

A delivery challan under [Rule 55](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html) covers goods moved “for reasons other than by way of supply”. This is a supply, so it goes on a tax invoice with IGST.

Steel kitchenware is under heading 7323. [Notification No. 9/2025-Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), in force since September 22, 2025, lists “Table, kitchen or other household articles of iron & steel; Utensils” in Schedule I, so 5% GST in total. Here’s his first shipment:

| Line | Amount |
| --- | --- |
| 400 steel tiffin boxes at ₹250 each (taxable value) | ₹1,00,000 |
| IGST at 5% | ₹5,000 |
| Invoice total, Gujarat GSTIN to Maharashtra GSTIN | ₹1,05,000 |

Gujarat reports the invoice as a B2B sale and pays the ₹5,000. Maharashtra can claim it as input tax credit, subject to the usual conditions, and use it against tax on the sales it makes. The consignment is over ₹50,000, so it also needs an e-way bill. How to value these transfers under Rule 28, and the e-way bill limits, are in [Shipping From a Warehouse in Another State](/blog/gst-warehouse-another-state-shopify). Check your own HSN and rate with your CA.

## Which GSTIN goes on which order

The State the goods ship from decides the GSTIN on the invoice:

| Order | Ships from | GSTIN on the invoice | Tax |
| --- | --- | --- | --- |
| Shopify order to Surat | Karan’s Ahmedabad godown | Gujarat | CGST + SGST |
| Shopify order to Pune | Karan’s Ahmedabad godown | Gujarat | IGST |
| Amazon order to Pune | Amazon’s Maharashtra warehouse | Maharashtra | CGST + SGST |
| Amazon order to Bengaluru | Amazon’s Maharashtra warehouse | Maharashtra | IGST |

Each GSTIN files its own GSTR-1 and GSTR-3B.

If Amazon orders sync into Shopify through a connector, they can land in your Gujarat figures by mistake. [Amazon Orders in Shopify: Avoid Counting GST Twice](/blog/amazon-orders-shopify-gst-invoice) shows how to tag and separate them. The connector setup, including FBA, is in [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration).

## Setting up the extra GSTINs in your invoice app

If you invoice any orders from Shopify for stock held in another State, each Shopify location needs its own GSTIN on the invoice. [GST Pro](https://apps.shopify.com/gst-invoice-pro) does this under **Settings → Addresses**. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

Its [locations guide](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7) covers the steps:

1. Turn off **Override supplier address from Shopify** and click **Save**.
2. Under **Locations**, click the pencil next to a location, enter its **GST Number** and click **Save** in the dialog.
3. If the stock sits in a third-party warehouse, turn on **Override Location** and enter your registered business name and address. Always choose the **State**, which must match the first two digits of that GSTIN.

The invoice then uses the location Shopify assigned the order to. Location GSTINs need the Business plan or above. Test one order from each location first.

## Questions to take to your CA

- Regular registration or Rule 14B in each State, given where your Shopify orders ship from?
- What value to put on stock transfer invoices to the marketplace warehouse?
- How to handle returns that Amazon sends back to its warehouse, not to you?
- Whether any of your bills need an Input Service Distributor registration once you have several GSTINs?

**Related:** [Shipping From a Warehouse in Another State: GST](/blog/gst-warehouse-another-state-shopify) · [Amazon Orders in Shopify: Avoid Counting GST Twice](/blog/amazon-orders-shopify-gst-invoice) · [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration) · [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify)
