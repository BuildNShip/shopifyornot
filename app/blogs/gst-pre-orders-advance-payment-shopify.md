---
title: "GST on Pre-Orders and Advance Payments"
description: "GST on advance payment for Shopify pre-orders: why goods advances aren’t taxed until the invoice, when services advances are, receipt and refund vouchers."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Time of Supply", "GST Pro"]
keywords: ["gst on advance payment", "gst on advance received", "pre-order gst", "receipt voucher gst"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-pre-orders-advance-payment-shopify.webp"
    alt: "Poster-style cover: “Paid now, shipped later” in blue beside steps from an October payment to a December dispatch invoice."
---

Ananya opened pre-orders for a winter quilt collection in October, took full payment upfront, and won’t ship until December. Does GST on advance payment fall due in October, when the money lands, or in December, when the quilts leave her godown? For goods, a standing notification moves the tax to the invoice, but the paperwork around the advance and the timing of the invoice still need care.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her winter quilts take weeks to make, so she listed them as pre-orders in October. Customers across India paid in full at checkout, and the first batch ships in the first week of December.

Her bookkeeper flagged the October receipts: money in, no goods out. Should Ananya pay GST on them in her October return? And what happens if a customer cancels before December, or if her new embroidery course is paid for before it starts?

## When does GST fall due on a pre-order for goods?

The law starts with [Section 12 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html). The time of supply of goods is the earlier of:

- the date the invoice is issued, or the last date by which [Section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires it; or
- the date the supplier receives payment.

Read alone, that would put Ananya’s tax in October. But [Notification 66/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf) changes the answer for goods. It says registered persons who haven’t opted for the composition scheme pay tax on outward supplies of goods at the time set by clause (a) only: the invoice date, or the last date the invoice was due. Payment received earlier doesn’t trigger tax.

The notification has been amended once, by [Notification 50/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/50_eng.pdf), which took suppliers of specified actionable claims (such as online gaming) out of it. A clothing store isn’t affected by that change.

| Who | Advance for goods | Advance for services |
| --- | --- | --- |
| Regular taxpayer, like Ananya | No GST on the advance; tax arises with the invoice | GST on the advance |
| Composition taxpayer | Not covered by Notification 66/2017; ask your CA | Ask your CA |

## When must the quilt invoice be issued?

For goods that move, Section 31(1) says the tax invoice is issued “before or at the time of” removal of the goods for supply. For Ananya, that’s when the quilts leave her godown in December.

Example: a customer in Mysuru pre-orders a quilt on October 10 and pays ₹4,000 in full. Ananya ships it on December 3 and issues the invoice that day. Under Notification 66/2017, the time of supply is December 3, so the sale goes in her December GSTR-1 and the tax is paid with her December GSTR-3B. October’s returns show nothing for this order.

There’s one catch. If an invoice is issued in October, at the moment the order is placed, the time of supply is the invoice date, so the tax falls in October. The notification doesn’t delay tax past an invoice you’ve already issued. See [GST return filing dates](/blog/gst-return-filing-dates) for when each return is due.

## Does she still need a receipt voucher?

[Section 31(3)(d)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says a registered person shall, on receipt of an advance for any supply of goods or services, issue a receipt voucher “or any other document” evidencing the payment. [Rule 50 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule50_v1.00.html) lists what it must show, including:

- the supplier’s name, address and GSTIN;
- a consecutive serial number of up to 16 characters, unique for the financial year;
- the date, and the buyer’s details (with GSTIN, if registered);
- a description of the goods or services and the amount of the advance;
- the rate and amount of tax, and the place of supply for inter-State supplies.

Notification 66/2017 exempts the tax on goods advances; it doesn’t amend Section 31(3)(d). We didn’t find an official clarification on whether a receipt voucher is still needed for goods advances, so ask your CA how to document them.

## What if a customer cancels the pre-order?

[Section 31(3)(e)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) lets a supplier who issued a receipt voucher, but then made no supply and issued no invoice, issue a refund voucher to the person who paid. [Rule 51](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule51_v1.00.html) lists its contents, including the number and date of the receipt voucher and the amount refunded.

For a quilt cancelled in November, before any invoice, no GST was paid on the advance, so there’s nothing to adjust in her returns. A cancellation after an invoice is different: the sale has already been reported and taxed, so it needs a credit note. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## Is the embroidery course any different?

Yes. Notification 66/2017 covers goods only. For services, [Section 13](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section13_v1.00.html) makes the time of supply the earliest of the invoice date and the payment date (with variations if the invoice is late). So when Ananya takes payment in October for an online course that starts in January, GST on that advance is due in October.

Rule 50 also covers two gaps. If the rate can’t be determined when the advance arrives, tax is paid at 18%. If it can’t be told whether the supply is inter-State or intra-State, it’s treated as inter-State.

On the portal, advances that create a tax liability before the invoice go in [GSTR-1 Table 11A](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) (Tax Liability (Advances Received)). When the invoice is issued in a later period, Table 11B (Adjustment of Advances) adjusts the advance so the tax isn’t counted twice. Since her quilt advances carry no tax, Table 11 is for the course, not the quilts. Her CA confirms this when filing. Our guide to [GST on digital products](/blog/gst-digital-products-shopify) covers classifying the course.

## What if the GST rate changes between payment and shipping?

[Section 14](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section14_v1.00.html) has its own time-of-supply rules when a rate changes, based on whether the goods, the invoice and the payment each came before or after the change. Notification 66/2017 says goods suppliers pay at the invoice-based time of supply “including in situations attracting the provisions of section 14”. The government’s [FAQ on the September 2025 rate changes](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163560) says the rate on advances is decided by those time-of-supply provisions.

So a pre-order that straddles a rate change is a question for her CA. See [GST 2.0 rate changes](/blog/gst-rate-changes-2025-shopify) for how the 2025 changes played out.

## How Ananya handles it on Shopify

Shopify’s help center on [setting up pre-orders](https://help.shopify.com/en/manual/products/purchase-options/pre-orders/setup) says you need a pre-order app to display pre-order information. Customers can pay for products before they’re ready to ship. If you collect a partial deposit, the deposit is due at checkout and the rest at a later date. Shopify also says that if you don’t state a ship date, you need a reasonable belief the product will ship within 30 days. Ananya stated a December dispatch on each quilt’s page.

For tax, Shopify calculates GST at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant invoices or file returns.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) issues the GST invoice for every Shopify order, with CGST + SGST or IGST by place of supply. For pre-orders, the date that matters is when that invoice is created:

- **Check when your app issues the invoice.** If an invoice is created when the order is placed in October, that invoice date sets the time of supply. Ananya confirmed how her setup dates pre-order invoices before launch.
- **Reports:** at month end she sends her CA the **GSTR 1 Full Report and Summary** from **Reports**. A **Custom Report** for refunds, over a date range, lists cancelled pre-orders. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

Whatever app you use, test one pre-order end to end and see which date lands on the invoice, since that date decides your return period.

## Good to know

- **Partial deposits:** the same rule applies to goods. A deposit isn’t taxed on receipt, and the full value is taxed when the invoice is issued.
- **Customer overpays:** Section 12 lets you, at your option, treat up to ₹1,000 received above the invoice amount as supplied on the date you invoice that excess.
- **Mixed carts:** a quilt pre-order and an in-stock kurta in one order may ship weeks apart. Ask your CA whether to invoice each shipment separately.
- **Invoice must-haves:** see [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### Is GST payable on advance received for goods?

Not for regular taxpayers. Notification 66/2017–Central Tax moves the tax to the invoice date, or the date the invoice was due, whichever applies.

### Is GST payable on advance received for services?

Yes. Under Section 13, the payment date can be the time of supply, so GST on a services advance is due in that month’s return and reported in GSTR-1 Table 11A.

### When should I issue the invoice for a pre-order?

For goods that move, before or at the time they’re removed for delivery, under Section 31(1). An invoice issued earlier makes the tax due earlier.

### Do I need a refund voucher when a pre-order is cancelled?

Section 31(3)(e) allows one where a receipt voucher was issued and no supply or invoice followed. If an invoice was already issued, use a credit note instead.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [GST on Digital Products Sold on Shopify](/blog/gst-digital-products-shopify).
