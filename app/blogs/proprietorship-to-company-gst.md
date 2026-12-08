---
title: "Proprietorship to Private Limited: GST Steps"
description: "Change of constitution under GST: moving a proprietorship to a private limited company means a new GSTIN, ITC-02 for unused credit and REG-16 for the old one."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Registration", "GST Pro"]
keywords: ["change of constitution gst", "proprietorship to private limited gst", "itc-02 transfer of itc", "new gst registration after company incorporation"]
readingTime: "7 min read"
cover:
    url: "/blog/proprietorship-to-company-gst.webp"
    alt: "Poster-style cover: “Now a company” beside a flow from the proprietor’s old GSTIN through ITC-02 to the private limited company’s new GSTIN"
---

Ananya is turning Saanjh Cotton Co., a sole proprietorship, into Saanjh Cotton Private Limited, and her first question was what happens to her GSTIN. A change of constitution under GST that changes the PAN can’t be handled by amending the old registration: the company registers afresh, the unused credit moves across in Form ITC-02, and the old GSTIN is cancelled. Getting the order right keeps the credit and the invoices clean.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her CA suggested incorporating, and the plan is for Saanjh Cotton Private Limited to take over the whole business, stock and all, from January 1, 2027. Her GSTIN carries her personal PAN, and her electronic credit ledger has unused credit in it.

She wanted to know four things. Can the company keep her GSTIN? Does the credit move or lapse? Is the transfer itself taxable? And what changes on the invoices her Kochi and Pune boutiques receive?

## Can the company keep her GSTIN?

No. [Rule 10 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule10_v1.00.html) builds the GSTIN from the State code, the holder’s PAN, an entity code and a checksum. [Section 25(6) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) ties registration to a PAN, and the company gets its own PAN.

Rule 19, substituted from November 1, 2026 by [Notification 5/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications), says it directly in sub-rule (7): where a change in constitution changes the PAN, the person must apply for fresh registration. A REG-14 amendment won’t do.

## When must the company register?

[Section 22(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) makes the transferee of a business transferred as a going concern liable to register from the date of transfer. Under Rule 10(2), registration takes effect from that date if the application is made within 30 days of it.

So the company files Form **REG-01** within 30 days of January 1. The form’s reasons for registration, as redrawn by Notification 5/2026, include **Change in constitution of business**, and it asks for existing registrations, where the old GSTIN goes. Our [GST registration guide](/blog/gst-registration-online-sellers) covers documents.

Example: the transfer is effective January 1, 2027. The company applies on January 15 and is registered from January 1. Applying on February 10 would make it effective only from the date of grant, leaving a gap.

## How does her unused credit move?

[Section 18(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section18_v1.00.html) lets a registered person whose constitution changes, by sale, merger, demerger, amalgamation, lease or transfer of the business, transfer unutilized credit in the electronic credit ledger. There’s a condition: the transfer must come “with the specific provisions for transfer of liabilities.”

[Rule 41](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule41_v1.00.html) sets the process:

1. Ananya’s old GSTIN files **Form GST ITC-02** on the portal with the transfer details.
2. She uploads a certificate from a practicing chartered accountant or cost accountant confirming the transfer provides for liabilities.
3. The company accepts on the portal, and the credit lands in its electronic credit ledger.
4. The company accounts for the inputs and capital goods it receives in its books.

The portal’s [ITC-02 manual](https://tutorial.gst.gov.in/userguide/inputtaxcredit/GST_ITC-02_manual.htm) adds practical conditions:

- both GSTINs must be registered;
- the transferor must have filed all past returns;
- only matched credit can move, and it can be moved head by head (IGST, CGST, SGST, cess).

The manual also says ITC-02 opens only when the cancellation application in **REG-16** gives a business transfer (or a proprietor’s death) as the reason. The transferee’s GSTIN then fills in from REG-16. REG-16’s list of reasons was reworded from December 1, 2026, so her CA picks the reason that lets ITC-02 through.

We couldn’t confirm from official sources whether ITC-02 can still be filed once the old GSTIN is cancelled. Her CA files it straight after REG-16 rather than wait.

Example: on December 31, 2026 her credit ledger shows IGST ₹30,000, CGST ₹15,000 and SGST ₹15,000, ₹60,000 in all. After ITC-02 is accepted, the company’s ledger shows the same ₹60,000, head by head. Our [cash and credit ledger guide](/blog/gst-electronic-cash-credit-ledger) explains the heads.

## What happens to the old GSTIN?

[Section 29(1)(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section29_v1.00.html) allows cancellation when there’s “any change in the constitution of the business.” Under Rule 20, substituted from November 1, 2026, she applies in REG-16 within 30 days of the event, and only after filing the returns already due.

Example: she applies on January 25, 2027, seeking cancellation from January 1. December’s GSTR-1 and GSTR-3B were both due before January 25, so both must be filed first.

Once REG-16 is filed, the old registration stands suspended until cancellation finishes. After cancellation, a final return in GSTR-10 is due. Our guide to [cancelling GST registration](/blog/cancel-gst-registration-online) walks through REG-38, the officer route and GSTR-10.

Section 29(5) normally makes a person pay tax on stock when a registration is cancelled. Whether that applies when the stock moves to the company with ITC-02 depends on how the transfer is documented: a question for her CA.

## Is the transfer to the company taxable?

Entry 2 of [Notification 12/2017–Central Tax (Rate)](https://gstcouncil.gov.in/sites/default/files/2024-02/12-exemption_cgst-01.04.2019-revised.pdf) exempts “services by way of transfer of a going concern, as a whole or an independent part thereof.” Whether her conversion qualifies depends on the transfer agreement, so her CA confirms it before the effective date.

## Who owes the old business’s tax?

[Section 85](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter16/section85_v1.00.html) makes the transferor and the transferee jointly and severally liable for tax, interest and penalty due up to the transfer, even if it’s determined later. The company also pays tax on its own supplies from the transfer date. If the proprietorship has a pending notice, it doesn’t disappear with the GSTIN.

## How Ananya handles it on Shopify

Shopify’s [business settings guide](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) separates three things:

- the **store address**, with a company name, under **Settings** > **General** > **Store contact details**;
- the **legal business name**, in the **Business details** section;
- the billing address on her Shopify bills, which is set separately.

She updates all three for the company. She also asks her payment gateway how to update KYC to the company, so payouts go to the company’s bank account. Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) is clear that Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns. The invoices are where the change shows.

In [GST Pro](https://apps.shopify.com/gst-invoice-pro), she sets up a fresh invoice series:

- **Settings** > **General** > **Invoice number format**, choosing **Custom Invoice Numbers**, with a new prefix such as `SCPL/26-27/`. Our [invoice numbering guide](/blog/gst-pro-invoice-numbers) covers prefixes.
- The docs also explain how to make the series start at a chosen number from a specific order, which suits a January 1 switch.

The invoices must carry the company’s name, address and new GSTIN from January 1, as [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires. She places a test order and checks the invoice before live orders come in.

Her CA wants December’s data under the old GSTIN and January’s under the new one. She downloads the **GSTR 1 Full Report and Summary** for December from **Reports** before the switch, and a **Custom Report** of December refunds. A refund after January 1 against a December invoice is one to ask the CA about. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you’re incorporating, fix the effective date first; every GST step counts 30 days from it.

## Good to know

- **Tell your B2B buyers.** The Kochi and Pune boutiques need the company’s GSTIN on invoices from January 1, or their credit won’t match. Our [GSTIN collection guide](/blog/gst-pro-collect-gstin-b2b) covers the buyer side.
- **Exports:** an LUT is furnished by the registered person under [Rule 96A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule96a_v1.00.html). If the company exports, it files its own. See [LUT and export invoices](/blog/export-invoice-lut-shopify).
- **Additional places of business:** her godown has to appear in the company’s REG-01 too. See [adding a godown](/blog/gst-registration-amendment-add-godown).
- **Partnership or LLP instead:** these also get a new PAN, so the same fresh-registration rule applies.
- **Changes without a new PAN**, such as a partner joining an existing firm, are amendments under Rule 19, not new registrations.

## FAQ

### Can I transfer my GSTIN from a proprietorship to a private limited company?

No. The GSTIN contains the PAN, and the company has its own, so Rule 19(7) requires a fresh registration.

### How is unused input tax credit transferred?

The old GSTIN files Form ITC-02 with a CA or cost accountant’s certificate, and the company accepts it on the portal. The credit then moves to the company’s ledger.

### Should the new registration or the cancellation come first?

The company registers first, because ITC-02 needs its GSTIN. Then the old GSTIN files REG-16 and ITC-02.

### Is GST charged on transferring the business to the company?

A transfer of a going concern is exempt under Notification 12/2017–Central Tax (Rate), entry 2. Whether your transfer qualifies depends on the documents, so confirm with your CA.

### Can the company use the same invoice numbers?

It’s a new registered person, so it starts its own series. A new prefix avoids confusion with the proprietorship’s invoices.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Cancel GST Registration (and When Not To)](/blog/cancel-gst-registration-online) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers).
