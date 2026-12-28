---
title: "TCS and TDS Under GST: What Online Sellers Should Know"
description: "TCS under GST for online sellers: the 0.5% marketplace rate, GSTR-8, claiming the credit on the GST portal, GST TDS, and whether your Shopify store is affected."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "TCS and TDS", "GST Pro"]
keywords: ["tcs under gst", "gst tds", "gst tds login", "tcs on ecommerce sellers"]
readingTime: "8 min read"
cover:
    url: "/blog/tcs-tds-under-gst-sellers.webp"
    alt: "Poster-style cover: TCS on marketplace sales compared with sales on your own Shopify store"
---

Ananya started listing her kurtas on an online marketplace, and her first monthly statement showed a line called “TCS” taken off her payout. TCS under GST is tax the marketplace collects from what it owes you, and it comes back to you as cash credit on the GST portal. She wanted to know how to claim it, and whether her own Shopify store now had to deal with it too.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. To reach more buyers, she also listed a few kurtas on a marketplace. The marketplace collects payment from the customer and pays Saanjh later, minus its fees and a TCS amount.

She needed to know three things: what the TCS rate is, how the money gets back to her, and whether orders on her own Shopify store face the same deduction. A friend also mentioned “GST TDS”, so she wanted that cleared up as well.

## What is TCS under GST?

[Section 52 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html) requires an electronic commerce operator (not acting as an agent) to collect tax at source. The tax is a percentage of the **net value of taxable supplies** made through the operator **by other suppliers**, where the operator collects the payment.

“Net value” is the month’s taxable supplies by all registered sellers through the operator, minus the value of supplies returned in that month. Services on which the operator itself pays tax under Section 9(5) are left out.

## What is the current TCS rate?

Section 52 caps the rate at 1% and leaves the actual figure to a notification. [Notification 15/2024–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-09/central-tax-15-2024-11072024.pdf), dated July 10, 2024, cut the central tax part from “half per cent” to “0.25 per cent”, in force from its publication. The [minutes of the 53rd GST Council meeting](https://gstcouncil.gov.in/sites/default/files/Minutes/53rd_minutes_converted.pdf) record the full change:

| Supply through the marketplace | Before | Now |
| --- | --- | --- |
| Within the State | 0.5% CGST + 0.5% SGST/UTGST | 0.25% CGST + 0.25% SGST/UTGST |
| Across States | 1% IGST | 0.5% IGST |

So TCS on ecommerce sellers is now 0.5% in total.

Example: in a month, Ananya’s marketplace sales to buyers in Karnataka have a taxable value of ₹1,00,000, and ₹10,000 of that comes back as returns. The net value is ₹90,000. The marketplace collects CGST ₹225 and SGST ₹225, ₹450 in all. If the same sales went to buyers in other States, it would collect ₹450 as IGST.

## What does the marketplace file?

Under Section 52, the operator pays the TCS to the government within ten days after the end of the month. In the same window, it files a monthly statement of the supplies made through it, including returns. [Rule 67](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule67_v1.00.html) names that statement FORM GSTR-8. Operators also file an annual statement by December 31 after the financial year.

Once GSTR-8 is filed, Rule 67 makes the TCS details available to each seller on the portal.

## How does Ananya claim the TCS?

Section 52(7) says the seller claims the amount in the **electronic cash ledger**. Under [Section 49(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html), money in that ledger can pay tax, interest, penalty, fees and other amounts due. The GST portal’s [TDS and TCS Credit Received manual](https://tutorial.gst.gov.in/userguide/inputtaxcredit/manual_tds_and_tcs_credit_received.htm) sets out the steps:

1. Log in at gst.gov.in and go to **Services > Returns > TDS and TCS credit received**.
2. Pick the financial year and month, then click **SEARCH** and **PREPARE ONLINE**.
3. Open the **TCS Credit Received** tile. Accept or reject each record from the operator’s GSTR-8. Every row needs an action before you can file.
4. From the September 2025 return period, click **GENERATE SUMMARY**, then **FILE TDS TCS CREDIT RECEIVED**, and file with DSC or EVC.

Per the manual, accepted amounts reach the cash ledger only after the form is filed. Rejected records go back to the operator’s GSTR-8 for correction. Ananya rejects a record only when it doesn’t match her figures.

## How do her marketplace sales show in GSTR-1?

Her CA still reports these sales in GSTR-1. The portal’s [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) has **Table 14 – Supplies made through ECO**, with a tab for operators “liable to collect tax u/s 52 (TCS)”. There, she enters each operator’s GSTIN, the net value of supplies, and the tax under each head. The manual notes that Table 14 values are not added to the liability total in the summary, so how the sales are spread across the other tables is a question for her CA.

Matching matters. Under Section 52(8) to (10), the operator’s statement is matched with the seller’s return. If the operator reports more than the seller and the gap isn’t fixed, the difference is added to the seller’s tax liability, with interest.

## Does her own Shopify store face TCS?

Generally, no. Section 52 is about an operator collecting payment for supplies made **by other suppliers** through its platform. On her own Shopify store, Saanjh is the seller, and customers pay through her own payment gateway or cash on delivery through her courier. No operator is collecting the sale price on behalf of a group of sellers.

If your setup is different, such as a multi-vendor store or a platform that collects payment for several sellers, ask your CA. GST on your gateway’s fees is a separate question; see [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify).

## What is GST TDS?

GST TDS is a different deduction by a different kind of buyer. Under [Section 51](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section51_v1.00.html), government departments, local authorities, government agencies and other notified persons deduct 1% (central tax). They do this when the total value of a supply under a contract exceeds ₹2,50,000, counted without the GST on the invoice.

- **State tax:** a matching deduction applies under the State GST law. Your CA can confirm the split.
- **Inter-state supplies:** [Section 20 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterix/section20_v1.00.html) applies the rule at 2%.
- **Exception:** no TDS is deducted where both the supplier’s location and the place of supply are in a State other than the one where the buyer is registered.

The deductor files GSTR-7, and the seller accepts the credit in the same **TDS and TCS Credit Received** form, under the **TDS Credit Received** tile. For Ananya, this would only come up if, say, a government hostel ordered bed linen on a contract above ₹2,50,000.

## Is there a separate GST TDS login?

No. People searching “gst tds login” usually just need the normal GST portal login. Deductors and TCS-collecting operators log in with their own registrations. A seller like Ananya uses her regular username and password, then goes to the **TDS and TCS credit received** menu. Our [GST portal login guide](/blog/gst-portal-login-guide) covers first login and forgotten usernames.

## How Ananya handles it on Shopify

Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it calculates tax at checkout but doesn’t create GST-compliant invoices or file returns. It doesn’t handle marketplace TCS either.

For her Shopify orders, she uses [GST Pro](https://apps.shopify.com/gst-invoice-pro), which creates a GST invoice for every order, with CGST+SGST or IGST by place of supply. Her marketplace orders don’t go through Shopify, so the marketplace’s own statement covers them. Each month, her CA gets two separate sets of figures:

- **Shopify sales:** the **GSTR-1 Full Report** and **GSTR-3B Supply Summary** from **Reports & Filing** in GST Pro. A custom report for the same date range covers anything else the CA asks for. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).
- **Marketplace sales:** the marketplace’s monthly statement, with the TCS collected.

Keeping them apart makes it easy to see which sales should appear in Table 14 and in the operator’s GSTR-8. It also shows which TCS records to accept. If you sell on your own store and a marketplace, keep the two sets of numbers separate from day one.

## Good to know

- **Registration:** [Section 24](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html) requires anyone supplying through an operator that collects TCS to register, whatever their turnover. See [GST registration for online sellers](/blog/gst-registration-online-sellers).
- **Marketplace warehouses in other States:** from November 1, 2026, a new Rule 14B lets a seller register in another State by declaring an operator’s warehouse as the principal place of business. It applies where the seller has no physical presence there, and only with the operator’s consent and other conditions ([CGST (Amendment) Rules, 2026](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications)). Ask your CA before using it.
- **TCS isn’t an extra tax:** you still pay GST on your sales as usual. TCS is a credit against it, held in your cash ledger.

If those orders also sync into Shopify, see [Amazon orders in Shopify and GST](/blog/amazon-orders-shopify-gst-invoice).

## FAQ

### What is the TCS rate under GST now?

0.5% of the net taxable value: 0.25% CGST plus 0.25% SGST/UTGST within a State, or 0.5% IGST across States, since July 10, 2024.

### Who files GSTR-8?

The e-commerce operator that collects TCS, by the 10th of the following month. The seller doesn’t file it.

### How do I get my TCS back?

Accept the records in **TDS and TCS credit received** on the GST portal and file the form. The accepted amount is credited to your electronic cash ledger.

### Does TCS apply to my own Shopify store?

Generally not. TCS applies when an operator collects payment for supplies by other sellers. Check with your CA if your setup is different.

### Is GST TDS the same as TCS?

No. TDS under Section 51 is deducted by government buyers on contracts above ₹2,50,000, while TCS is collected by e-commerce operators.

For how marketplace sales and TCS fit into one GSTR-1 alongside Shopify, see [selling on Flipkart or Meesho too](/blog/flipkart-meesho-sales-shopify-gst).

**Related:** [GST Portal Login: First Login, Username and Password](/blog/gst-portal-login-guide) · [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [GST Registration for Online Sellers: Documents and Fees](/blog/gst-registration-online-sellers) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
