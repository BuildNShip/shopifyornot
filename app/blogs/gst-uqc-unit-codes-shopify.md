---
title: "UQC Codes in GST: Which Unit Fits Your Products?"
description: "UQC code in GST explained for Shopify sellers: the common unit codes, which one fits kurtas, fabric, shoes and hampers, and what quantity to report for packs."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "UQC", "GSTR-1", "HSN Codes", "Shopify India"]
keywords: ["uqc code in gst", "uqc full form in gst", "uqc list for gstr 1", "unit quantity code pcs nos mtr"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-uqc-unit-codes-shopify.webp"
    alt: "Poster reading “Which GST unit code?” beside a checklist: kurta – PCS; fabric – MTR; shoes – PRS; hamper – set"
---

A UQC code in GST is a three-letter Unique Quantity Code that says what your quantity is counted in: PCS for pieces, MTR for metres, PRS for pairs. Use PCS for most clothing, MTR for fabric sold by length, PRS for shoes and SET for sets, then keep the same code for that product every month.

The quantity beside it has to be in the same unit, and Shopify only counts how many of a variant you sold.

**Steps checked against the [e-invoice portal’s master codes](https://einvoice1.gst.gov.in/Others/MasterCodes), the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, started selling her kurta cotton as fabric, in 2-metre and 5-metre cuts. In the first month she sold three 2-metre cuts and two 5-metre cuts.

Her bookkeeper put 5 in the quantity column and MTR beside it, because five is what Shopify showed. That says she sold 5 metres of cloth. She had sold 16.

## Where you’ll meet the unit code

- **On the invoice.** Rule 46(i) of the [CGST Rules](https://cbic-gst.gov.in/pdf/24092021-CGST-Rules-2017-Part-A-Rules.pdf) asks for the quantity of goods and the “unit or Unique Quantity Code thereof”.
- **In GSTR-1, Table 12.** The HSN summary has a UQC dropdown. The portal accepts each combination of HSN, UQC and rate only once per tab.
- **On an e-invoice.** Quantity and unit are [mandatory for goods and optional for services](https://einv-apisandbox.nic.in/version1.03/generate-irn.html), and the unit must come from the master list.

Our [HSN summary guide](/blog/hsn-summary-gstr-1-table-12) shows how to fill in the rest of the Table 12 row.

## Common UQC codes

These are from the e-invoice portal’s list, which has 45 codes. The spelling matters: it’s KGS, not KG.

| Code | Official description | Suits |
| --- | --- | --- |
| PCS | Pieces | Kurtas, T-shirts, bags, mugs |
| NOS | Numbers | Items you count one by one |
| UNT | Units | The same, if your accountant prefers it |
| SET | Sets | Bed linen sets, hampers sold as one |
| PRS | Pairs | Shoes, socks, earrings |
| PAC | Packs | Sealed multi-packs |
| BOX | Box | Goods sold by the box |
| DOZ | Dozens | Goods priced by the dozen |
| MTR | Meters | Fabric, ribbon, lace |
| GMS | Grammes | Tea, spices, small weights |
| KGS | Kilograms | Goods sold by the kilo |
| MLT | Mililitre | Small bottles sold by volume |
| LTR | Litres | Oils and cleaners |
| BTL | Bottles | Bottles counted, not measured |
| ROL | Rolls | Wrapping paper, tape |
| OTH | Others | Nothing else fits |

The “Suits” column is ours; the portal doesn’t say which product takes which. In GSTR-1, pick from the dropdown the portal shows you.

**PCS, NOS or UNT?** The list doesn’t explain the difference. Any of them describes a countable item, so pick one with your CA and don’t mix them. Mixing splits one product into two rows.

## Which UQC code in GST fits your product?

Ask two questions.

1. **What does your price refer to?** If you price a cut at ₹X per metre, MTR is natural. If you price one kurta, use PCS.
2. **Can the buyer split it?** A duvet cover with two pillow covers at one price is one SET. Three separate items in one order are three PCS.

### Is a pack of two one or two?

Either can work, as long as the number and the code agree.

| You sell | Report as | Or as |
| --- | --- | --- |
| 10 packs of 2 T-shirts | 20 PCS | 10 PAC |
| 10 pairs of socks | 10 PRS | |
| 4 packs, each with 3 pairs of socks | 12 PRS | 4 PAC |
| 6 festive hampers | 6 SET | |

What doesn’t work is 10 PCS for ten packs of two. That says ten T-shirts left the shop.

We’d choose PCS for a T-shirt multi-pack, because single T-shirts share the same HSN. One unit keeps them in one row if the rate matches. For what rate a mixed hamper carries, see [GST on bundles and gift hampers](/blog/gst-bundles-gift-hampers-shopify).

## Turn Shopify’s count into the right quantity

Shopify’s [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) has a **Lineitem quantity** column. It counts the product or variant sold, so three 2-metre cuts show as 3.

| Variant | Shopify quantity | Metres each | Quantity to report |
| --- | --- | --- | --- |
| Kurta cotton, 2 m | 3 | 2 | 6 |
| Kurta cotton, 5 m | 2 | 5 | 10 |
| **Total** | **5** | | **16 MTR** |

To do it for every order:

1. Make a sheet called **Units** with three columns: SKU, UQC and units per item. A kurta is PCS and 1. A 5-metre cut is MTR and 5.
2. Give every variant its own SKU, so each length can be looked up.
3. Export the month’s orders and open the file in Excel.
4. Add a column that multiplies the line quantity by the units per item. If the SKU is in A2 and the quantity in B2: `=B2*XLOOKUP(A2,Units!A:A,Units!C:C)`.
5. Take off returned items in the same unit. One returned 2-metre cut is minus 2, not minus 1.
6. Total by HSN, UQC and rate.

### Keep the unit price in step

If an invoice line says 6 MTR, the unit price has to be per metre. An e-invoice checks that quantity times unit price gives the line amount, as covered in [e-invoice errors](/blog/gst-pro-e-invoice-errors). Three cuts at ₹700 each can be 3 PCS at ₹700 or 6 MTR at ₹350. Both come to ₹2,100. 6 MTR at ₹700 doesn’t.

So decide with your CA before you change anything on B2B invoices. Keeping cuts as PCS on both the invoice and the return is simpler, if they’re happy with it.

## What about shipping and other services?

There’s no NA code in the e-invoice list. For the annual return, the [GSTR-9 manual](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr9.htm) says OTH-Others may be selected for services, with a total quantity of zero. The GSTR-1 manual doesn’t give a rule for services in Table 12, so ask your CA whether to follow the same approach there. Our post on [SAC codes for shipping](/blog/shipping-sac-code-gst-invoice) covers the code itself.

## What does GST Pro use?

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build. We’re a Shopify agency and use it across the Indian stores we run.

It has [separate HSN reports for B2B and B2C](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0), on the Startup plan and above. The documentation doesn’t describe a setting for choosing a UQC per product, or for turning a 2-metre variant into metres. So open the HSN report before you file and check which unit and quantity each row shows. If you need metres, convert those rows with the sheet above.

## If the portal rejects your unit

On an e-invoice, two [error codes](https://einvoice1.gst.gov.in/others/geterrorcodes/INV) point here:

- **2177:** the unit isn’t in the master list. If yours isn’t listed, the portal says to convert it to one that is.
- **2239:** a line was sent with no unit.

## What to ask your CA

1. Which code should each of our product types use?
2. Should fabric cuts be reported in metres or pieces?
3. What unit and quantity go on the shipping row?
4. If past returns used the wrong quantity, what needs correcting?

## How Ananya handles it now

Her CA wanted fabric in metres, so the first month’s row became 16 MTR. The taxable value and tax didn’t move, because only the quantity was wrong.

She added a units column to the HSN sheet her bookkeeper already kept: kurtas and T-shirts PCS, bed linen SET, fabric MTR with the metres per cut. New products don’t go live until that row is filled in. Each month, the fabric quantity is checked against the metres cut from the rolls.

## FAQ

### What is the full form of UQC in GST?

Unique Quantity Code. The e-invoice pages also call it the Unit Quantity Code.

### Should I use PCS or NOS for clothing?

Both are on the list, and we found no official rule that prefers one for clothing. PCS reads naturally for garments. Use one of them throughout.

### Which UQC is used for services?

The GSTR-9 manual allows OTH-Others with zero quantity. On e-invoices, unit and quantity are optional for services.

### Can one HSN have two different units?

Yes. The portal treats HSN, UQC and rate as one combination, so a different unit makes a separate row.

**Related:** [HSN Summary in GSTR-1: Fill Table 12 for B2B and B2C](/blog/hsn-summary-gstr-1-table-12) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors)
