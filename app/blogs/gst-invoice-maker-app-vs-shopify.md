---
title: "GST Invoice Maker Apps vs Automatic Shopify Invoices"
description: "GST invoice maker app or automatic Shopify invoices? Where typed bills go wrong (numbering, State, HSN, credit notes), plus a checklist for any invoicing tool."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Invoice", "GST Pro"]
keywords: ["gst invoice maker", "invoice maker app", "mobile billing software", "digital invoice", "simple invoice manager"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-invoice-maker-app-vs-shopify.webp"
    alt: "Poster-style cover: typing invoices by hand in an app compared with automatic invoices for every Shopify order"
---

When Ananya started selling, she typed every invoice into a free GST invoice maker app on her phone, one order at a time. It worked at ten orders a week. At a few hundred, the invoice numbers skipped and repeated, Kerala orders went out with Karnataka tax, and HSN codes went missing.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru, Karnataka, selling cotton kurtas, T-shirts and bed linen. For her first year, an invoice maker app was her whole billing system: copy the order from Shopify, type the customer, pick the items, save the PDF, email it. Then a festive sale tripled her orders. Her CA found two invoices with the same number, an order to Kochi billed with CGST and SGST, and a B2B invoice to the Pune boutique without an HSN code.

Was the app the problem, or her typing? And what would a better process look like?

## What does an invoice maker app actually give her?

A simple invoice manager on a phone is a form and a PDF generator. It knows what you type. A per-order invoicing tool connected to the store starts from the order itself.

| | Manual invoice maker app | Automatic invoice per Shopify order |
| --- | --- | --- |
| Where the data comes from | You retype it from the order | The order, as placed |
| Invoice number | Whatever the app or you enter next | Assigned in a series as orders come in |
| Buyer’s State | Typed or picked by you | Taken from the order’s address |
| HSN and rate | Chosen per line, each time | Stored once per product |
| Refunds | A separate document you remember to make | Tied to the refund on the order |
| Where mistakes start | Any order, any time | Mostly in the set-up, fixed once for every order |

Neither is wrong in law. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists the fields a tax invoice must contain, and any tool that prints them correctly will do. Typing just gives each order more chances to go wrong.

## Where does a manual process break?

Each of Ananya’s mistakes maps to a specific rule.

| What went wrong | The rule | Why typing makes it likely |
| --- | --- | --- |
| Duplicate or skipped numbers | Rule 46(b): a consecutive serial number, up to 16 characters, unique for the financial year | Two people, or one phone and one laptop, each pick “the next number” |
| Kerala order billed with CGST + SGST | Place of supply decides the tax head | The billing State gets typed instead of the delivery State |
| Missing HSN on a B2B invoice | HSN code for each item | Easy to skip a field on a busy day |
| No document for refunds | Credit notes under Section 34 | The app has no link to what happened after the sale |
| Number gaps in GSTR-1 | Table 13 reports the range of documents issued | Gaps and duplicates show up in the range |

### Numbering

Rule 46(b) allows letters, numerals, hyphens and slashes, in one or more series, so `INV/26-27/0001` online and `POS/26-27/0001` at the pop-up both work. Reusing a number in the same financial year doesn’t, and Table 13 of GSTR-1 shows the ranges you issued.

### The State on the invoice

For goods sold to unregistered buyers, [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf) says that where billing and delivery addresses on the invoice differ, the delivery address decides the place of supply. Same State as hers means CGST + SGST; a different State means IGST.

Example: a customer with a Bengaluru billing address orders a ₹1,000 kurta (taxable value) delivered to Kochi, with both addresses on the invoice. With an illustrative 5% rate, the invoice should show IGST of ₹50. Her typed invoice showed CGST ₹25 and SGST ₹25: the same total, under the wrong heads. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

### HSN codes and buyer details

[Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf) requires 4-digit HSN codes for sellers with previous-year aggregate turnover up to ₹5 crore, like Ananya. They may be left off B2C invoices, but not B2B ones, which also need the buyer’s name, address and GSTIN. The full field list is in our [GST invoice format](/blog/gst-invoice-format) guide.

### Refunds

A returned kurta needs a credit note under [Section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) that refers to the original invoice, not an edited PDF. An app that can’t see Shopify refunds leaves this to memory. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## Is a PDF invoice a “digital invoice” or an e-invoice?

A digital invoice is any invoice in electronic form: the PDF from her app, or one attached to an order email. Rule 46 waives the signature for an electronic invoice issued under the Information Technology Act, 2000.

An e-invoice is narrower: an invoice reported to the Invoice Registration Portal (IRP), which returns an Invoice Reference Number (IRN) and a signed QR code for it. E-invoicing applies once aggregate turnover has exceeded ₹5 crore in any financial year from 2017-18, under [Notification 10/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf). Ananya is under that, so her PDF invoices are valid tax invoices. They just aren’t e-invoices. See [how to verify an e-invoice QR code](/blog/e-invoice-qr-code-verification).

## When is a manual app still fine?

It still makes sense when:

- **Volume is tiny.** A handful of invoices a week, typed by one person on one device.
- **The sale is occasional.** A one-off counter sale away from your usual setup.
- **The buyer is unregistered and the value is small.** Under [Section 31(3)(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), sales under ₹200 to an unregistered buyer who doesn’t ask for an invoice can be covered by one consolidated tax invoice at the end of the day.

If you keep mobile billing software for side sales, give it its own series and report both in Table 13.

## A checklist to judge any invoicing tool

1. Does it **create the invoice from the order**, without retyping?
2. Does it **assign numbers in a series** per financial year, up to 16 characters, and stop duplicates?
3. Does it take the **delivery State** from the order and pick CGST + SGST or IGST from it?
4. Is the **HSN code and rate stored per product**, and can you update rates when they change?
5. Does a refund produce a **credit note** that refers to the original invoice?
6. Can it give your CA **GSTR-1-ready data**: B2B invoices, B2C totals, an HSN summary and document ranges?
7. Can you **export everything**? [Section 36 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html) requires records to be kept for 72 months from the due date of the annual return for that year.
8. Can it do **e-invoicing** if your turnover ever needs it?

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill or file your taxes.

Ananya moved her store invoices to [GST Pro](https://apps.shopify.com/gst-invoice-pro), which creates a GST invoice for every Shopify order and splits tax into CGST+SGST or IGST by place of supply. How it covers her old mistakes:

- **Numbering:** a series she can customize per financial year. See [invoice numbering](/blog/gst-pro-invoice-numbers).
- **HSN and rates:** set once per product, individually, by bulk edit or by CSV, or synced from Shopify’s HS codes. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Buyer GSTIN:** collected from B2B buyers like the Kochi and Pune boutiques at the cart drawer, checkout or POS. See [collecting GSTIN for B2B](/blog/gst-pro-collect-gstin-b2b).
- **Refunds:** a credit note prepared automatically for each refunded or voided order, plus refund reports.
- **Delivery:** invoices emailed through her own SMTP, a download button in customer accounts, and bulk printing.
- **For her CA:** the **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** from **Reports & Filing** (**Reports** on older versions). See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

GST Pro doesn’t file her returns; her CA does, from those reports. Her pop-up counter bills through Shopify POS, covered in [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos).

If you’re still typing invoices, count how many you typed last month: once retyping takes longer than checking, it’s time to generate them from the order.

## Good to know

- **Switching mid-year:** don’t restart at 0001. Carry on the series, or start a new prefix and report both ranges. See [switching GST invoice apps](/blog/switch-gst-invoice-app-shopify).
- **Already filed with a wrong head:** ask your CA how to correct it in your returns.
- **Shipping charges:** the delivery line needs GST too. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## FAQ

### Is an invoice from a free invoice maker app valid under GST?

Yes, if it carries every field Rule 46 requires and its number is unique in the financial year. The app doesn’t make it valid or invalid; the contents do.

### Can I use a mobile billing app and Shopify invoices together?

Yes, with separate series so numbers never repeat. Report each series and its range in GSTR-1 Table 13.

### Is a PDF invoice the same as an e-invoice?

No. A PDF is a digital invoice. An e-invoice is reported to the IRP and carries an IRN and a signed QR code.

### Can I edit an invoice after a refund?

No. Issue a credit note that refers to the original invoice.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [Verify an E-Invoice QR Code and IRN](/blog/e-invoice-qr-code-verification).
