---
title: "Reverse Charge Under GST for Shopify Sellers"
description: "Reverse charge mechanism under GST for Shopify sellers: RCM on rent from unregistered landlords, import of services, self-invoices and GSTR-3B reporting."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Reverse Charge", "GST Pro"]
keywords: ["reverse charge mechanism", "rcm under gst", "rcm on rent", "import of services gst"]
readingTime: "7 min read"
cover:
    url: "/blog/reverse-charge-gst-shopify-sellers.webp"
    alt: "Poster-style cover: “When you pay the GST” in maroon beside a rent bill showing reverse charge paid in cash."
---

Most GST is paid by the seller, but on a short list of purchases the buyer pays it instead. That’s the reverse charge mechanism, and for a Shopify store it usually shows up in two places: rent paid to an unregistered landlord and software bought from abroad. This guide explains when RCM under GST applies, how to pay it, and where it goes in your return.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru brand selling cotton kurtas, T-shirts and bed linen on Shopify. She rents a small godown on the edge of the city from a landlord who isn’t registered for GST, and she pays a monthly subscription for design software billed by a company outside India.

Neither bill shows any GST. Her bookkeeper assumed that meant there was no tax to deal with. Her CA said the opposite: on both, Ananya herself owes the GST.

## What is reverse charge, and who pays it?

Under forward charge, the supplier charges GST on the invoice and pays it to the government. Under reverse charge, the recipient pays instead. [Section 2(98) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines it, and [section 9(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section9_v1.00.html) lets the government notify the categories of supply where it applies. For inter-State supplies and imports, [section 5(3) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriii/section5_v1.00.html) does the same.

The list lives in notifications, not the Act. The entries a small D2C store is most likely to meet:

| Purchase | Supplier | Who pays | Source |
| --- | --- | --- | --- |
| Renting of commercial property (not a residential dwelling) | Unregistered person | Registered recipient, except composition taxpayers | Entry 5AB, Notification 13/2017-CT(Rate) |
| Services from abroad | Person in a non-taxable territory | Recipient in India | Entry 1, Notification 10/2017-IT(Rate) |
| Transport of goods by road | Goods transport agency (GTA) that hasn’t opted to charge GST itself | Registered business paying freight | Entry 1, Notification 13/2017-CT(Rate) |
| Legal services | Advocate or firm of advocates | Business entity | Entry 2, Notification 13/2017-CT(Rate) |

## Does she owe RCM on her godown rent?

Yes. [Notification 09/2024-CT(Rate)](https://gstcouncil.gov.in/sites/default/files/2024-10/ctr-09-2024.pdf) added entry 5AB from 10 October 2024: when an unregistered person rents out property other than a residential dwelling to a registered person, the tenant pays the GST. A [corrigendum](https://gstcouncil.gov.in/sites/default/files/2024-12/corr-ctr09-2024_1.pdf) clarified it covers immovable property, and [Notification 07/2025-CT(Rate)](https://gstcouncil.gov.in/sites/default/files/2025-01/ctr07-2025.pdf) excluded tenants under the composition scheme from 16 January 2025.

Example: the godown rent is ₹30,000 a month. Assuming 18% GST (the rate her CA applies to commercial rent; confirm yours), Ananya owes ₹5,400: ₹2,700 CGST and ₹2,700 SGST, since landlord and godown are both in Karnataka.

If the landlord were registered, he would charge GST on his invoice under forward charge, and none of this would apply.

## What about software from abroad?

Entry 1 of [Notification 10/2017-IT(Rate)](https://www.gstcouncil.gov.in/sites/default/files/2024-02/10-reverse_charge-igst-01.04.2019.pdf) puts IGST on reverse charge for any service supplied by a person in a non-taxable territory to a person in India, other than a “non-taxable online recipient.” A registered business is not a non-taxable online recipient, so this is an import of services and Ananya pays the IGST.

Example: the design software costs ₹10,000 a month. At an assumed 18%, she pays ₹1,800 IGST under reverse charge. If a foreign provider’s invoice already shows Indian GST against her GSTIN, check with your CA before paying it again.

## Do courier bills or legal fees count?

Sometimes. Freight paid to a goods transport agency falls under reverse charge only when the GTA hasn’t opted to charge GST itself, and an ordinary courier service usually isn’t a GTA at all. Fees paid to an advocate for legal services are under reverse charge for a business. Both depend on the facts of the bill, so check with your CA.

## How does she pay and report it?

**She pays in cash.** Tax under reverse charge is excluded from “output tax” in section 2(82), and [section 49(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html) lets the credit ledger pay only output tax. So the ₹5,400 on rent comes from her electronic cash ledger, not from existing credit.

**She raises a self-invoice.** For supplies from an unregistered supplier, [section 31(3)(f)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires the recipient to issue an invoice, and [Rule 47A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule47a_v1.00.html) sets the deadline at 30 days from receipt of the supply. Section 31(3)(g) also requires a payment voucher when she pays the landlord.

**She reports it in GSTR-3B.** The liability goes in Table 3.1(d), inward supplies liable to reverse charge. The matching credit goes in Table 4(A)(2) for import of services and 4(A)(3) for other reverse charge purchases, as the [GSTR-3B user guide](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm) explains. Import of services won’t appear in GSTR-2B, so her CA enters it manually.

**She takes the credit back.** Once paid, reverse charge tax is input tax credit like any other, as long as the purchase is used for business and isn’t blocked. Rent for her godown and her design software both qualify, so the ₹5,400 and ₹1,800 come back as credit in the same return. The portal’s [RCM Liability/ITC Statement](https://tutorial.gst.gov.in/userguide/inputtaxcredit/Manual_comparison_of_liability_declared_and_ITC_claimed.htm) won’t let her file if she claims more reverse charge credit than she has paid. [Input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers) covers the conditions.

Example: in November, Ananya pays ₹5,400 on rent and ₹1,800 on software in cash. In the same GSTR-3B she claims ₹7,200 of credit, which she sets off against the output tax on her sales.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but [doesn’t issue GST invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst), and reverse charge has nothing to do with checkout. It sits entirely on Ananya’s purchases: rent, software and services bought for the business.

She uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for the sales side. It issues an invoice for every order with the CGST and SGST or IGST split, following the [GST invoice format](/blog/gst-invoice-format), and collects GSTIN and company name from her B2B boutiques in Kochi and Pune. At month end, her CA pulls the **GSTR 3B Supply Summary** and **GSTR 1 Full Report and Summary** presets from GST Pro’s **Reports** page for the outward supply figures.

Those reports cover what she sells, not what she buys, so the reverse charge lines in Table 3.1(d) and Table 4(A) come from elsewhere. GST Pro’s [Purchases section](/blog/gst-pro-purchases-input-tax-credit) doesn’t record reverse charge purchases, and it doesn’t raise self-invoices, reconcile GSTR-2B, do accounting or file returns. Her bookkeeper raises the self-invoice for the godown rent each month, records the import of services, and passes both to the CA with the GST Pro reports. [GST journal entries for Shopify sales and refunds](/blog/gst-journal-entries-shopify) shows how the cash payment and the matching credit are booked.

For most online stores, a sales app handles the outward side of GSTR-3B, and reverse charge is the inward piece someone has to add by hand every month.

## Good to know

- A landlord registered for GST charges tax on the invoice himself; reverse charge on rent applies only when he is unregistered.
- Rent on a residential dwelling isn’t covered by entry 5AB.
- Composition taxpayers are outside the rent entry since 16 January 2025, though other reverse charge entries may still apply to them.
- Because reverse charge tax is paid in cash and credited back later, it can tie up working capital for a month. Plan for it.
- A supplier registered only to deduct TDS counts as unregistered for the self-invoice rule.

## FAQ

### Can I pay reverse charge GST from my input tax credit?

No. Reverse charge tax isn’t output tax, and the credit ledger can pay only output tax, so it has to be paid in cash.

### Is RCM on rent applicable if my landlord is registered?

No. A registered landlord charges GST on his own invoice under forward charge.

### Do I pay GST on software I buy from a foreign company?

Usually yes, as IGST under reverse charge on import of services, which you can then claim as credit if it’s used for business.

### When must I issue a self-invoice?

Within 30 days of receiving the supply from an unregistered supplier, under Rule 47A.

### Does GST Pro calculate reverse charge?

No. GST Pro covers sales invoices and reports; reverse charge on purchases is handled by your bookkeeper and CA.

**Related:** [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify).
