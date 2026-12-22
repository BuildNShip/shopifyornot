---
title: "Input Service Distributor (ISD) Under GST"
description: "Input Service Distributor under GST: when ISD registration is mandatory from April 2025, how credit is split by turnover, ISD invoices and GSTR-6 by the 13th."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Service Distributor", "GST Pro"]
keywords: ["input service distributor gst", "isd registration gst", "isd mandatory april 2025", "gstr-6"]
readingTime: "8 min read"
cover:
    url: "/blog/input-service-distributor-isd-gst.webp"
    alt: "Poster-style cover: “One bill, two States” beside shared bills flowing through an ISD registration to Karnataka and Maharashtra"
---

Ananya now has two GSTINs, one in Karnataka and one in Maharashtra, but her Shopify plan, her ad agency and her CA still bill one office in Bengaluru. Her CA says some of that credit may have to move through an Input Service Distributor under GST, a separate registration that files its own return.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She recently registered in Maharashtra for a fulfilment warehouse near Mumbai, as we described in [shipping from a warehouse in another State](/blog/gst-warehouse-another-state-shopify). Orders packed there now go out on her Maharashtra GSTIN.

Some bills serve both registrations: her Shopify subscription, her ad agency’s monthly retainer, and her CA’s own fees. All of them arrive at the Bengaluru office. Can the Karnataka GSTIN keep all that credit, and if not, what does an ISD involve?

## What is an Input Service Distributor?

[Section 2(61) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines an ISD as an office of a supplier that receives tax invoices for input services, including services taxed under reverse charge, “for or on behalf of distinct persons referred to in section 25”, and is liable to distribute that credit.

“Distinct persons” is the key phrase. Under [Section 25](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html), each of Ananya’s registrations is treated as a separate person, even though they share one PAN. Credit on a bill that benefits Maharashtra can’t just sit in Karnataka’s ledger.

An ISD only handles **input services**. Goods and capital goods don’t go through it.

## Is ISD registration mandatory from April 2025?

For offices that fit the definition, yes. [Section 20](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section20_v1.00.html) was substituted with effect from April 1, 2025. It now says an office that receives tax invoices for input services, including reverse charge services under the CGST Act or Section 5(3) or 5(4) of the IGST Act, for or on behalf of distinct persons, “shall be required to be registered as Input Service Distributor” and shall distribute the credit.

Before that change, ISD was optional. [CBIC Circular 199/11/2023-GST](https://www.gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-199.pdf) (July 2023) said a head office could either use ISD or issue tax invoices to its branches for common third-party services, a route often called cross-charging. That clarification was written “as per the present provisions” of 2023. Since the substituted Section 20, how much room is left for cross-charging third-party services is a question for your CA.

Does Ananya’s setup trigger it? That depends on which GSTIN each bill names and whether Maharashtra actually uses a given service. Her CA decides; the rest of this post assumes the answer is yes.

## How does she register an ISD?

ISD registration is separate from her normal one. [Section 24(viii)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html) lists ISDs among persons who must register “whether or not separately registered”. [Rule 8 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule8_v1.00.html) uses form **GST REG-01** and adds that an ISD “shall make a separate application for registration as such”.

So Saanjh’s Bengaluru office would hold two Karnataka GSTINs: the regular one that sells kurtas, and an ISD GSTIN that receives shared service bills and passes the credit on. Our guide to [GST registration for online sellers](/blog/gst-registration-online-sellers) covers the documents.

## How is the credit split?

[Rule 39 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule39_v1.00.html), as substituted from April 1, 2025, sets the method:

- **Same month:** credit available in a month is distributed in that month and reported in GSTR-6.
- **One recipient:** credit for a service used by only one registration goes only to that registration.
- **Shared services:** credit for a service used by several registrations is split pro rata on each one’s turnover in its State during the “relevant period”.
- **Eligible and blocked credit apart:** ineligible credit, such as credit blocked under Section 17(5), is distributed separately from eligible credit.
- **Tax heads:** for a recipient in the ISD’s own State, CGST and SGST pass as CGST and SGST. For a recipient in another State, they pass as IGST. Since November 1, 2026, [Notification 5/2026–Central Tax](https://taxinformation.cbic.gov.in/view-pdf/1010782/ENG/Notifications) also lets IGST credit pass as IGST or central tax.

The “relevant period” is normally the previous financial year’s turnover. If any recipient had no turnover that year, which is Ananya’s case with a new Maharashtra registration, the rule uses the last quarter for which turnover figures of all recipients are available.

Example: Saanjh’s ad agency bills ₹1,00,000 plus GST to the ISD GSTIN in Bengaluru. Assume an 18% rate, for illustration only: CGST ₹9,000 and SGST ₹9,000, ₹18,000 in all. The campaign serves both registrations. In the last full quarter, Karnataka’s turnover was ₹40,00,000 and Maharashtra’s was ₹10,00,000, so the split is 80:20.

| Recipient | Share | Credit passed |
| --- | --- | --- |
| Saanjh, Karnataka GSTIN | 80% | CGST ₹7,200 + SGST ₹7,200 = ₹14,400 |
| Saanjh, Maharashtra GSTIN | 20% | IGST ₹3,600 |
| **Total** | 100% | ₹18,000 |

Maharashtra’s ₹3,600 arrives as IGST because it’s in a different State from the ISD.

## What does the ISD issue and file?

**ISD invoices.** For each distribution, the ISD issues an ISD invoice under [Rule 54(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule54_v1.00.html). It shows the ISD’s and the recipient’s names, addresses and GSTINs, a serial number unique for the financial year, the date and the credit distributed. Rule 39 requires it to say clearly that it’s issued only to distribute credit. If credit later falls, for example after a supplier’s credit note, the ISD issues an ISD credit note.

**Reverse charge bills.** Her Shopify subscription is billed by a company outside India, so her regular Karnataka GSTIN pays IGST on it under reverse charge (see [GST on Shopify fees and app subscriptions](/blog/gst-on-shopify-fees-app-subscriptions)). Rule 39(1A) lets a registration with the same PAN and State code as the ISD transfer that credit to the ISD with an invoice under Rule 54(1A), so the ISD can distribute it. Our [reverse charge guide](/blog/reverse-charge-gst-shopify-sellers) covers the payment side.

**GSTR-6.** [Section 39(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) requires an ISD to file a return for every calendar month within thirteen days after the month ends. The GST portal’s [GSTR-6 guide](https://tutorial.gst.gov.in/userguide/returns/GSTR-6.htm) puts the due date at the 13th of every month unless extended. Under [Rule 65](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule65_v1.00.html), GSTR-6 is prepared from **GSTR-6A**, the auto-drafted statement of invoices suppliers reported to the ISD’s GSTIN. That’s one more reason vendors must bill the right GSTIN.

The recipients then claim the distributed credit in their own returns. See [GST return due dates](/blog/gst-return-filing-dates) for the other monthly deadlines.

## What if credit is distributed wrongly?

[Section 21](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section21_v1.00.html) says that if an ISD distributes credit in breach of Section 20 and a recipient gets too much, the excess is recovered from that recipient with interest, through the normal demand provisions (Section 73, 74 or 74A). Rule 39 also lets the ISD correct a wrong distribution with an ISD credit note and a fresh ISD invoice.

Distributed credit still needs to meet the normal conditions in [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers).

## How Ananya handles it on Shopify

ISD is purely a purchase-side matter. Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says Shopify calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns.

What changes on her store is the sales side. Each order’s invoice carries the GSTIN of the State it ships from: Karnataka for Bengaluru dispatches, Maharashtra for the Mumbai warehouse. She uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for her sales invoices, with CGST+SGST or IGST split by place of supply. For the second GSTIN, she turns off **Override supplier address from Shopify** under **Settings → Addresses** and sets a **GST Number** on each location (on V1, **Settings → Locations**), a Business plan feature ([GST Pro’s docs](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7)), and tests an order from each location. On the current version (V2), [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) builds one GSTR-1 per GSTIN.

The turnover each registration reports drives the ISD split, and her CA takes it from each GSTIN’s filed returns. She also sends the **GSTR-1 Full Report** from GST Pro’s **Reports & Filing** page (**Reports** on older versions; see [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports)). GST Pro doesn’t register an ISD, issue ISD invoices or file GSTR-6; her CA and bookkeeper handle those.

If you add a second State, ask your CA early whether your shared service bills now need an ISD.

## Good to know

- **Bills addressed to one State only:** a service used only by Maharashtra, such as a Mumbai warehouse audit, is best billed straight to the Maharashtra GSTIN. The ISD route is for bills received on behalf of other registrations.
- **Nil months:** GSTR-6 is due for every calendar month under Section 39(4), so a month with nothing to distribute still needs attention. Ask your CA how to handle it.
- **Invoice basics:** for what a regular tax invoice must show, see [GST invoice format](/blog/gst-invoice-format).

## FAQ

### Is ISD registration mandatory?

Since April 1, 2025, an office that receives input service invoices for or on behalf of distinct persons must register as an ISD under Section 20. Whether your office does that depends on your setup, so ask your CA.

### What is the due date for GSTR-6?

Within thirteen days after the end of each month, so the 13th, unless extended.

### How is ISD credit split between States?

Pro rata on each recipient’s turnover in its State for the relevant period, normally the previous financial year. Credit for a service used by only one registration goes to that one.

### Do I need a separate GSTIN for the ISD?

Yes. Rule 8 requires a separate registration application in REG-01 for an ISD, even if the office is already registered.

**Related:** [Shipping From a Warehouse in Another State: GST](/blog/gst-warehouse-another-state-shopify) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
