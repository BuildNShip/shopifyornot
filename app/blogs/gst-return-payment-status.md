---
title: "Check GST Return Filing and Payment Status"
description: "GST return filing status and payment status: use Track Return Status, track a challan by CPIN, read each status, and fix a debited payment shown unpaid."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Returns", "GST Pro"]
keywords: ["gst return filing status", "gst payment status", "gst challan status", "track gst return"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-return-payment-status.webp"
    alt: "Poster-style cover: GST return and challan statuses on the GST portal"
---

To check your GST return filing status, log in to the GST portal and open **Services > Returns > Track Return Status**. To check a GST payment, use **Services > Payments > Track Payment Status** with your challan’s CPIN, which works without logging in. Below: what each status means, and what to do when the bank took the money but the challan says unpaid.

We’re a Shopify agency that runs stores for Indian brands, and we build [GST Pro](https://apps.shopify.com/gst-invoice-pro), a GST invoice app for Shopify. This guide covers the rules first and the app second.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## How do you track GST return filing status?

The portal’s [Track Return Status manual](https://tutorial.gst.gov.in/userguide/returns/Track_Return_Status_Manual.htm) describes a post-login service:

1. Log in at [gst.gov.in](https://www.gst.gov.in/).
2. Go to **Services > Returns > Track Return Status**.
3. Select the **Financial Year** and search.
4. Narrow it down in one of three ways:
   - **ARN:** the Application Reference Number you receive by email when you submit a return.
   - **Return Filing Period:** the submission period, picked from a calendar.
   - **Status:** pick a status from the drop-down to list every return in that state.

To open or download a filed return itself, use **Services > Returns > View Filed Returns** ([manual](https://tutorial.gst.gov.in/userguide/returns/View_e-filed_Returns_Manual.htm)).

## What do the return statuses mean?

The portal’s [Track Return Status FAQ](https://tutorial.gst.gov.in/userguide/returns/Track_Return_Status.htm) lists four:

| Status | What it means |
| --- | --- |
| TO BE FILED | The return is due but not filed |
| SUBMITTED BUT NOT FILED | The return was validated, but filing is pending |
| FILED – VALID | The return is filed |
| FILED – INVALID | The return is filed, but tax wasn’t paid or was short paid |

“Filed – Invalid” points to unpaid tax, so raise it with your CA quickly.

## Can you check return status without logging in?

The portal manuals describe Track Return Status only after login. Before login, the route is **Search Taxpayer** on the portal home page. Enter any GSTIN, then click **SHOW FILING TABLE** and pick a financial year to see that taxpayer’s filing details, per the [Search Taxpayer manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm).

It works for a supplier’s GSTIN too, which helps before a large B2B purchase; see [verifying a GSTIN](/blog/verify-gstin-online). GSTN’s **GSTN e-Services** mobile app also shows a GSTIN’s return filing history, per its [Google Play listing](https://play.google.com/store/apps/details?id=com.gstn.eservicesapp).

## How do you check GST payment status with a CPIN?

Every GST payment starts with a challan in Form GST PMT-06. Generating it gives you a **CPIN** (Common Portal Identification Number). Under [Rule 87 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule87_v1.00.html), the challan is valid for 15 days. Once the money reaches the government account, the bank generates a **CIN** (Challan Identification Number), and the amount is credited to your electronic cash ledger.

**Without logging in** ([pre-login manual](https://tutorial.gst.gov.in/userguide/payments/Track_Payment_Status_%28Pre_Login%29.htm)):

1. Go to **Services > Payments > Track Payment Status**.
2. Enter your GSTIN (or other ID) and the CPIN, plus the captcha.
3. Click **TRACK STATUS**.

If the status is **PAID**, a **VIEW RECEIPT** button lets you download the receipt. If an e-payment challan shows **NOT PAID**, you can open it and pay again.

**After logging in** ([post-login manual](https://tutorial.gst.gov.in/userguide/payments/Track_Payment_Status_%28Post_Login%29.htm)), go to **Services > Payments > Challan History**. It lists your latest challans with their status. You can search by date range or by CPIN, download the list as CSV, and click a CPIN to open the challan or receipt.

## What do the payment statuses mean?

The portal’s [Track Payment Status FAQ](https://tutorial.gst.gov.in/userguide/payments/Track_Payment_Status.htm) lists these for online payments (it also lists a few for over-the-counter payments):

| Status | What it means |
| --- | --- |
| Not Paid | The challan is generated (the default status) |
| Initiated | You started an e-payment and the bank’s confirmation is awaited |
| Awaiting Bank Confirmation | A maker-checker e-payment is waiting for the checker’s approval at the bank |
| No Response from Bank | Payment started, but the portal got no response from the bank |
| Paid | The amount is credited to your cash ledger |
| Failed | The bank reported the transaction as unsuccessful |
| Expired | No payment was made within 15 days of generating the challan |
| Blocked | The bank debited the payment, but the challan had already expired on the portal |

## Money debited but the challan shows not paid?

First, check the status again after some time. “Initiated” and “No Response from Bank” can resolve once the bank confirms the payment.

If the bank account was debited but no CIN was generated, or it wasn’t passed on to the portal, [Rule 87(8)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule87_v1.00.html) lets you file a grievance in **Form GST PMT-07**. The [PMT-07 manual](https://tutorial.gst.gov.in/userguide/payments/Filing_Payment_Related_Grievances_%28PMT-07%29_Manual.htm) gives the route: **Services > Payments > Grievance against Payment (GST PMT-07)**. You’ll need:

- the CPIN of the challan;
- the date the amount was debited;
- the BRN (the bank’s reference number for the transaction);
- any supporting document, such as the bank statement entry.

You sign it with DSC or EVC, and the portal emails a **Grievance Tracking Number** to follow under **Enquire Status**.

A **Blocked** status needs particular care. The post-login manual says a payment made after the challan’s expiry isn’t a valid payment and won’t update on the portal. Talk to your CA and the bank before paying the same amount again.

## Where do you see a payment afterwards?

A paid challan lands in your **electronic cash ledger**: **Services > Ledgers > Electronic Cash Ledger**, per the [ledger manual](https://tutorial.gst.gov.in/userguide/ledgers/View_the_Cash_balance.htm). It shows balances under IGST, CGST, SGST/UTGST and cess, viewable up to 12 months at a time and exportable as PDF or Excel.

The money sits in the cash ledger until it’s used to pay the liability in GSTR-3B. So a PAID challan isn’t the same as a filed return. Check both. If the ledger itself looks wrong, Rule 87(12) provides Form GST PMT-04 to report the discrepancy.

## How to handle it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t file your taxes. Filing and paying happen on the GST portal, usually by your CA.

GST Pro’s part is the data behind those returns. Under **Reports**, it has **GSTR 1 Full Report and Summary**, **GSTR 1 B2B**, **GSTR 1 B2C** and **GSTR 3B Supply Summary**, plus a **Custom Report** for orders or refunds. The B2B report downloads as a CSV for the GST Returns Offline Tool. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports) and [the GSTR-1 B2B offline tool](/blog/gstr1-b2b-offline-tool-shopify).

GST Pro doesn’t file returns, make payments or show your portal status. Once your CA files, the steps above are how you confirm it went through.

## Good to know

- **Deadlines:** see [GST return due dates](/blog/gst-return-filing-dates). Under [Section 39(11) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html), a return can’t be filed after three years from its due date. Section 37(5) sets the same limit for GSTR-1.
- **Invoices first:** the returns are only as good as the invoices behind them. See [the GST invoice format](/blog/gst-invoice-format) and [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
- **Portal problems:** for errors that aren’t about a payment, see [GST helpdesk and complaints](/blog/gst-helpdesk-grievance).
- **Screens change:** menu names follow the portal’s manuals; if a label differs, go by the linked manual.
- **Not tax advice:** we’re a Shopify agency, not chartered accountants. This explains the rules and the app; your CA should confirm how they apply to your business.

## FAQ

### What is an ARN in GST returns?

The Application Reference Number you get by email when you submit a return. You can search Track Return Status with it.

### What is the difference between CPIN and CIN?

The CPIN identifies the challan you generate on the portal. The CIN is generated by the bank once the payment reaches the government account.

### How long is a GST challan valid?

Fifteen days from generation, under Rule 87. After that the challan expires, and you need a fresh one.

### Can I see a supplier’s GST filing status?

Yes. Search Taxpayer on the GST portal shows a GSTIN’s filing table without logging in.

**Related:** [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [How to Generate GSTR-1 from Shopify with GST Pro](/blog/gst-pro-gstr1-reports) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
