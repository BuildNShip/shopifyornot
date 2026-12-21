---
title: "Dynamic QR Code on B2C Invoices: Do You Need One?"
description: "A dynamic QR code on B2C invoices is mandatory only above ₹500 crore turnover. See who is covered, what it must hold, and how it differs from the e-invoice QR."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "QR Code", "B2C", "UPI", "Shopify India"]
keywords: ["dynamic qr code on b2c invoice", "b2c qr code applicability", "notification 14/2020 central tax", "qr code mandatory on gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/dynamic-qr-code-b2c-invoice-gst.webp"
    alt: "Poster reading “B2C invoice QR code?” beside a checklist: turnover – over Rs 500 crore; buyer – no GSTIN; QR – dynamic; small stores – not required"
---

You need a dynamic QR code on B2C invoices only if your aggregate turnover has crossed ₹500 crore in any earlier financial year since 2017-18. Most Shopify stores are far below that, so their consumer invoices don’t need any QR code under GST.

The confusion comes from three different QR codes that can appear on an Indian invoice. Here’s how to tell them apart, what the ₹500 crore rule asks for, and when adding a payment QR is still worth it.

**Rules checked against CBIC notifications and circulars and the GSTN e-invoice FAQ on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru ordered a lamp from a large national retailer. Its invoice had a QR code marked “Scan to pay”, though she’d already paid. Her fabric supplier’s invoice had a QR code too, and that one opened no payment app.

Her own invoices had none. With around 60 consumer orders a day going out, she wondered if every one of them was missing something the law requires.

## Three QR codes, three rules

| QR code | Who needs it | On which invoices | What scanning does |
| --- | --- | --- | --- |
| **Dynamic QR** | Turnover above ₹500 crore | B2C tax invoices | Lets the buyer pay |
| **E-invoice (IRN) QR** | Turnover above ₹5 crore | B2B invoices and exports | Shows the registered invoice details |
| **UPI QR you add yourself** | Nobody, it’s your choice | Any you like | Lets the buyer pay |

GSTN’s [e-invoice FAQ](https://www.gstn.org.in/assets/mainDashboard/Pdf/GST%20e-invoice%20System%20-%20FAQs%20-%20Version%201.4%20Dt.%2030-3-2021.pdf) says the dynamic QR code has no relevance to e-invoicing. So crossing ₹5 crore brings in the second row, not the first. For that change, see [what happens at ₹5 crore](/blog/crossing-5-crore-gst-shopify). To check a code on a supplier’s bill, see [verifying an e-invoice QR code](/blog/e-invoice-qr-code-verification).

## Who must put a dynamic QR code on B2C invoices?

The rule is [Notification 14/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-14-central-tax-english-2020.pdf). [Notification 71/2020](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-71-central-tax-english-2020.pdf) changed two parts of it:

- The turnover test became “any preceding financial year from 2017-18 onwards”.
- The start date became December 1, 2020.

So all of these must be true:

1. You’re registered for GST.
2. Your aggregate turnover was above ₹500 crore in some earlier year since 2017-18.
3. The buyer is unregistered.
4. You aren’t in an excluded group.

[Aggregate turnover](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) is counted across India for every GSTIN on the same PAN. Exempt sales and exports count. GST itself doesn’t.

### Who is excluded

[CBIC Circular 146/02/2021](https://cbic-gst.gov.in/pdf/Circular_Refund_146.pdf) lists them:

- insurers, banks and financial institutions, including NBFCs
- goods transport agencies
- passenger transport services
- multiplex cinema admissions
- certain online services supplied from outside India

**Exports** are outside this rule as well, even when the buyer is a private person. The circular says they’re treated as B2B for e-invoicing. See [e-invoices for export orders](/blog/e-invoice-export-orders-shopify).

## What the dynamic QR code must contain

For a business that is covered, the circular says the code should be scannable for a digital payment and include:

- the supplier’s GSTIN
- the supplier’s UPI ID
- the payee’s bank account number and IFSC
- the invoice number and date
- the total invoice value
- the GST amount, split into CGST, SGST, IGST and cess

[Circular 156/12/2021](https://cbic-gst.gov.in/pdf/156-12-2021-GST-Circular.pdf) later relaxed some of this. Bank account and IFSC details may be left out when there’s a UPI ID. An authorized payment collector’s UPI ID may be used instead of the seller’s. If part of the money is already paid, the code can ask for the balance only.

A plain UPI sticker with only your UPI ID wouldn’t meet that list.

### What about orders already paid online?

A covered business doesn’t have to print a payment code on an invoice that’s already paid. Circular 146 treats the invoice as compliant if it carries a cross-reference to the payment, such as the transaction ID, date, amount and mode.

If payment comes **after** the invoice, as with cash on delivery, the circular says the dynamic QR code has to be on it.

### Is there a penalty?

The government waived the penalty for early non-compliance, and [Notification 28/2021](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-28-central-tax-english-2021.pdf) set the last date of that waiver at September 30, 2021. It covered penalties under [section 125](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter19/section125_v1.00.html), the general penalty of up to ₹25,000. We didn’t find a later extension.

If you’re anywhere near ₹500 crore, take this to your tax team now.

## What a smaller store’s B2C invoice does need

Below ₹500 crore, put the effort into the fields that apply to you: your GSTIN, a serial number, the date, a description, the taxable value, the tax and the place of supply where required. Our [GST invoice format guide](/blog/gst-invoice-format) goes through them.

**One line to check if you’re above ₹5 crore.** [Rule 46(s)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks businesses above the e-invoice limit to print a declaration on invoices they issue without an IRN, which includes B2C ones. It says that although their turnover is above the limit, they aren’t required to prepare that invoice as an e-invoice. The rule gives the exact wording. Ask your CA whether it belongs on your template.

## Should you add a UPI QR anyway?

It’s optional, and it helps in some cases.

**Worth adding:**

- Wholesale orders paid after delivery
- Draft orders and estimates
- Orders where a balance is due

**Better left off:**

- Prepaid consumer orders. A “Scan to pay” code on a paid order invites a second payment.
- Cash on delivery parcels, unless your courier agrees. If the customer pays you by UPI, the courier may still ask for cash.

Our app can print one. [GST Pro](https://apps.shopify.com/gst-invoice-pro) turns a UPI link into a QR code for each invoice, and it can show the code [only when a balance is due](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. For how UPI links work, see [adding a UPI QR code to GST invoices](/blog/upi-qr-code-gst-invoice-shopify).

Two habits help if you use one:

- **Label it.** Write “Scan to pay with UPI”, so nobody mistakes it for the e-invoice code.
- **Test it.** Scan it, check the name and amount, and pay a small sum before it goes to customers.

A UPI QR you add for convenience doesn’t turn an invoice into an e-invoice. It also isn’t proof that you meet Notification 14/2020.

## What to ask your CA

1. What was our highest aggregate turnover in any year since 2017-18, across all GSTINs?
2. Which rules apply at that figure: neither, the ₹5 crore one, or both?
3. Do our B2C invoices need the Rule 46(s) declaration?

## How Ananya handles it now

Her best year was under ₹5 crore, so neither the dynamic QR nor the e-invoice QR applies to her. She left her consumer invoices as they were.

She did add a labeled UPI code for boutiques that pay after delivery, and it shows only when money is owed. The ₹500 crore figure went into her yearly tax notes with the ₹5 crore one, so nobody on her team mixes them up again.

## FAQ

### Is a QR code mandatory on every GST invoice?

No. The dynamic QR applies to B2C invoices above ₹500 crore turnover. The IRN QR applies to e-invoices. Other invoices don’t need one under GST.

### Does the dynamic QR rule start at ₹5 crore?

No. That’s the e-invoicing limit, which covers B2B invoices and exports. The dynamic QR limit is ₹500 crore.

### Is a UPI QR code the same as a dynamic QR code?

Not necessarily. For Notification 14/2020, the code has to hold details such as the GSTIN, invoice number and GST split. A basic UPI link holds the UPI ID, name and amount.

### Do cash on delivery invoices need a QR code?

Only if the seller is covered by the ₹500 crore rule. Then the circular expects the code, because payment comes after the invoice.

### Can one invoice have two QR codes?

Yes. GSTN’s FAQ says a supplier can print other QR codes next to the IRN one. Label each code clearly.

**Related:** [How to Add a UPI QR Code to Shopify GST Invoices](/blog/upi-qr-code-gst-invoice-shopify) · [Verify an E-Invoice QR Code and IRN](/blog/e-invoice-qr-code-verification) · [When Your Store Crosses ₹5 Crore: GST Changes](/blog/crossing-5-crore-gst-shopify) · [Do Export Orders Need an E-Invoice Under GST?](/blog/e-invoice-export-orders-shopify)
