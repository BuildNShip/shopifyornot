---
title: "GST on Lost, Damaged and RTO Shopify Shipments"
description: "RTO GST for Shopify sellers: credit notes for returned COD parcels, ITC reversal on lost or written-off goods, lost parcels and e-way bill cancellation."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Returns and RTO", "GST Pro"]
keywords: ["rto gst", "gst on returned goods", "itc reversal on lost goods", "goods lost in transit gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-lost-damaged-rto-shipments.webp"
    alt: "Poster-style cover: “Returned, lost, damaged” in amber beside a list: RTO parcel, credit note; written off, reverse credit."
---

In one month, Ananya had a COD parcel come back unopened, a prepaid parcel lost by her courier, and a batch of bed linen ruined at her godown. RTO GST questions like these come down to two tools: a credit note when an invoiced sale falls through, and an input tax credit (ITC) reversal when stock is lost or written off. Here’s how each works, and where the law leaves room for your CA’s judgment.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Every order gets a GST invoice when it’s packed. This month a cash-on-delivery kurta was refused at the door and came back as return to origin (RTO). A prepaid order went missing with her courier. And a leak at her godown soaked a batch of bed sheets bought from a mill, so she wrote them off.

Her bookkeeper asked: do the RTO and lost orders still count as sales, what is owed on the ruined stock, and can she undo an e-way bill for a wholesale order called off before dispatch?

## Why does an invoice exist before delivery?

[Section 31(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says a seller issues the tax invoice before or at the time goods are removed for supply, where the supply involves moving goods. For a store that ships, the invoice exists before the courier collects the parcel, so an RTO or a lost parcel leaves an invoice behind.

The usual fix is a credit note. [Section 34(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) allows one when, after a tax invoice:

- the taxable value or tax charged turns out to be too high;
- the goods supplied are returned by the recipient;
- the goods or services are found to be deficient; or
- from November 1, 2026, a post-sale discount under Section 15(3)(b) is given.

Our guide to [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify) covers what a credit note must show.

## What happens to the RTO order?

The COD kurta came back and the customer never paid. The invoice was issued at dispatch, so the sale sits in Ananya’s outward supplies until she reverses it.

Example: the kurta’s taxable value is ₹1,000, and at an illustrative 5% rate the invoice shows ₹50 GST. A credit note for the full invoice reduces her output tax by ₹50 in the return for the month she issues the note.

Two points to settle with your CA:

- **Is an RTO “returned by the recipient”?** Section 34 doesn’t mention RTO, and a refused parcel was never accepted. A credit note against the invoice is the usual way to reverse it, but agree the approach with your CA and apply it to every RTO.
- **The deadline.** Under [Section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), you declare a credit note in the return for the month it’s issued, and no later than November 30 after the end of the financial year of the sale, or your annual return date if that’s earlier.

The proviso to Section 34(2) adds that your tax doesn’t go down if a registered buyer hasn’t reversed the matching ITC, or, for other buyers, if the tax was passed on to someone else. A refused COD parcel was never paid for, so nothing was passed on.

**Canceled before it ships?** If no invoice was issued, there’s nothing to report. If an invoice number was already generated, it stays in her series: GSTR-1 Table 13 reports total, cancelled and net issued documents, per the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm). Whether to mark it cancelled or issue a credit note depends on whether it was already reported, so ask your CA.

## Does the lost prepaid parcel still count as a sale?

This is the least settled case: invoiced, paid for, never delivered. The CGST Act doesn’t spell out a parcel lost by the courier after invoicing. Three questions decide the treatment, and they belong with your CA:

1. **Refund or replacement?** If she refunds, whether a credit note can reverse the invoice depends on whether the loss fits a Section 34(1) ground.
2. **Whose goods were they when lost?** That depends on her terms of sale and her courier contract. If the goods were still hers, the ITC on them may need reversing under Section 17(5)(h), below.
3. **The replacement parcel.** Whether it ships on a fresh invoice or another document is a choice to make with your CA and repeat every time.

**Courier compensation.** If the courier pays her for the loss, ask your CA how to treat it. We haven’t found an official clarification, so we won’t guess.

## What about the damaged bed linen?

This one is clear. [Section 17(5)(h) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) blocks input tax credit on:

> goods lost, stolen, destroyed, written off or disposed of by way of gift or free samples

Example: the damaged sheets cost ₹40,000 before tax, and the mill’s invoice showed ₹2,000 of GST on them, which she claimed as ITC. After the write-off, she reverses ₹2,000. If only half the batch was ruined, she reverses the half that relates to it: ₹1,000.

**Where it goes in GSTR-3B.** [CBIC Circular 170/02/2022-GST](https://www.gstcouncil.gov.in/sites/default/files/2024-06/cir-170-02-2022-cgst.pdf) says permanent reversals, including ineligible credit under Section 17(5), go in **Table 4(B)(1)**. Reversals that can be reclaimed later go in 4(B)(2). Her CA reports the ₹2,000 in 4(B)(1). Our [input tax credit guide](/blog/input-tax-credit-shopify-sellers) covers the rest of Table 4.

The same clause covers stock stolen from the godown, or destroyed in transit while still hers.

## Can she cancel the e-way bill?

A wholesale order to the Pune boutique was over ₹50,000, so Ananya generated an e-way bill, then the boutique postponed before the truck left. [Rule 138(9) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) lets her cancel it on the portal **within 24 hours** of generation if the goods aren’t transported, or aren’t transported as per its details. It can’t be cancelled once verified in transit. See [E-Way Bills for Shopify Orders](/blog/e-way-bill-shopify-orders).

| Situation | What usually follows | Rule |
| --- | --- | --- |
| COD order refused, RTO | Credit note against the invoice | Section 34 |
| Prepaid parcel lost by courier | Refund or replacement; treatment needs your CA | Sections 34 and 17(5)(h) |
| Stock damaged and written off | Reverse the ITC, GSTR-3B Table 4(B)(1) | Section 17(5)(h) |
| E-way bill made, goods never moved | Cancel within 24 hours | Rule 138(9) |

## How Ananya handles it on Shopify

Shopify’s [canceling orders guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) says a partially fulfilled order can’t be canceled: you cancel the fulfillment first, or use refunds and returns. To get fulfilled items back, it points to the returns process, which is how Ananya brings an RTO kurta back into stock. Shopify calculates tax at checkout but [doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst).

She uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for the documents:

- **Invoices.** Every order gets a GST invoice with the CGST+SGST or IGST split, numbered in her series for the financial year. See [invoice numbering in GST Pro](/blog/gst-pro-invoice-numbers).
- **Credit notes.** When she refunds an RTO in Shopify, GST Pro prepares the credit note against the original invoice automatically. She finds it on **Orders → Credit Notes**, and its layout is under **Templates → Refund** ([GST Pro docs](https://docs.gstproindia.com/docs/credit-notes-and-cancelled-orders-in-gst-pro-75f1be37-8312-49b5-bd36-23a7b9371443)).
- **Reports.** At month end she pulls the **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions), plus a **Custom Report** set as a **refund report** for the month, so her CA sees every RTO and refund in one list. See [How to Generate GSTR-1 from Shopify with GST Pro](/blog/gst-pro-gstr1-reports).

The bed linen write-off is a purchase-side ITC reversal: her CA reports it in GSTR-3B, and her bookkeeper records the loss. If she logs purchase bills in GST Pro’s [Purchases](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826) section, a bill can be marked **Blocked credit (Section 17(5))** for goods lost, and its ITC summary shows it under 4(B)(1).

If your store has a steady flow of RTOs, issue credit notes as parcels come back, and send your CA a monthly list of stock written off.

## Good to know

- **Partial RTOs.** If a customer refuses part of an order, the credit note covers only the refused items.
- **Returns after delivery.** A delivered order the customer sends back fits Section 34’s “returned by the recipient” ground directly. For the books, see [GST journal entries for Shopify sales and refunds](/blog/gst-journal-entries-shopify).
- **The original invoice matters.** A credit note refers back to it; see [what a GST invoice must show](/blog/gst-invoice-format).

Wondering if RTO parcels can be left out of GSTR-1? See [GST on delivered orders only](/blog/gst-on-delivered-orders-only-rto).

To stop a parcel becoming an RTO, see [what to do after a failed delivery attempt](/blog/courier-failed-delivery-ndr-shopify).

## FAQ

### Is GST payable on an RTO order?

If the invoice was issued at dispatch, the sale counts until you issue a credit note against it. Agree the RTO approach with your CA.

### Do I have to reverse ITC on goods lost in transit?

Section 17(5)(h) blocks ITC on goods lost, stolen, destroyed or written off. If the goods were still yours when lost, reverse the related credit in GSTR-3B Table 4(B)(1).

### What is the time limit for a credit note on returned goods?

The return for the month you issue it, and no later than November 30 after the end of the financial year of the sale, or your annual return date if earlier.

### Can an e-way bill be cancelled if the goods didn’t move?

Yes, within 24 hours of generation under Rule 138(9), unless it was verified in transit.

**Related:** [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders).
