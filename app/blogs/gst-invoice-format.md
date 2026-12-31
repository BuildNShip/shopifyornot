---
title: "GST Invoice Format: What a Tax Invoice Must Show"
description: "GST invoice format explained: every field Rule 46 requires, HSN digits, buyer details, copies, bills of supply and e-invoicing, for Indian Shopify sellers."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Invoice", "GST Pro"]
keywords: ["gst invoice format", "gst bill format", "gst format", "tax invoice format", "bill book format", "shopify tax invoice india"]
readingTime: "10 min read"
cover:
    url: "/blog/gst-invoice-format.webp"
    alt: "Poster-style cover: a tax invoice showing supplier GSTIN, invoice number, HSN, place of supply and IGST"
---

A boutique in Kochi sent back Ananya’s invoice: their accountant couldn’t claim credit on a Shopify order confirmation. If you sell to businesses from Shopify, the GST invoice format is where that starts, and there’s no single official template to copy. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists the details every tax invoice must contain, and any layout works (a printed bill book, a spreadsheet or an app) as long as those fields are on it.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. A boutique in Kochi, Kerala, placed a wholesale order with its GSTIN. Ananya forwarded the order confirmation Shopify had emailed. The boutique’s accountant wrote back: no buyer GSTIN, no HSN codes, no place of supply. They couldn’t use it.

What must a proper tax invoice show, and how does she produce one for every order without typing it by hand?

## What must Ananya’s invoice include?

[Section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires a registered seller to issue a tax invoice, and Rule 46 sets out what goes on it. Here is every field, in the rule’s order:

| Field | What to show | Notes |
| --- | --- | --- |
| Supplier details | Your name, address and GSTIN | |
| Invoice number | A consecutive serial number | Up to 16 characters, unique for the financial year |
| Invoice date | The date of issue | |
| Buyer details | Name, address and GSTIN (or UIN) if registered | Unregistered buyers: see below |
| HSN code | The code for each item (SAC for services) | Number of digits depends on turnover |
| Description | What you sold | |
| Quantity and unit | For goods, with the unit or Unique Quantity Code | |
| Total value | The full value of the supply | |
| Taxable value | Value after any discount or abatement | |
| Tax rate | CGST, SGST/UTGST, IGST or cess rate | Per line |
| Tax amount | The tax charged under each head | |
| Place of supply | With the state name, for inter-state supplies | Decides IGST vs CGST+SGST |
| Delivery address | Where it differs from the place of supply | |
| Reverse charge | Whether tax is payable on reverse charge | Usually “No” for retail sales |
| Signature | Signature or digital signature of the supplier or an authorized person | Not needed on electronic invoices |
| QR code with IRN | Only on e-invoices | Applies if you must e-invoice |

## How should her invoice numbers work?

Rule 46(b) asks for a consecutive serial number of no more than 16 characters. It can use letters, numerals, hyphens and slashes, in one or more series, and must be unique for the financial year.

So `INV/26-27/0001` works for Ananya’s online orders, and a separate `POS/26-27/0001` series works for her weekend pop-up counter. Reusing a number within the year doesn’t. GSTR-1 also asks for the range of invoice numbers you issued in each period (Table 13, documents issued), so gaps and duplicates show up there.

## Which buyer details does each customer need?

- **Registered buyers (B2B):** name, address and GSTIN. This is the Kochi boutique.
- **Unregistered buyers (B2C), ₹50,000 or more:** name and address, the delivery address, and the state name and its code.
- **Unregistered buyers, under ₹50,000:** these details are needed only if the buyer asks for them.

Example: a shopper with no GSTIN orders ₹60,000 of bed linen from Saanjh for a new home. The invoice must show their name, address, delivery address and state. A ₹1,000 kurta order needs them only if the shopper asks.

## How many HSN digits does she need?

[Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf) sets the digits from April 1, 2021, based on your aggregate turnover in the previous financial year:

| Previous year’s aggregate turnover | HSN digits on invoices |
| --- | --- |
| Up to ₹5 crore | 4 digits; may be left out on invoices to unregistered buyers (B2C) |
| More than ₹5 crore | 6 digits, on all invoices |

Ananya’s turnover is under ₹5 crore, so the first row is hers.

GSTR-1 also asks for an HSN-wise summary in Table 12. Since the May 2025 return period it has separate B2B and B2C tabs, and the code is picked from a dropdown rather than typed, per the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm). Our guide to [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products) covers finding the right code.

## Why does the place of supply matter for Kochi?

For an inter-state sale, Rule 46(n) requires the place of supply with the state name. This field decides the tax split:

- Seller and place of supply in the **same state**: CGST + SGST.
- **Different states**: IGST.

Ananya is in Karnataka and the boutique is in Kerala, so its invoice shows Kerala and IGST.

For goods sold to an unregistered buyer, the place of supply follows the address recorded on the invoice. [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf) clarifies that when the billing and delivery addresses differ, the delivery address on the invoice decides it. If no address is recorded, your own location counts. That’s a good reason to print the delivery state on every B2C invoice, even below ₹50,000. Rule 46(o) also asks for the delivery address where it differs from the place of supply.

Rule 46(p) asks whether tax is payable on reverse charge. For ordinary retail sales it isn’t, so the field reads “No”.

## Does her invoice need a signature?

Rule 46(q) requires the signature or digital signature of the supplier or their authorized representative. A proviso removes that requirement for an electronic invoice issued under the Information Technology Act, 2000.

## How many copies does she need?

[Rule 48](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html) sets the copies:

| Supply | Copies | Marked as |
| --- | --- | --- |
| Goods | Three | ORIGINAL FOR RECIPIENT, DUPLICATE FOR TRANSPORTER, TRIPLICATE FOR SUPPLIER |
| Services | Two | ORIGINAL FOR RECIPIENT, DUPLICATE FOR SUPPLIER |

These copy rules don’t apply to e-invoices prepared through the Invoice Registration Portal (Rule 48(6)).

## When would she issue a bill of supply instead?

Under [Section 31(3)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), you issue a **bill of supply**, not a tax invoice, if:

- you sell **exempt** goods or services, or
- you’re registered under the **composition scheme** (Section 10).

[Rule 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) lists its fields: supplier details and GSTIN, a serial number under the same 16-character rule, date, buyer details, HSN, description, value and signature. Composition sellers must also print “composition taxable person, not eligible to collect tax on supplies” at the top, under Rule 5 of the CGST Rules.

If you sell taxable and exempt goods together to an unregistered buyer, Rule 46A lets you issue a single “invoice-cum-bill of supply”.

## Does she have to e-invoice?

E-invoicing applies if your aggregate turnover exceeded ₹5 crore in any financial year from 2017-18 onward. [Notification 10/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf) lowered the threshold from ₹10 crore to ₹5 crore from August 1, 2023. For a Shopify store, it mainly affects invoices to GST-registered business buyers. Ask your CA which of your invoices it covers.

Ananya’s turnover is under ₹5 crore, so she isn’t required to e-invoice her own sales. How it works:

1. You upload the invoice details to the Invoice Registration Portal (IRP).
2. The IRP returns an **Invoice Reference Number (IRN)** and a signed QR code.
3. Your invoice shows the QR code with the IRN in it (Rule 46(r)).

Under Rule 48(5), an invoice that should have been e-invoiced but wasn’t is not treated as an invoice. Our [e-invoicing setup guide](/blog/gst-pro-e-invoice-setup) covers the steps in GST Pro.

## What about export invoices?

Rule 46 requires an export invoice to carry an endorsement saying whether it is a supply for export on payment of IGST, or under bond or letter of undertaking without payment of IGST. It also shows the buyer’s name and address, the delivery address and the country of destination. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

## What the Kochi invoice looks like

Here is a typical tax invoice for goods, top to bottom:

| Section | Contents |
| --- | --- |
| Header | “Tax Invoice”, copy marking (e.g. ORIGINAL FOR RECIPIENT) |
| Seller block | Business name, address, GSTIN, state and code |
| Invoice block | Invoice number, invoice date, order number (optional) |
| Buyer block | Bill-to name, address and GSTIN (if registered); ship-to address |
| Place of supply | State name and code |
| Line items | Description, HSN, quantity and unit, unit price, discount, taxable value, tax rate, CGST/SGST or IGST amounts |
| Shipping line | Delivery charge with its taxable value and GST |
| Totals | Taxable value, total tax under each head, invoice total |
| Footer | Reverse charge: No; signature (not needed on electronic invoices); QR code and IRN if e-invoiced |

Example: Ananya, in Karnataka, ships an order with a ₹1,000 taxable value to the boutique in Kerala. The place of supply is Kerala, so the invoice shows IGST. Within Karnataka, it would split into equal CGST and SGST. For the delivery line, see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill or file your taxes.

So Ananya set up [GST Pro](https://apps.shopify.com/gst-invoice-pro), which creates a GST invoice for every Shopify order and splits tax into CGST+SGST or IGST by place of supply. For the Rule 46 fields:

- **HSN codes and rates:** set per product, by collection rule or by CSV. See [how to put the HSN code on your Shopify invoice with GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Invoice numbers:** a series she can customize for each financial year. See [invoice numbering](/blog/gst-pro-invoice-numbers).
- **Buyer GSTIN:** collected from B2B buyers like the Kochi boutique at the cart drawer, checkout or POS. See [collecting GSTIN for B2B](/blog/gst-pro-collect-gstin-b2b).
- **Layout:** an editable template, with metafields, translations and a UPI QR code on B2B invoices. See [customizing the invoice template](/blog/gst-pro-customize-invoice-template).
- **E-invoices:** generated through the IRP from the app, if she ever needs them.
- **Shipping and exports:** shipping GST set in the app, and GST can be turned off for international orders.

Her invoices go out by email through her SMTP, download from customer accounts, and bulk-print. For her pop-up counter, see [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos).

If you sell to businesses the same way, check your invoice against the Rule 46 list before the first B2B order ships, not after the buyer’s accountant asks.

## Good to know

- **Returns and refunds:** see [revised tax invoices and credit notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify).
- **Switching apps mid-year:** keep the numbering unique across the year. See [switching GST invoice apps](/blog/switch-gst-invoice-app-shopify).
- **Fees you pay:** GST on your payment gateway’s fee is a separate matter. See [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify).
- **After invoicing:** see [GST return due dates](/blog/gst-return-filing-dates), [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel) and [GST journal entries](/blog/gst-journal-entries-shopify).
- **Beyond the invoice:** see our [complete guide to GST for Shopify sellers](/blog/gst-for-shopify-sellers-guide).

Some sales need a different document. See [when to issue a bill of supply on Shopify](/blog/bill-of-supply-shopify).

If your own name or GSTIN doesn’t print, here’s [how to fix missing seller details](/blog/company-name-gstin-missing-invoice).

For the signature line, see [whether a GST invoice needs a signature](/blog/signature-on-gst-invoice).

Bank details and terms aren’t on the required list. If you want them, see [how to add them](/blog/bank-details-terms-gst-invoice).

For how many copies you need, see [original, duplicate and triplicate](/blog/gst-invoice-copies-original-duplicate-triplicate).

## FAQ

### How long can a GST invoice number be?

Up to 16 characters, using letters, numerals, hyphens or slashes. It must be unique for the financial year.

### Do I need the customer’s address on a B2C invoice?

For an unregistered buyer, the name, address, delivery address and state are required when the value is ₹50,000 or more. Below that, they’re needed only if the buyer asks.

### Is HSN mandatory on B2C invoices?

If your previous year’s turnover was up to ₹5 crore, Notification 78/2020 lets you leave it off invoices to unregistered buyers. Above ₹5 crore, 6 digits are needed on all invoices.

### Does Shopify create a tax invoice in India?

No. Shopify calculates GST at checkout, but its India GST guide says it doesn’t create a GST-compliant bill. A Shopify tax invoice in India needs an app such as GST Pro, or your own process, to add the Rule 46 fields.

### Does a GST invoice need a signature?

A paper invoice needs a signature or digital signature. An electronic invoice issued under the IT Act doesn’t.

**Related:** [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates).
