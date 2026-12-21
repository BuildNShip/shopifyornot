---
title: "CGST, SGST and IGST: How GST Splits on Your Orders"
description: "GST bifurcation explained: when an order carries CGST and SGST, when it carries IGST, how place of supply and UTGST work, with examples for Shopify sellers."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "GST Pro"]
keywords: ["gst bifurcation", "cgst sgst igst", "place of supply", "utgst"]
readingTime: "8 min read"
cover:
    url: "/blog/cgst-sgst-igst-explained.webp"
    alt: "Poster-style cover: when an order carries CGST and SGST, IGST or UTGST"
---

An order billed to Bengaluru but shipped to Kerala, and a wholesale order from Pune: Ananya had to pick the tax for each. GST bifurcation depends on one question: is the sale within your State or across a State border? A sale within your State carries CGST plus SGST (or UTGST) in equal halves, a sale to another State carries a single IGST, and the place of supply decides which side of that line an order falls on.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. One morning, a prepaid kurta order came in with a Bengaluru billing address and delivery to the customer’s mother in Kerala. A boutique in Pune, Maharashtra, also placed a wholesale bed linen order with its GSTIN.

Her CA files her returns, but she wanted to understand the split first. Does a Bengaluru billing address make the first order local? Does the Pune order carry CGST and SGST, or IGST?

## What are CGST, SGST, UTGST and IGST?

| Tax | Charged on | Goes to |
| --- | --- | --- |
| **CGST** (Central GST) | Intra-state supplies | Central government |
| **SGST** (State GST) | Intra-state supplies, alongside CGST | The State |
| **UTGST** (Union Territory GST) | Intra-UT supplies in certain Union Territories, in place of SGST | The Union Territory |
| **IGST** (Integrated GST) | Inter-state supplies, imports and exports | Central government |

The total rate is the same either way. An intra-state sale splits the rate into two equal halves, while an inter-state sale charges the full rate as IGST. For the rate on a particular product, use the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

## Is an order local or out-of-state?

The [IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html) compares two places:

- **Same State or same Union Territory** as your location: an intra-state supply ([Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section8_v1.00.html)), so CGST + SGST or UTGST.
- **Two different States**, two different UTs, or a State and a UT: an inter-state supply ([Section 7](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html)), so IGST.

Your side of the comparison is the State or UT of the registration you sell from. For Ananya that’s Karnataka, including orders packed at her godown outside Bengaluru. The harder half is the place of supply.

## Does the billing address or the delivery address decide?

For goods that move, [Section 10(1)(a) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) sets the place of supply where the movement ends for delivery to the buyer.

For sales to unregistered buyers, which is most Shopify orders, Section 10(1)(ca) applies from October 1, 2023. The place of supply is the buyer’s address recorded on the invoice, or your own location if no address is recorded. Recording just the buyer’s State counts as recording the address.

[CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf) settles the common e-commerce case, Ananya’s Kerala order included. Where the billing address and delivery address on the invoice differ, the **delivery address** decides the place of supply. The supplier may record the delivery address as the buyer’s address on the invoice.

So, for B2C orders: put the delivery address, or at least the delivery State, on every invoice.

## How the split works on Ananya’s orders

Assume an 18% rate, for illustration only.

Example: Saanjh, in Karnataka, ships a ₹1,000 (taxable value) order to a customer in Mysuru, Karnataka.

| Head | Rate | Amount |
| --- | --- | --- |
| CGST | 9% | ₹90 |
| SGST | 9% | ₹90 |
| **Total GST** | 18% | ₹180 |

Example: Saanjh ships the same order to a customer in Kochi, Kerala.

| Head | Rate | Amount |
| --- | --- | --- |
| IGST | 18% | ₹180 |

The customer pays the same either way; only the head changes.

Example: the kurta order, with a billing address in Karnataka and delivery to Kerala, and the invoice shows both addresses. Under Circular 209, the delivery address decides, so the place of supply is Kerala and Saanjh charges IGST, not CGST + SGST.

Example: the Pune boutique is a registered buyer, and the bed linen is delivered to its shop in Pune. The movement ends in Maharashtra, so on a ₹10,000 taxable value it carries IGST of ₹1,800. Bill-to/ship-to wholesale orders go to her CA.

## Where does UTGST apply?

The [UTGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_ut_gst_act/documents/Union_Territory_Goods_And_Services_Tax_Act,_2017_27-March-2020.html) extends to:

- the Andaman and Nicobar Islands;
- Lakshadweep;
- Dadra and Nagar Haveli and Daman and Diu;
- Ladakh;
- Chandigarh;
- “other territory”.

Delhi, Puducherry and Jammu and Kashmir have their own legislatures. The [CGST Act’s definition of “State”](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) includes a Union Territory with a legislature, so those three use SGST, not UTGST.

UTGST only arises for a seller registered in one of the UTs listed above, selling within that same UT. Ananya is registered in Karnataka, so a kurta order from her to Chandigarh is inter-state and carries IGST.

## What about exports?

Saanjh ships within India today, but a supply where you’re in India and the place of supply is outside India is treated as inter-state under [Section 7(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html). Exports are also **zero-rated** under [Section 16 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html). You either export under a bond or letter of undertaking without paying IGST, or pay IGST and claim a refund. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

## Which ledger does each tax go to?

Ananya’s bookkeeper keeps each head separate: output CGST, output SGST (or UTGST) and output IGST, and the same for input tax credit. [Section 49(5) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html) fixes how credit can be used:

- **IGST credit** pays IGST first, then CGST and SGST/UTGST.
- **CGST credit** pays CGST, then IGST. It can’t pay SGST or UTGST.
- **SGST or UTGST credit** pays SGST or UTGST, then IGST. It can’t pay CGST.

Rule 88A adds that IGST credit must be used up before CGST or SGST credit, as [CBIC Circular 98/17/2019-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular-98-17-2019-gst.pdf) explains. Our [GST journal entries guide](/blog/gst-journal-entries-shopify) walks through the month-end set-off.

## What could go wrong in her Shopify setup?

- **Wrong home State in the tax set-up:** if your store’s tax settings treat the wrong State as home, every local order gets IGST and every out-of-state order gets CGST + SGST. Check this first.
- **Billing State used instead of delivery State:** for goods, the delivery address on the invoice decides. Make sure your invoice shows it, and that the split matches it.
- **Charging local tax on a second warehouse’s orders:** if you ship from a warehouse registered in another State, the comparison starts from that warehouse’s State and registration.

## How Ananya handles it on Shopify

Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) explains the split in the same terms. Sales within your State pay CGST and SGST; sales outside it pay IGST. What Ananya took from it:

- Shopify sets default rates as a starting point, and you’re expected to update them for your business.
- You can’t set multiple tax line items in Shopify. Instead, she set up taxes so that Karnataka sales charge the sum of SGST and CGST.
- In Shopify’s example, other States are set to charge IGST instead of the federal tax.
- Shopify doesn’t create a GST-compliant bill or file returns.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) fills that gap. It creates a GST invoice for every order, with CGST+SGST or IGST split by place of supply. The settings she checked:

- **Shipping GST:** set in the app. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).
- **Exports:** turn on zero GST for international orders.
- **Reports:** each month she sends her CA the **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** from **Reports & Filing** (**Reports** on older versions), with totals by head. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

After setup, she placed a test order to Karnataka and one to another State, and checked that the first showed CGST + SGST and the second IGST. If you sell the same way, run that two-order test before trusting the split.

## Good to know

- **B2B buyers:** for a registered buyer, the place of supply still follows the movement of goods, which is usually the delivery address. The buyer’s GSTIN State and the delivery State can differ, so ask your CA about unusual cases such as bill-to/ship-to orders.
- **Refunds:** see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Invoice fields:** Rule 46 requires the place of supply with the State name on inter-state invoices. See [what a GST invoice must show](/blog/gst-invoice-format).
- **Checking a buyer’s GSTIN:** see [how to verify a GSTIN](/blog/verify-gstin-online).
- **The rest of GST on Shopify:** see our [complete Shopify GST guide](/blog/gst-for-shopify-sellers-guide) for registration, invoices, returns and credit.

To look up the two digits behind each State, use the [GST state code list](/blog/gst-state-code-list).

Shipping to Chandigarh or Ladakh? See [UTGST explained](/blog/utgst-shopify-orders).

## FAQ

### Is GST always split 50:50 between CGST and SGST?

On intra-state sales, yes: the CGST and SGST (or UTGST) rates are equal halves of the total rate. Inter-state sales carry one IGST charge at the full rate.

### Which address decides the place of supply on a B2C order?

For goods sold to unregistered buyers, the address on the invoice. When billing and delivery addresses differ, Circular 209/3/2024 says the delivery address decides.

### Who charges UTGST?

A seller registered in Andaman and Nicobar, Lakshadweep, Dadra and Nagar Haveli and Daman and Diu, Ladakh or Chandigarh, on sales within that same territory. Delhi, Puducherry and Jammu and Kashmir use SGST.

### Is GST charged on exports?

Exports are zero-rated. You export under a bond or LUT without IGST, or pay IGST and claim a refund.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Registration for Online Sellers: Documents and Fees](/blog/gst-registration-online-sellers) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify).
