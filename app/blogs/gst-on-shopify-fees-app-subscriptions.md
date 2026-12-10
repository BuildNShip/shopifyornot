---
title: "GST on Shopify Fees and App Subscriptions"
description: "GST on Shopify subscription and app bills in India: when Shopify charges GST, how a GSTIN changes it, and how to pay reverse charge on import of services."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Reverse Charge", "GST Pro"]
keywords: ["gst on shopify subscription", "gst on shopify bill india", "gst on saas subscription from foreign company", "reverse charge on import of services"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-on-shopify-fees-app-subscriptions.webp"
    alt: "Poster-style cover: “Your Shopify bill” beside a monthly bill listing store plan, theme and apps in USD, with a prompt to check for GST"
---

Ananya’s Shopify plan, her theme and a few apps are billed in US dollars by companies outside India. Her CA asked a simple question about GST on her Shopify subscription and app bills: was GST charged on each bill, and if not, does she owe it herself under reverse charge?

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Each month her card is charged for her Shopify plan and some recurring app fees. Last year she bought a theme. One review app bills her directly from abroad, and her shipping-label app is run by an Indian company that sends its own GST invoice.

Her bookkeeper had been recording all of it as plain expenses. Her CA wanted to know, for each charge, who the supplier is, where it sits, and whether the bill shows GST.

## Is a Shopify bill an import of services?

Often, yes. [Section 2(11) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html) defines an **import of services** as a supply where:

- the supplier is located outside India;
- the recipient is located in India; and
- the place of supply is in India.

A software subscription sold to a Bengaluru business by a company abroad usually fits, but check the supplier’s address on each bill.

Many of these services are also **OIDAR** (online information and database access or retrieval services). [Section 2(17)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html) covers services delivered over the internet that can’t be supplied without information technology, and names cloud services and software supplied over the internet among its examples. The definition was amended from October 1, 2023. [GST on digital products](/blog/gst-digital-products-shopify) covers OIDAR from the seller’s side.

## Who pays the GST: the supplier or Ananya?

It depends on whether the buyer is registered.

- **Unregistered buyers.** For OIDAR supplied from abroad to a “non-taxable online recipient”, which [Section 2(16)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html) defines as an unregistered person in India receiving OIDAR, [Section 14 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section14_v1.00.html) makes the foreign supplier liable. It takes a single registration under a simplified scheme and charges IGST on its bill.
- **Registered businesses.** Under [Section 5(3) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriii/section5_v1.00.html), entry 1 of [Notification 10/2017-Integrated Tax (Rate)](https://www.gstcouncil.gov.in/sites/default/files/2024-02/10-reverse_charge-igst-01.04.2019.pdf) puts IGST on reverse charge for any service from a person in a non-taxable territory to anyone in India other than a non-taxable online recipient. Ananya has a GSTIN, so she pays.

## Does Shopify charge GST on its fees?

Shopify’s help page on [billing taxes for India](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/taxes/billing-taxes-india-malaysia-singapore-thailand) says:

- if your store is located in India, you’re charged GST on your Shopify fees, shown on your monthly or yearly bill;
- to be exempted, you provide your GSTIN;
- the exemption applies only to invoices issued after you submit it, and GST on earlier invoices “can’t be reversed or refunded”;
- you add it under **Settings** > **Billing** > **Billing profile**, in the **Tax ID** section.

The page doesn’t mention reverse charge, which Shopify entity bills you, or which charges the GST covers. The law, not the bill, decides her liability. Once Ananya’s GSTIN is on file and her bills show no GST, her CA treats the fees as an import of services she pays reverse charge on.

What does a Shopify bill include? Shopify’s [types of charges](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges) page lists the subscription, app charges, shipping labels and transaction fees on the regular bill. One-time charges such as a theme or a domain appear on a separate bill. It also notes that app charges are set by the app developer. The help page doesn’t settle whether an app charge is a supply from Shopify or from the developer, so ask your CA where a line is unclear.

## Which bills are which?

| Bill | Who supplies it | GST on the bill? | What Ananya does |
| --- | --- | --- | --- |
| Shopify plan, after GSTIN added | Supplier abroad (check the bill) | No | Pays IGST under reverse charge |
| Shopify plan, before GSTIN added | Supplier abroad | Yes, per Shopify | Nothing more to pay; Shopify says it can’t be refunded |
| Review app billed directly from abroad | Supplier abroad | Usually no | Pays IGST under reverse charge |
| Shipping-label app billed by an Indian company | Indian supplier | Yes, on a tax invoice | Claims credit if it shows in GSTR-2B |

For an Indian supplier, GST works like any other purchase: the supplier charges it on a tax invoice with her GSTIN, reports it, and she claims it as described in [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers). Payment gateway fees are a separate case, covered in [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify).

## How does she pay reverse charge on these bills?

Our [reverse charge guide](/blog/reverse-charge-gst-shopify-sellers) covers RCM in general. For Shopify and app bills, the steps her CA follows are:

**1. Fix the month.** Under [Section 13(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section13_v1.00.html), the time of supply for reverse charge services is generally the earlier of the payment date and the day after sixty days from the supplier’s invoice. A card charge usually settles it on the payment date.

**2. Convert to rupees.** [Rule 34(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule34_v1.00.html) values services billed in foreign currency at the exchange rate under generally accepted accounting principles for the date of time of supply.

**3. Pay in cash.** Reverse charge tax isn’t “output tax” ([Section 2(82) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html)), and [Section 49(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html) only lets the credit ledger pay output tax. So it comes from the cash ledger.

**4. Report it in GSTR-3B.** The liability goes in Table 3.1(d), and the matching credit for import of services in Table 4(A)(2), as the [GSTR-3B user guide](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm) explains. These bills won’t appear in GSTR-2B, so the CA enters them.

**5. Keep a self-invoice.** [Section 31(3)(f)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires a registered person paying reverse charge to issue an invoice for supplies from an unregistered supplier, and [Rule 47A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule47a_v1.00.html) sets 30 days from receipt. [Section 20 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterix/section20_v1.00.html) applies the CGST Act’s invoice and credit provisions to IGST. Her CA confirms the format.

Example: one month, Saanjh’s Shopify plan and the review app come to ₹10,000 after conversion. Assume an 18% rate, for illustration only. Ananya pays IGST of ₹1,800 in cash and reports it in Table 3.1(d). In the same GSTR-3B she claims ₹1,800 as credit in Table 4(A)(2), which she then uses against her output tax on kurta sales.

### Do self-invoices need e-invoicing?

Not for Ananya, for now. [Notification 4/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010781/ENG/Notifications) extends e-invoicing, from January 1, 2027, to invoices for reverse charge supplies from unregistered persons and for import of services. That applies only to taxpayers already required to e-invoice. Her turnover is under ₹5 crore, so she isn’t.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but [doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). On the billing side, she checked **Settings** > **Billing** > **Billing profile** and confirmed her GSTIN is in **Tax ID**, so new Shopify invoices follow the exemption the help center describes. She then downloads each month’s Shopify bills, plus the bills from apps that charge her directly, and sends them to her bookkeeper with the payment dates.

Her bookkeeper keeps a register (date, supplier, country, dollar amount, rupee value, GST on the bill or not), which the CA uses for Table 3.1(d), Table 4(A)(2) and the self-invoices.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) sits on the other side of her books. It issues GST invoices for the orders she sells, with CGST+SGST or IGST split by place of supply, and its **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** presets give her CA the outward supply figures (see [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports)). Its [Purchases section](/blog/gst-pro-purchases-input-tax-credit) doesn’t record reverse charge purchases, and it doesn’t raise self-invoices or file returns, so those stay with her CA.

If you run a Shopify store in India, add your GSTIN to your Shopify billing profile and give your CA a monthly list of every foreign software bill.

## Good to know

- **Bills before the GSTIN:** Shopify says GST charged on invoices issued before you submit your GSTIN can’t be reversed or refunded. Ask your CA whether any credit is available on those; don’t assume it is.
- **Two registrations:** if you hold GSTINs in two States, shared software bills may need to go through an [Input Service Distributor](/blog/input-service-distributor-isd-gst).
- **Card and bank charges:** forex markups and bank fees on a card payment are a separate charge from the Shopify bill. Ask your CA how to treat them.
- **Blocked credit:** reverse charge credit is still subject to the usual conditions and the Section 17(5) blocks, so confirm each bill’s credit with your CA.

## FAQ

### Does Shopify charge GST to Indian stores?

Shopify’s help center says stores located in India are charged GST on Shopify fees, unless they provide a GSTIN. The exemption applies to invoices issued after the GSTIN is submitted.

### If Shopify stops charging GST, do I owe it?

If you’re registered and the supplier is outside India, generally yes: it’s an import of services, and you pay IGST under reverse charge, then claim it as credit.

### Where does it go in GSTR-3B?

The tax goes in Table 3.1(d), and the credit for import of services goes in Table 4(A)(2).

### Do apps billed by Indian companies need reverse charge?

No. An Indian supplier charges GST on its own tax invoice, and you claim the credit through GSTR-2B as usual.

**Related:** [Reverse Charge Under GST for Shopify Sellers](/blog/reverse-charge-gst-shopify-sellers) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
