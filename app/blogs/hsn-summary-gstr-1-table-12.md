---
title: "HSN Summary in GSTR-1: Fill Table 12 for B2B and B2C"
description: "HSN summary in GSTR-1, step by step: fill Table 12’s B2B and B2C tabs from Shopify orders, use the right HSN digits and units, and fix totals that don’t match."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GSTR-1", "HSN Codes", "Shopify India", "GST Pro"]
keywords: ["hsn summary gstr 1", "table 12 gstr 1 b2b b2c", "hsn summary b2c mandatory", "gstr 1 hsn wise summary shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/hsn-summary-gstr-1-table-12.webp"
    alt: "Poster reading “HSN summary table 12” beside a checklist: tab 1 – B2B; tab 2 – B2C; digits – by turnover; totals – match them"
---

The HSN summary in GSTR-1 is Table 12: your month’s sales added up by HSN code, unit and tax rate. Since the May 2025 return it has two tabs, so you total sales to buyers with a GSTIN under **B2B Supplies** and everything else under **B2C Supplies**.

Use at least 4-digit codes if last year’s turnover was up to ₹5 crore, and 6-digit codes above that. You pick each code from the portal’s dropdown.

**Steps checked against the [GSTN advisory on Table 12](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf), the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, sells mostly to consumers, plus a few boutiques with GSTINs. When her regular bookkeeper went on leave, she tried Table 12 herself. She put every sale in the tab that opened first, which was B2B. The portal warned that her B2B values didn’t match, and her B2C tab was empty.

She also found a ₹6,000 gap between Table 12 and her sales. It turned out to be shipping.

## Which sales go in which tab?

The advisory lists the GSTR-1 tables each tab is checked against. These are the main ones for a store:

| Tab | Your Shopify sales | GSTR-1 tables it’s checked against |
| --- | --- | --- |
| **B2B Supplies** | Orders with a buyer GSTIN, SEZ supplies, deemed exports | 4A, 4B, 6B, 6C, exempt sales to registered buyers in 8, registered credit notes in 9B |
| **B2C Supplies** | Consumer orders, large and small, and exports | 5A, 6A, 7A, 7B, exempt sales to unregistered buyers in 8, unregistered credit notes in 9B |

Exports sit in the B2C tab, which surprises many sellers.

## Is the B2C tab mandatory?

The two official sources give you this:

- **B2B tab:** if you have B2B sales in other tables, you can’t leave it empty. The manual says the portal stops you from generating the summary.
- **B2C tab:** the April 2025 advisory says the field “is not mandatory for B2C” and can be left empty. The manual says you’ll see a warning if you have B2C sales and leave it blank.

Those are portal checks, not permission to skip. The same advisory says reporting HSN in Table 12 is mandatory under [Notification 78/2020](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf). That notification lets sellers up to ₹5 crore leave HSN off **invoices** to unregistered buyers. It doesn’t mention the return.

## HSN digits by turnover

| Aggregate turnover last financial year | Minimum digits |
| --- | --- |
| Up to ₹5 crore | 4 |
| Above ₹5 crore | 6 |

Two traps:

- **You can’t type a code that isn’t in the list.** Manual entry was allowed before May 2025. Now an invalid code stops you.
- **Don’t cut an 8-digit code to 6.** An older [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/advisoryonhsnandgstr1.pdf) says a shortened code may not exist in the tariff at that level. Check it in the [HSN search](https://services.gst.gov.in/services/searchhsnsac).

## What each row needs

One row per combination of **HSN, UQC and rate**. The portal won’t accept the same three twice in a tab. So T-shirts at two tax rates need two rows.

- **HSN:** from the dropdown. The description fills itself in.
- **UQC:** the Unique Quantity Code, or unit. The [official code list](https://einvoice1.gst.gov.in/Others/MasterCodes) includes PCS (pieces), SET (sets), PRS (pairs) and NOS (numbers). Pick one unit per product type and keep it every month.
- **Total quantity, rate and total taxable value.**
- **Tax:** IGST, CGST, SGST and cess. One row can hold both IGST and CGST + SGST sales, because the row isn’t split by State.

## Fill the HSN summary in GSTR-1

1. Log in to the GST portal and open GSTR-1 for the period.
2. Click the **HSN-wise summary of outward supplies** tile. The **B2B Supplies** tab opens first.
3. In the **HSN** field, type at least two digits and pick the code.
4. Choose the **UQC**, enter the quantity and taxable value, and choose the **Rate**.
5. Enter the tax amounts and click **Add**.
6. Repeat for each row, then click **Save** and check **Processed Records**.
7. Open the **B2C Supplies** tab and do the same.
8. Generate the summary and read any warning before you go further.

If you use e-invoicing, **Import HSN Data from e-Invoices** can fill in rows. It overwrites what’s already in the table, so import first and add your own rows after.

## Build it from Shopify orders

Shopify’s [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) lists each line item’s name, price and SKU, but the help page shows no HSN column. To do it by hand:

1. Export the month’s orders.
2. Make a second sheet with SKU, HSN, UQC and GST rate.
3. Look up the HSN, unit and rate for each line by SKU.
4. Mark each order B2B or B2C by whether it has a GSTIN.
5. Work out taxable value after discounts and without GST.
6. Take off returned quantities and values.
7. Pivot by B2B or B2C, then HSN, UQC and rate.

Here’s a small B2C example with an illustrative 5% rate:

| HSN | UQC | Qty | Rate | Taxable value | Total tax |
| --- | --- | --- | --- | --- | --- |
| 6109 (T-shirts) | PCS | 120 | 5% | ₹60,000 | ₹3,000 |
| 6302 (bed linen) | SET | 40 | 5% | ₹80,000 | ₹4,000 |
| 996812 (shipping) | Ask your CA | | 5% | ₹6,000 | ₹300 |
| **Total** | | | | **₹1,46,000** | **₹7,300** |

## Why Table 12 doesn’t match your other tables

The portal compares the totals and warns you if they differ. The advisory says you can still file while the check is in warning mode. Find the reason anyway. Common ones:

- **Shipping was left out.** Delivery charges are part of your sales in the other tables. Decide with your CA whether they go under the goods’ HSN or a service code such as 996812.
- **Exempt or nil-rated items.** They’re reported in Table 8, not Table 7, so B2CS alone will be lower than the B2C tab.
- **Credit notes.** Table 9B is part of the check and small B2C refunds are netted in Table 7. If your HSN sheet counts gross sales, it’ll be too high.
- **Tax-inclusive prices.** The table wants taxable value, not the price the customer paid.
- **A buyer’s GSTIN was added late.** The order may be B2B in one file and B2C in the other.

To check, add Tables 5, 6A, 7 and unregistered Table 8, less unregistered credit notes. That should equal the B2C tab.

## Get both summaries from GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) has a separate HSN report for each tab. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Reports need the Startup plan or above.

1. In **Products & HSN → Products**, open **With Missing HSN’s** and fix anything listed. [Reports use the HSN](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) each product has when you generate them.
2. Go to **Reports & Filing → Generate GST Reports**.
3. Generate **HSN-wise summary of outward supplies (B2B)** for the month.
4. Generate **HSN-wise summary of outward supplies (B2C)** for the same dates.
5. Enter the figures in the matching tabs, on the portal or in the [Offline Tool’s HSN section](https://docs.gstproindia.com/docs/gstr-1-offline-csv-files-6055ebed-2bcf-4b63-a27c-465290c90a2c).

If you file monthly, [Automatic Filing](/blog/gst-pro-push-gstr1-gst-portal) includes Table 12 in the draft it saves to the portal. It doesn’t build nil-rated and exempt supplies or Table 13, so add those on the portal. Shipping is reported under **996812** unless you change **Shipping HSN Code** in **Settings → Taxes**.

## What to ask your CA

Ask whether to fill the B2C tab every month, which HSN and unit to use for shipping, and which UQC suits each product type.

## How Ananya handles it now

Ananya moved her consumer sales to the B2C tab and left only the boutique orders in B2B. Her CA told her to show shipping as its own row, which closed the ₹6,000 gap.

She keeps a one-page sheet of each product type’s HSN, unit and rate. On the first of each month, she clears missing HSN codes, generates both HSN reports and compares their totals with the B2B and B2C reports before the CA sees them.

For the shipping row, see [which SAC code to use for shipping](/blog/shipping-sac-code-gst-invoice).

Not sure which unit to report? See [UQC codes for common products](/blog/gst-uqc-unit-codes-shopify).

## FAQ

### Is the HSN summary mandatory for B2C sales?

The GSTN advisory says the B2C field isn’t mandatory on the portal, and leaving it blank brings a warning. Ask your CA whether to rely on that, because the notification on HSN digits doesn’t exempt B2C sales from the return.

### Can I leave the B2B tab empty?

Only if you had no B2B sales in the other tables.

### Can I file if Table 12 doesn’t match the other tables?

The advisory says mismatches bring a warning only and you can still file.

### Where do export orders go in Table 12?

In the B2C Supplies tab. The advisory checks Table 6A, exports, against the B2C values.

**Related:** [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [File GSTR-1 B2B from Shopify with the Offline Tool](/blog/gstr1-b2b-offline-tool-shopify) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [B2CL vs B2CS in GSTR-1 for Shopify Orders](/blog/b2cl-b2cs-gstr1-shopify)
