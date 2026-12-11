---
title: "How to File GST Returns Online: GSTR-1 and GSTR-3B"
description: "GST return filing online, step by step: how to file GSTR-1 and GSTR-3B on the GST portal, from the Returns Dashboard to paying tax and filing with DSC or EVC."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Returns", "GST Pro"]
keywords: ["gst return filing online", "gst filing", "how to file gstr 1", "how to file gstr 3b"]
readingTime: "8 min read"
cover:
    url: "/blog/how-to-file-gst-return-online.webp"
    alt: "Poster-style cover: three steps to file GSTR-1 and GSTR-3B on the GST portal"
---

Ananya’s CA was away for the whole of month-end, and her November returns still had to go in. GST return filing online is something any registered seller can do on the GST portal: GSTR-1 for your sales by the 11th, then GSTR-3B to claim credit and pay tax by the 20th, if you file monthly. Here are the steps from the portal’s own user manuals, set in her store.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru. She files monthly because her wholesale boutiques in Kochi and Pune want their credit each month. Her CA normally files both returns, and this month he was travelling with patchy internet.

She had her login and her sales reports. What she didn’t have was a picture of the screens: which tiles to open, what fills itself in, and which button can’t be undone.

## Before she starts: what does she need?

- **Portal login** for the business. See our [GST portal login guide](/blog/gst-portal-login-guide).
- **A way to sign.** Returns are signed with a digital signature certificate (DSC) or verified with an electronic verification code (EVC), an OTP sent to the authorized signatory’s registered email and mobile. Under [Rule 26 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule26_v1.00.html), a company registered under the Companies Act must use a DSC.
- **Last month’s sales data**, split the way GSTR-1 asks for it: B2B invoices, B2C totals, credit notes, an HSN summary and invoice number ranges.
- **Purchase figures** from her bookkeeper, to check against her GSTR-2B (the statement of credit her suppliers reported).

Screen labels below come from the GST portal’s manuals. The live portal may label things slightly differently.

## How to file GSTR-1

The steps follow the portal’s [GSTR-1 user manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm).

1. Log in at [gst.gov.in](https://www.gst.gov.in) and go to **Services > Returns > Returns Dashboard**.
2. Select the **Financial Year**, **Quarter** and **Period** (the month), then click **SEARCH**.
3. In the GSTR-1 tile, click **PREPARE ONLINE**. (**PREPARE OFFLINE** is for uploading a JSON file made with the offline tool.)
4. Fill in the tiles that apply to you, then click **GENERATE SUMMARY** and refresh the page.
5. Click **PROCEED TO FILE/SUMMARY** to see the table-wise consolidated summary. **Download Summary (PDF)** gives you a copy to check.
6. Click **FILE STATEMENT**, tick the declaration, pick the authorized signatory, and choose **FILE WITH DSC** or **FILE WITH EVC**.
7. The portal shows an ARN (acknowledgement reference number), and the status changes to “Filed”.

The manual warns that values can’t be edited or deleted once GSTR-1 is filed, so check step 5 properly.

### Which tiles does a Shopify store fill?

| Tile | What goes in it | In Ananya’s November |
| --- | --- | --- |
| **4A, 4B, 6B, 6C – B2B Invoices** | Each invoice to a registered buyer | The Kochi and Pune boutique orders |
| **5A, 5B – B2C (Large)** | Inter-state invoices to unregistered buyers above ₹1 lakh | Rare for her |
| **7 – B2C Others** | Consolidated totals for all other consumer sales | Most of her kurta and T-shirt orders |
| **9B – Credit/Debit Notes** | Notes issued, split registered and unregistered | Refunds and returns |
| **12 – HSN-wise summary** | Totals by HSN code and rate | Every taxable sale |
| **13 – Documents Issued** | Invoice and credit note number ranges | Her online and POS series |

Two newer rules on Table 12, per the manual. From the May 2025 return period it has separate **B2B Supplies** and **B2C Supplies** tabs, and the HSN code must be picked from a dropdown, not typed. The manual also says the portal stops you generating the summary if other B2B tables have data but the B2B tab of Table 12 is empty. Table 13 is compulsory once you report anything in the main tables.

### What if she spots a mistake after filing?

That’s what **GSTR-1A** is for. The portal’s [GSTR-1A FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_Creation_of_Outward_Supplies_Return_in_GSTR-1A.htm) says it’s optional, opens after GSTR-1 is filed (or after the 11th, whichever is later), and closes once GSTR-3B for that month is filed. You can add a missed record or fix one from the same month’s GSTR-1, but not change a buyer’s GSTIN. It can be filed only once per period.

## How to file GSTR-3B

The steps follow the portal’s [GSTR-3B user manual](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm).

1. From the **Returns Dashboard**, select the same period and click **PREPARE ONLINE** in the GSTR-3B tile.
2. Answer the questionnaire and click **NEXT**.
3. Click **SYSTEM GENERATED GSTR-3B** to download what the portal has computed from your GSTR-1/1A and GSTR-2B.
4. Check each tile:
   - **3.1 Tax on outward and reverse charge inward supplies** and **3.2 Inter-state supplies** come from GSTR-1/1A.
   - **4. Eligible ITC** comes mostly from GSTR-2B. Credit you can’t claim is reversed here.
   - **5.1 Interest and Late Fee** is computed by the system if you’re late.
5. Click **PREVIEW DRAFT GSTR-3B** and read the PDF before you pay anything.
6. Click **PROCEED TO PAYMENT**. The portal shows your cash and credit balances and how credit will be used.
7. If cash falls short, click **CREATE CHALLAN**, pay the shortfall, and come back.
8. Click **MAKE PAYMENT/POST CREDIT TO LEDGER**. After this you can’t change the return.
9. Save the **TAX LIABILITY BREAKUP, AS APPLICABLE**, tick the declaration, and click **FILE GSTR-3B WITH DSC** or **FILE GSTR-3B WITH EVC**.

### Can she still edit the liability in 3.1?

Not any more. Per [GSTN’s advisory of June 7, 2025](https://www.mahagst.gov.in/public/uploads/gstnadvisory/1760596521_352%20Advisory%20regarding%20non-editable%20of%20auto-populated%20liability%20in%20GSTR-3B.pdf) (copy hosted by Maharashtra GST), the liability auto-populated from GSTR-1, GSTR-1A or IFF became non-editable from the July 2025 tax period. To change it, you amend through GSTR-1A before filing GSTR-3B. The portal’s older FAQ pages still say these values are editable, so go by the advisory. Our [due dates guide](/blog/gst-return-filing-dates) has the timing.

### How is the tax actually paid?

The manual sets out the order. Your output tax is first set off against input tax credit, following the credit-use rules ([our CGST, SGST and IGST guide](/blog/cgst-sgst-igst-explained) explains them), and whatever is left is paid from the electronic cash ledger. Offset happens once per period, for the whole liability. Late fee and interest can be paid only in cash, not from credit.

Example: assume a 5% rate, for illustration only. In November, Saanjh’s taxable sales are ₹3,00,000, so output tax is ₹15,000. GSTR-2B shows ₹4,000 of credit on fabric and packaging. The offset uses the ₹4,000 credit, and Saanjh pays the remaining ₹11,000 in cash through a challan.

## What if she sold nothing?

A month with no sales still needs both returns. A nil return can be filed online or by SMS to 14409 if you meet the conditions; see [what a GST return is](/blog/what-is-gst-return).

## What does filing late cost?

A late fee for each day a return is late, and interest on tax paid late. The GSTR-3B manual says the portal works both out from the filing date and the due date. Our guide to [GST late fees, interest and filing charges](/blog/gst-filing-charges-late-fees) has the current figures.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns. The filing above happens on the GST portal.

Her figures come from [GST Pro](https://apps.shopify.com/gst-invoice-pro), which creates a GST invoice for every order with CGST+SGST or IGST by place of supply. Under **Reports & Filing** (**Reports** on older versions), she used:

- **GSTR 1 Full Report and Summary**, for the totals in each GSTR-1 tile.
- **GSTR 1 B2B**, for typing the boutique invoices into the B2B tile, and **GSTR 1 B2C**, for the consumer totals.
- **GSTR 3B Supply Summary**, to compare against the system-generated GSTR-3B before paying.
- **Custom Report**, a refund report for November, to check her credit notes.

Walkthrough: [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports). GST Pro doesn’t file returns or reconcile GSTR-2B, so the credit check stayed with her bookkeeper’s purchase list. On the current version (V2), monthly filers can use [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) to save GSTR-1 to the portal as a draft instead of typing it in. It covers B2B, B2CL, B2CS, credit notes and the HSN summary, not exports, amendments, advances, nil-rated or exempt supplies, or Table 13. You still submit and file on gst.gov.in.

If you file yourself, even once, slow down at the two points with no way back: filing GSTR-1 and clicking **MAKE PAYMENT/POST CREDIT TO LEDGER**.

## Good to know

- **Order of filing:** the GSTR-3B manual says the portal enforces sequence, and [Section 39(10)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html) bars a return while an earlier one, or that period’s GSTR-1, is pending.
- **Three-year cutoff:** GSTR-1 and GSTR-3B can’t be filed more than three years after their due date.
- **E-invoiced sales:** if you e-invoice, the portal fills the B2B and credit note tiles from the IRP. See [e-invoicing in GST Pro](/blog/gst-pro-e-invoice-setup).
- **Missing HSN codes** hold up Table 12. Fix them in the store first: [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Check afterwards:** see [return and payment status](/blog/gst-return-payment-status).

## FAQ

### Can I file GST returns online myself?

Yes. With the business login and a DSC or EVC, you can file GSTR-1 and GSTR-3B on the GST portal. Companies must sign with a DSC.

### How do I file GSTR-1?

Go to Services > Returns > Returns Dashboard, pick the period, fill the tiles, generate the summary, check it, and file with DSC or EVC.

### How do I file GSTR-3B?

Open the GSTR-3B tile for the same period, check the auto-filled tables, preview the draft, pay through offset and cash, then file with DSC or EVC.

### Can I correct GSTR-1 after filing it?

Through GSTR-1A, for the same month, before you file GSTR-3B. After that, corrections go into a later GSTR-1.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [What Is a GST Return? A Guide for Shopify Sellers](/blog/what-is-gst-return).
