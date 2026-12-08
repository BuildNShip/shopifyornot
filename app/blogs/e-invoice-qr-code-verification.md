---
title: "Verify an E-Invoice QR Code and IRN"
description: "E-invoice QR code verification: what an IRN and signed QR code hold, how to scan one with GSTN’s app or check it on the e-invoice portal, and what it proves."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "E-Invoicing", "GST Pro"]
keywords: ["e-invoice qr code verification", "e invoice scanner", "irn verification", "digital invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/e-invoice-qr-code-verification.webp"
    alt: "Poster-style cover: an e-invoice with its IRN and a signed QR code to scan"
---

Ananya’s fabric supplier started sending invoices with a QR code, and her bookkeeper asked how to tell a genuine one from a copy. E-invoice QR code verification takes a minute: scan the code with GSTN’s official **GSTN e-Services** app, or look up the IRN on the e-invoice portal’s **Verify B2B e-Invoice** page. Either one tells you whether the invoice was really registered on an Invoice Registration Portal (IRP) and whether its IRN is still active.

We’re a Shopify agency that runs stores for Indian brands, and we build [GST Pro](https://apps.shopify.com/gst-invoice-pro), a GST invoice app for Shopify. This guide covers the rules first and the app second.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify brand in Bengaluru selling cotton kurtas, T-shirts and bed linen. Her fabric supplier, a much larger business, now puts an IRN and a QR code on each invoice. Her turnover is under ₹5 crore, so she doesn’t e-invoice her own sales and had never looked closely at one.

Her bookkeeper wanted to know what the QR code proves, and how to check that an invoice is genuine and hasn’t been cancelled since.

## What are the IRN and QR code on her supplier’s invoice?

The government didn’t create the supplier’s invoice. GSTN’s [e-invoicing overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf) describes it this way: a supplier still makes invoices in its own billing system, then reports them to one of six authorized IRPs. Reporting is free.

When the IRP accepts the invoice, it returns a signed e-invoice (as JSON) with two things:

- **IRN (Invoice Reference Number):** a unique 64-character hash, according to the [e-invoice portal’s FAQs](https://einvoice.gst.gov.in/faqs). It isn’t the supplier’s invoice number. The IRP rejects a document already reported with the same supplier GSTIN, document number, document type and financial year.
- **Signed QR code:** the IRP’s digital signature over key invoice details, which anyone can scan to check.

[Rule 46(r) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires the QR code, with the IRN embedded, on every invoice issued this way. The IRP doesn’t send a PDF, so the supplier’s billing software prints the QR code on the invoice.

## What does the QR code contain?

Per the e-invoice portal’s FAQs, the QR code holds:

| Field | Notes |
| --- | --- |
| Supplier GSTIN | |
| Recipient GSTIN | |
| Invoice number | As given by the supplier |
| Invoice date | |
| Invoice value | Taxable value plus tax |
| Number of line items | |
| HSN of the main item | The line with the highest taxable value |
| IRN | The 64-character hash |
| IRN generation date | |

GSTN’s app also shows the document type and the issuing IRP. The code doesn’t carry every line, so Ananya’s bookkeeper compares the scan with the invoice in hand.

## How does she verify the invoice?

### 1. Scan it with the GSTN e-Services app

GSTN’s older FAQs call the scanner the **e-Invoice QR Code Verifier** app. It has since been folded into a broader app, **GSTN e-Services**, on [Google Play](https://play.google.com/store/apps/details?id=com.gstn.eservicesapp) and the [App Store](https://apps.apple.com/in/app/gstn-e-services/id6736352933). The [e-invoice master portal](https://einvoice.gst.gov.in/) links to it.

Its Play Store listing says it:

- scans and authenticates e-invoice QR codes from all six IRPs;
- shows the IRN’s status, active or cancelled;
- needs no account or login.

GSTN’s [QR verifier FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_e_Invoice_QR_Code_Verifier.htm) adds that the app checks only QR codes signed by an IRP. It can’t verify a printed bill or receipt without one.

### 2. Check the IRN on the e-invoice portal

The e-invoice master portal at [einvoice.gst.gov.in](https://einvoice.gst.gov.in/) has a **Verify B2B e-Invoice** option. Enter the IRN from the invoice and it shows the registration details, including a clear flag if the IRN was cancelled after it was registered.

GSTN’s FAQ suggests this lookup when an invoice still looks suspicious after a successful QR scan.

### 3. Upload the signed JSON on an IRP

If the supplier sent the signed JSON file, use **Verify Signed Invoice** on [einvoice1.gst.gov.in](https://einvoice1.gst.gov.in/Others/VSignedInvoice). It checks both the signature and the invoice content. The page asks for a mobile number and OTP before the upload.

### If the check fails

GSTN’s FAQ says a failed verification means the data in the QR code doesn’t match what’s expected, or something is wrong with the e-invoice. For Ananya, that means calling the supplier first, and the tax authorities if it isn’t resolved.

## Why does it matter to her?

Verification is mainly for **businesses that receive B2B e-invoices**, which is exactly Ananya’s position as a buyer. E-invoicing covers B2B invoices, credit and debit notes, supplies to SEZs, exports and deemed exports, per GSTN’s overview. It applies to a supplier whose aggregate turnover exceeded ₹5 crore in any financial year from 2017-18 onward (see [the GST invoice format](/blog/gst-invoice-format) for the notification).

It matters because of [Rule 48(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html): if a supplier who must e-invoice issues an invoice any other way, it “shall not be treated as an invoice”. Scanning confirms the supplier registered it.

The status check matters too. A supplier can cancel an IRN within 24 hours of reporting, per the portal FAQs, so an invoice that scanned fine on day one can later show as cancelled. Ananya asked her CA how this affects the input tax credit she claims on fabric, and you should ask yours too.

## Is the PDF she emails customers an e-invoice?

A **digital invoice** is any invoice in electronic form: a PDF attached to an order email, or a download link in a customer account. Rule 46 even waives the signature for an electronic invoice issued under the IT Act, 2000.

An **e-invoice** in the GST sense is narrower. It’s an invoice reported to an IRP that carries an IRN and the IRP’s signed QR code. A PDF without them is still a valid tax invoice for a business that doesn’t have to e-invoice. It just isn’t an e-invoice.

## What about QR codes on B2C invoices?

That’s a different rule. The e-invoice portal’s FAQs explain that Notification 14/2020–Central Tax requires a **dynamic QR code** on B2C invoices only for businesses with aggregate turnover above ₹500 crore in any financial year from 2017-18. The FAQs add that it has no connection to B2B e-invoicing.

An invoice can carry more than one QR code, for example a UPI payment code next to the IRN code. The FAQs ask that each be clearly labeled so they’re easy to tell apart.

## How Ananya handles it on Shopify

GST Pro doesn’t verify e-invoices you receive from suppliers, so her bookkeeper scans each new one with GSTN’s app and checks the IRN on the portal if anything looks off.

On the selling side, Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill. It doesn’t connect to an IRP either. Ananya uses GST Pro for her invoices, and since she isn’t required to e-invoice, they go out as ordinary tax invoices.

If her turnover ever crosses the threshold, GST Pro generates e-invoices through the IRP from Shopify orders. Once the IRP accepts one, she’d print the invoice with its IRN and QR code, so her B2B buyers, like the boutiques in Kochi and Pune, could scan it with the methods above. For refunds, the app’s docs set an order: generate the original order’s e-invoice first, then issue the refund, then push the refund to the IRP too. Our [e-invoicing setup guide](/blog/gst-pro-e-invoice-setup) has the steps.

GST Pro can also print a UPI QR code on B2B invoices. If you use both, label each code on [your invoice template](/blog/gst-pro-customize-invoice-template).

If you buy from suppliers who e-invoice, make the scan part of filing each bill.

## Good to know

- **Report on time:** since April 1, 2025, businesses with aggregate annual turnover of ₹10 crore or more can’t report an e-invoice more than 30 days after its date, per GSTN’s [advisory](https://services.gst.gov.in/services/advisoryandreleases/read/543) as summarized in an [IRP release note](https://einvoice6.gst.gov.in/content/release-notes/).
- **No partial cancellation:** an IRN can only be cancelled in full, and its invoice number can’t be reused, per the portal FAQs. For changes after that, see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Check the buyer’s GSTIN** before you report: see [how to verify a GSTIN](/blog/verify-gstin-online) and [collecting GSTIN on Shopify](/blog/gst-pro-collect-gstin-b2b).
- **Not tax advice:** we’re a Shopify agency, not chartered accountants. This explains the rules and the app; your CA should confirm how they apply to your business.

## FAQ

### Is an IRN the same as an invoice number?

No. The supplier assigns the invoice number; the IRP generates the IRN, a 64-character hash, when it registers the invoice.

### Which app verifies e-invoice QR codes?

GSTN’s GSTN e-Services app, which now includes the former e-Invoice QR Code Verifier. It needs no login.

### Can I verify an e-invoice without the app?

Yes. Use Verify B2B e-Invoice on einvoice.gst.gov.in with the IRN, or upload the signed JSON under Verify Signed Invoice on an IRP.

### Is a PDF invoice an e-invoice?

Only if it was reported to an IRP and shows the IRN and signed QR code. Otherwise it’s a digital copy of an ordinary tax invoice.

### Does every Shopify seller need e-invoicing?

No. It applies once aggregate turnover has crossed ₹5 crore in any year since 2017-18, and mainly to B2B invoices. Ask your CA.

**Related:** [How to Set Up E-Invoicing on Shopify with GST Pro](/blog/gst-pro-e-invoice-setup) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Check GST Return Filing and Payment Status](/blog/gst-return-payment-status).
