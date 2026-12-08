---
title: "Selling to an SEZ Unit: Zero-Rated Supply"
description: "Supply to SEZ under GST for Shopify sellers: why it’s zero-rated, filing your LUT, the invoice endorsement, authorised operations and GSTR-1 Table 6B."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "SEZ", "GST Pro"]
keywords: ["supply to sez under gst", "sez supply with lut", "gst on sale to sez unit", "sez invoice endorsement"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-supply-to-sez-shopify.webp"
    alt: "Poster-style cover: “Order from an SEZ” beside an invoice to an SEZ unit, taxed as IGST even in the same State, zero-rated under LUT"
---

An IT company in a Bengaluru Special Economic Zone wants 300 kurtas from Ananya and has asked for a “zero-rated invoice.” A supply to an SEZ under GST is treated almost like an export, even when the buyer is a few kilometers away, but it only works if the paperwork and the purpose are right.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. The SEZ company’s admin team wants matching kurtas for a staff Diwali event. Their purchase email says the unit is in an SEZ, gives its GSTIN, and asks her to bill “without GST against the LUT.”

Her usual invoice for a Bengaluru buyer shows CGST and SGST. She needed to know whether this sale is really tax-free, whose LUT the email meant, what the invoice must say, and how to report it.

## Is a sale to an SEZ unit really zero-rated?

Yes, with a condition. [Section 16(1)(b) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html) makes a supply of goods or services to an SEZ developer or SEZ unit a **zero-rated supply**, but since October 1, 2023 only when it is “for authorised operations.” Those three words were added by the Finance Act, 2021.

Zero-rated is not the same as exempt. Section 16(2) lets the supplier keep input tax credit on what went into the supply, so Ananya doesn’t lose the credit on the fabric and stitching behind these kurtas.

## Why IGST and not CGST + SGST, when both are in Bengaluru?

Because the law says so. [Section 7(5)(b) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html) treats any supply to or by an SEZ developer or unit as inter-State, wherever the two parties sit. So a Bengaluru-to-Bengaluru sale to an SEZ unit falls under IGST, never CGST and SGST. Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) covers the normal split this overrides.

## Whose LUT is it?

Hers. The email’s wording is common but misleading. A Letter of Undertaking is something the **supplier** files. [Rule 96A of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule96a_v1.00.html) sets out the LUT (Form GST RFD-11) for exports, and sub-rule (6) applies it to zero-rated supplies to an SEZ developer or unit without payment of IGST.

| Route | On Ananya’s invoice | What she claims back |
| --- | --- | --- |
| **Under her LUT** | No IGST | A refund of unutilised input tax credit, under Section 16(3) |
| **With payment of IGST** | IGST charged | A refund of the IGST paid |

Since October 1, 2023, the IGST-paid route is open only to the classes of persons and goods or services the government notifies under Section 16(4). Whether it suits a given supply is a question for her CA. Ananya already files an LUT each financial year for her export orders (see [LUT and export invoices](/blog/export-invoice-lut-shopify)), so she used that route.

## Do staff Diwali kurtas count as “authorised operations”?

This is the real risk in her order. Zero rating needs the supply to be for the unit’s authorised operations, the activities the SEZ unit is approved for under the Special Economic Zones Act, 2005. Uniforms or gifts for staff may or may not fall within that, depending on the unit’s approvals.

The refund rules show why it matters. [Rule 89 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule89_v1.00.html) lets a supplier of goods file the refund claim only after the goods “have been admitted in full” in the SEZ for authorised operations, **as endorsed by the specified officer of the Zone**. The claim needs evidence of that endorsement, and a declaration that tax wasn’t collected from the SEZ unit.

So before shipping, Ananya asked the buyer for:

- confirmation in writing that the kurtas are for its authorised operations;
- the unit’s SEZ details and GSTIN, which she checked using our [GSTIN verification guide](/blog/verify-gstin-online);
- a promise to return the specified officer’s endorsement on her invoice copy once the goods are admitted.

If the unit can’t confirm, the safer course is to treat it as a normal taxable sale and charge GST. Agree this with your CA before invoicing, not after. Gifts to staff have their own GST rules on the buyer’s side; our post on [GST on Diwali gifts](/blog/gst-on-employee-gifts-diwali) covers them.

## What must the SEZ invoice say?

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) gives the endorsement. Under an LUT, the invoice carries:

> SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX

Under the IGST-paid route, it ends “ON PAYMENT OF INTEGRATED TAX” instead. The rest is an ordinary tax invoice: her GSTIN, the SEZ unit’s name, address and GSTIN, HSN codes, quantity, taxable value and the IGST rate and amount (nil here). See the [GST invoice format guide](/blog/gst-invoice-format) for the full list.

Example: 300 kurtas at ₹800 each. The taxable value is ₹2,40,000. Under her LUT, IGST is ₹0 and the invoice total is ₹2,40,000. Billed as a normal Bengaluru sale, the same order would have carried CGST and SGST at the kurta’s rate, which the SEZ unit didn’t want to pay.

## Where does it go in GSTR-1?

SEZ supplies are reported in **Table 6B** of GSTR-1. The [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) puts them in the **4A, 4B, 6B, 6C - B2B Invoices** tile: you enter the buyer’s GSTIN and tick **SEZ supplies without payment** (or **SEZ Supplies with payment**). Credit notes against the invoice get the same checkbox.

Left as a regular B2B entry, it would read as a taxable supply with no tax paid.

## How does she get the credit back?

Most of Saanjh’s credit gets used against output tax on domestic sales. Only credit left unutilised can be claimed in Form GST RFD-01 under Rule 89, with the endorsed invoice as evidence. Her CA decides whether a claim is worth filing; the [LUT post](/blog/export-invoice-lut-shopify) explains the formula.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns, as its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says. To stop checkout charging GST for this buyer, she used Shopify’s [customer tax settings](https://help.shopify.com/en/manual/taxes/tax-overrides): on the SEZ company’s customer profile, **Manage tax settings**, then **Don’t collect tax**. Shopify says exempt customers aren’t charged tax at checkout. She switches it back if the unit later buys something that isn’t for authorised operations.

**Invoices:** [GST Pro](https://apps.shopify.com/gst-invoice-pro) issues her everyday invoices, with CGST + SGST or IGST chosen by place of supply. Its docs don’t describe an SEZ setting, and its **International / Export orders should have zero GST** option is for orders shipped outside India, which a Bengaluru SEZ address is not. So for this order:

- **The buyer’s GSTIN:** captured the usual way, as in [collecting GSTIN with GST Pro](/blog/gst-pro-collect-gstin-b2b).
- **The invoice:** she checked the draft carefully. Left alone, a Bengaluru-to-Bengaluru order would be treated as intra-State. Her CA prepared the SEZ invoice with IGST and the Rule 46 endorsement, and she asked her invoice app’s support how to issue it without a second, conflicting invoice for the same order.
- **Returns:** GST Pro’s B2B CSV is built for the Offline Tool’s **B2B, SEZ, DE Invoices – 4A, 4B, 6B, 6C** section (see [the GSTR-1 B2B offline tool](/blog/gstr1-b2b-offline-tool-shopify)). Her CA checks that this invoice is marked as an SEZ supply without payment, not regular B2B, before upload.

If an SEZ buyer turns up in your store, sort out the LUT, the authorised-operations proof and the invoice wording before you ship, not after.

## Good to know

- **E-invoicing:** Ananya’s turnover is under ₹5 crore, so she doesn’t e-invoice. Sellers who must e-invoice should know that SEZ supplies are covered (see [e-invoicing in GST Pro](/blog/gst-pro-e-invoice-setup)).
- **Moving the goods:** a ₹2,40,000 consignment will usually need an e-way bill; see [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).
- **Returns of goods:** if the unit sends kurtas back, the credit note is also marked as an SEZ supply. See [revised invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **LUT lapses each year:** a new financial year needs a new LUT before the first zero-rated supply.

## FAQ

### Is a supply to an SEZ unit in the same State taxed as CGST + SGST?

No. Section 7(5)(b) of the IGST Act treats every supply to an SEZ unit or developer as inter-State, so it falls under IGST (nil under an LUT).

### Can I use the SEZ unit’s LUT?

No. The LUT is the supplier’s own undertaking in Form GST RFD-11, filed for each financial year; Rule 96A(6) applies it to SEZ supplies.

### What endorsement goes on an SEZ invoice?

“SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX,” under Rule 46.

### What if the goods aren’t for authorised operations?

Then the zero rating under Section 16(1)(b) doesn’t apply as written. Confirm with the buyer and your CA, and charge GST if the purpose doesn’t qualify.

### Where do SEZ supplies go in GSTR-1?

In Table 6B, entered through the B2B invoices tile with the SEZ supplies checkbox ticked.

**Related:** [Shipping Abroad From Shopify: LUT and Export Invoices](/blog/export-invoice-lut-shopify) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
