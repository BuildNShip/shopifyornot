---
title: "Importing Stock for Your Shopify Store: IGST and ITC"
description: "IGST on import of goods for Shopify sellers: how customs collects it, the bill of entry as your ITC document, GSTR-2B import data, and what isn’t creditable."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Imports", "GST Pro"]
keywords: ["igst on import", "gst on imported goods", "bill of entry itc", "import gst shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/import-goods-igst-shopify.webp"
    alt: "Poster-style cover: “Stock from abroad” in teal beside steps from imported fabric to IGST at customs and credit via the bill of entry."
---

Ananya’s first shipment of imported organic cotton fabric cleared customs with a duty bill she didn’t fully understand. IGST on import of goods is collected by customs, not charged by your supplier, and it can come back to you as input tax credit if the paperwork lines up. The customs duty paid alongside it is a different story.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. To launch an organic line, she ordered certified cotton fabric from a mill abroad, and custom printed packaging from an overseas printer. A customs broker handled the clearance and sent her a bill of entry showing basic customs duty and IGST.

Before the next shipment, she wanted to know why the tax was IGST when the goods were coming to Karnataka, which part of the duty bill she could claim back, and where that credit would show up on the GST portal.

## Why is an import taxed as IGST?

[Section 7(2) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html) treats goods imported into India, until they cross the customs frontier, as a supply in the course of inter-State trade. Inter-State supplies carry IGST, never CGST plus SGST.

The tax isn’t collected through a GST return. The proviso to [Section 5(1) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriii/section5_v1.00.html) says IGST on imported goods is levied under section 3 of the Customs Tariff Act, 1975, on the value set under that Act, at the point when customs duties are levied under section 12 of the Customs Act, 1962. In practice, you pay it to customs with the duty.

The place of supply for imported goods is the location of the importer, under [Section 11 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section11_v1.00.html). For Saanjh, that’s Karnataka.

## How is the IGST worked out?

CBIC’s flyer [Imports in GST Regime](https://www.gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Imports_in_GST_Regime.pdf) explains the base. IGST is charged on the assessable value **plus** the customs duty and any other duty levied on the goods. So basic customs duty (BCD) is added first, and IGST is charged on top of the total.

The IGST rate is the rate that applies to the same goods when sold within India. Look up your goods on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac); your broker confirms the BCD rate.

Example (rates assumed for illustration only, not the actual rates for fabric):

| Line | Amount |
| --- | --- |
| Assessable value of the fabric | ₹1,00,000 |
| BCD at an assumed 10% | ₹10,000 |
| Value for IGST | ₹1,10,000 |
| IGST at an assumed 5% | ₹5,500 |
| **Total paid at customs** | **₹15,500** |

Other levies on a real bill of entry can change the value for IGST, so go by the figures customs actually assessed.

## Which part can Ananya claim back?

Only the IGST. [Section 2(62) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines “input tax” to include “the integrated goods and services tax charged on import of goods.” Basic customs duty is a customs levy, not GST, and the CBIC flyer states plainly that BCD isn’t available as input tax credit.

In the example, Ananya can claim ₹5,500 as credit and use it against the GST on her own sales. The ₹10,000 of BCD is a cost of the fabric, like freight.

Both imports are used in her business, the fabric in her kurtas and the packaging to ship them. The usual ITC conditions still apply; our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) covers them.

## Is the bill of entry enough without a supplier invoice?

Yes, for the IGST. [Rule 36(1)(d) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule36_v1.00.html) lists “a bill of entry or any similar document prescribed under the Customs Act” as a document on which credit can be taken. The foreign mill’s invoice shows no Indian GST, so it can’t support the claim.

[Notification 5/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications) amended Rule 36 from November 1, 2026, but only for Input Service Distributors; clause (d) is unchanged.

Ananya’s broker should enter her GSTIN on the bill of entry: the portal matches import records by GSTIN, and a wrong one needs an amendment.

## Where does the import credit show on the GST portal?

In GSTR-2B. The [GSTR-2B FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm) says it carries IGST paid on import of goods from the ICEGATE system, updated near real time. Overseas imports appear under **IMPG**, and amendments under **IMPG (Amendments)**. The import credit feeds Table 4(A)(1) of GSTR-3B.

Since the October 2025 period, bills of entry also appear in the Invoice Management System. GSTN’s [advisory of October 30, 2025](https://www.gst.gov.in/newsandupdates/read/634) says each bill of entry can be acted on there. If no action is taken, it’s treated as deemed accepted, and the draft GSTR-2B is generated on the 14th of the following month.

Two timing points from the FAQ:

- **Which month:** the import is placed by its reference date, the latest of the out-of-charge date, duty payment date or amendment date. A bill of entry from late October can land in November’s GSTR-2B.
- **Missing records:** if a bill of entry still hasn’t appeared five days after its reference date, use **Services > User Services > Search BoE** with the port code, bill of entry number and date, and query ICEGATE from there.

Whether credit can be taken on a bill of entry that never reaches GSTR-2B is a judgment call for your CA.

## What about small consignments by courier?

Sample packaging often comes by courier, cleared under the Courier Imports and Exports (Electronic Declaration and Processing) Regulations, 2010. Their limits and conditions change, so check with your courier.

The GSTR-2B FAQ warns that “information on certain imports such as courier imports may not be available” in GSTR-2B. Keep the courier’s customs documents, and ask your CA how to claim that IGST.

## Does she need an Importer Exporter Code?

Yes, for commercial imports. DGFT’s [IEC page](https://www.dgft.gov.in/CP/?opt=iec-profile-management) says no import or export shall be made without an IEC unless specifically exempted. You apply for it on the DGFT portal. Many importers use a licensed customs broker to file the bill of entry and pay the duty.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns ([help.shopify.com/en/manual/taxes/india-gst](https://help.shopify.com/en/manual/taxes/india-gst)). It also doesn’t record what Ananya pays at customs. Imports are purchases, handled by her bookkeeper and CA.

The one place they touch Shopify is product cost. Shopify’s [cost per item](https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item) field feeds its profit reports, and the cost is recorded on each order when it’s created. Ananya’s bookkeeper works out the landed cost of a kurta from the fabric price, freight and BCD. The IGST stays out because she claims it back as credit. If credit were ever disallowed, that IGST would become a cost too, so she confirms the treatment with her CA. When a new fabric shipment changes her costs, the bookkeeper updates the **Cost per item** column for the organic line by CSV instead of editing each variant.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) isn’t involved in the import. It handles the sales side: an invoice for every Shopify order, with CGST+SGST or IGST split by place of supply. The HSN code she sets per product is the code for the finished kurta or bed sheet, not the imported fabric ([HSN codes in GST Pro](/blog/gst-pro-hsn-codes-gst-rates)).

Each month, her CA takes the **GSTR 3B Supply Summary** report from GST Pro for her output tax. The import IGST comes from GSTR-2B and IMS. The credit then pays down her output tax through the credit ledger ([how the GST ledgers work](/blog/gst-electronic-cash-credit-ledger)).

GST Pro doesn’t reconcile GSTR-2B, do accounting or file returns.

If you import stock, keep each bill of entry with the order it belongs to, and check its IGST against GSTR-2B every month.

## Good to know

- **Importing services is different.** Software or design work bought from abroad has no bill of entry. The IGST is paid under reverse charge and entered manually in GSTR-3B; see [reverse charge for Shopify sellers](/blog/reverse-charge-gst-shopify-sellers). GSTN’s [advisory of November 17, 2026](https://www.gst.gov.in/newsandupdates/read/688) adds e-invoicing for these self-invoices (RCMIMP) from January 1, 2027. GSTN’s [earlier advisory](https://www.gst.gov.in/newsandupdates/read/678) aims it at taxpayers with turnover of ₹5 crore and above, so it shouldn’t reach Ananya yet.
- **Exports run the other way.** Selling abroad is zero-rated; see [LUT and export invoices](/blog/export-invoice-lut-shopify).

## FAQ

### Is GST on imported goods IGST or CGST plus SGST?

Always IGST. Section 7(2) of the IGST Act treats imports as inter-State supplies, and customs collects the IGST with the duty.

### Can I claim ITC on basic customs duty?

No. Only the IGST on the bill of entry is input tax; BCD is a customs levy and isn’t creditable.

### Which document do I use to claim ITC on imports?

The bill of entry, under Rule 36(1)(d) of the CGST Rules. The foreign supplier’s invoice doesn’t show Indian GST.

### Why isn’t my bill of entry showing in GSTR-2B?

It’s placed by its reference date, so it may land in the next month, and courier imports may not appear at all. If it’s still missing five days after the reference date, use **Search BoE** on the portal.

### Does GST Pro track import IGST?

No. GST Pro issues sales invoices and reports; import credit comes from GSTR-2B and is handled by your CA.

**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
