---
title: "Stock Transfers on Shopify: Delivery Challans and GST"
description: "Delivery challan GST rules for stock transfers: when Rule 55 applies, what the challan shows, when an e-way bill is needed, and how Shopify locations fit in."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Delivery Challan", "GST Pro"]
keywords: ["delivery challan gst", "stock transfer gst", "shopify inventory locations", "automated stock management system"]
readingTime: "8 min read"
cover:
    url: "/blog/stock-transfer-delivery-challan-shopify.webp"
    alt: "Poster-style cover: stock moving from a godown to a pop-up counter on a delivery challan"
---

Every Friday, Ananya vans cartons of kurtas from her godown to her weekend pop-up, and her CA wants to know what document travels with them. Under GST, a stock transfer that isn’t a sale usually moves on a delivery challan, and whether an e-way bill rides along depends on the value and the destination.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She keeps stock in a storage godown on the edge of Bengaluru and sells at a weekend pop-up counter in the city on Shopify POS. In Shopify, the two are separate locations.

Her stock counts were right, but the van carried nothing on paper. Which document goes with goods that aren’t sold yet, what must it show, and when is an e-way bill needed too?

## Is moving her own stock a sale?

Not within Karnataka. Under [Section 7 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section7_v1.00.html), a supply is mainly something made for a consideration, plus the activities in Schedule I made without one. [Schedule I](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/documents/Central_Goods_and_Services_Tax_Act__2017_28-September-2022.html), item 2, covers supplies between related persons or **distinct persons as specified in section 25**.

[Section 25(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) treats each separate registration of a business as a distinct person. Ananya has one registration in Karnataka, and both her godown and her pop-up sit under it. With no second registration on the other end, Schedule I item 2 doesn’t apply and there’s no supply to tax. Tax comes later, when a customer buys at the counter.

## Which document travels with the goods?

[Rule 55 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html) lets the consigner issue a **delivery challan** instead of an invoice when goods are moved:

- to supply liquid gas where the quantity at removal isn’t known;
- for job work;
- **for reasons other than by way of supply** (Ananya’s case); or
- for other supplies the Board notifies.

The challan is issued at the time the goods are removed for transport. Its serial number can be up to 16 characters, in one or more series, like an invoice number.

## What must her delivery challan show?

Rule 55(1) lists the details:

| Field | For Ananya’s godown-to-pop-up challan |
| --- | --- |
| Date and challan number | e.g. `DC/26-27/0012` |
| Consigner: name, address, GSTIN (if registered) | Saanjh Cotton Co., godown address, her GSTIN |
| Consignee: name, address, GSTIN or UIN (if registered) | Saanjh Cotton Co., pop-up address, the same GSTIN |
| HSN code and description of goods | One line per product type |
| Quantity | Provisional, if the exact quantity isn’t known |
| Taxable value | The value of the goods moved |
| Tax rate and amount | Only where the transport is for supply to the consignee |
| Place of supply | Only for inter-State movement |
| Signature | Hers or an authorized person’s |

Because her stock transfer isn’t a supply, the tax fields and place of supply don’t apply. The value still matters, because it decides whether an e-way bill is needed.

On copies, Rule 55(2) says the challan is prepared in triplicate “in case of supply of goods”, marked ORIGINAL FOR CONSIGNEE, DUPLICATE FOR TRANSPORTER and TRIPLICATE FOR CONSIGNER. The rule’s wording ties the three copies to a supply. Ananya prints three copies anyway, so the van always carries one and her bookkeeper keeps one; ask your CA what your State’s officers expect.

Rule 55(3) adds that goods moving on a delivery challan must be declared as Rule 138 specifies, which brings in the e-way bill.

## Does the van need an e-way bill too?

Possibly. [Rule 138(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) applies to every registered person who causes the movement of goods with a consignment value **exceeding ₹50,000**, whether the movement is for a supply, **for reasons other than supply**, or an inward supply from an unregistered person. So a non-sale stock transfer is covered.

The consignment value is the value declared on the invoice, bill of supply or **delivery challan**, plus any tax charged on it, leaving out exempt goods (Explanation 2 to Rule 138(1)).

Example: on Friday, Ananya moves 200 kurtas valued at ₹300 each. The challan shows a value of ₹60,000 and no tax, so the consignment value is ₹60,000. That’s over ₹50,000, so the Rule 138 test is met.

Example: the following Friday she moves 120 kurtas at ₹300 each. The value is ₹36,000, under the limit. The delivery challan travels alone.

There’s one big caveat for Ananya. Her movement starts and ends in Karnataka. Each State’s own GST rules govern e-way bills for movement within that State, and [Rule 138(14)(d)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) exempts movement within areas a State notifies. Limits and exemptions for intra-State movement can differ, so check Karnataka’s current rule with your CA before relying on ₹50,000.

When an e-way bill is needed, [Rule 138A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138a_v1.00.html) says the person in charge of the van carries the delivery challan and a copy or the number of the e-way bill. Our guide to [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders) covers Part A, Part B and validity.

Goods moved in breach of the rules can be detained under [Section 129](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter19/section129_v1.00.html) until a penalty is paid.

## What if the stock goes to another State?

That’s a different matter. Suppose Ananya later rents a warehouse in Maharashtra to ship faster to the west. She would generally need a separate GST registration there (see [GST registration for online sellers](/blog/gst-registration-online-sellers)), and under Section 25(4) the Maharashtra registration is a distinct person.

Moving stock from Karnataka to Maharashtra would then fall under Schedule I item 2: a supply even without payment. That usually means:

- a **tax invoice**, not just a delivery challan;
- **IGST**, because the movement crosses a State border (see [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained));
- a value worked out under [Rule 28](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule28_v1.00.html), the valuation rule for distinct persons; and
- an e-way bill if the consignment value is over ₹50,000.

Set up cross-State transfers with your CA before the first truck leaves.

## How Ananya handles it on Shopify

Shopify’s help center describes a [location](https://help.shopify.com/en/manual/inventory-and-locations/locations) as any physical place where you sell products, fulfill orders or stock inventory, and lists pop-ups as one kind. You can track inventory separately at each location and add a location to a POS device.

To move stock, Shopify offers [inventory transfers](https://help.shopify.com/en/manual/inventory-and-locations/inventory-transfers/creating-and-processing-transfers). Ananya goes to **Products** > **Transfers**, clicks **Create transfer**, picks the godown as origin and the pop-up as destination, and enters quantities in the **Move** column. A saved transfer starts as **Draft**, can be marked **Ready to ship**, shows **In progress** once marked as in transit, and ends as **Transferred** when the pop-up receives it. Shopify creates a shipment automatically and lets her add tracking details.

That gives her an automated stock management system for counts, but the help center describes transfers as an inventory record, not a GST document. So she:

1. writes the challan number in the transfer’s optional reference name, so the two match;
2. prints the delivery challan from her own numbered series and sends it with the van;
3. marks the transfer **Transferred** when the pop-up receives the cartons; and
4. repeats the process, with a new challan, when unsold stock returns on Monday.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) handles the other end: it creates a GST invoice for every order, including her pop-up sales, with the split set by place of supply (see [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos)). It doesn’t create delivery challans, so her challans stay a separate series from her invoice numbers (see [invoice numbering](/blog/gst-pro-invoice-numbers)).

If you move stock between your own locations, pair every Shopify transfer with a challan, and the paper trail will match the inventory trail.

## Good to know

- **Additional places of business:** [Section 35](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section35_v1.00.html) expects accounts for each place of business on your registration certificate. Make sure your godown is listed as an additional place of business, and ask your CA whether a regular pop-up venue needs adding too.
- **Job work:** sending fabric to a tailoring unit is a Rule 55 job work movement. If the job worker is in another State, Rule 138 requires an e-way bill whatever the value.
- **Shopify transfers to external places:** Shopify lets you leave the origin or destination blank for a supplier or an untracked place. The GST document depends on what the movement is, not on the transfer.
- **The bigger picture:** see the [GST compliance checklist for online sellers](/blog/gst-compliance-checklist-online-sellers) and [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### Is a stock transfer within the same State taxable under GST?

Not when both locations are under the same GSTIN. There’s no supply, and a delivery challan covers the movement.

### Is a stock transfer to another State taxable?

Usually, yes. A registration in another State is a distinct person, so the transfer is a supply, normally on a tax invoice with IGST. Check with your CA.

### What is the delivery challan number format?

Rule 55 allows a serial number of up to 16 characters, in one or more series. Keep it separate from your invoice series.

### Do I need an e-way bill to move stock to my own shop?

Rule 138 covers movement for reasons other than supply when the consignment value exceeds ₹50,000. For movement within your State, check your State’s rule, as limits and exemptions can differ.

### Does a Shopify inventory transfer count as a delivery challan?

No. It’s an inventory record. Issue a Rule 55 challan alongside it.

**Related:** [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders) · [GST Invoices on Shopify POS: GSTIN and Printing](/blog/gst-invoice-shopify-pos) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
