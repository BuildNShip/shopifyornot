---
title: "What Is a GST Return? A Guide for Shopify Sellers"
description: "What is a GST return? GSTR-1, GSTR-3B and GSTR-9 explained for new Shopify sellers: what each reports, nil returns, who files and which store data feeds them."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Returns", "GST Pro"]
keywords: ["what is gst return", "gst return kya hai", "types of gst returns", "gst filing for beginners"]
readingTime: "7 min read"
cover:
    url: "/blog/what-is-gst-return.webp"
    alt: "Poster-style cover: GSTR-1, GSTR-3B and GSTR-9 explained in one line each"
---

Ananya’s cousin had just registered for GST to open his own Shopify store, and his first message to her was: “GST return kya hai?” In plain English, what is a GST return? It’s the statement you file on the GST portal telling the government what you sold, what tax you charged, what credit you’re claiming on your purchases, and what tax you’re paying.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru Shopify store selling cotton kurtas, T-shirts and bed linen. Her CA files her returns every month, and for her first year she didn’t really know what was in them. When her cousin asked, she realized she could name the forms but not say what each one was for.

So she wrote him the explanation she wishes she’d had: which returns a small online seller files, what goes in each, what happens in a month with no sales, and which numbers from Shopify end up where.

## What is a GST return, exactly?

The CGST Act asks every regular registered seller for two things each tax period:

- **Details of outward supplies** (your sales) under [Section 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html). That’s **GSTR-1**.
- **A return** of inward and outward supplies, input tax credit claimed, tax payable and tax paid under [Section 39](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html). That’s **GSTR-3B**.

Once a year there’s also an **annual return** under [Section 44](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section44_v1.00.html). That’s **GSTR-9**. All of them are filed electronically on the [GST portal](https://www.gst.gov.in/).

## Which GST returns does a small Shopify seller meet?

| Return | What it reports | How often |
| --- | --- | --- |
| **GSTR-1** | Your sales: invoices, credit and debit notes, HSN summary, documents issued | Monthly, or quarterly under QRMP |
| **IFF** | Optional B2B invoice upload in the first two months of a quarter | QRMP filers only |
| **GSTR-3B** | Summary of sales, input tax credit, and the tax you pay | Monthly, or quarterly under QRMP |
| **GSTR-9** | Annual return for the financial year | Yearly |
| **GSTR-9C** | Reconciliation statement, filed with GSTR-9 | Yearly, only above ₹5 crore turnover |
| **CMP-08** and **GSTR-4** | Composition scheme: quarterly tax statement and annual return | Composition dealers only |

GSTR-9C applies when aggregate turnover in the year exceeds ₹5 crore, under [Rule 80(3) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule80_v1.00.html). The portal’s [GSTR-9 FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9.htm) adds that GSTR-9 itself may be made optional below a turnover the government notifies from time to time, so ask your CA each year.

Due dates are a topic of their own. See [GST return due dates for online sellers](/blog/gst-return-filing-dates).

## What goes into GSTR-1?

[Rule 59(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html) sets out what GSTR-1 holds:

- **Invoice by invoice:** every sale to a registered buyer (B2B), plus inter-state sales to unregistered buyers where the invoice is over ₹1 lakh.
- **Consolidated by tax rate:** intra-state sales to unregistered buyers, and State-wise inter-state sales to unregistered buyers up to ₹1 lakh per invoice.
- **Credit and debit notes** issued during the period for earlier invoices.

The portal’s [GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) also lists the HSN-wise summary of outward supplies. If you spot a mistake after filing GSTR-1, Rule 59 lets you amend or add details through **GSTR-1A** for the same period, before you file GSTR-3B.

For her cousin, that meant: the Kochi boutique’s wholesale invoice goes in one by one; the hundreds of ₹1,000 kurta orders to shoppers go in as totals by State and rate.

## What does GSTR-3B do?

GSTR-3B is where the tax actually gets settled. It summarizes your sales, claims your input tax credit (ITC) on business purchases, and pays the balance, per [Rule 61](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule61_v1.00.html).

Two portal changes matter here:

- **Liability comes from GSTR-1.** From the July 2025 tax period, the tax liability auto-filled in GSTR-3B from GSTR-1, GSTR-1A or IFF can’t be edited, per [GSTN’s advisory](https://www.mahagst.gov.in/public/uploads/gstnadvisory/1760596521_352%20Advisory%20regarding%20non-editable%20of%20auto-populated%20liability%20in%20GSTR-3B.pdf) (copy hosted by Maharashtra GST). Fix sales figures in GSTR-1A instead.
- **Credit comes from GSTR-2B.** Under [Section 16(2)(aa)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) and [Rule 36(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule36_v1.00.html), you can claim credit on a purchase only if your supplier has reported it and it shows in your GSTR-2B.

To see each GSTR-3B table and how Shopify sales map to it, read our [GSTR-3B report guide](/blog/gstr-3b-report-shopify).

Example: assume a 5% rate, for illustration only. In a month, Saanjh’s taxable sales are ₹2,00,000, so output tax is ₹10,000. Its business purchases with GST of ₹3,000 appear in GSTR-2B. GSTR-3B sets the ₹3,000 credit against the ₹10,000, and Saanjh pays ₹7,000 in cash.

## Do you file if you sold nothing?

Yes. [Section 39(8)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) requires a return for every tax period whether or not you made any supplies. That’s a **nil return**.

Her cousin’s first month, with the store still in draft, was exactly this. Per the portal FAQs:

- A nil **GSTR-1** fits when there are no outward supplies, no amendments, no credit or debit notes and no advances to report ([FAQ](https://tutorial.gst.gov.in/userguide/returns/faq_nilreturngstr1.htm)).
- A nil **GSTR-3B** fits when there are no sales, no reverse charge liability, no credit to claim or reverse, and no interest or late fee due ([FAQ](https://tutorial.gst.gov.in/userguide/returns/faq_nilreturngstr3b.htm)).
- Both can be filed online or **by SMS to 14409** from the authorized signatory’s registered mobile number, if nothing is saved in the online form.

A month with even one ₹500 order isn’t nil.

## Who files, and how is it signed?

You can file yourself or through your CA. Returns are signed with a **digital signature certificate (DSC)** or verified with an **electronic verification code (EVC)**, an OTP sent to the primary authorized signatory’s registered mobile, per [Rule 26](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule26_v1.00.html) and the [GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm).

If your CA is an enrolled GST practitioner, you can authorize them on the portal. Even then, [Section 48(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section48_v1.00.html) keeps responsibility for the figures with you, the registered person. That’s why Ananya now reads the summary before her CA files. Our [GST portal login guide](/blog/gst-portal-login-guide) covers getting your own access.

## What about the composition scheme?

Composition dealers pay tax at a flat rate on turnover and file **CMP-08** each quarter (by the 18th of the month after the quarter) and **GSTR-4** each year, per [Rule 62](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule62_v1.00.html). From FY 2024-25, GSTR-4 is due by June 30 after the year.

But [Section 10(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section10_v1.00.html) bars composition for anyone making inter-state outward supplies of goods. A Shopify store shipping across India, like her cousin’s plan, generally can’t use it. He should confirm with a CA.

## Which Shopify data feeds which return?

| From the store | Goes to |
| --- | --- |
| Orders and their GST invoices | GSTR-1 (B2B invoice-wise; B2C as totals), then GSTR-3B liability |
| Refunds and credit notes | GSTR-1 credit notes, reducing liability |
| Product HSN codes | GSTR-1 HSN summary |
| Invoice number ranges | GSTR-1 documents issued |
| Purchase bills: fabric, packaging, courier, gateway fees | ITC via GSTR-2B into GSTR-3B |
| The whole year | GSTR-9 |

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns. Filing happens on the GST portal.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) issues a GST invoice for every Shopify order, with CGST+SGST or IGST split by place of supply, and builds the sales-side reports under **Reports**:

- **GSTR 1 Full Report and Summary**, **GSTR 1 B2B** and **GSTR 1 B2C**, for her CA’s GSTR-1.
- **GSTR 3B Supply Summary**, for the sales totals in GSTR-3B.
- **Custom Report**, for order or refund listings over a date range.
- A **GSTR-1 B2B** CSV for the government’s Returns Offline Tool. See [the offline tool guide](/blog/gstr1-b2b-offline-tool-shopify).

GST Pro doesn’t file returns. Its [Purchases section](/blog/gst-pro-purchases-input-tax-credit) can track purchase credit if she records her bills there, but the GSTR-2B check stays with her bookkeeper and CA. Walkthrough: [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

Her advice to her cousin, and to you if you’re starting out: get the invoices right from day one, because every return after that is built from them.

## Good to know

- **The three-year cutoff:** GSTR-1, GSTR-3B and GSTR-9 can’t be filed more than three years after their due date ([Sections 37(5), 39(11) and 44(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html)). Don’t leave old periods unfiled.
- **Order matters:** [Section 39(10)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) blocks a return if an earlier one, or that period’s GSTR-1, is still pending.
- **Late fees:** [Section 47](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section47_v1.00.html) charges a late fee per day; notifications have changed the amounts, so ask your CA.
- **After filing:** [check return and payment status](/blog/gst-return-payment-status) and [reconcile Shopify with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
- **Where returns fit:** our [Shopify GST guide](/blog/gst-for-shopify-sellers-guide) covers registration, invoices and credit alongside returns.

## FAQ

### What is a GST return in simple words?

It’s the statement you file on the GST portal reporting your sales, the tax you charged, the credit you claim on purchases and the tax you pay. For a regular seller, that’s mainly GSTR-1 and GSTR-3B.

### What is the difference between GSTR-1 and GSTR-3B?

GSTR-1 lists your sales in detail. GSTR-3B summarizes sales and credit and is where you pay the tax.

### Do I need to file GST returns with zero sales?

Yes. File nil returns online or by SMS to 14409 if you meet the nil conditions.

### Can I file GST returns myself?

Yes, with your portal login and an EVC or DSC. Many sellers use a CA, but responsibility for the figures stays with the registered person.

### Does GST Pro file my GST returns?

No. It prepares GSTR-1 and GSTR-3B sales reports from your Shopify orders, and on its current version it can [save GSTR-1 to the GST portal as a draft](/blog/gst-pro-push-gstr1-gst-portal). You or your CA still submit and file on the portal.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [How to Generate GSTR-1 from Shopify with GST Pro](/blog/gst-pro-gstr1-reports).
