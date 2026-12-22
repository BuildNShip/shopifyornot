---
title: "GSTR-3B Report from Shopify: Tables 3.1, 3.2 and 4"
description: "A GSTR-3B report from Shopify sales: what Tables 3.1, 3.2 and 4 ask for, due dates, how to match GSTR-3B to GSTR-1, and the refund and export gaps to check."
date: "2026-12-14"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Returns", "GSTR-3B", "GST Pro"]
keywords: ["gstr 3b report shopify", "gstr 3b from shopify sales", "gstr-3b summary", "gstr 3b table 3.1"]
readingTime: "7 min read"
cover:
    url: "/blog/gstr-3b-report-shopify.webp"
    alt: "Poster-style cover: GSTR-3B tables from Shopify sales, from 3.1 taxable sales to Table 4 credit"
---

Ananya’s CA sent back a one-line question: “Why doesn’t your GSTR-3B sales figure match the Shopify dashboard?” A GSTR-3B report from Shopify isn’t a copy of your sales screen. It’s a summary of taxable sales, credit and tax paid, built from your GST invoices and credit notes, and the gaps between it and Shopify usually come from refunds, shipping and exports.

**Rules checked against GST portal sources on December 14, 2026.** GST Pro steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on the same day.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru Shopify store selling cotton kurtas, T-shirts and bed linen. She files monthly through her CA, and her GSTR-1 goes in on time. GSTR-3B was the return she never looked at, until the month her CA asked why the numbers didn’t line up.

She wanted three things: to know what each GSTR-3B table holds, to pull the figures from her Shopify sales without a spreadsheet afternoon, and to know which differences are normal.

## What is GSTR-3B?

The GST portal’s [GSTR-3B guide](https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm) calls it a simplified summary return: you declare your summary GST liability for the period and pay it. Normal taxpayers file it even in a month with no business.

**Due dates**, per the same guide:

- **Monthly filers:** the 20th of the following month.
- **Quarterly filers (QRMP):** the 22nd or 24th of the month after the quarter, depending on the State or Union Territory.

The government can extend these by notification. For every return and date in one place, see [GST return due dates](/blog/gst-return-filing-dates).

## The GSTR-3B tables a Shopify store fills in

The portal’s [GSTR-3B filing manual](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm) lists the tables. These are the ones a typical D2C store meets:

| Table | What it holds | Where it comes from |
| --- | --- | --- |
| **3.1(a)** | Taxable outward supplies | Auto-drafted from GSTR-1/1A |
| **3.1(b)** | Zero-rated supplies: exports and supplies to SEZs | Auto-drafted from GSTR-1/1A |
| **3.1(c)** | Nil-rated and exempt supplies | Auto-drafted from GSTR-1/1A |
| **3.1(d)** | Inward supplies under reverse charge | Auto-drafted from GSTR-2B |
| **3.2** | Inter-State supplies to unregistered persons, composition dealers and UIN holders | Auto-drafted from GSTR-1/1A |
| **4** | Eligible input tax credit, reversals and net ITC | 4A(1), (3), (4), (5) and 4D(2) from GSTR-2B |
| **5.1** | Interest and late fee | Calculated on the portal |
| **6.1** | Payment of tax | Set-off and cash payment |

### Table 3.1: your sales

Most of a Shopify store’s orders land in GSTR-3B Table 3.1(a). The manual says rows 3.1(a), (b), (c) and (e) are auto-drafted from GSTR-1/1A, and that negative values aren’t carried in: they show as zero.

### Table 3.2: inter-State sales to consumers

Table 3.2 breaks out your inter-State sales to unregistered buyers by place of supply. Per the portal guide, it draws on GSTR-1 Table 5 (invoices above ₹1 lakh) and Table 7B (up to ₹1 lakh). For a store shipping across India, that’s most orders to other States. From the October 2025 tax period, advances no longer flow into this table.

### Table 4: input tax credit

Table 4A takes eligible credit from GSTR-2B. Reversals in 4B, such as blocked credit or credit you can’t take yet, are not auto-filled; you or your CA enter them. Our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) explains what qualifies and why GSTR-2B decides the claim.

## How to get GSTR-3B numbers from Shopify sales

Shopify calculates tax at checkout, but it doesn’t produce return data. Ananya uses GST Pro, the GST invoice app we build, which issues a GST invoice for each Shopify order and a credit note for each refund.

**The sales side: GSTR-3B Supply Summary.** In GST Pro, open **Reports & Filing** (**Reports** on V1) and stay on the **Generate GST Reports** tab. The presets, per the [reports documentation](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0), include **GSTR-3B Supply Summary** alongside the GSTR-1 reports.

1. Click **Generate Report** next to **GSTR-3B Supply Summary**.
2. Choose the period: the whole of last month.
3. Under **Select Email**, choose where to send it, then click **Create report**. The file is emailed to you and can also be downloaded from the **History** tab.

Generate it for the same month as your GSTR-1 report, so both come from the same orders and refunds. Our [GSTR-1 report guide](/blog/gst-pro-gstr1-reports) covers the other presets.

**The credit side: Purchases and the Table 4 summary.** On the current version, GST Pro’s **Purchases** section records vendor bills and works out the credit. Per the [Purchases documentation](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826), **ITC summary** shows a month-by-month breakdown laid out like GSTR-3B Table 4:

- 4(A)(5) All other ITC
- 4(B)(1) Permanent reversal, such as blocked credit under Section 17(5)
- 4(B)(2) Temporary reversal, reclaimable later
- 4(C) Net ITC available

Each row is split into IGST, CGST, SGST and cess, and **Download ITC summary** exports it as a CSV for the month. The docs are clear about the limits: cross-check against GSTR-2B before filing, and enter imports, reverse-charge purchases and ISD credit by hand in rows 4(A)(1) to 4(A)(4) on the portal. Purchases don’t flow into GSTR-1; the summary is a working aid. Walkthrough: [Purchases and input tax credit in GST Pro](/blog/gst-pro-purchases-input-tax-credit).

GST Pro doesn’t file GSTR-3B. Ananya’s CA files it on the GST portal.

## Matching GSTR-3B to GSTR-1

Because Tables 3.1 and 3.2 are auto-drafted from GSTR-1/1A, the cleanest match happens before GSTR-3B: get GSTR-1 right, and 3B follows. Ananya’s CA now checks three things each month:

1. **Taxable value and tax in 3.1(a)** against the GSTR-1 totals for B2B, B2C Large, B2C Others and credit notes.
2. **Table 3.2 by State** against GSTR-1 Tables 5 and 7B.
3. **The IGST against CGST + SGST split.** A sudden swing usually means a tax setting or address changed.

If a sales figure is wrong, fix it at the source in GSTR-1A for the same period, before filing GSTR-3B. Our [GST return guide](/blog/what-is-gst-return) explains why liability from GSTR-1 can no longer be changed in GSTR-3B from July 2025, and [amending GSTR-1 with GSTR-1A](/blog/amend-gstr-1-gstr-1a) covers the fix.

## Common mismatches between Shopify and GSTR-3B

**Refunds and credit notes.** Per GST Pro’s [credit note documentation](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443), a refund is reported in the month it was made, not the month of the sale. Credit notes for B2B buyers and larger B2C invoices go to GSTR-1 Table 9B; refunds on small B2C sales are subtracted from that month’s sales total. Shopify’s dashboard may show them differently. And in a month where credit notes outweigh sales in a row, the portal shows zero rather than a negative figure in Table 3.1.

**Shipping.** GST on shipping is part of the invoice. GST Pro either applies the highest GST rate among the order’s products or a fixed rate you set, per its [shipping GST documentation](https://docs.gstproindia.com/docs/how-to-add-shipping-gst-in-gst-pro-app-fd2199c9-ecd1-44b0-9612-2a89e7cc36b8). If you compare against a Shopify sales export, check that shipping sits in the taxable value on both sides. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

**Exports.** Exports go in Table 3.1(b) as zero-rated supplies, not 3.1(a). GST Pro can set zero GST on orders shipped outside India, based on the shipping address country. GST Pro’s Automatic Filing puts export orders in Table 6A of the GSTR-1 draft but leaves the shipping bill details empty, so check that your CA completes them in GSTR-1 before 3B is drafted. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

## How Ananya handles it each month

1. Generate the GSTR-1 report and GSTR-3B Supply Summary for last month in GST Pro, and send both to her CA.
2. Open the ITC summary in Purchases and download the CSV for the same month.
3. Her CA files GSTR-1, then checks the auto-drafted GSTR-3B against the Supply Summary and the ITC summary against GSTR-2B, before paying and filing.

For where GSTR-3B sits among registration, invoices and credit, see our [GST guide for Shopify sellers](/blog/gst-for-shopify-sellers-guide).

## FAQ

### Can I get a GSTR-3B report from Shopify itself?

No. Shopify calculates tax but doesn’t prepare return data. An app such as GST Pro builds a GSTR-3B Supply Summary from your Shopify orders and refunds.

### What goes in GSTR-3B Table 3.1?

Your outward supplies: taxable sales in 3.1(a), exports and SEZ supplies in 3.1(b), nil-rated and exempt in 3.1(c), reverse-charge purchases in 3.1(d) and non-GST supplies in 3.1(e).

### Why doesn’t my GSTR-3B match my Shopify sales?

Usually refunds reported in a later month, shipping counted differently, or exports. GSTR-3B is built from GST invoices and credit notes, not the Shopify dashboard.

### What is the GSTR-3B due date?

The 20th of the next month for monthly filers. Quarterly filers under QRMP file by the 22nd or 24th after the quarter, depending on the State.

### Does GST Pro file GSTR-3B?

No. It prepares the GSTR-3B Supply Summary and, on the current version, a Table 4 ITC summary from your purchase bills. You or your CA file on the GST portal.

**Related:** [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [What Is a GST Return? A Guide for Shopify Sellers](/blog/what-is-gst-return) · [Input Tax Credit for Shopify Sellers](/blog/input-tax-credit-shopify-sellers).
