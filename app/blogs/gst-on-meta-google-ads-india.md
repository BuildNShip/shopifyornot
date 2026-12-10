---
title: "GST on Facebook, Instagram and Google Ads"
description: "GST on Facebook ads and Google Ads in India: who bills Indian advertisers, where to add your GSTIN, and when you can claim input tax credit on ad spend."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Input Tax Credit", "GST Pro"]
keywords: ["gst on facebook ads", "gst on google ads india", "itc on advertising gst", "meta ads gst invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-on-meta-google-ads-india.webp"
    alt: "Poster-style cover: “Your ad spend” beside rows to add your GSTIN in billing first, check the GST on each invoice, and claim credit through GSTR-2B"
---

Every month Ananya’s card is charged for Instagram ads and Google Ads, and every month her bookkeeper asks the same question. GST on Facebook ads and Google Ads works like GST on any other business purchase, but only if the right entity bills you and your GSTIN is on the account. Here’s how to read each platform’s bill and when the GST on it comes back as credit.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She spends on Meta ads (Facebook and Instagram) and Google Ads each month, paid by card. One platform’s receipt clearly shows GST and her GSTIN. Her bookkeeper couldn’t tell what the other one showed, and wasn’t sure whether the GST on either could be claimed.

She needed three answers: who actually bills her, what has to be on the account for the GST to be claimable, and what happens if a bill comes from abroad without GST.

## Who bills Indian advertisers?

Each platform’s own help page says this, and neither page is a tax ruling, so check the name on every bill.

**Meta.** Meta’s page [About India’s goods and services tax (GST)](https://www.facebook.com/business/help/1273346946097087) says that since 2018, Meta ads in India are sold by Meta India, billed in rupees, and subject to GST and TDS. This applies to ad accounts whose business country is set to India. The page covers advertisers paying by card, bank account or manual payment. Monthly invoicing has a separate page.

**Google.** Google’s [Taxes in your country](https://support.google.com/google-ads/answer/2375370?hl=en) page, with India selected, describes two cases:

- **Google India Private Limited (GIPL):** GST is charged on all purchases. Advertisers with a bill-to address in Haryana are charged CGST + SGST, and all others IGST.
- **Google Asia Pacific:** GST is charged on all purchases unless you provide a valid GSTIN.

The page doesn’t say which advertisers get which entity, so Ananya’s bookkeeper reads the supplier name on each Google document.

## Where does the GSTIN go?

| | Meta ads | Google Ads |
| --- | --- | --- |
| Where | **Payment settings** in Ads Manager, **Business info** section, **GST number** field | **Billing & payments** > **Settings** > **Payments Profile** > **India Tax info** |
| Who can do it | The ad account admin | The page doesn’t say |
| Monthly invoicing | Separate help page | Contact your account manager or email Google |
| Before you start | Business country must be India | GSTIN should match the State in the “Bill-to” address |

Sources: Meta’s [Add your GST registration number to your ad account](https://www.facebook.com/business/help/1848545052064215) and Google’s [Taxes in your country](https://support.google.com/google-ads/answer/2375370?hl=en).

Meta says entering a GSTIN isn’t mandatory. But if you’re registered and want input tax credit, enter the GSTIN of your main State of operations or where the business is headquartered. Google says GSTINs are mandatory for business accounts and optional for individual ones. If the GSTIN doesn’t match the bill-to State, Google treats the invoice as issued to an unregistered customer.

### What about bills from before the GSTIN was added?

Google says plainly that it “cannot modify or re-issue previously finalized invoices for tax ID changes”. Meta’s GSTIN page doesn’t say whether past receipts change. Its [receipts page](https://www.facebook.com/business/help/117335431685396) only says that edits to bill-to addresses apply to future receipts. Ananya assumes neither platform will fix an old bill, and adds the GSTIN before she spends.

## Can she claim the GST as input tax credit?

When an Indian entity bills her with GST and her GSTIN, this is an ordinary domestic purchase. [Section 16(2) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) sets the usual conditions:

- she holds a tax invoice from a registered supplier;
- the supplier has reported it, so it reaches her ITC statement;
- she has received the service;
- the tax has been paid to the government;
- she has filed her own return.

In practice, she claims what shows in her GSTR-2B. Since October 2024 the supplier’s records first reach her [Invoice Management System (IMS)](/blog/gst-invoice-management-system-ims). She can accept them there; a record she leaves alone is deemed accepted when GSTR-2B is generated.

**Is advertising blocked?** No. Advertising isn’t in the [Section 17(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) list of blocked credits. That list covers items such as motor vehicles, food and beverages, club memberships, works contracts for buildings, personal consumption, and goods given as gifts or free samples. Ads that sell her kurtas are used in the course of business, so the normal rules apply. See [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers).

### CGST + SGST or IGST?

For services between two Indian parties, [Section 12(2)(a) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section12_v1.00.html) puts the place of supply at the location of a registered recipient. For Ananya, that’s Karnataka. A supplier registered in another State charges IGST. Google’s page lines up with this: CGST + SGST only for Haryana bill-to addresses, IGST for everyone else. Meta’s page doesn’t say which State Meta India bills from, so read the invoice.

Example: Saanjh’s November Google Ads invoice shows her GSTIN and IGST of ₹3,000, and the record appears in her GSTR-2B. Her CA claims ₹3,000 as IGST credit, which pays part of the GST on her kurta sales. If the bill had no GSTIN on it, there would be nothing to claim.

## What if the bill comes from abroad without GST?

If a supplier outside India bills her and charges no GST, it’s generally an **import of services**. As a registered business she pays IGST herself under reverse charge, then claims it as credit. Google’s note that Google Asia Pacific drops GST once a valid GSTIN is given points to this case. We cover the steps (time of supply, rupee conversion, cash payment, GSTR-3B tables, self-invoice) in [GST on Shopify fees and app subscriptions](/blog/gst-on-shopify-fees-app-subscriptions) and [reverse charge for Shopify sellers](/blog/reverse-charge-gst-shopify-sellers).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but [doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). Ad bills are purchases, so they sit outside Shopify. Ananya’s monthly routine:

1. **Check the GSTIN** on both ad accounts before the month’s spend.
2. **Download the month’s documents** in the first week:
   - **Meta:** in **Billing and payments**, choose **Payment activity**, set the date range, and click **Download** next to a transaction. The **Download** menu also has **Download all transactions (PDF)** and billing reports in PDF or CSV ([Meta’s receipts page](https://www.facebook.com/business/help/117335431685396)).
   - **Google:** go to **Documents** in the Billing menu, tick the statements, and select **Download selected** ([Google’s invoice page](https://support.google.com/google-ads/answer/1723045?hl=en)). Google says a month’s statement is ready from the 5th business day of the next month, and that the document type depends on your payment setting and billing country.
3. **Check each document** is a tax invoice showing both GSTINs, not just a payment receipt or statement. If it isn’t, she asks her CA before claiming.
4. **Send them to her bookkeeper** with the card statement. The bookkeeper matches each invoice against IMS and GSTR-2B, and flags any bill from abroad for reverse charge.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) handles the other side of the ledger. It issues GST invoices for her Shopify orders, with CGST+SGST or IGST split by place of supply. Its **GSTR 3B Supply Summary** report gives her CA the output tax that the ad credit is set against (see [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports)). GST Pro’s [Purchases section](/blog/gst-pro-purchases-input-tax-credit) can log an Indian entity’s ad invoices and the credit on them, but it doesn’t record reverse charge imports of services or reconcile GSTR-2B, so those stay with her bookkeeper and CA.

If you advertise from India, put your GSTIN on every ad account before you spend, and collect the invoices every month.

## Good to know

- **Influencers and agencies:** a registered Indian agency or creator charges GST on a tax invoice, which you claim like any other bill. An unregistered one doesn’t; see [paying freelancers and unregistered suppliers](/blog/gst-on-payments-to-freelancers).
- **TDS:** both platforms’ pages also mention TDS, which is income tax, not GST. Ask your CA.
- **Two GSTINs:** if ad bills cover registrations in two States, the credit may need to go through an [Input Service Distributor](/blog/input-service-distributor-isd-gst).
- **SEZ units:** both pages have separate rules for advertisers in an SEZ.
- **Missing records:** if an invoice never reaches IMS or GSTR-2B, ask the platform why before claiming.

## FAQ

### Does Meta charge GST on Facebook and Instagram ads in India?

Yes. Meta’s help center says ads in India are sold by Meta India in rupees and are subject to GST, for ad accounts with business country India.

### Can I claim input tax credit on Google Ads?

Generally yes, if the invoice shows your GSTIN and appears in your GSTR-2B. Advertising isn’t a blocked credit under Section 17(5).

### Where do I add my GSTIN in Google Ads?

Under **Billing & payments** > **Settings**, in the **India Tax info** section of your Payments Profile. Monthly invoicing accounts contact Google instead.

### Can I get GST back on old ad bills after adding my GSTIN?

Don’t count on it. Google says it can’t re-issue finalized invoices for tax ID changes, and Meta’s page doesn’t promise to.

### What if an ad bill has no GST?

If the supplier is outside India, you generally pay IGST under reverse charge and claim it back as credit.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Input Tax Credit for Shopify Sellers: What to Claim](/blog/input-tax-credit-shopify-sellers) · [GST on Shopify Fees and App Subscriptions](/blog/gst-on-shopify-fees-app-subscriptions).
