---
title: "Selling Old Business Equipment: GST on Assets"
description: "GST on sale of fixed assets for small sellers: when selling an old laptop or machine is a supply, how section 18(6) works, invoicing, GSTR-1 and used vehicles."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Capital Goods", "GST Pro"]
keywords: ["gst on sale of fixed assets", "gst on sale of old laptop", "section 18(6) gst", "gst on sale of used vehicle"]
readingTime: "8 min read"
cover:
    url: "/blog/sell-business-assets-gst.webp"
    alt: "Poster-style cover: “Selling the old laptop” in olive beside an asset sale invoice showing GST at the higher of two amounts."
---

Ananya replaced the laptops at her store and wanted to sell the old ones, along with a sewing machine she no longer used. She assumed GST didn’t apply, since she doesn’t trade in equipment. It does: GST on the sale of fixed assets applies to a registered business even when the asset isn’t what it trades in, and if you took input tax credit when you bought it, a special rule decides how much tax you pay.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. In November 2026 she bought new laptops for her team. Three old ones, bought in July 2024, were still working, and a local reseller offered to buy them. She also had an old sewing machine she’d used to make samples, bought second-hand from a tailor without a GST invoice, and a former tailor wanted it.

Her bookkeeper asked: does Saanjh charge GST on these sales, and is it GST on the sale price or something tied to the credit taken on the laptops?

## Is selling an old laptop a “supply”?

Yes, for a registered business. [Section 7(1)(a) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section7_v1.00.html) covers sales “made or agreed to be made for a consideration by a person in the course or furtherance of business”. [Section 2(17)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines business to include “any activity or transaction in connection with or incidental or ancillary to” the main trade, so selling the shop’s own equipment counts.

[Schedule II, paragraph 4(a)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/scheduleii_v1.00.html) then says that when goods forming part of a business’s assets are transferred or disposed of so they’re no longer business assets, that’s a supply of goods. So the old laptops and the sewing machine are both taxable sales by Saanjh.

## How much GST on the laptops?

Because she claimed input tax credit on the laptops, [Section 18(6)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section18_v1.00.html) applies. When you sell capital goods on which you took credit, you pay the higher of:

1. the credit you took, reduced by the prescribed percentage points; or
2. the tax on the transaction value of the sale, valued under section 15.

[Rule 40(2) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule40_v1.00.html) sets the reduction for section 18(6): five percentage points for every quarter or part of a quarter from the invoice date. [Rule 44(6)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule44_v1.00.html) describes the same amount differently, as credit for the remaining useful life in months on a five-year life, worked out separately for CGST, SGST and IGST. The two methods usually land close together, and your CA picks the method to apply.

Laptops (heading 8471) carry 18% GST under Schedule II of [Notification 9/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), as our [guide to GST on phones and laptops](/blog/gst-on-mobile-phones-laptops-business) explains.

Example: each laptop was bought on July 1, 2024 from a Bengaluru shop, with ₹5,400 CGST and ₹5,400 SGST, ₹10,800 in all, and Ananya claimed the full credit. She sells each one on December 5, 2026 to the local reseller for ₹20,000.

| Step | Amount per laptop |
| --- | --- |
| Credit taken | ₹10,800 |
| Quarters or part quarters from July 1, 2024 to December 5, 2026 | 10 |
| Reduction (10 × 5 percentage points) | 50% |
| Credit after reduction | ₹5,400 |
| Tax on sale price (18% of ₹20,000) | ₹3,600 |
| **Amount payable: the higher of the two** | **₹5,400** |

Under Rule 44, she used each laptop for 29 months and 4 days, so 30 whole months of a 60-month life remain: ₹10,800 × 30/60 is also ₹5,400. For three laptops she pays ₹16,200, split equally between CGST and SGST.

If she had sold them for ₹40,000 each, the tax on the sale price (₹7,200) would be the higher figure, and she’d pay that.

Rule 44(6)’s proviso says that when the credit-based amount is higher, it forms part of her output tax and is reported in GSTR-1. Her CA decides how the difference is shown.

## What about the sewing machine with no credit?

Section 18(6) only applies to capital goods “on which input tax credit has been taken”. Ananya bought the sewing machine without a GST invoice, so there was no credit. The sale is still a supply, and she charges GST on the transaction value at the rate for its HSN code.

Example: she sells the sewing machine for ₹8,000 to the tailor in Bengaluru. She charges CGST and SGST on ₹8,000 at the rate for sewing machines (heading 8452), which she checks in the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

The same applies where she claimed depreciation on the GST portion instead: [Section 16(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) bars credit then, so only tax on the sale price is due.

## What paperwork does the sale need?

A tax invoice, like any sale. [Section 31(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires one before or at the time the goods are removed, and [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) sets its contents, including the HSN code and the buyer’s GSTIN if the reseller is registered. Rule 46(b) allows more than one series, so asset sales can have their own, unique for the financial year ([GST invoice format](/blog/gst-invoice-format)).

In GSTR-1 they go in like any outward supply: B2B if the buyer has a GSTIN, otherwise B2C, plus the HSN summary ([GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm)).

## What if she gives the assets away?

[Schedule I](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/schedulei_v1.00.html) treats “permanent transfer or disposal of business assets where input tax credit has been availed” as a supply even without consideration. So giving away a laptop she took credit on can still carry GST. Schedule I excludes employer gifts to an employee of up to ₹50,000 a year; how that fits an asset you took credit on is a question for your CA. Our guide to [GST on discounts, free gifts and samples](/blog/gst-on-discounts-free-gifts-shopify) covers gifts in more detail.

If an asset is thrown out or written off, [Section 17(5)(h)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) blocks credit on goods “lost, stolen, destroyed, written off or disposed of by way of gift or free samples”. Whether and how much credit to reverse on a written-off capital good is a question for your CA. Selling it to a scrap dealer is a sale, so the rules above apply.

## What about a used car or scooter?

[Notification 8/2018–Central Tax (Rate)](https://gstcouncil.gov.in/sites/default/files/2024-05/download_92.pdf) gives a concessional rate on old and used motor vehicles, charged on the seller’s margin rather than the full price. For a registered person who claimed income tax depreciation, the margin is the sale price minus the depreciated value, and a negative margin is ignored. It doesn’t apply if the seller took input tax credit on the vehicle. It was amended by [Notification 4/2025–Central Tax (Rate)](https://www.gstcouncil.gov.in/sites/default/files/2025-01/ctr04-2025.pdf), and its original text refers to rate schedules replaced on September 22, 2025, so have your CA check the current text before you sell. Saanjh doesn’t own a vehicle.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t issue GST-compliant invoices or file returns. The asset sales don’t happen on her store, so Shopify has no record of them.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates GST invoices for her Shopify orders, with HSN codes and rates set per product and invoice numbers customizable per financial year. An asset sale isn’t a Shopify order, so her bookkeeper raises those invoices in her accounting software, on a separate series, and her CA works out the Section 18(6) amount.

At month end, GST Pro’s **GSTR 1 Full Report and Summary** under **Reports** covers her Shopify sales, and her CA adds the asset invoices before filing GSTR-1 ([GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports); [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel)).

Whenever your business sells, gives away or scraps something it bought, check first whether credit was taken on it; that one fact decides most of the GST answer.

## Good to know

- **Keep the purchase invoice.** The credit taken and the invoice date drive the Section 18(6) calculation.
- **Inter-State buyer:** if the buyer is in another State, the tax on the sale is IGST, even if the credit was CGST and SGST, and your CA compares the two amounts head by head. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).
- **Closing the business:** under Schedule II paragraph 4(c), assets are deemed supplied when a person stops being a taxable person, unless the business is transferred as a going concern. See [cancelling GST registration](/blog/cancel-gst-registration-online).

## FAQ

### Is GST payable on the sale of fixed assets?

Yes, for a registered business: selling business assets is a supply, even if you don’t trade in those goods.

### What is Section 18(6) of the CGST Act?

It applies when you sell capital goods on which you took input tax credit. You pay the higher of the credit reduced by five percentage points per quarter, or the tax on the sale price.

### How is GST calculated on the sale of an old laptop?

If you took credit on it, compare the reduced credit with 18% of the sale price and pay the higher. If you took no credit, charge 18% on the sale price.

### Is GST charged on a used car sold by a business?

Often yes, at concessional rates on the margin under Notification 8/2018–Central Tax (Rate), as long as no input tax credit was taken on the car. Check the current text with your CA.

### Can GST Pro create the invoice for an asset sale?

GST Pro creates invoices for Shopify orders. An asset sold outside the store is usually invoiced from accounting software, on its own invoice series.

**Related:** [GST on Phones and Laptops You Buy for Your Business](/blog/gst-on-mobile-phones-laptops-business) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers).
