---
title: "TDS on Meta Ads in India: Prepaid vs Monthly Invoicing"
description: "How we would reconcile TDS on Meta Ads for an Indian Shopify store across prepaid top-ups, automatic card payments, and monthly invoices under the 2026 rules."
date: "2026-11-30"
author: "Team ShopifyOrNot"
readingTime: "6 min read"
cover:
    url: "/blog/meta-ads-tds-india.webp"
    alt: "Poster-style cover: prepaid and monthly Meta ads billing compared, with TDS and GST notes"
category: "Store Playbooks"
tags: ["Meta Ads", "TDS in India", "Shopify Finance", "Ad Billing", "Monthly Invoicing"]
---

If we were closing the books for an Indian Shopify store, two facts would decide how we handle TDS on Meta Ads: the **supplier name on the Meta invoice** and the **way the ad account was charged**. The supplier and the transaction help an accountant decide whether TDS applies. The billing method tells you whether Meta has already collected the full amount or whether an invoice is still waiting to be settled.

One thing first. We are a Shopify team, not chartered accountants, and this is not tax advice. It is the reconciliation workflow we would follow and the questions we would put to an accountant. Have a chartered accountant confirm how the rules apply to your business before you deduct or deposit anything.

## What TDS means here

TDS is **tax deducted at source**. When it applies, the business making the payment is responsible for the withholding and the reporting.

This guide covers one situation: an Indian business buying advertising from a resident supplier. If your invoice comes from an overseas entity or from an agency, ask a chartered accountant to review that arrangement separately.

## Step 1: Check who issued the invoice

Download the invoice or receipt and record:

- the supplier’s legal name,
- the invoice reference,
- the billing period,
- the amount before tax,
- GST, where it is stated separately,
- the date the amount was first credited or paid.

Also give your accountant the running total for that supplier across the whole business. Looking at one ad account can miss spend paid to the same supplier through another.

## Which provision and rate usually apply?

For qualifying resident contractor payments, the relevant provision is generally **Section 393(1), Table serial 6(i)** of the Income-tax Act, 2025, as set out in the [Income Tax Department’s Section 393 text](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf).

| Item | Figure |
| --- | --- |
| Usual rate for a resident company under that entry | 2% |
| Threshold for a single sum | More than ₹30,000 |
| Aggregate threshold for the tax year | More than ₹1,00,000 |

Ask your accountant to confirm three things: that your business is required to deduct, that this provision applies to the invoice, and what amount is subject to withholding.

## What changed in April 2026?

Use the **earlier of credit or payment** to identify which Act applies, following the [Income Tax Department’s TDS transition examples](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tds-compliance).

- If that event happened by March 31, 2026, the old Income-tax Act governs it.
- From April 1, 2026, the new Act applies.

So an invoice paid in April can still fall under the old rules if the liability was credited in March.

The certificate changed too. **Form 16A** is the familiar non-salary TDS certificate under the old Act. The 2026 rules prescribe **Form 131** for the relevant non-salary deductions under the new Act, as the [Income-tax Rules, 2026](https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-03/En-Notified-IT-Rules-2026-20-03-2026.pdf#page=749) set out. If Meta’s workflow still says “Form 16A”, ask which document it accepts for the period in question, and keep its reply with the filing records.

## How to handle each Meta billing setup

| Billing setup | What to reconcile | What to check with Meta |
| --- | --- | --- |
| **Prepaid funds** | Top-ups, available balance, charges for ads delivered, and the billing documents | Which documents and account references Meta needs if any withholding adjustment is available. |
| **Automatic card payments** | The card charge and the invoices or receipts it covers | How Meta handles TDS documentation when the full amount has already been charged. |
| **Monthly invoicing** | The invoice, its due date, the payment reference, and any withholding recorded by finance | Whether Meta accepts a net transfer, where to submit the certificate, and how it clears the remaining invoice balance. |

### Prepaid and automatic card billing

Do not assume the next top-up or card charge is the place to offset TDS. Give finance the actual billing records and ask Meta for the process that applies to the account. We would track any potential adjustment as a separate open item until it appears in billing or Meta confirms it in writing.

### Monthly invoicing

Confirm the payment instructions before remitting less than the invoice total. If Meta accepts net settlement, match the bank reference and the TDS certificate to the invoice, then check that Meta has reconciled the balance. Meta documents monthly invoicing for businesses with an eligible credit line in its [month-end invoicing documentation](https://developers.facebook.com/docs/business-management-apis/business-manager/get-started/).

## A worked example to brief finance

Suppose an invoice totals **₹59,000**, and your accountant confirms the **withholding base is ₹50,000** and the rate is **2%**. The TDS amount is **₹1,000**.

- **If Meta confirms net settlement:** reconcile **₹58,000 paid to Meta** and **₹1,000 deposited as TDS** against the ₹59,000 invoice.
- **If Meta already charged ₹59,000:** keep the charge as recorded and ask finance how to handle the withholding and any separate platform adjustment. Leave any expected credit open until there is evidence it was applied.

These numbers only illustrate the reconciliation. Have your accountant confirm the withholding base and the GST treatment before applying them to a real invoice.

## The month-end checklist we would use

1. Download Meta invoices, receipts, and payment activity.
2. Match each document to the ad account, the supplier, and the bank or card transaction.
3. Ask finance to confirm the applicable section, rate, withholding base, filing period, and certificate.
4. Open a billing case if the certificate instructions or the invoice balance are unclear. Record the case ID with the invoice.
5. Close the item when the ledger, the tax deposit, and the Meta balance agree. Otherwise leave it flagged with a named owner and a follow-up date.

## FAQs

### Does paying for Meta Ads by card remove the TDS obligation?

No. The payment method does not determine whether withholding applies. The supplier, the payer, and the nature and timing of the payment do. A full card charge only changes the reconciliation workflow.

### Is TDS on Meta Ads always 2%?

No. 2% is the usual rate for an applicable resident company contractor payment under the cited provision. Confirm the invoice issuer and your business’s obligations before using it.

### Can I deduct TDS from a monthly Meta invoice before paying?

Only after finance confirms the withholding and Meta confirms how the account accepts net payments and reconciles certificates. Keep both instructions with the invoice.

### Does Meta automatically refund TDS on prepaid ads?

Do not budget for it. We would not count on a refund or credit without account-specific confirmation. Ask Meta which documents it accepts, and verify the adjustment in billing before clearing it.

### The bill is correct, but Meta reports zero Shopify purchases. Where do I look?

That is a tracking problem, not a billing one. Check whether Shopify sent the purchase to the right Meta data source and whether the campaign could receive credit for it, using our [Shopify purchase tracking guide](/blog/shopify-purchase-tracking-google-ads-meta).
