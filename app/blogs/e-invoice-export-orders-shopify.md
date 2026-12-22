---
title: "Do Export Orders Need an E-Invoice Under GST?"
description: "E-invoice for export orders under GST: it applies above ₹5 crore turnover, even to a private buyer abroad. See the codes to enter and how to generate the IRN."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "E-Invoicing", "Exports", "IRN", "Shopify India"]
keywords: ["e invoice for export", "export e-invoice urp", "expwop expwp", "e-invoice without buyer gstin"]
readingTime: "7 min read"
cover:
    url: "/blog/e-invoice-export-orders-shopify.webp"
    alt: "Poster reading “Export order e-invoice?” beside a checklist: turnover – over Rs 5 crore; buyer GSTIN – URP; state code – 96; pin code – 999999"
---

Yes, an e-invoice for export orders is required if your aggregate turnover has crossed ₹5 crore in any earlier financial year since 2017-18. It applies even when the buyer is a private person abroad with no GSTIN. If you’ve never crossed ₹5 crore, you don’t need one.

That surprises Shopify sellers, because the same order shipped inside India would be B2C and exempt from e-invoicing. Below is the rule, the special codes to enter, and how to do it from Shopify orders.

**Rules checked against CBIC notifications and the e-invoice portal, and app behavior against the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Picture Ananya Rao’s Saanjh Cotton Co. in Bengaluru a few years on. Last year’s turnover was ₹6.2 crore, so e-invoicing started on April 1. Her boutique orders went through without trouble.

Then a shopper in Toronto bought two bedsheets. There was no GSTIN, so her team treated it as a consumer order and shipped it with a normal invoice. At month-end her CA asked for the IRN. Nobody had made one.

## Who needs an e-invoice for export?

[Notification 13/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-13-central-tax-english-2020.pdf) started e-invoicing for supplies to registered persons. Two later changes matter here:

- [Notification 70/2020](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-70-central-tax-english-2020.pdf) added the words “or for exports”, and made the turnover test any preceding year from 2017-18.
- [Notification 10/2023](https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf) lowered the limit to ₹5 crore from August 1, 2023.

| Your sale | E-invoice needed above ₹5 crore? |
| --- | --- |
| Export to a company abroad | Yes |
| Export to a private shopper abroad | Yes |
| B2B sale in India, buyer has a GSTIN | Yes |
| B2C sale in India | No |

[CBIC Circular 146/02/2021](https://cbic-gst.gov.in/pdf/Circular_Refund_146.pdf) deals with the private-buyer point. It says exports go to unregistered persons, but are treated as B2B supplies for e-invoicing.

Two things sellers miss:

- **Exports count towards the ₹5 crore.** [Aggregate turnover](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) includes them.
- **It isn’t optional paperwork.** [Rule 48(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html) says an invoice that should have been an e-invoice and wasn’t “shall not be treated as an invoice”.

Crossing the limit this year starts e-invoicing on April 1 next year. See [what changes at ₹5 crore](/blog/crossing-5-crore-gst-shopify).

## What to enter when the buyer has no GSTIN

The portal has fixed values for exports. These come from the [e-invoice API documentation](https://einv-apisandbox.nic.in/version1.03/generate-irn.html) and its [release notes](https://einv-apisandbox.nic.in/release-notes.html).

| Field | What to enter for a direct export |
| --- | --- |
| Supply type | **EXPWOP** without paying IGST, or **EXPWP** with IGST paid |
| Buyer GSTIN | **URP** (unregistered person) |
| Buyer state code | **96** |
| Place of supply | **96** |
| Buyer PIN code | **999999** |
| Country code | The destination, from the portal’s list. It’s mandatory |
| Port code | Optional, per the [portal’s tools page](https://einvoice1.gst.gov.in/Others/BulkGenerationTools) |
| Shipping bill number and date | Not mandatory |

**EXPWOP or EXPWP?** If you export under a Letter of Undertaking, it’s EXPWOP. See [LUT and export invoices](/blog/export-invoice-lut-shopify). Your choice has to match the endorsement printed on your invoice.

**Currency.** The [portal’s FAQ](https://einvoice1.gst.gov.in/Others/Faqs) says invoice values must be in rupees. You can add the foreign currency in optional fields. If a shopper paid in Canadian dollars, use the rupee value of the order, and agree the exchange rate method with your CA.

**Shipping bill.** You often don’t have one when you invoice, and the same FAQ says it isn’t mandatory. You add it to GSTR-1 later.

## How to create it for a Shopify order

### What GST Pro does and doesn’t do

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates e-invoices for [B2B orders with a customer GSTIN](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1). It doesn’t yet create them for buyers without a GSTIN, so export orders have to go through the government’s own tools. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

It’s still useful for the invoice itself. It can print the export order with [zero GST](/blog/zero-gst-export-orders-shopify), your endorsement and HSN codes, and those are the figures you copy across.

### Use the portal’s free tools

The e-invoice portal’s [tools page](https://einvoice1.gst.gov.in/Others/BulkGenerationTools) has two kinds:

- **JSON preparation sheets**, Excel files for B2B, SEZ and export invoices that produce a file to upload.
- **GePP**, a form-based Excel tool where you enter invoices one by one. The page doesn’t say which supply types it covers, so check its manual for exports.

For a few export orders a week:

1. Register on the e-invoice portal with your GSTIN, if you haven’t.
2. Download a JSON preparation sheet and the user manual from the tools page.
3. Open the order’s GST invoice in Shopify and copy the invoice number, date, items, HSN codes, quantities and rupee values.
4. Enter the export values from the table above.
5. Create the JSON file and upload it to the portal to get the IRN.
6. Save the signed e-invoice and its PDF. Keep them with the order.
7. Send the buyer and the courier the version with the IRN and QR code.

Check these before you submit:

- **HSN:** businesses above ₹5 crore in the previous year need [6 digits](/blog/hsn-codes-shopify-products). GST Pro’s docs say the portal accepts 6 or 8.
- **Invoice number:** up to 16 characters, using capital letters, digits, `/` and `-`, and not starting with `0`, `/` or `-`.
- **Same number everywhere:** your Shopify invoice, the e-invoice and GSTR-1 should all match.

If you export every day, ask your accounting software or a GST Suvidha Provider about creating export e-invoices for you.

## Time limits

- **When to do it:** the IRN belongs on the invoice, and an invoice for goods is due [before or at the time they’re removed](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html). So generate it before dispatch.
- **₹10 crore and above:** the portal [rejects invoices more than 30 days old](https://einvoice6.gst.gov.in/content/revised-time-limit-for-e-invoice-reporting-for-businesses-with-aato-of-%E2%82%B910-crores-above/), since April 1, 2025.
- **Mistakes:** you can cancel an IRN within 24 hours. After that, corrections go through a credit or debit note or GSTR-1, so speak to your CA.

If the order is returned after that, the [credit note needs an IRN too](https://www.gstn.org.in/assets/mainDashboard/Pdf/GST%20e-invoice%20System%20-%20FAQs%20-%20Version%201.4%20Dt.%2030-3-2021.pdf).

## What happens in GSTR-1

Export e-invoices [flow into Table 6A](https://tutorial.gst.gov.in/contextualhelp/Einv/EXP.htm) of GSTR-1 by themselves. Three checks before you file:

1. **No doubles.** If you also upload a GSTR-1 file from an app, make sure each export appears once.
2. **HSN summary.** The portal’s [GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) compares Table 6A with the **B2C** tab of Table 12, although exports are treated as B2B for e-invoicing.
3. **Shipping bill details.** You can file without them, then add them through the amendment section in the month you receive them.

## What to ask your CA

1. Did our turnover cross ₹5 crore in any year since 2017-18, across all GSTINs on the PAN?
2. Are we exporting under an LUT, or paying IGST?
3. Which exchange rate do we use for the rupee value?
4. What do we do about past exports that went out without an IRN?

## How Ananya handles it now

Her CA worked out how to deal with the Toronto order and two others like it. To stop it happening again, she uses a [Shopify Flow workflow](/blog/shopify-flow-tag-customers-orders) that tags every order shipping outside India as `export`.

Tagged orders wait in their own saved view. One person creates the IRN with the portal’s Excel sheet, attaches the PDF and only then books the courier. It takes a few extra minutes per parcel, and month-end no longer brings a list of missing IRNs.

For the exchange rate itself, see [which rate GST uses on a dollar invoice](/blog/export-invoice-exchange-rate-gst).

## FAQ

### Is an e-invoice needed for an export to an individual?

Yes, if you’re above the ₹5 crore limit. CBIC treats exports as B2B for e-invoicing, whoever the buyer is.

### What GSTIN do I enter for a foreign buyer?

Enter URP, with state code 96 and PIN code 999999.

### Do I need an e-invoice if I export under an LUT?

Yes, if you’re over the limit. The LUT changes the tax, not the e-invoice rule. Use the supply type EXPWOP.

### Can I generate the e-invoice before I have a shipping bill?

Yes. The portal’s FAQ says the shipping bill number and date aren’t mandatory.

### Can GST Pro generate an export e-invoice?

Not yet, because it needs the customer’s GSTIN. Use the e-invoice portal’s free tools for export orders.

**Related:** [How to Set Up E-Invoicing on Shopify with GST Pro](/blog/gst-pro-e-invoice-setup) · [Shipping Abroad From Shopify: LUT and Export Invoices](/blog/export-invoice-lut-shopify) · [Export Invoice Format: IEC, LUT and AD Code on Shopify](/blog/export-invoice-format-iec-lut-ad-code) · [When Your Store Crosses ₹5 Crore: GST Changes](/blog/crossing-5-crore-gst-shopify)
