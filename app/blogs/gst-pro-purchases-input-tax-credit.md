---
title: "Record Purchase Bills and Track ITC in GST Pro"
description: "Part 12 of our GST Pro series: add vendors, record purchase bills, choose the right ITC treatment, and use the GSTR-3B Table 4 summary to cross-check GSTR-2B."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Input Tax Credit", "Purchases", "GSTR-3B", "Tutorial"]
keywords: ["GST Pro purchases", "track input tax credit Shopify", "GSTR-3B Table 4", "purchase register GST"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-purchases-input-tax-credit.webp"
    alt: "Poster-style cover: “Purchase bills and ITC” beside rows mapping eligible credit to 4(A)(5), blocked credit to 4(B)(1) and reclaimable credit to 4(B)(2)"
---

GST Pro’s invoices and GSTR-1 reports cover what you sell. The **Purchases** section covers the bills you receive from vendors. Record each bill against a vendor, and GST Pro, the app we build, splits the GST into CGST and SGST or IGST, works out how much you can claim as input tax credit (ITC), and gives you a month-wise summary laid out like GSTR-3B Table 4. Purchases is available to all stores on the current version of GST Pro (V2), and it isn’t tied to a plan.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 12 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru apparel brand buys fabric, packaging and printing from a handful of vendors, some in Karnataka and some in other states. Bills arrive by email and WhatsApp. At month-end, the CA asks for a purchase list and the ITC figure for GSTR-3B, and someone builds it in a spreadsheet from scattered PDFs.

What we do in a case like this: add every vendor in GST Pro with their GSTIN, then record bills as they arrive, not at month-end. Bills like the team’s lunch order get marked as blocked credit. Before filing, we download the ITC summary and purchase register and send both to the CA, who checks them against GSTR-2B.

## Why it matters

ITC is the GST you paid on business purchases, which you can set off against the GST you owe on sales. Our guide to [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers) covers it in detail. The points that matter for recording bills:

- **Conditions.** Under [section 16 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html), you need a tax invoice from a registered supplier, the supplier must have reported it so it reaches you, you must have received the goods or services, the tax must have been paid to the government, and you must have filed your return.
- **The 180-day rule.** If you don’t pay the supplier within 180 days of the invoice date, section 16(2) and [Rule 37 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule37_v1.00.html) require you to pay back or reverse that credit, with interest. You can claim it again once you pay.
- **The deadline.** Under section 16(4), ITC on an invoice can’t be taken after November 30 following the end of the financial year, or after you file the annual return, if earlier.
- **Blocked credits.** [Section 17(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) blocks ITC on items such as food and beverages, club memberships, goods for personal consumption, and goods lost, stolen, written off or given away as gifts or free samples. Most motor vehicles for carrying people (13 seats or fewer, including the driver) are also blocked, with some exceptions.

**GSTR-2B decides what you can claim.** The GST portal describes [GSTR-2B](https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm) as an auto-drafted ITC statement built from your suppliers’ filings. GST Pro’s figures come from the bills you type in. They are your side of the record, so cross-check them against GSTR-2B before you file. See our [GSTR-2B purchase reconciliation](/blog/gstr-2b-purchase-reconciliation) guide.

## Before you start: set your store’s GSTIN

GST Pro picks CGST + SGST or IGST by comparing the vendor’s state with your store’s state. Your store state comes from the GSTIN saved under **Settings → General**. If neither a GSTIN nor a state is set, every bill is treated as same-state, and the **Add purchase** page shows a warning asking you to fix this first.

## Step 1: Add your vendors

A purchase is always recorded against a vendor, so add vendors first.

1. Open **Purchases** and click **Vendors**.
2. Click **Add vendor**.
3. Fill in:
   - **Vendor name** (required).
   - **GSTIN.** GST Pro validates the checksum as you type and shows the registered state, for example "Registered in Maharashtra". Leave it empty for an unregistered vendor.
   - **State.** This appears only when the GSTIN is empty, so GST Pro still knows whether the vendor is in your state.
   - **Email**, **Phone**, **Address** and **Notes** (optional).
4. Click **Add vendor**.

If you leave the GSTIN blank, GST Pro warns that the vendor is treated as unregistered and that GST on their bills can’t be claimed as input tax credit. In the Vendors table, such vendors carry a **No GSTIN** badge.

## Step 2: Record a purchase bill

1. In **Purchases**, click **Add purchase**.
2. Fill in the bill header:
   - **Vendor.**
   - **Bill number,** exactly as printed on the vendor’s bill.
   - **Bill date.**
   - **Purchase type:** Goods, Services or Capital goods.
   - **Input tax credit:** how to treat the GST on this bill (see the table below). This field is hidden for unregistered vendors, since their bills carry no GST.
3. Add **Items.** Each line has a description, optional HSN/SAC, quantity, rate, GST % and cess. The taxable value shows under each line.
4. Optionally switch on **Bill is paid** and add notes.
5. Check the **Summary** card. It shows the taxable value, IGST or CGST/SGST, cess, the bill total, and how much GST is claimable as ITC.
6. Click **Save purchase.**

A banner above the items explains the tax treatment GST Pro picked, for example that the vendor is in another state, so IGST applies.

Example: a packaging vendor in Tamil Nadu bills a Karnataka store ₹20,000 plus 18% GST. GST Pro shows IGST of ₹3,600. Marked **Eligible (claimable)**, the full ₹3,600 lands in 4(A)(5).

### Input tax credit options

| Option | When to use it | GSTR-3B row |
| --- | --- | --- |
| **Eligible (claimable)** | Normal business purchases from a registered vendor | 4(A)(5) All other ITC |
| **Blocked credit (Section 17(5))** | Blocked items such as food, club memberships, gifts or personal use. Pick the reason under **Blocked category**. | 4(B)(1) Permanent reversal |
| **Ineligible: permanent reversal (Rules 38/42/43, other)** | Credit reversed for good, such as the share linked to exempt supplies | 4(B)(1) Permanent reversal |
| **Ineligible now, reclaimable later (Rule 37, goods not received)** | Credit you can’t take yet, such as goods not received or a vendor not paid within 180 days | 4(B)(2) Temporary reversal |

These rows match the GST portal’s [GSTR-3B guide](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm). It puts reversals under Rules 38, 42 and 43 and section 17(5) in 4(B)(1), as permanent. Reversals under Rule 37 and sections 16(2)(b) and 16(2)(c) go in 4(B)(2), and can be reclaimed later in 4(A)(5). For the exempt-supply share, see [Rule 42 common credit reversal](/blog/rule-42-common-credit-reversal).

## The Purchases overview

The **Purchases** page sums up the current month in four cards: total purchases and bill count, GST paid, ITC claimable (with the ineligible amount called out), and vendor count (with the number missing a GSTIN).

Filter chips narrow the bill list to **All**, **ITC eligible**, **Blocked**, **No GSTIN**, **Permanent reversal** or **Reclaimable**. Each row shows the bill, vendor, date, taxable value, GST, total and an ITC status badge. Use the row actions to edit or delete a bill.

## Step 3: Check the ITC summary and export

1. On the **Purchases** page, click **ITC summary**.
2. Use the arrows to move to the month you’re filing.
3. Review the rows, each split into IGST, CGST, SGST and cess:
   - **4(A)(5) All other ITC** (gross, per bills)
   - **4(B)(1) Reversal: permanent**
   - **4(B)(2) Reversal: temporary**
   - **4(C) Net ITC available**
4. Download the files for your CA:
   - **Download ITC summary:** the Table 4 figures as a CSV.
   - **Download purchase register:** every bill of the month with vendor, GSTIN, supply type, taxable value, tax split, total, ITC status and blocked reason.
5. Cross-check the figures against GSTR-2B on the GST portal before filing.

On the portal, 4(C) is 4(A) minus 4(B)(1) and 4(B)(2). Your filed figure also includes rows GST Pro doesn’t record (see below).

## What it doesn’t do

- **No GSTR-2B reconciliation.** GST Pro gives you a summary to compare with GSTR-2B. It doesn’t fetch GSTR-2B or match bills for you.
- **No imports, reverse charge or ISD.** Enter these by hand in rows 4(A)(1) to 4(A)(4) on the portal. See [import of goods](/blog/import-goods-igst-shopify), [reverse charge](/blog/reverse-charge-gst-shopify-sellers) and [ISD](/blog/input-service-distributor-isd-gst).
- **Not part of sales reports.** Purchases don’t flow into GSTR-1 or the sales reports. The ITC summary is a working aid for GSTR-3B.
- **No purchase documents.** GST Pro doesn’t generate purchase numbers or purchase orders, and there’s no PDF or email for a purchase. Exports are CSV.
- **Unique records.** One bill per bill number per vendor. Vendor names and GSTINs must be unique.
- **Locked vendors.** Once a vendor has bills, its GSTIN and state are locked. Create a new vendor if their registration changes. A vendor with bills can’t be deleted until its bills are.
- **Unregistered vendors:** GST % and cess must be 0.

For moving purchase data into your books, see [accounting software for Shopify stores in India](/blog/accounting-software-shopify-india).

## FAQ

### Does GST Pro reconcile my purchases with GSTR-2B?

No. It gives you a month-wise Table 4 summary and a purchase register to cross-check against GSTR-2B yourself, or with your CA.

### Which plan do I need for Purchases?

None in particular. Purchases is available to all stores on the current version of GST Pro (V2).

### Where do blocked credits go in GSTR-3B?

Blocked credit under section 17(5) goes in 4(B)(1), as a permanent reversal.

### What if I haven’t paid a vendor within 180 days?

Mark the bill **Ineligible now, reclaimable later**. It goes in 4(B)(2), and you can reclaim it in 4(A)(5) once you pay.

### Can I record import bills or reverse-charge purchases?

No. Enter those directly in rows 4(A)(1) to 4(A)(4) on the GST portal.

**Next:** [Credit notes and refunds in GST Pro](/blog/gst-pro-credit-notes-refunds).
