---
title: "Shipping From a Warehouse in Another State: GST"
description: "GST registration in multiple states for Shopify sellers: why a warehouse in another State needs its own GSTIN, how stock transfers are taxed and who files what."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Registration", "GST Pro"]
keywords: ["gst registration in multiple states", "separate gstin for each state", "stock transfer between states gst", "distinct person gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-warehouse-another-state-shopify.webp"
    alt: "Poster-style cover: “A warehouse next State over” in purple beside steps from one GSTIN to another via a tax invoice."
---

Ananya wants a fulfilment warehouse in Maharashtra so orders reach Pune and Mumbai a day or two sooner. Before she signs, she needs to understand GST registration in multiple States: a warehouse outside Karnataka means a second GSTIN, and every carton she sends there becomes a taxable supply to herself.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She has a godown on the edge of Bengaluru and a wholesale boutique customer in Pune. A fulfilment company has offered her space in its warehouse near Mumbai, where it would store her stock and pack her Shopify orders.

Can the Maharashtra space sit under her Karnataka GSTIN? Is sending her own stock there taxable? And what changes on her invoices, returns and Shopify setup?

## Does she need a separate GSTIN in Maharashtra?

Yes. [Section 22 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) makes a supplier liable to register “in the State or Union territory … from where he makes a taxable supply”. Her turnover threshold is checked on her [aggregate turnover](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html), counted on an all-India basis across her PAN, so it’s already crossed.

[Section 25(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) then requires registration in **every** State where she is liable, within thirty days of becoming liable. Registration is State-wise, so she can’t add a Maharashtra address to her Karnataka certificate. The GST portal’s [amendment FAQ](https://tutorial.gst.gov.in/userguide/registration/Amendment_of_Registration_-_Core_Fields.htm) says the same: a place of business can’t be moved to another State by amendment.

Does a warehouse run by someone else count? [Section 2(85)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines a place of business to include “a warehouse, a godown or any other place where a taxable person stores his goods”. It doesn’t say the space must be her own. Stock she holds in a third-party fulfilment warehouse in Maharashtra is generally treated as her place of business there. Confirm the details with your CA before stock moves.

She applies for the Maharashtra GSTIN before the warehouse starts shipping, using the same PAN. Our guide to [GST registration for online sellers](/blog/gst-registration-online-sellers) covers the documents. The warehouse itself goes on that new registration, with proof of possession such as a consent letter from the fulfilment company.

## Why is her Maharashtra GSTIN a “distinct person”?

[Section 25(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) treats each registration of one person as a **distinct person**, and Section 25(5) does the same for establishments in different States. Saanjh-Karnataka and Saanjh-Maharashtra share a PAN, but under GST they deal with each other like two businesses.

That matters because of [Schedule I](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/documents/Central_Goods_and_Services_Tax_Act__2017_28-September-2022.html), paragraph 2: a supply of goods “between distinct persons as specified in section 25”, made in the course or furtherance of business, is a supply **even without consideration**. No money changes hands, but the transfer is still taxed.

## How is a stock transfer between States taxed?

Moving stock from Bengaluru to Maharashtra is an inter-State supply, so it carries **IGST** (see [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained)). In practice:

- **A tax invoice**, not just a delivery challan. The Karnataka GSTIN is the supplier and the Maharashtra GSTIN is the buyer. Rule 46 sets out [what that invoice must show](/blog/gst-invoice-format).
- **A value under [Rule 28](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule28_v1.00.html).** The rule starts from open market value. Its second proviso says that where the recipient is eligible for full input tax credit, the value declared on the invoice is deemed to be the open market value. The first proviso lets the supplier choose 90% of the price the recipient charges its own unrelated customers, where the goods are for resale as such.
- **An e-way bill** if the consignment value exceeds ₹50,000, under [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html). The consignment value includes the tax on the invoice. See [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

Example: Ananya sends 500 kurtas valued at ₹400 each from Bengaluru to Maharashtra. Assume a 5% rate, for illustration only (check yours on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac)).

| Item | Amount |
| --- | --- |
| Taxable value | ₹2,00,000 |
| IGST at 5% | ₹10,000 |
| Invoice total | ₹2,10,000 |

The consignment value is ₹2,10,000, well over ₹50,000, so the truck needs an e-way bill.

Saanjh-Karnataka reports this invoice as a B2B supply in its GSTR-1 and pays the ₹10,000 IGST. Saanjh-Maharashtra claims the ₹10,000 as input tax credit, subject to the usual conditions in [Section 16](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) (see [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers)).

Example: a customer in Pune then buys one of those kurtas for ₹1,000 (taxable value), shipped from the Maharashtra warehouse. That’s an intra-State sale in Maharashtra: CGST ₹25 and SGST ₹25, which Saanjh-Maharashtra can pay from the credit it received.

## Does each GSTIN file its own returns?

Yes. [Section 39](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) requires every registered person to file returns, and each registration counts as a distinct person. So Ananya’s CA files GSTR-1 and GSTR-3B separately for Karnataka and Maharashtra, each with its own invoice series and credit ledger (see [GST return due dates](/blog/gst-return-filing-dates)).

## What about shared costs like software and ads?

Some costs serve both registrations: a Shopify subscription, marketing, her CA’s fees. Since April 1, 2025, a substituted [Section 20](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section20_v1.00.html) says an office that receives invoices for input services on behalf of distinct persons **shall** register as an **Input Service Distributor** (ISD) and distribute that credit. An ISD needs its own registration. Whether Ananya’s setup triggers it depends on how her bills are addressed and to which GSTIN, so this one goes to her CA.

## How Ananya handles it on Shopify

Shopify’s [location setup guide](https://help.shopify.com/en/manual/inventory-and-locations/locations/setup) lets her add the warehouse under **Settings** > **Locations** > **Add location**, with its own name and address. By default, a new location can fulfill online orders; the option **Inventory at this location is available to fulfill online orders** controls that. Shopify tracks inventory per location, and [order routing](https://help.shopify.com/en/manual/inventory-and-locations/locations/managing-locations) rules can assign online orders by inventory availability and proximity. She moves stock between locations with [inventory transfers](https://help.shopify.com/en/manual/inventory-and-locations/inventory-transfers/creating-and-processing-transfers), but a transfer is an inventory record, not a GST invoice.

Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) adds that Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns. The important point for Ananya: an order packed in Maharashtra is a Maharashtra supply. Its invoice needs the **Maharashtra GSTIN**, and its tax follows that State (CGST+SGST to Pune, IGST to Bengaluru).

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates a GST invoice for every Shopify order, with the split set by place of supply. Its [e-invoice setup guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) sets a GST number per Shopify location. Per its [locations and GSTINs guide](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7), you turn off **Override supplier address from Shopify** under **Settings → Addresses**, then click the pencil next to each location and enter its **GST Number**; each order then uses its location’s address. On V1, this was **Settings → Locations**. Multiple locations need the Business plan or above. On the current version (V2), [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) builds one GSTR-1 per GSTIN, and an e-way bill uses the GSTIN the invoice was raised from. The docs don’t describe how invoice numbering splits by GSTIN. Before going live, Ananya asks GST Pro’s support how a second GSTIN flows through her invoice numbering, then places a test order from each location to check.

If you add a warehouse in another State, set up the second GSTIN, the Shopify location and your invoice settings before the first carton moves.

## Good to know

- **Orders still shipped from Bengaluru:** if the Pune boutique’s order ships from Bengaluru, it’s still a Karnataka supply with IGST. Which location ships decides which GSTIN invoices.
- **Returns to the warehouse:** a customer return to Maharashtra is handled by the Maharashtra GSTIN with a credit note against its own invoice (see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify)).
- **Marketplace warehouses:** a new [Rule 14B](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications), from November 1, 2026, lets sellers supplying through an e-commerce operator that collects TCS register in another State using that operator’s warehouse, with conditions. It covers marketplace sales, not a Shopify store’s own fulfilment partner; ask your CA if you sell on both.
- **Stock moves within one State:** those stay on a delivery challan (see [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify)), and a new godown in your home State is an amendment, not a new GSTIN (see [adding a godown with REG-14](/blog/gst-registration-amendment-add-godown)).

Stock in a marketplace warehouse instead? See [Amazon FBA in other States and Rule 14B](/blog/amazon-fba-other-state-gst-registration).

## FAQ

### Do I need a separate GSTIN for each State?

Yes, for every State where you have a place of business and make taxable supplies. Registration is State-wise, and each one is a distinct person.

### Is a stock transfer between my own GSTINs taxable?

Yes. Schedule I treats supplies between distinct persons as supplies even without payment, so an inter-State transfer goes on a tax invoice with IGST.

### What value goes on a stock transfer invoice?

Rule 28 applies. Where the receiving GSTIN can claim full input tax credit, the value on the invoice is deemed to be the open market value.

### Does a third-party fulfilment warehouse count as my place of business?

Generally, yes: the CGST Act counts any warehouse where you store goods. Check your arrangement with your CA.

### Can one GSTIN file returns for both States?

No. Each registration files its own GSTR-1 and GSTR-3B.

**Related:** [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers).
