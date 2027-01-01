---
title: "Selling on Flipkart or Meesho Too? Invoices and GSTR-1"
description: "Flipkart, Meesho and Shopify GST from one GSTIN: who issues the invoice, where marketplace TCS shows up, and how to file one GSTR-1 without double counting."
date: "2026-12-28"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GSTR-1", "Marketplaces", "TCS", "Shopify India"]
keywords: ["flipkart meesho gst shopify", "gstr-1 table 14 flipkart", "meesho sales in gstr-1", "marketplace tcs credit"]
readingTime: "7 min read"
cover:
    url: "/blog/flipkart-meesho-sales-shopify-gst.webp"
    alt: "Poster reading “Flipkart, Meesho, Shopify” beside a checklist: invoice – you issue it; TCS – marketplace; GSTR-1 – each sale once; Table 14 – by marketplace"
---

If you sell on Shopify, Flipkart and Meesho from one GSTIN, every sale is yours to invoice and report, whichever site took the order. A marketplace that collects the buyer’s payment takes a small TCS and files its own statement, but your one GSTR-1 must count each sale exactly once, with the marketplace sales also summarised in Table 14.

Below: what Flipkart, Meesho and Shopify GST from one GSTIN means for your invoices and returns, with worked numbers and a monthly checklist.

**Steps checked against [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) and [section 52](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html) of the CGST Act, the [GST portal’s Table 14 advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_new_table1415_cr23892_sj_10.01.2024.pdf), the [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 28, 2026.**

## Three storefronts, one GSTIN: where the numbers went wrong

*Swati is a fictional composite, not a real client: we made her up to show a GST mix-up many Indian Shopify stores run into once they add marketplaces.*

Swati runs a saree business in Surat. She sells on her own Shopify store and lists the same sarees on Flipkart and Meesho, all under one GSTIN. A connector app pulls her Meesho orders into Shopify so stock stays in sync.

In November her CA added up three files: her Shopify GST report and the Flipkart and Meesho tax reports. But the Meesho orders sat in two of them, because they’d been synced into Shopify and invoiced there too.

## Who issues the tax invoice for a marketplace sale?

You do. [Section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) puts the duty on the “registered person supplying taxable goods”. On a Flipkart or Meesho order where you list and ship your own sarees, that’s you, not the marketplace.

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) says the invoice shows the supplier’s name, address and GSTIN. Its serial number can run “in one or multiple series”, unique for the financial year. So one GSTIN can keep a separate series for each channel, as long as no number repeats. For everything else an invoice must show, see [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).

Whether your marketplace panel prints that invoice for you, or you upload your own, depends on the marketplace. Check your seller panel’s invoice and tax report settings, and use only one source per order. For consumer-protection duties, see [your duties as a marketplace seller](/blog/marketplace-seller-duties-ecommerce-rules).

## What the marketplace does: TCS and GSTR-8

Under [section 52](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html), an e-commerce operator that isn’t acting as your agent, and that collects the buyer’s payment, must collect tax at source (TCS). It’s a notified percentage of the **net value** of supplies made through it: the month’s sales minus returns. The current rate is in [TCS and TDS Under GST: What Online Sellers Should Know](/blog/tcs-tds-under-gst-sellers).

Then:

1. The operator pays the TCS to the government and files a monthly statement within ten days after the month ends. [Rule 67](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule67_v1.00.html) names that statement FORM GSTR-8.
2. You claim the amount in your **electronic cash ledger** (section 52(7)). On the portal, that’s **Services** > **Returns** > **TDS and TCS credit received**, then the **TCS Credit Received** tile, per the [portal manual](https://tutorial.gst.gov.in/userguide/inputtaxcredit/manual_tds_and_tcs_credit_received.htm).
3. Accept or reject each record, then file the statement. The manual says accepted amounts reach the cash ledger only after you file.

Sections 52(8) to (11) match the operator’s figures with yours. If the operator reports more and nobody fixes it, the difference is added to your liability, with interest.

## Flipkart, Meesho and Shopify GST in one GSTR-1

Every sale appears in two places in GSTR-1, and only one of them carries tax.

- **Tables 4 to 10:** each sale goes in its usual table (B2B, B2C Large or B2C Others), whichever site took it. This is where the tax is counted. [B2CL vs B2CS in GSTR-1 for Shopify Orders](/blog/b2cl-b2cs-gstr1-shopify) explains which table.
- **Table 14(a):** the [advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_new_table1415_cr23892_sj_10.01.2024.pdf) calls it an operator-GSTIN-wise summary of supplies on which the operator collects TCS. It covers sales whose liability has “already been reported in any table 4 to 10”. The advisory says the table is available from the January 2024 tax period.

In the [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm), the table is **Table 14 – Supplies made through ECO**, on the **Liable to collect tax u/s 52 (TCS)** tab. You enter each operator’s GSTIN, the net value of supplies and the tax under each head. The portal leaves Table 14 values out of total liability, and the advisory says nothing in it flows to GSTR-3B. The operator’s GSTIN appears against each record in your **TCS Credit Received** tile.

Here is Swati’s November, at an illustrative 5% rate (your saree’s HSN decides the real one):

| Channel | Net taxable value | GST at 5% | Tables 4 to 10 | Table 14(a) |
| --- | --- | --- | --- | --- |
| Shopify store | ₹3,00,000 | ₹15,000 | Yes | No |
| Flipkart | ₹1,00,000 | ₹5,000 | Yes | Flipkart’s GSTIN, ₹1,00,000 |
| Meesho | ₹70,000 | ₹3,500 | Yes | Meesho’s GSTIN, ₹70,000 |
| **Correct total** | **₹4,70,000** | **₹23,500** | | |
| Her three files added up | ₹5,40,000 | ₹27,000 | | |

Counting Meesho twice would have cost ₹3,500 extra. A sale in both Table 7 and Table 14 is fine; the same sale twice in Table 7 is not.

## When marketplace orders also land in Shopify

A connector that syncs orders into Shopify is fine for stock. The risk is a second invoice and a second report row. Pick one source per channel:

1. **Find them.** On Shopify’s **Orders** page, [filter by sales channel](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders) or tag, and save the view.
2. **Tag them.** Give every synced order one tag, such as `meesho` or `flipkart`.
3. **Export.** Shopify’s [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) includes **Name**, **Tags**, **Source** and **Taxes** columns.
4. **Remove the marketplace rows** from your Shopify-based figures. Use the marketplace’s own report for those sales.
5. **Stop the second invoice.** If the marketplace’s invoice goes in the parcel, don’t print or email another one from Shopify for the same order.

For a full sheet with the columns, use [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel). The same problem on Amazon is covered in [Amazon Orders in Shopify: Avoid Counting GST Twice](/blog/amazon-orders-shopify-gst-invoice).

## What GST Pro covers here, and what it doesn’t

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them. It invoices and reports orders that exist in Shopify. Flipkart and Meesho orders that never reach Shopify stay with those marketplaces’ own invoices and reports.

- **Shopify sales:** in **Reports & Filing**, generate the **GSTR-1 Full Report** for the month ([docs](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0); Startup plan or above). See [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports).
- **No channel filter or Table 14** is documented, so fill Table 14 on the portal. For synced orders, build a [custom report type](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) with order tags, order name, invoice number and taxable value, then filter out the marketplace tags in Excel.
- **PDFs for your CA:** **Bulk download as ZIP** has a **Leave out orders tagged** filter ([docs](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926)), so marketplace orders stay out of the folder.

## Monthly checklist for one GSTIN across three channels

| When | Task | Where |
| --- | --- | --- |
| Month end | Tag any marketplace orders synced into Shopify | Shopify **Orders** |
| Month end | Download Flipkart and Meesho tax reports | Each seller panel |
| Month end | Generate Shopify GST figures without marketplace rows | GST Pro or your invoice tool |
| Before filing | Check: Shopify + Flipkart + Meesho = GSTR-1 tables 4 to 10 total | Your sheet |
| Before filing | Enter Table 14(a): each operator’s GSTIN, net value, tax | GSTR-1 on the portal |
| After GSTR-8 | Accept or reject TCS records, then file the statement | **TDS and TCS credit received** |

Ask your CA how returns and credit notes from each marketplace should be shown, and whether your Table 14 net values should match the operator’s GSTR-8 exactly for your setup.

## FAQ

### Do I still report Flipkart and Meesho sales if they file GSTR-8?

Yes. GSTR-8 is the operator’s statement. Your sales go in GSTR-1 tables 4 to 10, with the summary in Table 14(a).

### Can I use the composition scheme while selling across India on marketplaces?

No. [Section 10(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section10_v1.00.html) bars anyone making inter-State outward supplies of goods. For local-only marketplace selling, see [GST Composition Scheme for Online Sellers](/blog/gst-composition-scheme-online-sellers).

### Should I reject a TCS record that doesn’t match my sales?

Only after checking. The manual says rejected records go back to the operator’s GSTR-8 for correction. Confirm with your CA first.

**Related:** [TCS and TDS Under GST: What Online Sellers Should Know](/blog/tcs-tds-under-gst-sellers) · [Amazon Orders in Shopify: Avoid Counting GST Twice](/blog/amazon-orders-shopify-gst-invoice) · [B2CL vs B2CS in GSTR-1 for Shopify Orders](/blog/b2cl-b2cs-gstr1-shopify) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel)
