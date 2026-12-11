---
title: "GST Turnover vs Income Tax Turnover: Reconcile"
description: "GST turnover vs ITR turnover for Shopify sellers: what AIS shows from GSTR-3B, why GST returns and books differ, and a reconciliation table to explain the gap."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Reconciliation", "GST Pro"]
keywords: ["gst turnover vs itr turnover", "reconcile gst with books", "ais gst turnover", "gstr-1 vs financial statements"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-turnover-vs-itr-reconciliation.webp"
    alt: "Poster-style cover: “Two turnovers” beside rows comparing turnover in GST returns with turnover in the books, with the difference to explain"
---

Ananya’s CA sent a short message: the sales in her FY 2025-26 books, the turnover in her GST returns and the GST figure on the income-tax portal were three different numbers. GST turnover vs ITR turnover gaps are common for Shopify sellers, and most have ordinary causes. The work is to list each cause, put a number on it and keep the working on file.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her CA files her GST returns and her income-tax return, and a part-time bookkeeper keeps her books. While preparing her GSTR-9 for FY 2025-26, the CA compared three figures and none of them agreed.

Ananya wanted to know what the income-tax portal actually shows, why the figures differ, and what she should hand over so the CA can explain every rupee.

## What does the income-tax portal show from GST?

The Annual Information Statement (AIS) is, in the income-tax department’s words, “a comprehensive view of information for a taxpayer”. Its [AIS help page](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement) says AIS displays GST turnover under the information code **EXC-GSTR3B**, in the **Other Information** tab. So the figure comes from her GSTR-3B returns, not from Shopify or her books.

The [AIS FAQ](https://www.incometax.gov.in/iec/foportal/ais-faq) adds two practical points:

- you can submit feedback on any item in AIS, and the Taxpayer Information Summary then shows a value “derived by taxpayer after considering the taxpayer feedback”;
- information you accept, or that the source confirms, is used to pre-fill the income-tax return where applicable.

Neither page says whether the GST figure includes tax or how it’s split by GSTIN, so Ananya’s CA opens the item and checks what it’s made of before comparing. Whether to give feedback is a call for your CA. A difference you can explain isn’t necessarily wrong information.

## Why don’t GST turnover and book sales match?

They measure different things. [Section 2(6) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines **aggregate turnover** as taxable, exempt, export and inter-State supplies across all GSTINs on one PAN, computed on an all-India basis and **excluding** CGST, SGST, IGST and cess. Each GSTIN’s own returns show its **turnover in State** (Section 2(112)). Her books show the revenue of the business. These are the usual gaps:

| Cause | GST returns | Books | Effect |
| --- | --- | --- | --- |
| Tax-inclusive vs exclusive figures | Taxable value, tax shown separately | Sales usually net of GST | Comparing a gross figure with a net one inflates the gap |
| Shipping charged to customers | Part of taxable value | Sometimes booked as other income | GST higher than “Sales” |
| Discounts on the invoice | Value after discount | Sometimes gross sales, discount as an expense | Books higher |
| Gateway payouts | Full order value | Wrong if sales are booked from net payouts | Books lower |
| Gift card sales | Not a supply when sold | Should be a liability, not sales | Books higher if booked as sales |
| Credit notes after year-end | Declared in the next year’s returns | Depends on your accounting | Timing gap |
| Second GSTIN (stock transfers, exhibitions) | Each GSTIN reports its own | One set of books | Depends on direction |

### Shipping, discounts and payouts

[Section 15(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) includes incidental charges made by the supplier at or before delivery in the value of supply, so shipping fees sit inside GST turnover (see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify)). Section 15(3)(a) leaves out a discount recorded on the invoice.

Payment gateway fees are an expense, not a reduction in sales. If the bookkeeper posted sales from bank credits after fees, the books come in low. See [GST on payment gateway charges](/blog/gst-on-payment-gateway-charges-shopify).

### Gift cards and advances

Selling a gift card isn’t a supply under current CBIC guidance; tax comes when the card is redeemed for goods ([GST on gift cards](/blog/gst-on-gift-cards-vouchers-shopify)). Shopify’s [finance reports page](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report) says a gift card product sale “isn’t included in any sales reports”. Problems start when the bank receipt gets booked as sales.

Advances for goods don’t create GST until the invoice: [Notification 66/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf) exempts them for most suppliers. See [GST on pre-orders](/blog/gst-pre-orders-advance-payment-shopify).

### Credit notes and RTO shipments

[Section 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lets a credit note for an FY 2025-26 sale be declared until November 30, 2026, or the annual return date if earlier. A March order refunded in May shows up in May’s GSTR-1. The portal’s [GSTR-9 FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9.htm) says Tables 10 to 13 capture “the previous Financial Year’s transactions reported in next Financial Year”, which is where the CA brings it back to FY 2025-26. RTO orders that were invoiced and then came back follow the same credit-note route ([lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments)).

### A second GSTIN

Ananya had one GSTIN in FY 2025-26, but her recent [Maharashtra registration](/blog/gst-warehouse-another-state-shopify) for the Mumbai warehouse changes next year’s picture. Stock sent there is a supply to a distinct person under Schedule I, on an IGST invoice. It counts in her Karnataka GST turnover (and in aggregate turnover, which includes inter-State supplies between GSTINs on the same PAN), but it isn’t revenue in her books. Sales under a casual registration at an [exhibition in another State](/blog/gst-exhibition-casual-taxable-person) work the other way: they’re in her books but on that GSTIN’s returns, not her Karnataka ones.

## A reconciliation table she can reuse

Her CA starts from the books and works toward the returns, one line per cause, all at taxable value.

Example: FY 2025-26, Karnataka GSTIN.

| Line | Amount |
| --- | --- |
| Sales in the books | ₹3,00,00,000 |
| Add: shipping fees booked as other income | + ₹6,00,000 |
| Less: gift card sales booked as sales | − ₹2,00,000 |
| Less: invoice discounts booked as an expense, not deducted from sales | − ₹3,00,000 |
| Add: gateway fees netted off sales | + ₹1,00,000 |
| **Expected taxable turnover in the returns** | **₹3,02,00,000** |
| Taxable turnover in GSTR-1 and GSTR-3B | ₹3,02,50,000 |
| **Unexplained difference** | **₹50,000** |

The first five lines explain most of the gap. The last ₹50,000 is where the real work is: an order invoiced twice, a refund with no credit note, or a wrong date. Her CA traces it order by order, using the method in our [Shopify-to-GSTR-1 reconciliation guide](/blog/reconcile-shopify-gstr1-excel). The bookkeeper fixes the classification errors in the books with the CA; our [GST journal entries guide](/blog/gst-journal-entries-shopify) shows the usual entries.

If a GST figure turns out wrong, the fix is in GST, not in the spreadsheet. Since the July 2025 tax period, GSTN’s [advisory](https://www.gst.gov.in/newsandupdates/read/606) makes the liability auto-filled in GSTR-3B non-editable, so outward supplies are corrected through GSTR-1A or a later GSTR-1 amendment (see [fixing a GSTR-1 mistake](/blog/amend-gstr-1-gstr-1a)).

## Does she need GSTR-9 or GSTR-9C?

| Aggregate turnover in the year | GSTR-9 | GSTR-9C |
| --- | --- | --- |
| Up to ₹2 crore | Exempt ([Notification 15/2025–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010465/ENG/Notifications)) | Not required |
| Above ₹2 crore, up to ₹5 crore | Required | Not required |
| Above ₹5 crore | Required | Required |

[Rule 80](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule80_v1.00.html) sets December 31 after the year as the due date, and requires GSTR-9C, a self-certified reconciliation statement, only above ₹5 crore. Ananya sits between ₹2 crore and ₹5 crore, so she files GSTR-9 for FY 2025-26 by December 31, 2026, with no GSTR-9C. The reconciliation is still worth doing; it just stays in her CA’s file. See [the GSTR-9 annual return](/blog/gstr-9-annual-return-shopify).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns. Its **Total sales by order** finance report lists each sale and return with gross sales, discounts, net sales, shipping charges and taxes, which gives the bookkeeper the Shopify side of the shipping and discount lines.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) holds the invoice side. Under **Reports & Filing** (**Reports** on older versions), Ananya generated these for April 1, 2025 to March 31, 2026:

- **GSTR 1 Full Report and Summary**, for the outward supplies as invoiced;
- **GSTR 3B Supply Summary**, for totals by tax head to match against the returns; and
- a **Custom Report** as an order report, with the fields her bookkeeper asked for, and a second as a refund report, so every credit note can be dated against the year it was declared in.

Each report can be downloaded or sent by email, so she emailed them straight to her bookkeeper. GST Pro doesn’t keep books, post journal entries or file returns, so the matching happens in the bookkeeper’s [accounting software](/blog/accounting-software-shopify-india) and the CA’s working papers. If that software is Tally Prime, GST Pro’s [Tally integration](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) can import sales and credit note vouchers for a date range.

If your figures don’t agree, start from your books and add one explained line at a time; whatever’s left is the part worth chasing.

## Good to know

- **The deadline has passed for some fixes:** an FY 2025-26 credit note not declared by November 30, 2026 can no longer reduce that year’s tax.
- **Every GSTIN files its own GSTR-9,** but the ₹2 crore and ₹5 crore tests use aggregate turnover across the PAN.
- **Keep the working:** a one-page reconciliation, signed off by your CA, answers most questions from either department.
- **Monthly beats annual:** a month-end check against GSTR-1 catches the ₹50,000 errors while they’re still small. See the [GST compliance checklist](/blog/gst-compliance-checklist-online-sellers).

## FAQ

### Where does AIS show GST turnover?

Under information code EXC-GSTR3B in the Other Information tab, per the income-tax AIS help page. It comes from your GSTR-3B returns.

### Should GST turnover match ITR turnover exactly?

Not necessarily. Timing, classification and multiple GSTINs create real differences. What matters is that each one is explained.

### Is GST turnover calculated with or without tax?

Without. Aggregate turnover under Section 2(6) excludes CGST, SGST, IGST and cess.

### Is GSTR-9C required below ₹5 crore?

No. Rule 80(3) requires it only where aggregate turnover in the year exceeds ₹5 crore.

**Related:** [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [GSTR-9 Annual Return for Shopify Sellers](/blog/gstr-9-annual-return-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
