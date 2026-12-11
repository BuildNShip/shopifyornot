---
title: "GST on Digital Products Sold on Shopify"
description: "GST on digital products for Shopify sellers: why e-books, downloads and online courses are services, OIDAR, place of supply, registration and export rules."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Digital Products", "GST Pro"]
keywords: ["gst on digital products", "gst on online courses", "oidar gst", "gst on ebooks"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-digital-products-shopify.webp"
    alt: "Poster-style cover: “Selling downloads” in purple beside a sewing pattern and an online course sold in India and abroad."
---

Ananya wants to sell downloadable sewing patterns and a paid online embroidery course from the Shopify store that sells her kurtas. GST on digital products works differently from GST on a parcel: nothing ships, so the sale is a service, and the questions become where the buyer is, which code goes on the invoice and what happens when the buyer is abroad.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Customers kept asking how she finishes her necklines, so she drew up PDF sewing patterns and recorded an embroidery course. Her waitlist includes buyers in Pune, Kochi, Toronto and Dubai.

She already has GST registration and an invoicing app. She didn’t know whether a PDF counts as goods, which tax applies to a buyer she never ships to, or whether a sale to Toronto is an export.

## Is a downloadable pattern goods or a service?

A service. The law’s name for most digital sales is **online information and database access or retrieval services** (OIDAR). [Section 2(17) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html) defines it as services delivered over the internet or an electronic network that are impossible to supply without information technology. Its examples include e-books, movies, music, software and other intangibles supplied through the internet, and online supplies of digital content.

Since October 1, 2023, the definition no longer requires the service to be “essentially automated and involving minimal human intervention”; the Finance (No. 8) Act, 2023 removed those words.

**E-books:** the definition names e-books expressly, so an e-book sold as a download is taxed as a service, not as a printed book. The GST portal’s [HSN/SAC search](https://services.gst.gov.in/services/searchhsnsac) lists SAC **998431**, “On-line text based information such as online books, newspapers, periodicals, directories and the like”.

**The course:** it depends how it runs. A recorded course that buyers watch on their own is likely OIDAR. A live course taught to a batch may instead be training. The portal lists, for example, **998439** (“Other on-line contents nowhere else classified”) and **999293** (“Commercial training and coaching services”). The code decides the rate, so Ananya’s CA picks the SAC for each product and checks its current rate in the portal’s rate search. We don’t quote a rate here.

The special OIDAR registration rules you may have read about are for suppliers **outside** India selling to Indian consumers ([Section 24(xi) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html)). Ananya follows the normal rules.

## Who gets CGST+SGST and who gets IGST?

When supplier and buyer are both in India, [Section 12 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section12_v1.00.html) sets the place of supply. Its general rule, in Section 12(2):

| Buyer | Place of supply |
| --- | --- |
| Registered (with a GSTIN) | The buyer’s location |
| Unregistered, address on record | That address |
| Unregistered, no address on record | The supplier’s location |

A place of supply in Karnataka means CGST + SGST; elsewhere in India, IGST. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

Example: a ₹500 pattern bought with a Pune billing address carries IGST. The same pattern bought from Mysuru carries CGST + SGST.

The course needs more care. Section 12(5) has a separate rule for **training**: for unregistered buyers, the place of supply is where the services are actually performed, which is harder to pin down for an online class. Ananya’s CA decides which rule applies before launch.

## Does she need a separate registration?

No. Her digital sales go on the same GSTIN and the same returns, and they count towards her aggregate turnover, which matters near the e-invoicing limit; see [crossing ₹5 crore in turnover](/blog/crossing-5-crore-gst-shopify).

For sellers of **only** digital products, the thresholds differ from those for goods:

- [Section 22 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) requires registration once aggregate turnover in a financial year exceeds **₹20 lakh** (₹10 lakh in some special category States).
- Section 24 normally forces anyone making inter-State taxable supplies to register, but [Notification 10/2017–Integrated Tax](https://cbic-gst.gov.in/hindi/pdf/integrated-tax/10_2017_IT.pdf) exempts suppliers of inter-State taxable **services** whose all-India aggregate turnover stays within ₹20 lakh (₹10 lakh for most special category States).

See [GST registration for online sellers](/blog/gst-registration-online-sellers).

## Is a course sold to Toronto an export?

It can be. Under [Section 2(6) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html), it’s an **export of services** only when all five conditions hold:

1. the supplier is located in India;
2. the recipient is located outside India;
3. the place of supply is outside India;
4. payment is received in convertible foreign exchange, or in Indian rupees where the Reserve Bank of India permits; and
5. the two aren’t merely establishments of the same person.

For OIDAR, [Section 13(12) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section13_v1.00.html) makes the place of supply the recipient’s location; for most other services to buyers abroad, Section 13(2) does the same.

An export is **zero-rated** under [Section 16 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html). With a Letter of Undertaking in Form GST RFD-11 filed before exporting ([Rule 96A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule96a_v1.00.html)), she charges no IGST.

Example: a buyer in Toronto pays for the ₹3,000 course in Canadian dollars. Under her LUT, the invoice shows a taxable value of ₹3,000, IGST of ₹0 and a total of ₹3,000.

The catch is condition 4. Under Rule 96A, if payment isn’t received in convertible foreign exchange (or permitted rupees) within one year of the invoice, or the longer period FEMA allows, she pays the tax with interest. She keeps her payment gateway’s settlement records for each foreign sale, and her CA checks how they show the currency. See [LUT and export invoices](/blog/export-invoice-lut-shopify).

## When must the invoice go out?

For services, [Rule 47](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule47_v1.00.html) sets a limit of **30 days** from the date of supply. Ananya invoices when the order is placed, as she does for kurtas, with the SAC where the HSN code usually goes. The other fields are in our [GST invoice format guide](/blog/gst-invoice-format).

## How Ananya handles it on Shopify

Shopify’s help center says that to give customers a download link you need an app from the Shopify App Store, and that for a digital product or service you deactivate the **Physical product** setting in the product’s **Shipping** section so no shipping charges apply. Ananya installed a digital downloads app for the pattern files and the course link, and left **Charge tax on this product** on, since these are taxable services. Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns.

**Invoices:** [GST Pro](https://apps.shopify.com/gst-invoice-pro) issues an invoice for every Shopify order, so pattern and course orders get one too, with CGST + SGST or IGST by place of supply. She set up:

- **Code and rate:** the SAC and rate her CA chose, entered on each digital product in GST Pro’s **Products** page, where she sets HSN codes. If the menu shows **Products & HSN** instead, the rate belongs to the code: add it on the **All HSN’s** tab and assign it to each product. GST Pro’s docs call these HSN fields and don’t mention SAC codes, so she checked a test invoice. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Taxing options:** she confirmed GST Pro’s choice between **Tax all products** and **Tax only “Taxable” products** matched her Shopify **Charge tax** settings.
- **Foreign buyers:** **International / Export orders should have zero GST**, under **Settings → Taxes**, was already on for her clothing exports. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).
- **Test orders:** a digital-only order usually has no shipping address, so she placed test orders from a Karnataka and a Maharashtra billing address and checked each invoice’s split.

Each month her CA gets the **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions), plus a **Custom Report** of orders to pick out digital and foreign sales; see [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports). GST Pro doesn’t choose SAC codes, file the LUT or file returns.

If you’re adding digital products, settle the SAC and place of supply with your CA, then test one domestic and one overseas order before launch.

## Good to know

- **Mixed orders:** a kurta and a pattern on one order each keep their own code and rate on the invoice.
- **Freebies:** if you give a pattern away free or bundle it with a course, ask your CA how to show it.
- **Credit:** GST on the tools used to make the course may be claimable; see [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers).

## FAQ

### Is GST charged on digital products in India?

Yes. Downloads and online content are services, usually OIDAR, taxed at the rate for their SAC code. Check it in the GST portal’s rate search.

### Are e-books goods or services under GST?

Sold as downloads, they’re services: the OIDAR definition in Section 2(17) of the IGST Act names e-books.

### What is the GST on online courses?

It depends on whether the course is OIDAR, online content or training, which sets the SAC and rate. Ask your CA to classify it, then confirm the rate on the portal.

### Do I charge GST when a foreign buyer purchases my course?

Not if it qualifies as an export of services and you have an LUT. You must receive payment in convertible foreign exchange (or permitted rupees) within the time allowed.

### Do I need GST registration to sell only digital products?

Only once aggregate turnover exceeds ₹20 lakh in a financial year (₹10 lakh in some special category States). Notification 10/2017–Integrated Tax lifts the compulsory registration that inter-State service sales would otherwise trigger.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Shipping Abroad From Shopify: LUT and Export Invoices](/blog/export-invoice-lut-shopify) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
