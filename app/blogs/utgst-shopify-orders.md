---
title: "UTGST Explained: Shopify Orders to Union Territories"
description: "When does UTGST on invoice copies apply? See which Union Territories use it, why most Shopify orders to Chandigarh carry IGST, and how to label the tax."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "UTGST", "Place of Supply", "Shopify India", "GST Pro"]
keywords: ["utgst on invoice", "utgst applicable states", "utgst or igst", "gst for union territories"]
readingTime: "6 min read"
cover:
    url: "/blog/utgst-shopify-orders.webp"
    alt: "Poster reading “UTGST explained” beside a checklist: Chandigarh – UTGST; Ladakh – UTGST; Delhi – SGST; Puducherry – SGST"
---

You need UTGST on invoice copies only when you’re registered in a Union Territory without its own legislature and you sell within that same territory. If you ship from any State to Chandigarh, Ladakh or the Andamans, the order carries IGST, and UTGST never appears.

So for most Shopify stores, an order to a Union Territory is just another out-of-State order. The confusion comes from Delhi, Puducherry and Jammu and Kashmir, which are Union Territories but use SGST.

**Steps checked against the [UTGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_ut_gst_act/documents/Union_Territory_Goods_And_Services_Tax_Act,_2017_27-March-2020.html), the [IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html), [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), Shopify’s Help Center and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. ships kurtas and bed linen from Bengaluru. In one week she had orders from Chandigarh, Delhi and Leh. Her invoices showed IGST on all three.

Then the Chandigarh buyer wrote to say the bill was wrong. They live in a Union Territory, they said, so it should show CGST and UTGST. Ananya’s bookkeeper half agreed. Should she reissue the invoice?

## Which Union Territories use UTGST?

[Section 2(114) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) lists the Union Territories for GST. Section 2(103) says a “State” includes a Union Territory with a legislature. That splits them like this:

| Place | GST code | Local sale carries |
| --- | --- | --- |
| Chandigarh | 04 | CGST + UTGST |
| Dadra and Nagar Haveli and Daman and Diu | 26 | CGST + UTGST |
| Lakshadweep | 31 | CGST + UTGST |
| Andaman and Nicobar Islands | 35 | CGST + UTGST |
| Ladakh | 38 | CGST + UTGST |
| Delhi | 07 | CGST + SGST |
| Puducherry | 34 | CGST + SGST |
| Jammu and Kashmir | 01 | CGST + SGST |

The Act also lists “other territory” (code 97), which an ordinary delivery shouldn’t need. For every State’s code, see the [GST state code list](/blog/gst-state-code-list).

“Local sale” is the important part of that heading. The table tells you what a seller **in** that place charges a buyer in the same place.

## Why an order to Chandigarh carries IGST

[Section 7 of the UTGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_ut_gst_act/documents/Union_Territory_Goods_And_Services_Tax_Act,_2017_27-March-2020.html) charges UTGST on **intra-State** supplies only. Two sections of the IGST Act decide what counts:

- **[Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section8_v1.00.html):** seller and place of supply in the same State or the same Union Territory is an intra-State supply.
- **[Section 7](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html):** two different States, two different Union Territories, or a State and a Union Territory is an inter-State supply.

Ananya is in Karnataka and the kurta goes to Chandigarh. That’s a State and a Union Territory, so it’s inter-State and IGST applies.

### Six orders, side by side

Each uses a ₹1,000 taxable value and an illustrative 5% rate.

| Seller | Delivered to | Tax on the invoice |
| --- | --- | --- |
| Karnataka | Chandigarh | IGST ₹50 |
| Karnataka | Delhi | IGST ₹50 |
| Karnataka | Bengaluru | CGST ₹25 + SGST ₹25 |
| Chandigarh | Chandigarh | CGST ₹25 + UTGST ₹25 |
| Chandigarh | Ladakh | IGST ₹50 |
| Delhi | Delhi | CGST ₹25 + SGST ₹25 |

The buyer pays ₹1,050 every time. Only the heads change.

Chandigarh to Mohali or Panchkula is a trap for local sellers. They’re minutes away but in Punjab and Haryana, so those orders carry IGST.

What if the buyer collects the parcel from your shop, or the bill goes to one place and the parcel to another? See [store pickup orders](/blog/gst-store-pickup-orders-shopify) and our full guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained).

## How to show UTGST on invoice copies

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for two things here:

- **Clause (l):** the rate of tax, naming central tax, State tax, integrated tax, **Union territory tax** or cess.
- **Clause (m):** the amount of tax, under the same names.

It lists State tax and Union territory tax separately. So a Chandigarh seller’s local invoice should say UTGST, not SGST. The amount is the same, but the name is a different tax under a different Act.

For an inter-State sale, clause (n) also asks for the place of supply with the State’s name. Ananya’s invoice should read “Chandigarh” there.

In GSTR-1 you won’t choose between them. The portal’s [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) shows one combined **State/UT Tax** field.

## If your store is registered in a UTGST territory

### Set the tax in Shopify

[Shopify’s India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) doesn’t mention UTGST. It explains how to set a home State, and you can apply the same pattern:

1. In **Settings > Taxes and duties**, open India.
2. Set the country tax to your CGST half, such as 2.5%.
3. For your own territory, set the other half, name the tax UTGST and choose **added to** the federal tax.
4. For every other State and territory, set the full rate, name it IGST and choose **instead of** the federal tax.

Shopify’s defaults treat Karnataka as home, so change that row too. If local orders still show the wrong head, see [why Shopify shows IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify).

### Label it in GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use on the Indian stores our agency runs. It compares your State with the place of supply and prints CGST + SGST or IGST.

Its docs don’t describe a separate UTGST setting. They do document a way to rename the heading:

1. Go to **Templates**, open **Invoice** and click **Customize**.
2. Open **Line Items** and find **Tax Split Labels**.
3. Change the SGST heading to **UTGST** and save.
4. Preview one local order and one out-of-State order.

This [template setting](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) renames a printed heading. GST Pro’s docs still call the figure SGST in its reports. Check the credit note template and the totals section for the same label. If you invoice from a State as well as a Union Territory, one renamed template would print the wrong word on the State’s invoices, so ask your CA before changing it.

**Selling from a State, like Ananya? Change nothing.** You should never see UTGST on your own sales invoices.

## What to ask your CA

- Is our local tax head UTGST or SGST, given where we’re registered?
- Do past local invoices with the wrong label need correcting?
- If the wrong tax was charged, not only the wrong label, how should we fix it?

The last one matters most. A wrong label and a wrong tax head are different problems.

## How Ananya handles it now

She didn’t reissue the invoice. She checked three things: her GSTIN starts with 29 for Karnataka, the parcel went to Chandigarh, and the place of supply said so. IGST was the right head.

Her reply is now a saved answer: “We’re registered in Karnataka and shipped to Chandigarh, so this is an inter-State sale and carries IGST. UTGST applies when the seller is in Chandigarh too.” She also put the eight-row table in her bookkeeper’s folder.

## FAQ

### Is UTGST charged in Delhi?

No. Delhi has a legislature, so GST law treats it as a State. A Delhi seller’s local sale carries CGST and SGST.

### Is UTGST the same amount as SGST?

It fills the same place: half of the total rate, next to CGST. The tax goes under a different name and Act.

### Do I charge UTGST when shipping from Karnataka to Ladakh?

No. A sale from a State to a Union Territory is inter-State, so it carries IGST.

### Can UTGST and SGST appear on the same invoice?

A single sale is either local or inter-State, and a local sale has one or the other. If you see both, check the tax setup.

### Does a buyer in Chandigarh lose input credit if I charge IGST?

IGST is the correct tax on an inter-State purchase. A registered buyer should check their claim with their own CA.

**Related:** [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [GST State Code List, and Fixing “POS Code Is Invalid”](/blog/gst-state-code-list) · [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify) · [Store Pickup Orders on Shopify: Which GST Applies?](/blog/gst-store-pickup-orders-shopify)
