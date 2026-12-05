---
title: "TDS on Meta Ads in India: Prepaid vs Monthly Invoicing"
description: "See how I’d reconcile TDS on Meta Ads in India across prepaid top-ups, automatic card payments, and monthly invoices under the 2026 rules."
date: "2026-12-05"
author: "Team ShopifyOrNot"
readingTime: "5 min read"
category: "Store Playbooks"
tags: ["Meta Ads", "TDS in India", "Shopify Finance", "Ad Billing", "Monthly Invoicing"]
---

If I’m closing the books for an Indian Shopify store, I start with the **supplier name on the Meta invoice** and the **way the ad account was charged**. The supplier and the transaction help my accountant decide whether TDS applies. The billing method tells me whether Meta already collected the full amount or whether I still have an invoice to settle.

TDS means **tax deducted at source**. When it applies, the business making the payment is responsible for handling the withholding and reporting. For this guide, I’m looking at an Indian business buying advertising from a resident supplier. If my invoice comes from an overseas entity or an agency, I ask a chartered accountant to review that arrangement separately.

## My first check is the invoice issuer

I download the invoice or receipt and record the supplier’s legal name, invoice reference, and billing period. I give my accountant the amount before tax, separately stated GST, and the date the amount was first credited or paid. I also include the running total for that supplier across the business. Looking only at one ad account can miss spend paid to the same supplier through another account.

For qualifying resident contractor payments, the relevant provision is generally **Section 393(1), Table serial 6(i)** of the Income-tax Act, 2025. The usual rate for a resident company under that entry is **2%**. The thresholds are **more than ₹30,000 for a single sum** or **more than ₹1,00,000 in aggregate for the tax year**. I ask my accountant to confirm that my business is required to deduct, that this provision applies to the invoice, and what amount is subject to withholding. [Income Tax Department’s Section 393 text](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf)

## What changed in April 2026?

I use the **earlier of credit or payment** to identify which Act applies. If that event happened by March 31, 2026, the old Income-tax Act governs it. From April 1, 2026, the new Act applies. An invoice paid in April can still belong under the old rules if the liability was credited in March. [Income Tax Department’s TDS transition examples](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tds-compliance)

I also check the certificate before sending it to Meta. **Form 16A** is the familiar non-salary TDS certificate under the old Act. The 2026 rules prescribe **Form 131** for the relevant non-salary deductions under the new Act. If Meta’s workflow still says “Form 16A,” I ask which document it accepts for the period in question and keep its reply alongside the filing records. [Income-tax Rules, 2026, Form 131](https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-03/En-Notified-IT-Rules-2026-20-03-2026.pdf#page=749)

## How I’d handle each Meta billing setup

| Billing setup | What I reconcile | What I check with Meta |
| --- | --- | --- |
| **Prepaid funds** | Top-ups, available balance, charges for ads delivered, and the billing documents | Which documents and account references Meta needs if any withholding adjustment is available. |
| **Automatic card payments** | The card charge and the invoices or receipts it covers | How Meta handles TDS documentation when the full amount has already been charged. |
| **Monthly invoicing** | The invoice, its due date, the payment reference, and any withholding recorded by finance | Whether Meta accepts a net transfer, where to submit the certificate, and how it clears the remaining invoice balance. |

With **prepaid or automatic card billing**, I don’t assume the next top-up or card charge is the place to offset TDS. I give finance the actual billing records and ask Meta for the process that applies to the account. I track a potential adjustment separately until it appears in billing or Meta confirms it in writing.

With **monthly invoicing**, I confirm the payment instructions before remitting less than the invoice total. If Meta accepts net settlement, I match the bank reference and TDS certificate to the invoice, then check that Meta has reconciled the balance. Meta documents monthly invoicing for businesses with an eligible credit line. [Meta’s month-end invoicing documentation](https://developers.facebook.com/docs/business-management-apis/business-manager/get-started/)

## The example I’d use to brief finance

Suppose an invoice totals **₹59,000** and my accountant confirms the **withholding base is ₹50,000** and the rate is **2%**. The TDS amount is **₹1,000**.

- **If Meta confirms net settlement:** I’d reconcile **₹58,000 paid to Meta** and **₹1,000 deposited as TDS** against the ₹59,000 invoice.
- **If Meta already charged ₹59,000:** I’d keep the charge as recorded and ask finance how to handle the withholding and any separate platform adjustment. I’d leave any expected credit open until there’s evidence it was applied.

The numbers illustrate the reconciliation. I’d have my accountant confirm the withholding base and GST treatment before applying the example to an actual invoice.

## My month-end checklist

1. Download Meta invoices, receipts, and payment activity.
2. Match each document to the ad account, supplier, and bank or card transaction.
3. Ask finance to confirm the applicable section, rate, withholding base, filing period, and certificate.
4. Open a billing case if the certificate instructions or invoice balance are unclear. Record the case ID with the invoice.
5. Close the item when the ledger, tax deposit, and Meta balance agree, or leave it flagged with a named owner and a follow-up date.

## FAQs

### Does paying for Meta Ads by card remove the TDS obligation?

The payment method doesn’t determine whether withholding applies. I check the supplier, who is paying, and the nature and timing of the payment. A full card charge changes the reconciliation workflow.

### Is TDS on Meta Ads always 2%?

I treat 2% as the usual rate for an applicable resident company contractor payment under the cited provision. I confirm the invoice issuer and my business’s obligations before using it.

### Can I deduct TDS from a monthly Meta invoice before paying?

I’d do that only after finance confirms the withholding and Meta confirms how the account accepts net payments and reconciles certificates. I keep both instructions with the invoice.

### Does Meta automatically refund TDS on prepaid ads?

I wouldn’t budget for a refund or credit without account-specific confirmation. I ask Meta which documents it accepts and verify the adjustment in billing before clearing it.

### Where should I look if the bill is correct but Meta reports zero Shopify purchases?

I’d check whether Shopify sent the purchase to the right Meta data source and whether the campaign could receive credit for it. That’s a separate troubleshooting path from billing. [Shopify purchase tracking guide](/blog/shopify-purchase-tracking-google-ads-meta)
