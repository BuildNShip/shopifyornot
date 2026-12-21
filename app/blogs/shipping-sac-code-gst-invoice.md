---
title: "SAC Code for Shipping on a GST Invoice: What to Use"
description: "Which SAC code for shipping charges goes on a GST invoice: 996812, a 9965 code or your product’s HSN? What the official list says, and what to ask your CA."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "SAC Code", "Shipping", "HSN Codes", "GST Pro"]
keywords: ["sac code for shipping charges", "996812 sac code", "hsn code for delivery charges", "sac code for courier charges"]
readingTime: "7 min read"
cover:
    url: "/blog/shipping-sac-code-gst-invoice.webp"
    alt: "Poster reading “SAC code for shipping” beside a checklist: product – HSN; shipping – SAC?; rate – check; table 12 – must match"
---

The SAC code for shipping charges that many online sellers use is **996812**, courier services. But when you charge shipping as part of selling goods, the law generally treats the whole order as a supply of the goods, so some accountants put shipping under the product’s HSN code instead. We found no official source that settles which one to report, so pick one with your CA and use it every month.

The code doesn’t decide the tax rate. On a normal order, shipping takes the rate of the goods, whichever code sits beside it.

**Steps checked against [section 2](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) and [section 8 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html), the GST Council’s [list of service codes](https://gstcouncil.gov.in/sites/default/files/2024-02/scheme_of_classification_of_services_amended.pdf) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

A Coimbatore boutique ordered ₹10,000 of bedsheets from Ananya Rao’s Saanjh Cotton Co. in Bengaluru, plus ₹200 for delivery, both before GST. The boutique’s accountant wrote back: “Bedsheets show an HSN code. Delivery shows nothing. Which SAC?”

Her bookkeeper said 9965, because it means goods transport. A friend’s store uses 996812. Her CA’s junior said neither, it’s all bed linen. Three answers for one ₹200 line.

## HSN, SAC and why shipping confuses people

HSN codes are for goods. SAC codes are for services and start with 99. [Rule 46(g)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the “code for goods or services” on a tax invoice.

Delivery on its own is a service. Delivery that comes with a parcel you’ve sold is part of selling the parcel. That’s where the two readings start.

## What the official codes mean

These are the ones sellers mix up:

| Code | Official description | Who it describes |
| --- | --- | --- |
| **9965** | Goods transport services | The heading for moving goods by road, rail, water or air |
| **996511** | Road transport services of goods | Businesses that transport goods by road |
| **996791** | Goods transport agency services for road transport | Transporters working as a goods transport agency (GTA) |
| **9968** | Postal and courier services | The heading for post, courier and local delivery |
| **996812** | Courier services | Couriers moving letters, parcels and packages |
| **996813** | Local delivery services | Local delivery of items |

The [explanatory notes](https://gstcouncil.gov.in/sites/default/files/2024-02/explanatory_notes_01oct19.pdf) to the list help with 9965. They say the road transport code, 996511, doesn’t include courier delivery or local delivery, and point to 996812 and 996813 for those. So for small parcels sent by courier, 996812 is the closer match.

If you open the notes, you’ll see the courier entry itself printed as 996802. The code list, and the notes’ own cross-references, use 996812.

Notice the last column. All of these describe what the *transporter* sells. Your courier uses them to bill you. You sell bedsheets, and that’s why the second reading exists.

## SAC code for shipping charges: the two readings

**Reading 1: the shipping goes with the goods.** [Section 2(30)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) gives this as its own example of a composite supply: goods packed and transported with insurance, where the goods are the principal supply. Section 8(a) then says a composite supply is treated “as a supply of such principal supply”. Follow that through and the ₹200 is part of a bedsheet sale, under the bedsheets’ HSN.

**Reading 2: the shipping gets its own line and code.** The invoice shows a separate charge, for something that has a service code. Listing it under 996812 makes the amount easy to trace, on the invoice and in the return.

Neither section says which code to print beside a separate shipping line, and we didn’t find an answer in Rule 46, the code list or its notes either.

What isn’t in doubt is the value. [Section 15(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) includes amounts you charge for anything done in respect of the supply, at or before delivery. So shipping is taxed and reported either way.

## Does the code change the GST rate?

Not on a composite supply. The rate follows the goods, so ₹200 of delivery on a 5% order is taxed at 5%, even with a courier code beside it.

Don’t look up 996812, find a courier’s rate and charge that. That rate is for a courier selling courier services. For orders with two rates, and for free shipping, see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## How it looks in GSTR-1 Table 12

The choice shows up most in the HSN summary. Here’s the boutique’s order both ways, at an illustrative 5%:

| Method | Row | Taxable value | GST at 5% |
| --- | --- | --- | --- |
| **Goods’ HSN** | 6302 (bed linen) | ₹10,200 | ₹510 |
| **Separate code** | 6302 (bed linen) | ₹10,000 | ₹500 |
| | 996812 (shipping) | ₹200 | ₹10 |
| | **Total** | **₹10,200** | **₹510** |

The tax is the same. Only the rows differ. What causes trouble is leaving the ₹200 out: Table 12 then won’t match your other tables, and [the portal checks them against each other](/blog/hsn-summary-gstr-1-table-12).

The [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf) on Table 12 says 4-digit codes are needed for goods and services if last year’s turnover was up to ₹5 crore, and 6-digit codes above that. You pick from the portal’s list, so check that your code is there.

## Do you need to print the code on the invoice?

- **Buyers without a GSTIN:** a store with turnover up to ₹5 crore last year [may leave HSN codes off these invoices](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf).
- **Buyers with a GSTIN:** codes are needed. If their accountant wants one beside shipping, tell them which method you use.

## Set the shipping code in GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) uses reading 2 by default. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

1. Go to **Settings → Taxes** and scroll to **Shipping Taxes**.
2. Check **Shipping HSN Code**. It starts as **996812**. The [docs](https://docs.gstproindia.com/docs/gst-on-shipping-charges-fd2199c9-ecd1-44b0-9612-2a89e7cc36b8) say to change it only if your CA asks.
3. Check the rate too. **Automatic Shipping GST** uses the highest rate among the items on the order.
4. Click **Save**.

Two limits to know:

- **It’s one code for the whole store.** If you sell under several HSNs and your CA prefers reading 1, a single field can’t follow each order’s product. You’d move the shipping amount to the right rows before filing.
- **The docs describe it as the code for reports.** They don’t say it prints next to shipping on the invoice. If a buyer wants to see it, print one invoice and check. On a paid plan, you can ask GST Pro AI to add it to the shipping line.

The change applies to reports you generate from then on, including reports for past months. Don’t switch in the middle of a year without telling your CA.

## What to ask your CA

1. Do you want shipping under the goods’ HSN or as a separate row?
2. If separate, is 996812 right for us? What about parcels our own staff deliver?
3. Which unit (UQC) should the shipping row carry?
4. How should we treat orders with two GST rates?

## How Ananya handles it now

Her CA chose the separate row with 996812, since Ananya’s reports already used it and every parcel goes by courier. She told the boutique’s accountant the code and the rate, 5%, and had the code added beside the shipping line on her invoice.

She wrote the decision down with the date, so the next bookkeeper doesn’t reopen it. When she files, she checks that the 996812 row equals the shipping collected in Shopify that month, less GST.

## FAQ

### What is the SAC code for courier charges?

996812, listed as courier services under heading 9968, postal and courier services.

### Is 9965 or 9968 right for shipping charges?

9965 covers goods transport, such as moving goods by road. 9968 covers post and courier. The official notes send courier delivery to 996812. For shipping you charge on your own goods, ask your CA whether to use a service code at all.

### Is GST on shipping always 18%?

No. When you sell goods and charge for delivering them, the delivery usually takes the rate of the goods.

### Do I need a SAC code if shipping is free?

There’s no shipping charge on the invoice, so there’s no line to put a code on.

### What if I used a different code last month?

If the value and tax were right, only the row was different. Ask your CA whether to correct it, then use one method from now on.

**Related:** [GST on Shipping Charges for Shopify Stores in India](/blog/gst-on-shipping-charges-shopify) · [HSN Summary in GSTR-1: Fill Table 12 for B2B and B2C](/blog/hsn-summary-gstr-1-table-12) · [GST on COD Fees, Gift Wrap and Other Order Charges](/blog/gst-on-extra-charges-shopify) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products)
